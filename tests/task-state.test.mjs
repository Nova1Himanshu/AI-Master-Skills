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
import { withContentionRetry } from '../scripts/task-scheduling.mjs';
import { resumeHandover } from '../scripts/specialists.mjs';
import { linkDirectory } from './support/directory-link.mjs';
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
    const payload = { format: backup.format, records: [...backup.records, backup.records[0]], agents: backup.agents };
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

  fs.writeFileSync(input, JSON.stringify(claim(backup.records[0])));
  const active = run('claim', file, 'cli', input);
  fs.writeFileSync(input, JSON.stringify(heldCheckpoint(active)));
  const blocked = run('checkpoint', file, 'cli', input);
  fs.writeFileSync(input, JSON.stringify(correction(blocked, { disposition: 'release' })));
  const released = run('return', file, 'cli', input);
  assert.equal(released.status, 'released');
  assert.deepEqual(released.reviewHistory[0].checkpoint, blocked.checkpoint);
});

function propose(registry, active, candidate, evidenceCommit = candidate) {
  return registry.checkpoint(active.spec.id, heldCheckpoint(active, {
    status: 'ready-for-review', candidate,
    checkpoint: { completed: ['Implemented'], remaining: [], blockers: [], nextAction: null,
      evidence: [{ check: 'unit', commit: evidenceCommit, exitCode: 0, artifact: 'checks/unit.txt', sha256: digest('pass') }] },
  }));
}

const verification = record => ({ revision: record.revision, coordinator: 'lead', candidate: record.candidate });
const correction = (record, fields = {}) => ({
  revision: record.revision, coordinator: 'lead', disposition: 'retain', previousStopped: true,
  reason: 'Correct the checkout and review findings', nextAction: 'Run fresh verification', ...fields,
});

test('coordinator returns a drifted review and a compatible replacement completes fresh review', async t => {
  const { registry, spec, repo, baseline, file } = fixture(t);
  const proposed = propose(registry, registry.claim('first', claim(registry.create(spec('first')))), baseline);
  const alternative = registry.create(spec('alternative'));
  assert.throws(() => registry.returnForCorrection('first', correction(proposed, { coordinator: 'other' })), /coordinator/);
  assert.throws(() => registry.returnForCorrection('first', correction(proposed, { revision: 0 })), /revision changed/);
  assert.throws(() => registry.returnForCorrection('first', correction(proposed, { previousStopped: false })), /stopped/);

  git(repo, 'commit', '--allow-empty', '-m', 'Checkout drift');
  assert.match(registry.doctor('first').error, /drifted/);
  assert.throws(() => registry.verify('first', verification(proposed)), /clean checkout/);
  const changed = path.join(repo, 'uncommitted.txt');
  fs.writeFileSync(changed, 'preserved source');
  const returned = registry.returnForCorrection('first', correction(proposed));
  assert.equal(returned.status, 'blocked');
  assert.equal(returned.candidate, null);
  assert.deepEqual(returned.checkpoint.completed, proposed.checkpoint.completed);
  assert.deepEqual(returned.checkpoint.evidence, []);
  assert.deepEqual(returned.reviewHistory[0].checkpoint, proposed.checkpoint);
  assert.equal(returned.reviewHistory[0].lastAgent, proposed.lastAgent);
  assert.throws(() => registry.claim('alternative', claim(alternative)), /Conflicting writer assignment/);

  const resumed = registry.claim('first', claim(returned, 'agent-b'));
  assert.equal(resumed.attempt, proposed.attempt + 1);
  const handover = await resumeHandover(file, 'first');
  assert.equal(handover.agent, 'agent-b');
  assert.deepEqual(handover.checkpoint, returned.checkpoint);
  assert.deepEqual(handover.reviewHistory, returned.reviewHistory);
  assert.throws(() => registry.checkpoint('first', heldCheckpoint(proposed, { revision: resumed.revision })), /lease/);
  assert.equal(fs.readFileSync(changed, 'utf8'), 'preserved source');
  git(repo, 'add', 'uncommitted.txt');
  git(repo, 'commit', '-m', 'Correction');
  const corrected = git(repo, 'rev-parse', 'HEAD');
  assert.throws(() => propose(registry, resumed, corrected, baseline), /current candidate/);
  const submitted = propose(registry, resumed, corrected);
  assert.throws(() => registry.verify('first', { ...verification(submitted), candidate: baseline }), /exact review candidate/);
  const verified = registry.verify('first', verification(submitted));
  assert.equal(verified.status, 'verified');
  assert.equal(verified.candidate, corrected);
  assert.deepEqual(verified.reviewHistory, returned.reviewHistory);
});

test('return retires old approval and safely releases a writer reservation', t => {
  const { registry, spec, repo, baseline, dir } = fixture(t);
  git(repo, 'branch', 'target');
  const proposed = propose(registry, registry.claim('first', claim(registry.create(spec('first')))), baseline);
  const verified = registry.verify('first', verification(proposed));
  const approval = { ...verification(verified), owner: 'owner', targetRef: 'refs/heads/target', targetSha: baseline, decision: 'original' };
  const changed = path.join(repo, 'keep.txt');
  fs.writeFileSync(changed, 'keep me');
  assert.throws(() => registry.approve('first', approval), /clean checkout/);
  fs.unlinkSync(changed);
  const approved = registry.approve('first', approval);
  fs.writeFileSync(changed, 'keep me');
  const returned = registry.returnForCorrection('first', correction(approved));
  assert.equal(returned.approval, null);
  assert.deepEqual(returned.reviewHistory[0].approval, approved.approval);
  assert.equal(returned.reviewHistory[0].candidate, baseline);
  const next = registry.create(spec('next'));
  assert.throws(() => registry.claim('next', claim(next)), /Conflicting writer assignment/);
  const released = registry.returnForCorrection('first', correction(returned, { disposition: 'release' }));
  assert.equal(released.status, 'released');
  assert.equal(released.approval, null);
  assert.throws(() => registry.approve('first', { ...approval, revision: released.revision }), /exact verified candidate/);
  assert.throws(() => registry.claim('first', claim(released)), /finalized/);
  assert.equal(registry.claim('next', claim(next, 'agent-b')).lastAgent, 'agent-b');
  assert.equal(fs.readFileSync(changed, 'utf8'), 'keep me');
  const copy = new TaskRegistry(path.join(dir, 'released-backup.sqlite'), { initialize: true });
  try {
    const backup = registry.export();
    copy.restore(backup);
    assert.deepEqual(copy.export(), backup);
  } finally { copy.close(); }
});

