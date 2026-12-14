import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { DatabaseSync } from 'node:sqlite';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { TaskRegistry } from '../scripts/task-registry.mjs';
import { digest } from '../scripts/task-schema.mjs';
import { checkpoint, git, heldCheckpoint, worker } from './support/task-state-fixture.mjs';

function fixture(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ams-state-'));
  const repo = path.join(dir, 'source checkout');
  fs.mkdirSync(repo);
  git(repo, 'init', '-b', 'main');
  git(repo, 'config', 'user.name', 'Fixture');
  git(repo, 'config', 'user.email', 'fixture@example.test');
  git(repo, 'config', 'commit.gpgsign', 'false');
  git(repo, 'commit', '--allow-empty', '-m', 'Baseline');
  const baseline = git(repo, 'rev-parse', 'HEAD');
  const file = path.join(dir, 'state.sqlite');
  const clock = { now: Date.now() };
  const registry = new TaskRegistry(file, { initialize: true, clock: () => clock.now });
  t.after(() => {
    registry.close();
    fs.rmSync(dir, { recursive: true, force: true });
  });
  return {
    dir, repo, baseline, file, registry, clock,
    spec: (id, fields = {}) => ({
      id, objective: 'Verify recovery', coordinator: 'lead', capability: 'node-test', dependencies: [],
      repository: repo, worktree: repo, branch: 'refs/heads/main', baseline, paths: ['src'], ...fields,
    }),
  };
}

const claim = (record, agent = 'agent-a', fields = {}) => ({
  revision: record.revision, agent, capability: 'node-test', leaseMs: 60000, previousStopped: false, ...fields,
});

test('quota checkpoint is resumed by a compatible agent with a new attempt; stale owner is fenced', t => {
  const { registry, spec, repo, file } = fixture(t);
  const first = registry.claim('task-a', claim(registry.create(spec('task-a'))));
  fs.writeFileSync(path.join(repo, 'uncommitted.txt'), 'keep work');
  const saved = registry.checkpoint('task-a', heldCheckpoint(first));
  const reopened = new TaskRegistry(file, { clock: () => Date.now() });
  try {
    assert.throws(() => reopened.claim('task-a', claim(saved, 'agent-b', { capability: 'other' })), /capability/);
    const resumed = reopened.claim('task-a', claim(saved, 'agent-b'));
    assert.equal(resumed.attempt, 2);
    assert.deepEqual(resumed.checkpoint, checkpoint);
    assert.equal(fs.readFileSync(path.join(repo, 'uncommitted.txt'), 'utf8'), 'keep work');
    assert.throws(() => reopened.checkpoint('task-a', heldCheckpoint(first, { revision: resumed.revision })), /lease/);
    assert.equal(reopened.doctor('task-a').dirty, true);
    const completed = reopened.checkpoint('task-a', heldCheckpoint(resumed, {
      status: 'running', leaseMs: 60000,
      checkpoint: { completed: [...resumed.checkpoint.completed, resumed.checkpoint.nextAction],
        remaining: [], blockers: [], nextAction: null, evidence: [] },
    }));
    assert.equal(registry.show('task-a').checkpoint.completed.at(-1), checkpoint.nextAction);
    assert.equal(completed.lastAgent, 'agent-b');
  } finally { reopened.close(); }
});

test('expired lease requires confirmed stop before takeover and retains its checkout reservation', t => {
  const { registry, spec, clock } = fixture(t);
  const first = registry.claim('task-a', claim(registry.create(spec('task-a'))));
  const competing = registry.create(spec('task-b'));
  clock.now += 61000;
  assert.equal(registry.doctor('task-a').stale, true);
  assert.throws(() => registry.claim('task-a', claim(first, 'agent-b')), /previous execution stopped/);
  assert.throws(() => registry.claim('task-b', claim(competing)), /Conflicting writer assignment/);
  assert.throws(() => registry.checkpoint('task-a', heldCheckpoint(first)), /lease/);
  assert.equal(registry.claim('task-a', claim(first, 'agent-b', { previousStopped: true })).attempt, 2);
});