function seal(records, format = 'ams-task-state/v3') {
  const payload = { format, records };
  return { ...payload, integrity: digest(JSON.stringify(payload)) };
}

test('restore and claim use canonical Git identities and reject alias reservation conflicts atomically', t => {
  const { registry, spec, repo, dir } = fixture(t);
  const alias = path.join(dir, 'checkout alias');
  linkDirectory(repo, alias);
  const original = registry.create(spec('original', { repository: alias, worktree: alias }));
  assert.equal(original.spec.worktree, fs.realpathSync.native(repo));
  const first = registry.checkpoint('original', heldCheckpoint(registry.claim('original', claim(original))));
  const duplicate = { ...first, spec: { ...first.spec, id: 'alias', repository: alias, worktree: alias } };
  const copy = new TaskRegistry(path.join(dir, 'aliased-backup.sqlite'), { initialize: true });
  try {
    assert.throws(() => copy.restore(seal([first, duplicate])), /Conflicting writer assignment/);
    assert.throws(() => copy.restore(seal([first, { ...duplicate, spec: { ...duplicate.spec, worktree: alias + '-missing' } }])), /Conflicting writer assignment/);
    const { reviewHistory, writer: _writer, ...legacy } = duplicate;
    const { reviewHistory: _history, writer: _originalWriter, ...legacyFirst } = first;
    const staleAlias = { ...legacy, spec: { ...legacy.spec, worktree: alias + '-missing' } };
    assert.throws(() => copy.restore(seal([legacyFirst, staleAlias], 'ams-task-state/v1')), /Conflicting writer assignment/);
    assert.deepEqual(copy.list(), []);
    copy.restore(seal([legacy], 'ams-task-state/v1'));
    const restored = copy.show('alias');
    assert.equal(restored.spec.worktree, first.spec.worktree);
    assert.equal(restored.spec.repository, first.spec.repository);
    assert.deepEqual(restored.reviewHistory, []);
    assert.throws(() => copy.claim('alias', claim(restored)), /no local identity/);
    const moved = path.join(dir, 'moved checkout');
    fs.renameSync(repo, moved);
    linkDirectory(moved, repo);
    assert.throws(() => copy.claim('alias', claim(restored, 'agent-b')), /no local identity/);
    assert.deepEqual(copy.show('alias'), restored);
  } finally { copy.close(); }
});

test('opening and writing fail closed when essential schema objects are missing or changed', t => {
  const { registry, spec, dir } = fixture(t);
  registry.create(spec('queued'));
  for (const [name, ddl] of [
    ['missing', 'DROP INDEX writer_worktree'],
    ['capacity', 'DROP INDEX charged_tasks'],
    ['changed', 'DROP INDEX writer_branch; CREATE INDEX writer_branch ON tasks(task_id)'],
    ['table', 'ALTER TABLE tasks ADD COLUMN unvalidated TEXT'],
    ['version', 'PRAGMA user_version=1'],
  ]) {
    const file = path.join(dir, name + '.sqlite');
    const opened = new TaskRegistry(file, { initialize: true });
    try {
      const raw = new DatabaseSync(file);
      try { raw.exec(ddl); } finally { raw.close(); }
      const error = name === 'version' ? /schema v5 required/ : /schema is damaged or incompatible/;
      assert.throws(() => new TaskRegistry(file), error);
      if (name !== 'version') assert.throws(() => opened.create(spec('blocked-by-schema')), error);
      assert.deepEqual(opened.list(), []);
    } finally { opened.close(); }
  }
});

test('a relocated primary checkout remains reserved until the original writer is released', async t => {
  const { registry, spec, repo, dir, clock, file } = fixture(t);
  const previous = worker(file);
  t.after(() => previous.stop());
  await previous.ready;
  const first = registry.claim('first', claim(registry.create(spec('first')), 'previous-worker'));
  fs.writeFileSync(path.join(repo, 'preserve.txt'), 'uncommitted');
  const moved = path.join(dir, 'moved primary');
  fs.renameSync(repo, moved);
  const next = registry.create(spec('next', { repository: moved, worktree: moved }));
  assert.match(registry.doctor('first').error, /Missing or non-local/);
  assert.throws(() => registry.claim('next', claim(next)), /Unresolved writer reservation: first/);
  git(moved, 'clone', '--no-local', moved, repo);
  assert.match(registry.doctor('first').error, /local directory identity changed/);
  assert.throws(() => registry.claim('next', claim(next)), /Unresolved writer reservation: first/);
  assert.throws(() => registry.returnForCorrection('first', correction(first, { disposition: 'release' })), /expired/);
  await previous.stop();
  clock.now += 61000;
  assert.throws(() => registry.returnForCorrection('first', correction(first, {
    disposition: 'release', previousStopped: false,
  })), /stopped/);
  const released = registry.returnForCorrection('first', correction(first, { disposition: 'release' }));
  assert.equal(released.reviewHistory[0].lastAgent, first.lastAgent);
  assert.equal(registry.claim('next', claim(next, 'agent-b')).status, 'running');
  assert.equal(fs.readFileSync(path.join(moved, 'preserve.txt'), 'utf8'), 'uncommitted');
});


function moveContents(source, destination, exclude = []) {
  fs.mkdirSync(destination, { recursive: true });
  for (const name of fs.readdirSync(source)) {
    if (!exclude.includes(name)) fs.renameSync(path.join(source, name), path.join(destination, name));
  }
}

const brokenBindings = [
  ['checkout relocated', ({ repo }) => {
    const moved = repo + '-moved';
    fs.renameSync(repo, moved);
    return { worktree: moved, repository: moved };
  }],
  ['Git common directory relocated', ({ repo, dir }) => {
    const repository = path.join(dir, 'relocated metadata');
    fs.renameSync(path.join(repo, '.git'), repository);
    fs.writeFileSync(path.join(repo, '.git'), 'gitdir: ' + repository + '\n');
    return { worktree: repo, repository, samePhysicalDirectories: true };
  }],
  ['both original directory shells survive', ({ repo }) => {
    const worktree = repo + '-moved';
    const oldCommon = path.join(repo, '.git');
    const before = [repo, oldCommon].map(location => fs.statSync(location, { bigint: true }).ino);
    moveContents(repo, worktree, ['.git']);
    moveContents(oldCommon, path.join(worktree, '.git'));
    assert.deepEqual([repo, oldCommon].map(location => fs.statSync(location, { bigint: true }).ino), before);
    return { worktree, repository: worktree };
  }],
  ['original directory replaced by a clone', ({ repo }) => {
    const moved = repo + '-moved';
    fs.renameSync(repo, moved);
    git(moved, 'clone', '--no-local', moved, repo);
    return { worktree: moved, repository: moved };
  }],
  ['old path redirected through a directory link', ({ repo }) => {
    const moved = repo + '-moved';
    fs.renameSync(repo, moved);
    linkDirectory(moved, repo);
    return { worktree: repo, repository: repo };
  }],
  ['missing Git objects directory', ({ repo, dir }) => {
    const contender = path.join(dir, 'separate checkout');
    git(repo, 'clone', '--no-local', repo, contender);
    fs.renameSync(path.join(repo, '.git', 'objects'), path.join(dir, 'saved objects'));
    return { worktree: contender, repository: contender, source: repo };
  }],
  ['invalid Git HEAD', ({ repo, dir }) => {
    const contender = path.join(dir, 'separate checkout');
    git(repo, 'clone', '--no-local', repo, contender);
    fs.writeFileSync(path.join(repo, '.git', 'HEAD'), 'invalid\n');
    return { worktree: contender, repository: contender, source: repo };
  }],
  ['valid Git branch changed in place', ({ repo }) => {
    git(repo, 'switch', '-c', 'different');
    return { worktree: repo, repository: repo, branch: 'refs/heads/different' };
  }],
];

for (const [scenario, breakBinding] of brokenBindings) {
  test('writer reservation invariant: ' + scenario, t => {
    const f = fixture(t);
    const { registry, spec, dir, repo, clock } = f;
    const first = registry.claim('original', claim(registry.create(spec('original'))));
    const assigned = registry.checkpoint('original', heldCheckpoint(first, { status: 'running', leaseMs: 60000 }));
    fs.writeFileSync(path.join(repo, 'preserve.txt'), 'uncommitted work');
    const before = registry.export();
    const { worktree, repository, branch = assigned.spec.branch, source = worktree, samePhysicalDirectories } = breakBinding(f);
    const successor = registry.create(spec('successor', { worktree, repository, branch }));
    assert.throws(() => registry.claim('successor', claim(successor)), /Unresolved writer reservation: original/);
    assert.match(registry.doctor('original').error, /Unresolved writer reservation: original/);
    assert.deepEqual(registry.show('successor'), successor);
    clock.now += 61000;
    assert.equal(registry.doctor('original').stale, true);
    assert.throws(() => registry.claim('original', claim(assigned, 'agent-b')), /previous execution stopped/);
    assert.throws(() => registry.claim('original', claim(assigned, 'agent-b', { previousStopped: true })),
      /Unresolved writer reservation: original/);

    const copy = new TaskRegistry(path.join(dir, 'restored.sqlite'), { initialize: true, clock: () => clock.now });
    try {
      copy.restore(scenario === 'checkout relocated' ? before : registry.export());
      const queued = scenario === 'checkout relocated' ? copy.create(successor.spec) : copy.show('successor');
      assert.deepEqual(copy.show('original'), assigned);
      assert.match(copy.doctor('original').error, /Unresolved writer reservation: original/);
      assert.throws(() => copy.claim('successor', claim(queued)), /Unresolved writer reservation: original/);
      const retained = copy.returnForCorrection('original', correction(assigned, { disposition: 'retain' }));
      assert.deepEqual(retained.writer, assigned.writer);
      assert.throws(() => copy.claim('successor', claim(queued)), /Unresolved writer reservation: original/);
      const released = copy.returnForCorrection('original', correction(retained, { disposition: 'release' }));
      assert.deepEqual(released.reviewHistory[0].checkpoint, assigned.checkpoint);
      const running = copy.claim('successor', claim(queued, 'agent-b'));
      assert.equal(running.status, 'running');
      if (samePhysicalDirectories) assert.deepEqual(running.writer, assigned.writer);
    } finally { copy.close(); }
    assert.equal(fs.readFileSync(path.join(source, 'preserve.txt'), 'utf8'), 'uncommitted work');
    if (scenario === 'checkout relocated') {
      fs.renameSync(worktree, repo);
      assert.equal(registry.doctor('original').error, undefined);
      const resumed = registry.claim('original', claim(assigned, 'agent-b', { previousStopped: true }));
      assert.deepEqual(resumed.writer, assigned.writer);
      assert.deepEqual(resumed.checkpoint, assigned.checkpoint);
    }
  });
}

for (const [operation, changed] of [['claim', 'proposed checkout'], ['claim', 'existing reservation'], ['return', 'proposed checkout']]) {
  test('writer reservation invariant: ' + changed + ' changes after staging a ' + operation, t => {
    const { registry, repo, spec, dir, baseline } = fixture(t);
    const worktree = path.join(dir, 'independent checkout');
    git(repo, 'clone', '--no-local', repo, worktree);
    const original = registry.claim('original', claim(registry.create(spec('original'))));
    const queued = registry.create(spec('successor', { repository: worktree, worktree }));
    const successor = operation === 'claim' ? queued : registry.verify('successor', verification(propose(
      registry, registry.claim('successor', claim(queued)), baseline)));
    const staged = operation === 'claim' ? 'running' : 'blocked';
    const grant = operation === 'claim' ? () => registry.claim('successor', claim(successor))
      : () => registry.returnForCorrection('successor', correction(successor));
    const changedPath = changed === 'proposed checkout' ? worktree : repo;
    const moved = changedPath + '-moved';
    fs.writeFileSync(path.join(changedPath, 'preserve.txt'), 'uncommitted work');
    const save = registry.save.bind(registry);
    registry.save = (record, insert) => {
      const result = save(record, insert);
      if (record.spec.id === 'successor' && record.status === staged) {
        moveContents(changedPath, moved, ['.git']);
        moveContents(path.join(changedPath, '.git'), path.join(moved, '.git'));
      }
      return result;
    };
    const affected = changed === 'proposed checkout' ? 'successor' : 'original';
    assert.throws(grant, new RegExp('Unresolved writer reservation: ' + affected));
    assert.deepEqual(registry.show('successor'), successor);
    assert.deepEqual(registry.show('original'), original);
    assert.equal(fs.readFileSync(path.join(moved, 'preserve.txt'), 'utf8'), 'uncommitted work');
  });
}