test('independent processes preserve concurrent writes and reject duplicate claims and stale updates', { timeout: 90000 }, async t => {
  const { registry, spec, file } = fixture(t);
  const workers = [worker(file), worker(file)];
  try {
    await Promise.all(workers.map(child => child.ready));
    const shared = registry.create(spec('shared'));
    const contested = await Promise.all(workers.map((child, index) => child.request({
      operation: 'claim', updates: [{ id: 'shared', input: { ...claim(shared, 'worker-' + index), leaseMs: 60000 } }],
    })));
    assert.equal(contested.flatMap(reply => reply.results).filter(result => result.revision === 1).length, 1);
    assert.equal(contested.flatMap(reply => reply.results).filter(result => /revision changed/.test(result.error)).length, 1);
  } finally { await Promise.all(workers.map(child => child.stop())); }

  const active = Array.from({ length: 8 }, (_, index) => {
    const id = 'reader-' + index;
    return registry.claim(id, { ...claim(registry.create(spec(id, { paths: [] }))), leaseMs: 60000 });
  });
  const writers = [worker(file), worker(file)];
  try {
    await Promise.all(writers.map(child => child.ready));
    const replies = await Promise.all(writers.map((child, index) => child.request({
      operation: 'checkpoint', updates: [...active.slice(index * 4, index * 4 + 4), active[0]]
        .map(record => ({ id: record.spec.id, input: heldCheckpoint(record) })),
    })));
    const results = replies.flatMap(reply => reply.results);
    assert.equal(results.filter(result => result.revision === 2).length, active.length);
    assert.equal(results.filter(result => /revision changed/.test(result.error)).length, 2);
    assert.equal(registry.list().filter(record => record.status === 'blocked').length, active.length);
    assert.equal(registry.export().records.length, active.length + 1);
  } finally { await Promise.all(writers.map(child => child.stop())); }
});

test('hard termination after SQL update and before commit preserves the prior checkpoint', { timeout: 60000 }, async t => {
  const { registry, spec, file } = fixture(t);
  const claimed = registry.claim('kill-task', { ...claim(registry.create(spec('kill-task'))), leaseMs: 60000 });
  const prior = registry.checkpoint('kill-task', heldCheckpoint(claimed, { status: 'running', leaseMs: 60000 }));
  const child = worker(file);
  try {
    await child.ready;
    const staged = await child.request({
      operation: 'checkpoint', interrupt: true,
      updates: [{ id: 'kill-task', input: heldCheckpoint(prior, { checkpoint: { ...checkpoint, nextAction: 'Uncommitted replacement' } }) }],
    });
    assert.deepEqual(staged, { staged: true });
  } finally { await child.stop(); }
  const reopened = new TaskRegistry(file);
  try { assert.deepEqual(reopened.show('kill-task'), prior); } finally { reopened.close(); }
});

test('Git inconsistencies and missing worktrees are diagnosed without discarding files', t => {
  const { registry, spec, dir, repo, baseline } = fixture(t);
  const linked = path.join(dir, 'linked checkout');
  git(repo, 'worktree', 'add', '-b', 'worker', linked, baseline);
  assert.throws(() => registry.create(spec('bad', { baseline: 'abbrev' })), /full lowercase SHA/);
  assert.throws(() => registry.create(spec('bad', { baseline: 'a'.repeat(40) })), /Baseline SHA is missing/);
  const record = registry.claim('linked', claim(registry.create(spec('linked', { branch: 'refs/heads/worker', worktree: linked }))));
  const dirty = path.join(linked, 'preserve.txt');
  fs.writeFileSync(dirty, 'uncommitted');
  assert.throws(() => registry.checkpoint('linked', heldCheckpoint(record, { candidate: 'b'.repeat(40) })), /Candidate SHA is missing/);
  const moved = linked + '-relocated';
  fs.renameSync(linked, moved);
  assert.match(registry.doctor('linked').error, /Missing or non-local worktree/);
  assert.equal(registry.checkpoint('linked', heldCheckpoint(record)).status, 'blocked');
  assert.equal(fs.readFileSync(path.join(moved, 'preserve.txt'), 'utf8'), 'uncommitted');
});