test('legacy v2 exports keep checkpoints and require reconciliation of writer reservations', t => {
  const { registry, spec, dir } = fixture(t);
  const active = registry.claim('original', claim(registry.create(spec('original'))));
  const { writer: _writer, ...paused } = registry.checkpoint('original', heldCheckpoint(active));
  const copy = new TaskRegistry(path.join(dir, 'old-v2.sqlite'), { initialize: true });
  try {
    copy.restore(seal([paused], 'ams-task-state/v2'));
    const restored = copy.show('original');
    assert.deepEqual(restored, { ...paused, writer: null });
    assert.throws(() => copy.claim('original', claim(restored)), /no local identity/);
    const released = copy.returnForCorrection('original', correction(restored, { disposition: 'release' }));
    assert.deepEqual(released.reviewHistory[0].checkpoint, paused.checkpoint);
  } finally { copy.close(); }
});

test('independent clones share a commit and remote while linked worktree aliases share a reservation', t => {
  const { registry, spec, repo, dir } = fixture(t);
  const clone = path.join(dir, 'independent clone');
  git(repo, 'clone', '--no-local', repo, clone);
  git(repo, 'remote', 'add', 'origin', repo);
  assert.equal(git(repo, 'rev-parse', 'HEAD'), git(clone, 'rev-parse', 'HEAD'));
  assert.equal(git(repo, 'remote', 'get-url', 'origin'), git(clone, 'remote', 'get-url', 'origin'));
  registry.claim('primary', claim(registry.create(spec('primary'))));
  registry.claim('clone', claim(registry.create(spec('clone', { repository: clone, worktree: clone }))));

  const linked = path.join(dir, 'linked');
  const alias = linked + '-alias';
  git(repo, 'worktree', 'add', '-b', 'linked', linked);
  linkDirectory(linked, alias);
  const fields = { branch: 'refs/heads/linked', worktree: alias };
  const assigned = registry.claim('linked', claim(registry.create(spec('linked', fields))));
  assert.equal(assigned.writer.repository, registry.show('primary').writer.repository);
  assert.notEqual(assigned.writer.worktree, registry.show('primary').writer.worktree);
  const duplicate = registry.create(spec('duplicate', { ...fields, worktree: linked }));
  assert.throws(() => registry.claim('duplicate', claim(duplicate)), /Conflicting writer assignment/);

  const moved = linked + '-moved';
  git(repo, 'worktree', 'move', linked, moved);
  const next = registry.create(spec('moved-linked', { ...fields, worktree: moved }));
  assert.throws(() => registry.claim('moved-linked', claim(next)), /Unresolved writer reservation: linked/);
});

test('concurrent claims cannot get ahead of reconciliation or share its released reservation', { timeout: 90000 }, async t => {
  const { registry, spec, repo, file } = fixture(t);
  const assigned = registry.claim('original', claim(registry.create(spec('original'))));
  const paused = registry.checkpoint('original', heldCheckpoint(assigned));
  const moved = repo + '-moved';
  fs.renameSync(repo, moved);
  const fields = { repository: moved, worktree: moved };
  const contenders = ['first', 'second'].map(id => registry.create(spec(id, fields)));
  const input = correction(paused, { disposition: 'release' });
  const interrupted = worker(file);
  try {
    await interrupted.ready;
    assert.deepEqual(await interrupted.request({
      operation: 'returnForCorrection', interrupt: true, updates: [{ id: 'original', input }],
    }), { staged: true });
  } finally { await interrupted.stop(); }
  assert.deepEqual(registry.show('original'), paused);
  assert.throws(() => registry.claim('first', claim(contenders[0])), /Unresolved writer reservation: original/);
  const workers = [worker(file), worker(file), worker(file)];
  try {
    await Promise.all(workers.map(child => child.ready));
    const [release, ...claims] = await Promise.all([
      workers[0].request({ operation: 'returnForCorrection', updates: [{ id: 'original', input }] }),
      ...contenders.map((entry, index) => workers[index + 1].request({
        operation: 'claim', updates: [{ id: entry.spec.id, input: claim(entry) }],
      })),
    ]);
    assert.equal(release.results[0].revision, paused.revision + 1);
    for (const { results: [result] } of claims) {
      if (result.error) assert.match(result.error, /Unresolved writer reservation: original|Conflicting writer assignment/);
    }
    const winners = contenders.filter(entry => registry.show(entry.spec.id).status === 'running');
    assert.ok(winners.length <= 1);
    const winner = winners[0] ?? registry.claim('first', claim(contenders[0]));
    const other = contenders.find(entry => entry.spec.id !== winner.spec.id);
    assert.throws(() => registry.claim(other.spec.id, claim(other)), /Conflicting writer assignment/);
  } finally { await Promise.all(workers.map(child => child.stop())); }
});

const scheduled = (spec, id, overrides = {}) => spec(id, {
  scheduling: { class: 'routine', permissions: [] }, ...overrides,
});
const assignment = (record, overrides = {}) => ({
  revision: record.revision, coordinator: 'lead', leaseMs: 60000, previousStopped: false, ...overrides,
});
const stop = (record, overrides = {}) => ({
  revision: record.revision, coordinator: 'lead', attempt: record.attempt,
  executionId: record.executions.at(-1).id, previousStopped: true, ...overrides,
});
const availableAgent = (id, overrides = {}) => ({
  id, revision: null, host: 'codex', kind: 'agent', trusted: false, capabilities: ['node-test'],
  permissions: ['read', 'write'], verification: { passed: 0, failed: 0, reference: null },
  limitations: [], status: 'available', quota: null, cost: 'low', slots: 1, ...overrides,
});
const usage = {
  inputTokens: { source: 'measured', value: 120 }, outputTokens: { source: 'estimated', value: 30 },
  childInputTokens: { source: 'measured', value: 12 }, executionMs: { source: 'measured', value: 35 },
  retries: { source: 'measured', value: 2 }, humanInterventions: { source: 'measured', value: 1 },
};
const report = (failure = null, values = {}) => ({ failure, usage: values });
const readyForReview = (registry, record) => {
  const candidate = record.spec.baseline;
  return registry.checkpoint(record.spec.id, heldCheckpoint(record, {
    status: 'ready-for-review', candidate,
    checkpoint: { completed: ['Fixture verified'], remaining: [], blockers: [], nextAction: null,
      evidence: [{ check: 'fixture', commit: candidate, exitCode: 0, artifact: 'fixture.log', sha256: digest('fixture') }] },
  }));
};
const oneSlot = { limits: { running: 1, writers: 4 } };

test('quota interruption persists accounting and permits a compatible handoff without releasing the writer', async t => {
  const { registry, spec, file, repo, dir } = fixture(t);
  const original = registry.putAgent(availableAgent('agent-a'));
  const queued = registry.create(scheduled(spec, 'scheduled'));
  assert.throws(() => registry.claim(queued.spec.id, claim(queued)), /resource-aware schedule/);
  assert.throws(() => registry.schedule(queued.spec.id, assignment(queued, { coordinator: 'other' })), /coordinator/);
  const { record: first, decision } = registry.schedule(queued.spec.id, assignment(queued));
  assert.equal(decision.quota, null);
  fs.writeFileSync(path.join(repo, 'uncommitted.txt'), 'preserve');
  assert.throws(() => registry.checkpoint(first.spec.id, heldCheckpoint(first)), /failure classification/);
  const paused = registry.checkpoint(first.spec.id, heldCheckpoint(first, { report: report('quota-exhausted', usage) }));
  const exhausted = registry.agents()[0];
  assert.equal(exhausted.status, 'quota-exhausted');
  assert.equal(exhausted.quota, null);
  assert.throws(() => registry.putAgent(original), /Agent revision changed/);

  const newTask = registry.create(scheduled(spec, 'fresh', { paths: [] }));
  assert.throws(() => registry.schedule(newTask.spec.id, assignment(newTask)), /No agent/);
  registry.putAgent(availableAgent('agent-b'));
  const handover = await resumeHandover(file, first.spec.id);
  assert.ok(JSON.stringify(handover).includes(checkpoint.nextAction));
  assert.throws(() => registry.schedule(first.spec.id, assignment(paused)), /previous execution stopped/);
  assert.throws(() => registry.schedule(first.spec.id, assignment(paused, { previousStopped: true })), /previous execution stopped/);
  const stopped = registry.confirmStop(first.spec.id, stop(paused));
  const { record: resumed } = registry.schedule(first.spec.id, assignment(stopped, { previousStopped: true }));
  assert.equal(resumed.lastAgent, 'agent-b');
  assert.deepEqual(resumed.checkpoint, checkpoint);
  assert.deepEqual(resumed.executions[0], {
    id: first.executions[0].id, agent: 'agent-a', route: 'routine', failure: 'quota-exhausted', usage,
    storageRetries: 0, state: 'stopped',
  });
  assert.equal(fs.readFileSync(path.join(repo, 'uncommitted.txt'), 'utf8'), 'preserve');
  assert.throws(() => registry.checkpoint(first.spec.id, heldCheckpoint(first, {
    revision: resumed.revision, report: report('interrupted'),
  })), /lease/);

  registry.putAgent({ ...exhausted, status: 'available' });
  assert.equal(registry.schedule(newTask.spec.id, assignment(newTask)).decision.agent, 'agent-a');
  const copy = new TaskRegistry(path.join(dir, 'schedule-copy.sqlite'), { initialize: true });
  try {
    const backup = registry.export();
    const payload = { format: backup.format, records: backup.records, agents: [] };
    assert.throws(() => copy.restore({ ...payload, integrity: digest(JSON.stringify(payload)) }), /unknown agent/);
    copy.restore(backup);
    assert.deepEqual(copy.export(), backup);
  } finally { copy.close(); }
});

test('provider, capability, permission and dependency gates hold before ownership, and repeated failures escalate', t => {
  const { registry, spec } = fixture(t);
  const worker = registry.putAgent(availableAgent('helper'));
  assert.throws(() => registry.putAgent(availableAgent('held', { host: 'opencode' })), /Unsupported scheduling host/);
  const lead = registry.putAgent(availableAgent('lead-agent', {
    kind: 'codex', trusted: true, permissions: ['read'],
    verification: { passed: 2, failed: 0, reference: 'simulated-evidence' },
  }));
  const critical = registry.create(scheduled(spec, 'security', { scheduling: { class: 'security', permissions: [] } }));
  assert.throws(() => registry.schedule(critical.spec.id, assignment(critical)), /No agent/);
  registry.putAgent({ ...lead, permissions: ['read', 'write'] });
  const criticalRun = registry.schedule(critical.spec.id, assignment(critical));
  assert.equal(criticalRun.decision.route, 'critical-codex');

  const dependent = registry.create(scheduled(spec, 'dependent', { dependencies: ['security'], paths: [] }));
  assert.throws(() => registry.schedule(dependent.spec.id, assignment(dependent)), /dependency/);
  let record = registry.create(scheduled(spec, 'recover', { paths: [] }));
  record = registry.schedule(record.spec.id, assignment(record, { previousStopped: record.status === 'blocked' })).record;
  record = registry.checkpoint(record.spec.id, heldCheckpoint(record, { report: report('provider-unavailable') }));
  assert.equal(registry.agents().find(agent => agent.id === 'helper').status, 'unavailable');
  record = registry.confirmStop(record.spec.id, stop(record));
  assert.throws(() => registry.schedule(record.spec.id, assignment(record, { previousStopped: record.status === 'blocked' })), /No agent/);
  registry.putAgent({ ...worker, revision: worker.revision + 1, status: 'available' });
  for (let count = 0; count < 2; count++) {
    record = registry.schedule(record.spec.id, assignment(record, { previousStopped: record.status === 'blocked' })).record;
    assert.equal(record.lastAgent, 'helper');
    record = registry.checkpoint(record.spec.id, heldCheckpoint(record, { report: report('implementation-failure') }));
    record = registry.confirmStop(record.spec.id, stop(record));
  }
  assert.throws(() => registry.schedule(record.spec.id, assignment(record, { previousStopped: record.status === 'blocked' })), /No agent/);
  const candidate = critical.spec.baseline;
  const ready = readyForReview(registry, criticalRun.record);
  const stopped = registry.confirmStop(critical.spec.id, stop(ready));
  const verified = registry.verify(critical.spec.id, { revision: stopped.revision, coordinator: 'lead', candidate });
  const approval = { revision: verified.revision, coordinator: 'lead', owner: 'owner', candidate,
    targetRef: 'refs/heads/main', targetSha: candidate, decision: 'approved-fixture' };
  assert.throws(() => registry.approve(critical.spec.id, { ...approval, candidate: 'a'.repeat(40) }), /exact verified candidate/);
  assert.equal(registry.approve(critical.spec.id, approval).approval.candidate, candidate);
  assert.equal(registry.schedule(record.spec.id, assignment(record, { previousStopped: record.status === 'blocked' })).decision.route, 'escalated-codex');
  assert.equal(registry.schedule(dependent.spec.id, assignment(dependent)).decision.agent, 'helper');
});