test('task dependencies, exact verification evidence and integration approval are checked', t => {
  const { registry, spec, repo, baseline } = fixture(t);
  assert.throws(() => registry.create(spec('unknown', { dependencies: ['missing'] })), /Unknown task ID/);
  const first = registry.create(spec('first'));
  assert.throws(() => registry.create(spec('first')), /Duplicate task ID/);
  git(repo, 'switch', '-c', 'candidate');
  const actual = registry.create(spec('actual', { branch: 'refs/heads/candidate' }));
  const dep = registry.create(spec('dependent', { dependencies: ['actual'], branch: 'refs/heads/candidate' }));
  assert.throws(() => registry.claim('dependent', claim(dep)), /not verified/);
  const active = registry.claim('actual', claim(actual));
  git(repo, 'commit', '--allow-empty', '-m', 'Candidate');
  const candidate = git(repo, 'rev-parse', 'HEAD');
  const evidence = { check: 'unit', commit: candidate, exitCode: 0, artifact: 'checks/unit.txt', sha256: digest('pass') };
  const cp = { completed: ['Done'], remaining: [], blockers: [], nextAction: null, evidence: [evidence] };
  assert.throws(() => registry.checkpoint('actual', heldCheckpoint(active, {
    status: 'ready-for-review', candidate, checkpoint: { ...cp, evidence: [{ ...evidence, commit: baseline }] },
  })), /current candidate/);
  const proposed = registry.checkpoint('actual', heldCheckpoint(active, { status: 'ready-for-review', candidate, checkpoint: cp }));
  assert.throws(() => registry.verify('actual', { revision: proposed.revision, coordinator: 'someone', candidate }), /coordinator/);
  const verified = registry.verify('actual', { revision: proposed.revision, coordinator: 'lead', candidate });
  const input = { revision: verified.revision, coordinator: 'lead', owner: 'owner', candidate,
    targetRef: 'refs/heads/main', targetSha: baseline, decision: 'owner-decision-1' };
  assert.throws(() => registry.approve('actual', { ...input, targetSha: candidate }), /target drifted/);
  assert.equal(registry.approve('actual', input).approval.candidate, candidate);
  git(repo, 'branch', '-f', 'main', candidate);
  assert.match(registry.doctor('actual').error, /target drifted/);
  assert.equal(registry.claim('dependent', claim(dep)).status, 'running');
  assert.equal(registry.show('first').status, first.status);
});

test('validated backup restoration is atomic and rejects bad records and sensitive input', t => {
  const { registry, spec, file, dir } = fixture(t);
  assert.throws(() => registry.create(spec('secret', { objective: 'token=do-not-store' })), /sensitive/);
  assert.throws(() => registry.create(spec('chat', { transcript: 'raw conversation' })), /fields/);
  const active = registry.claim('resume', claim(registry.create(spec('resume'))));
  registry.checkpoint('resume', heldCheckpoint(active));
  const backup = JSON.parse(JSON.stringify(registry.export()));
  const restored = new TaskRegistry(path.join(dir, 'copy.sqlite'), { initialize: true });
  try {
    assert.throws(() => restored.restore({ ...backup, integrity: 'broken' }), /integrity/);
    const payload = { format: backup.format, records: [...backup.records, backup.records[0]] };
    assert.throws(() => restored.restore({ ...payload, integrity: digest(JSON.stringify(payload)) }), /Duplicate task ID/);
    assert.deepEqual(restored.list(), []);
    assert.deepEqual(restored.restore(backup), { restored: 1 });
    assert.deepEqual(restored.export(), backup);
    assert.throws(() => restored.restore(backup), /empty/);
  } finally { restored.close(); }
  const tamper = new DatabaseSync(file);
  try { tamper.prepare("UPDATE tasks SET body = json_set(body, '$.revision', 200)").run(); } finally { tamper.close(); }
  assert.throws(() => registry.show('resume'), /corrupt/);
  assert.throws(() => registry.export(), /corrupt/);
});

test('management CLI records and restores through normal entry points', t => {
  const { file, dir, spec } = fixture(t);
  const cmd = fileURLToPath(new URL('../scripts/task-state.mjs', import.meta.url));
  const copy = path.join(dir, 'cli.sqlite');
  const input = path.join(dir, 'input.json');
  fs.writeFileSync(input, JSON.stringify(spec('cli')));
  const run = (...args) => {
    const result = spawnSync(process.execPath, [cmd, ...args], { encoding: 'utf8', windowsHide: true });
    assert.equal(result.status, 0, result.stderr);
    return JSON.parse(result.stdout);
  };
  assert.equal(run('create', file, input).spec.id, 'cli');
  assert.equal(run('show', file, 'cli').revision, 0);
  const backup = run('export', file);
  fs.writeFileSync(input, JSON.stringify(backup));
  assert.equal(run('init', copy).initialized, true);
  assert.equal(run('restore', copy, input).restored, 1);
  assert.deepEqual(run('export', copy), backup);
});