test('expired scheduled writers remain reserved until the coordinator confirms stop', t => {
  const { registry, spec, clock } = fixture(t);
  registry.putAgent(availableAgent('agent-a'));
  registry.putAgent(availableAgent('agent-b'));
  const task = registry.create(scheduled(spec, 'writer'));
  const first = registry.schedule(task.spec.id, assignment(task)).record;
  const competing = registry.create(scheduled(spec, 'competing'));
  const reader = registry.create(scheduled(spec, 'reader', { paths: [] }));
  clock.now += 61000;
  assert.throws(() => registry.schedule(task.spec.id, assignment(first)), /previous execution stopped/);
  assert.throws(() => registry.schedule(competing.spec.id, assignment(competing)), /Conflicting writer assignment/);
  assert.throws(() => registry.schedule(competing.spec.id, assignment(competing, { limits: { running: 2, writers: 1 } })), /writer reservation limit/);
  assert.throws(() => registry.schedule(reader.spec.id, assignment(reader, { limits: { running: 1, writers: 4 } })), /running assignment limit/);
  assert.equal(registry.schedule(reader.spec.id, assignment(reader)).decision.agent, 'agent-b');
  const stopped = registry.confirmStop(task.spec.id, stop(first));
  const resumed = registry.schedule(task.spec.id, assignment(stopped, { previousStopped: true })).record;
  assert.equal(resumed.executions[0].failure, 'interrupted');
  assert.equal(resumed.executions[1].failure, null);
});

test('concurrent scheduling shares slot and revision checks and a terminated grant never survives', { timeout: 90000 }, async t => {
  const { registry, spec, file } = fixture(t);
  registry.putAgent(availableAgent('helper', { slots: 4 }));
  const tasks = ['a', 'b', 'c', 'd'].map(id => registry.create(scheduled(spec, id, { paths: [] })));
  async function race(entries, limits) {
    const processes = entries.map(() => worker(file));
    try {
      await Promise.all(processes.map(child => child.ready));
      const replies = await Promise.all(processes.map((child, index) => child.request({
        operation: 'schedule', updates: [{
          id: entries[index].spec.id, input: assignment(entries[index], limits ? { limits } : {}),
        }],
      })));
      return replies.flatMap(reply => reply.results);
    } finally { await Promise.all(processes.map(child => child.stop())); }
  }
  const results = await race(tasks.slice(0, 2), { running: 1, writers: 1 });
  assert.equal(results.filter(result => result.revision === 1).length, 1);
  assert.equal(results.filter(result => /running assignment limit/.test(result.error)).length, 1);

  const contested = await race([tasks[2], tasks[2]]);
  assert.equal(contested.filter(result => result.revision === 1).length, 1);
  assert.equal(contested.filter(result => /revision changed/.test(result.error)).length, 1);
  assert.equal(registry.show(tasks[2].spec.id).executions.length, 1);

  const contender = worker(file);
  try {
    await contender.ready;
    const id = tasks[3].spec.id;
    const pending = contender.request({
      operation: 'schedule', interrupt: true, updates: [{ id, input: assignment(tasks[3]) }],
    });
    assert.deepEqual(await pending, { staged: true });
    await contender.stop();
    assert.deepEqual(registry.show(id), tasks[3]);
    assert.equal(registry.schedule(id, assignment(tasks[3])).record.revision, 1);
    assert.throws(() => registry.schedule(id, assignment(tasks[3])), /revision changed/);
  } finally { await contender.stop(); }
});

test('a real busy BEGIN retries the same revision and accounts only successful retries', async t => {
  const { registry, spec, file } = fixture(t);
  registry.putAgent(availableAgent('tool', { host: 'local', kind: 'tool' }));
  const queued = registry.create(scheduled(spec, 'retry', { paths: [] }));
  const lock = new DatabaseSync(file);
  try {
    registry.db.exec('PRAGMA busy_timeout=0');
    lock.exec('BEGIN IMMEDIATE');
    const result = await withContentionRetry(retries => registry.schedule(queued.spec.id, assignment(queued), retries), {
      wait: async () => { lock.exec('ROLLBACK'); },
    });
    assert.equal(result.record.executions[0].storageRetries, 1);
    assert.throws(() => registry.schedule(queued.spec.id, assignment(queued)), /revision changed/);

    const input = heldCheckpoint(result.record, { report: report('interrupted', usage) });
    lock.exec('BEGIN IMMEDIATE');
    await assert.rejects(withContentionRetry(retries => registry.checkpoint(queued.spec.id, input, retries), {
      wait: async () => {
        lock.exec('ROLLBACK');
        registry.checkpoint(queued.spec.id, { ...input, status: 'running', leaseMs: 60000, report: report(null, usage) });
      },
    }), /revision changed/);
    const changed = registry.show(queued.spec.id);
    assert.equal(changed.revision, 2);
    assert.equal(changed.executions[0].storageRetries, 1);
    assert.throws(() => registry.checkpoint(queued.spec.id, { ...input, revision: 2,
      report: report('interrupted', { inputTokens: { source: 'measured', value: 119 } }),
    }), /cumulative/);
    assert.deepEqual(registry.show(queued.spec.id), changed);
  } finally { lock.close(); }
});

test('v3 backups retain the original local writer identity when restored to v5', t => {
  const { registry, spec, dir } = fixture(t);
  const task = registry.create(spec('v3-writer'));
  const active = registry.claim(task.spec.id, claim(task));
  const copy = new TaskRegistry(path.join(dir, 'legacy-v3.sqlite'), { initialize: true });
  try {
    assert.deepEqual(copy.restore(seal([active])), { restored: 1 });
    assert.deepEqual(copy.show(task.spec.id), active);
    assert.equal(copy.doctor(task.spec.id).error, undefined);
    assert.deepEqual(copy.agents(), []);
  } finally { copy.close(); }
});


test('scheduled execution lifecycle charges slots until attempt-bound stop', async t => {
  for (const scenario of ['stalled', 'quota-exhausted', 'provider-unavailable', 'lease expired', 'cancelled', 'review handoff']) {
    await t.test(scenario, async t => {
      const { registry, spec, clock, file, repo, dir } = fixture(t);
      registry.putAgent(availableAgent('worker'));
      const first = registry.create(scheduled(spec, 'original'));
      const next = registry.create(scheduled(spec, 'next', { paths: [] }));
      const competing = registry.create(spec('competing-writer'));
      const active = registry.schedule(first.spec.id, assignment(first)).record;
      const id = active.spec.id;
      let held = active;
      if (scenario === 'review handoff') held = readyForReview(registry, held);
      else if (scenario === 'lease expired') clock.now = held.leaseUntil;
      else if (scenario !== 'cancelled') {
        held = registry.checkpoint(id, heldCheckpoint(held, { report: report(scenario) }));
      }
      assert.deepEqual(registry.doctor(id).execution, { attempt: 1, id: active.executions[0].id, state: 'unresolved' });

      // Match a real cooperating executor that can remain alive after reporting a blocker.
      const executor = scenario === 'stalled' ? worker(file) : null;
      try {
        if (executor) await executor.ready;
        assert.throws(() => registry.schedule(next.spec.id, assignment(next, oneSlot)), /running assignment limit/);
        const unavailable = ['quota-exhausted', 'provider-unavailable'].includes(scenario);
        if (unavailable) {
          assert.equal(registry.agents()[0].status, scenario === 'quota-exhausted' ? scenario : 'unavailable');
          assert.throws(() => registry.schedule(next.spec.id, assignment(next)), /No agent/);
          registry.putAgent({ ...registry.agents()[0], status: 'available' });
        }
        // A refreshed availability report cannot spend the slot a second time.
        assert.throws(() => registry.schedule(next.spec.id, assignment(next)), /No agent/);
        assert.throws(() => registry.schedule(id, assignment(held, { previousStopped: true })), /previous execution stopped/);
        assert.throws(() => registry.claim(competing.spec.id, claim(competing)), /Conflicting writer/);
        assert.throws(() => registry.returnForCorrection(id, correction(held, { disposition: 'release' })),
          /expired assignment|previous execution stopped/);
        if (scenario === 'review handoff') {
          assert.throws(() => registry.verify(id, {
            revision: held.revision, coordinator: 'lead', candidate: held.candidate,
          }), /previous execution stopped/);
        } else {
          fs.writeFileSync(path.join(repo, 'uncommitted.txt'), 'preserve this');
        }
        assert.throws(() => registry.confirmStop(id, stop(held, { attempt: 0 })), /current execution attempt/);
        assert.throws(() => registry.confirmStop(id, stop(held, { coordinator: 'other' })), /coordinator/);
        assert.throws(() => registry.confirmStop(id, stop(held, { previousStopped: false })), /confirmation/);
        if (executor) await executor.stop();
        if (scenario === 'cancelled') {
          const requestFile = path.join(dir, 'stop.json');
          fs.writeFileSync(requestFile, JSON.stringify(stop(held, { failure: 'interrupted' })));
          const result = spawnSync(process.execPath, [
            fileURLToPath(new URL('../scripts/task-state.mjs', import.meta.url)), 'stop', file, id, requestFile,
          ], { encoding: 'utf8' });
          assert.equal(result.status, 0, result.stderr);
          assert.deepEqual(JSON.parse(result.stdout), registry.show(id));
        } else {
          registry.confirmStop(id, stop(held));
        }
        const stopped = registry.show(id);
        assert.equal(stopped.executions.at(-1).state, 'stopped');
        assert.deepEqual(stopped.writer, active.writer);
        assert.throws(() => registry.claim(competing.spec.id, claim(competing)), /Conflicting writer/);
        assert.throws(() => registry.confirmStop(id, stop(held)), /revision changed/);
        assert.throws(() => registry.confirmStop(id, stop(stopped)), /already confirmed stopped/);
        if (scenario === 'review handoff') {
          assert.deepEqual(stopped.checkpoint, held.checkpoint);
          const verified = registry.verify(id, { revision: stopped.revision, coordinator: 'lead', candidate: held.candidate });
          assert.equal(verified.writer, null);
        } else {
          assert.equal(fs.readFileSync(path.join(repo, 'uncommitted.txt'), 'utf8'), 'preserve this');
          assert.throws(() => registry.checkpoint(id, heldCheckpoint(active, {
            revision: stopped.revision, report: report('interrupted'),
          })), /lease is stale/);
          if (scenario === 'cancelled') {
            const released = registry.returnForCorrection(id, correction(stopped, { disposition: 'release' }));
            assert.equal(released.status, 'released');
            assert.equal(released.executions[0].state, 'stopped');
          } else {
            const resumed = registry.schedule(id, assignment(stopped, { previousStopped: true })).record;
            assert.equal(resumed.attempt, 2);
            assert.deepEqual(resumed.checkpoint, stopped.checkpoint);
            assert.throws(() => registry.confirmStop(id, stop(resumed, { attempt: 1 })), /current execution attempt/);
            assert.throws(() => registry.schedule(next.spec.id, assignment(next, oneSlot)), /running assignment limit/);
            const closed = registry.confirmStop(id, stop(resumed));
            registry.returnForCorrection(id, correction(closed, { disposition: 'release' }));
          }
        }
        assert.equal(registry.claim(competing.spec.id, claim(competing, 'manual-worker')).status, 'running');
        assert.equal(registry.schedule(next.spec.id, assignment(next)).decision.agent, 'worker');
      } finally { await executor?.stop(); }
    });
  }
});

test('stop confirmation linearizes with competing schedulers and rollback keeps a restored execution charged', { timeout: 90000 }, async t => {
  const { registry, spec, dir, file } = fixture(t);
  registry.putAgent(availableAgent('worker'));
  const original = registry.create(scheduled(spec, 'original', { paths: [] }));
  const active = registry.schedule(original.spec.id, assignment(original)).record;
  const held = registry.checkpoint(original.spec.id, heldCheckpoint(active, { report: report('stalled') }));
  const queued = ['next', 'other'].map(id => registry.create(scheduled(spec, id, { paths: [] })));
  const stopRequest = { operation: 'confirmStop', updates: [{ id: original.spec.id, input: stop(held) }] };
  const crashing = worker(file);
  try {
    await crashing.ready;
    assert.deepEqual(await crashing.request({ ...stopRequest, interrupt: true }), { staged: true });
    await crashing.stop();
    assert.deepEqual(registry.show(original.spec.id), held);
    assert.throws(() => registry.schedule(queued[0].spec.id, assignment(queued[0], oneSlot)), /running assignment limit/);
  } finally { await crashing.stop(); }

  const restoredFile = path.join(dir, 'restored.sqlite');
  const copy = new TaskRegistry(restoredFile, { initialize: true });
  const clients = Array.from({ length: 3 }, () => worker(restoredFile));
  const scheduleRequest = record => ({
    operation: 'schedule', updates: [{ id: record.spec.id, input: assignment(record, oneSlot) }],
  });
  try {
    const backup = registry.export();
    copy.restore(backup);
    assert.deepEqual(copy.export(), backup);
    assert.throws(() => copy.schedule(queued[0].spec.id, assignment(queued[0], oneSlot)), /running assignment limit/);
    await Promise.all(clients.map(child => child.ready));
    const requests = [stopRequest, ...queued.map(scheduleRequest)];
    const replies = await Promise.all(clients.map((child, index) => child.request(requests[index])));
    const results = replies.flatMap(reply => reply.results);
    assert.equal(results[0].revision, held.revision + 1);
    for (const result of results.slice(1)) {
      if (result.error) assert.match(result.error, /running assignment limit/);
      else assert.equal(result.revision, 1);
    }
    assert.ok(results.slice(1).filter(result => result.revision === 1).length <= 1);
    if (!results.slice(1).some(result => result.revision === 1)) {
      copy.schedule(queued[0].spec.id, assignment(queued[0], oneSlot));
    }
    assert.equal(copy.list().filter(item => item.executions.at(-1)?.state === 'unresolved').length, 1);
    assert.throws(() => copy.confirmStop(held.spec.id, stop(copy.show(held.spec.id))), /already confirmed stopped/);
  } finally {
    await Promise.all(clients.map(child => child.stop()));
    copy.close();
  }
});

test('v4 backup migration preserves review and approval while reconciling unproven termination', t => {
  const { registry, spec, dir } = fixture(t);
  registry.putAgent(availableAgent('worker'));
  const original = registry.create(scheduled(spec, 'original'));
  const active = registry.schedule(original.spec.id, assignment(original)).record;
  const paused = registry.checkpoint(original.spec.id, heldCheckpoint(active, { report: report('stalled') }));
  const stopped = registry.confirmStop(original.spec.id, stop(paused));
  const resumed = registry.schedule(original.spec.id, assignment(stopped, { previousStopped: true })).record;
  const ready = readyForReview(registry, resumed);
  const closed = registry.confirmStop(original.spec.id, stop(ready));
  const checked = registry.verify(original.spec.id, { revision: closed.revision, coordinator: 'lead', candidate: ready.candidate });
  const input = { revision: checked.revision, coordinator: 'lead', owner: 'owner', candidate: checked.candidate,
    targetRef: 'refs/heads/main', targetSha: original.spec.baseline, decision: 'approved-fixture' };
  const approved = registry.approve(original.spec.id, input);
  const competing = registry.create(spec('competing'));
  const dependent = registry.create(scheduled(spec, 'dependent', { paths: [], dependencies: ['original'] }));
  const next = registry.create(scheduled(spec, 'next', { paths: [] }));
  const backup = registry.export();
  const payload = {
    format: 'ams-task-state/v4',
    records: backup.records.map(record => record.executions
      ? { ...record, executions: record.executions.map(({ state, id, ...attempt }) => attempt) } : record),
    agents: backup.agents,
  };
  const copy = new TaskRegistry(path.join(dir, 'v4-restore.sqlite'), { initialize: true });
  try {
    const malformed = structuredClone(backup.records);
    malformed.find(record => record.spec.id === 'original').executions[0].state = 'unresolved';
    const invalid = { format: backup.format, records: malformed, agents: backup.agents };
    assert.throws(() => copy.restore({ ...invalid, integrity: digest(JSON.stringify(invalid)) }), /latest execution attempt/);
    assert.deepEqual(copy.list(), []);
    copy.restore({ ...payload, integrity: digest(JSON.stringify(payload)) });
    const restored = copy.show(original.spec.id);
    assert.deepEqual(restored.executions.map(attempt => attempt.state), ['stopped', 'unresolved']);
    assert.deepEqual(restored.approval, approved.approval);
    assert.deepEqual(restored.checkpoint, approved.checkpoint);
    assert.throws(() => copy.approve(original.spec.id, { ...input, revision: restored.revision }), /previous execution stopped/);
    assert.throws(() => copy.claim(competing.spec.id, claim(competing)), /Unresolved migrated writer execution/);
    assert.throws(() => copy.schedule(dependent.spec.id, assignment(dependent)), /previous execution stopped/);
    assert.throws(() => copy.schedule(next.spec.id, assignment(next, oneSlot)), /running assignment limit/);
    const confirmed = copy.confirmStop(original.spec.id, stop(restored));
    assert.deepEqual(confirmed.approval, approved.approval);
    assert.equal(copy.claim(competing.spec.id, claim(competing, 'manual-worker')).status, 'running');
    assert.equal(copy.schedule(dependent.spec.id, assignment(dependent)).record.status, 'running');
  } finally { copy.close(); }
});

test('restoring a pre-dispatch backup cannot reuse an execution identity', t => {
  const { registry, spec, dir } = fixture(t);
  registry.putAgent(availableAgent('worker'));
  const queued = registry.create(scheduled(spec, 'original', { paths: [] }));
  const beforeDispatch = registry.export();
  const original = registry.schedule(queued.spec.id, assignment(queued)).record;
  const staleConfirmation = stop(original);
  registry.confirmStop(queued.spec.id, staleConfirmation);
  const copy = new TaskRegistry(path.join(dir, 'before-dispatch.sqlite'), { initialize: true });
  try {
    copy.restore(beforeDispatch);
    const resumed = copy.schedule(queued.spec.id, assignment(queued)).record;
    assert.equal(resumed.attempt, original.attempt);
    assert.equal(resumed.revision, original.revision);
    assert.notEqual(resumed.executions[0].id, original.executions[0].id);
    assert.throws(() => copy.confirmStop(queued.spec.id, staleConfirmation), /current execution attempt/);
    assert.deepEqual(copy.show(queued.spec.id), resumed);
    assert.equal(copy.confirmStop(queued.spec.id, stop(resumed)).executions[0].state, 'stopped');
  } finally { copy.close(); }
});
