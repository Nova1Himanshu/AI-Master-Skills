import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { setTimeout as delay } from 'node:timers/promises';
import { startMetrics } from './support/task-benchmark-metrics.mjs';
import { git, heldCheckpoint, worker } from './support/task-state-fixture.mjs';

const [target = '.', selected = 'quick'] = process.argv.slice(2);
const root = path.resolve(target);
const head = process.env.AMS_BENCH_COMMIT ?? git(root, 'rev-parse', 'HEAD');
const load = (name) => import(pathToFileURL(path.join(root, 'scripts', name)));
const { readIndex, discover } = await load('discover.mjs');
const { TaskRegistry } = await load('task-registry.mjs');
const { writerIdentity } = await load('task-git.mjs');
const { digest } = await load('task-schema.mjs');
const scratch = fs.mkdtempSync(path.join(os.tmpdir(), 'ams-foundation-005-'));
const baselineClock = Date.now();
const rounds = 20;
const hash = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');
const round = value => Math.round(value * 1000) / 1000;
const source = path.join(scratch, 'source');
let baseline;
let canonical;

function distribution(values) {
  if (!values.length) return null;
  const sorted = values.toSorted((a, b) => a - b);
  const at = fraction => round(sorted[Math.ceil(sorted.length * fraction) - 1]);
  return { count: sorted.length, p50: at(0.50), p95: at(0.95), p99: at(0.99), max: at(1) };
}

function summarizeMetrics(metrics) {
  const io = metrics[0].io && Object.fromEntries(Object.keys(metrics[0].io)
    .map(key => [key, metrics.reduce((total, item) => total + item.io[key], 0)]));
  return {
    cpuMs: round(metrics.reduce((total, item) => total + item.cpuMs, 0)),
    largestProcessPeakRssKiB: Math.max(...metrics.map(item => item.peakRssKiB)),
    rssBytes: metrics.map(item => item.rssBytes),
    heapBytes: metrics.map(item => item.heapBytes),
    io, gitCalls: metrics.reduce((total, item) => total + item.gitCalls, 0),
    gitMs: round(metrics.reduce((total, item) => total + item.gitMs, 0)),
    beginImmediateMs: distribution(metrics.flatMap(item => item.beginMs)),
  };
}

function emit(value) { console.log(JSON.stringify(value)); }
function timed(action, samples) {
  const start = performance.now();
  const value = action();
  samples.push(performance.now() - start);
  return value;
}
function sampled(action, count = rounds, warmups = 2) {
  for (let i = 0; i < warmups; ++i) action(i);
  const samples = [];
  const finish = startMetrics();
  let output;
  for (let i = 0; i < count; ++i) output = timed(() => action(i + warmups), samples);
  return { latencyMs: distribution(samples), metrics: summarizeMetrics([finish()]), output };
}

function catalogBenchmark() {
  const catalog = readIndex(root);
  assert.equal(catalog.length, 284);
  const dir = path.join(scratch, 'catalog');
  const file = path.join(dir, 'SKILL_INDEX.json');
  fs.mkdirSync(dir);
  for (const entries of [284, 1000, 5000, 10000]) {
    const skills = Array.from({ length: entries }, (_, n) => {
      const original = catalog[n % catalog.length];
      return n < catalog.length ? original : { ...original, name: original.name + '-fixture-' + n };
    });
    fs.writeFileSync(file, JSON.stringify({ version: 2, skills }, null, 2) + '\n');
    for (const [name, args] of Object.entries({
      match: { positionals: ['spreadsheet analysis'], values: { any: true } },
      miss: { positionals: ['nomatchfixtureword'], values: {} },
      filter: { positionals: [], values: { kind: 'skill' } },
    })) {
      const readMs = [];
      const rankMs = [];
      const { output, ...endToEnd } = sampled(i => {
        const index = timed(() => readIndex(dir), readMs);
        const found = timed(() => discover(index, args), rankMs);
        if (i === 0) assert.equal(index.length, entries);
        return found;
      });
      assert.equal(output.length, name === 'miss' ? 0 : 5);
      emit({ case: 'catalog', entries, bytes: fs.statSync(file).size, query: name,
        readParseMs: distribution(readMs.slice(2)), rankMs: distribution(rankMs.slice(2)),
        ...endToEnd, resultHash: hash(output) });
    }
  }
}

function prepareSource() {
  fs.mkdirSync(source);
  git(source, 'init', '-b', 'main');
  git(source, '-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.test',
    '-c', 'commit.gpgsign=false', 'commit', '--allow-empty', '-m', 'Baseline');
  baseline = git(source, 'rev-parse', 'HEAD');
  canonical = {
    repository: fs.realpathSync.native(path.join(source, '.git')),
    worktree: fs.realpathSync.native(source),
  };
}

function spec(id, extra = {}) {
  return { id, objective: 'Measure registry overhead', coordinator: 'lead', capability: 'node-test',
    dependencies: [], ...canonical, branch: 'refs/heads/main', baseline, paths: [], ...extra };
}
function running(taskSpec, writer = null) {
  return { spec: taskSpec, revision: 1, status: 'running', attempt: 1, lastAgent: 'fixture',
    leaseUntil: baselineClock + 3600000, candidate: null, checkpoint: null, approval: null, reviewHistory: [], writer };
}
function claim(record) {
  return { revision: record.revision, agent: 'fixture', capability: 'node-test',
    leaseMs: 3600000, previousStopped: false };
}
function backup(records) {
  const payload = { format: 'ams-task-state/v3', records };
  return { ...payload, integrity: digest(JSON.stringify(payload)) };
}
function init(name) {
  const filename = path.join(scratch, name + '.sqlite');
  return { filename, registry: new TaskRegistry(filename, { initialize: true }) };
}
function dataset(count) {
  return Array.from({ length: count }, (_, n) => running(spec('task-' + String(n).padStart(5, '0'))));
}
function report(name, dimensions, action, count, warmups) {
  const { output, ...measurement } = sampled(action, count, warmups);
  emit({ case: name, ...dimensions, ...measurement });
  return output;
}

function registryBenchmark() {
  for (const count of [100, 1000, 10000]) {
    const payload = backup(dataset(count));
    const { filename, registry } = init('registry-' + count);
    try {
      let countRestored = 0;
      report('restore', { records: count }, i => {
        const temp = init('restore-' + count + '-' + i);
        try { countRestored = temp.registry.restore(payload).restored; }
        finally { temp.registry.close(); }
      }, 9);
      assert.equal(countRestored, count);
      registry.restore(payload);
      const dims = { records: count, bytes: fs.statSync(filename).size };
      assert.equal(report('show', dims, i => registry.show(payload.records[i].spec.id)).revision, 1);
      assert.equal(report('list', dims, () => registry.list()).length, count);
      assert.equal(report('export', dims, () => registry.export(), 9).integrity, payload.integrity);
      report('create', dims, i => registry.create(spec('new-' + i)));
      report('checkpoint', dims, i => registry.checkpoint(payload.records[i].spec.id, heldCheckpoint(payload.records[i])));
      assert.equal(registry.list().filter(record => record.status === 'blocked').length, rounds + 2);
      registry.checkStorage();
    } finally { registry.close(); }
  }
}

function reservationFixtures() {
  return Array.from({ length: 50 }, (_, i) => {
    const branch = 'writer-' + i;
    const checkout = path.join(scratch, branch);
    git(source, 'worktree', 'add', '-b', branch, checkout);
    const taskSpec = spec(branch, { worktree: fs.realpathSync.native(checkout), branch: 'refs/heads/' + branch, paths: ['fixture'] });
    return running(taskSpec, writerIdentity(taskSpec));
  });
}

function release(registry, entry) {
  const held = registry.checkpoint(entry.spec.id, heldCheckpoint(entry));
  registry.returnForCorrection(entry.spec.id, { revision: held.revision, coordinator: 'lead',
    disposition: 'release', previousStopped: true, reason: 'Sample complete', nextAction: 'Start the next sample' });
  assert.equal(registry.show(entry.spec.id).status, 'released');
}

function claimBenchmark(reservations) {
  for (const active of [0, 8, 24, 50]) {
    const { registry } = init('claim-' + active);
    try {
      registry.restore(backup(reservations.slice(0, active)));
      const samples = [];
      const metrics = [];
      for (let i = 0; i < rounds + 2; ++i) {
        const entry = registry.create(spec('probe-' + i, { paths: ['fixture'] }));
        const finish = startMetrics();
        const granted = timed(() => registry.claim(entry.spec.id, claim(entry)), samples);
        metrics.push(finish());
        assert.ok(granted.writer);
        release(registry, granted);
      }
      registry.checkStorage();
      emit({ case: 'claim', active, latencyMs: distribution(samples.slice(2)), metrics: summarizeMetrics(metrics.slice(2)) });
    } finally { registry.close(); }
  }
}

function busy(item) { return item.errcode === 5 || item.errcode === 773; }

// All timed workers use the baseline or candidate selected by the parent.
const makeWorker = (file) => worker(file, [root]);
async function contention(processes, mode, reservations = []) {
  const perProcess = mode === 'busy-timeout' ? 1 : 32;
  const active = reservations.length;
  const { registry, filename } = init(mode + '-' + processes);
  const records = dataset(1000);
  const children = [];
  try {
    registry.restore(backup([...records, ...reservations]));
    const probe = mode === 'mixed' ? registry.create(spec('mixed-writer', { paths: ['fixture'] })) : null;
    const clientCount = processes - Number(probe !== null);
    const clients = Array.from({ length: clientCount }, () => makeWorker(filename));
    children.push(...clients);
    const interrupted = ['crash', 'busy-timeout'].includes(mode) ? makeWorker(filename) : null;
    if (interrupted) children.push(interrupted);
    const writer = probe ? makeWorker(filename) : null;
    if (writer) children.push(writer);
    await Promise.all(children.map(child => child.ready));
    const pending = records.at(-1);
    const checkpoint = record => ({ id: record.spec.id, input: heldCheckpoint(record) });
    if (interrupted) {
      const staged = await interrupted.request({ operation: 'checkpoint', updates: [checkpoint(pending)], interrupt: true });
      assert.equal(staged.staged, true);
    }
    const start = performance.now();
    const acquired = Promise.withResolvers();
    const claimReply = writer?.request({ operation: 'claim', notifyLock: true,
      updates: [{ id: probe.spec.id, input: claim(probe) }] }, acquired.resolve);
    if (claimReply) await Promise.race([acquired.promise, claimReply.then(reply => assert.fail(reply.results[0].error))]);
    const checkpointReplies = Promise.all(clients.map((child, n) => child.request({
      operation: 'checkpoint', updates: records.slice(n * perProcess, (n + 1) * perProcess).map(checkpoint),
    })));
    if (mode === 'crash') {
      await delay(250);
      await interrupted.stop();
    }
    const replies = await checkpointReplies;
    const granted = await claimReply;
    const wallMs = performance.now() - start;
    const results = replies.flatMap(reply => reply.results);
    const timeouts = results.filter(busy);
    const successes = results.filter(item => !item.error);
    if (mode === 'busy-timeout') assert.equal(timeouts.length, 1);
    assert.equal(successes.length + timeouts.length, results.length, JSON.stringify(results.filter(item => item.error)));
    assert.equal(results.length, clientCount * perProcess);
    if (granted) assert.equal(granted.results[0].revision, 1, granted.results[0].error);
    if (interrupted) {
      await interrupted.stop();
      assert.deepEqual(registry.show(pending.spec.id), pending);
    }
    const retries = [...timeouts.map(({ id }) => registry.show(id)), ...(interrupted ? [pending] : [])];
    if (retries.length) {
      // A fresh client retries refused or rolled-back writes without skipping a revision.
      assert.ok(retries.every(record => record.revision === 1 && record.status === 'running'));
      const recovery = makeWorker(filename);
      children.push(recovery);
      await recovery.ready;
      const recovered = await recovery.request({ operation: 'checkpoint', updates: retries.map(checkpoint) });
      assert.deepEqual(recovered.results.map(item => item.revision), retries.map(() => 2));
    }
    if (mode === 'crash') assert.ok(replies.some(reply => reply.metrics.beginMs.some(ms => ms >= 100)));
    if (mode === 'busy-timeout') assert.ok(replies[0].metrics.beginMs[0] >= 4900);
    const final = registry.export().records;
    const expected = new Map([...records, ...reservations].map(record => [record.spec.id, record]));
    if (probe) {
      const grantedRecord = registry.show(probe.spec.id);
      assert.equal(grantedRecord.status, 'running');
      assert.ok(grantedRecord.writer);
      expected.set(probe.spec.id, grantedRecord);
    }
    for (const { id } of [...successes, ...retries.map(record => ({ id: record.spec.id }))]) {
      const previous = expected.get(id);
      expected.set(id, { ...previous, revision: 2, status: 'blocked', leaseUntil: null,
        checkpoint: heldCheckpoint(previous).checkpoint });
    }
    assert.deepEqual(final, [...expected.values()].toSorted((a, b) => a.spec.id.localeCompare(b.spec.id)));
    emit({ case: 'contention', processes, mode, active, attempts: results.length, timeouts: timeouts.length,
      timeoutRate: timeouts.length / results.length, wallMs: round(wallMs),
      throughput: round(1000 * successes.length / wallMs), latencyMs: distribution(results.map(item => item.ms)),
      claimMs: granted ? round(granted.results[0].ms) : null,
      claimMetrics: granted ? summarizeMetrics([granted.metrics]) : null,
      metrics: summarizeMetrics(replies.map(reply => reply.metrics)), verifiedRecords: final.length,
      recovered: Boolean(interrupted), retried: retries.length });
  } finally {
    await Promise.all(children.map(child => child.stop()));
    registry.close();
  }
}

async function conflictingClaims() {
  const { registry, filename } = init('conflict');
  const children = [];
  try {
    const entries = ['conflict-a', 'conflict-b'].map(id => registry.create(spec(id, { paths: ['fixture'] })));
    children.push(...entries.map(() => makeWorker(filename)));
    await Promise.all(children.map(child => child.ready));
    const results = (await Promise.all(children.map((child, index) => {
      const entry = entries[index];
      return child.request({ operation: 'claim', updates: [{ id: entry.spec.id, input: claim(entry) }] });
    }))).flatMap(reply => reply.results);
    assert.equal(results.filter(item => item.revision === 1).length, 1);
    assert.equal(results.filter(item => item.error?.startsWith('Conflicting writer assignment')).length, 1);
    assert.equal(registry.export().records.filter(record => record.writer).length, 1);
    emit({ case: 'conflicting-claims', attempts: results.length, grants: 1, conflicts: 1, verifiedRecords: 2 });
  } finally {
    await Promise.all(children.map(child => child.stop()));
    registry.close();
  }
}

try {
  assert.ok(['quick', 'all', 'catalog', 'registry', 'claims', 'contention'].includes(selected), 'Unknown benchmark case');
  const cores = os.availableParallelism();
  emit({ case: 'environment', head, node: process.version, sqlite: process.versions.sqlite, git: git(scratch, '--version'),
    platform: process.platform, release: os.release(), arch: process.arch, cores, memoryBytes: os.totalmem() });
  if (['all', 'catalog'].includes(selected)) catalogBenchmark();
  if (selected !== 'catalog') prepareSource();
  if (['quick', 'all', 'registry'].includes(selected)) registryBenchmark();
  if (selected === 'quick') await contention(Math.min(4, cores), 'checkpoints');
  const reservations = ['all', 'claims', 'contention'].includes(selected) ? reservationFixtures() : [];
  if (['all', 'claims'].includes(selected)) claimBenchmark(reservations);
  if (['all', 'contention'].includes(selected)) {
    const counts = [1, 2, 4, 8].filter(count => count <= cores);
    for (const count of counts) await contention(count, 'checkpoints');
    if (cores >= 2) await contention(Math.min(4, cores), 'mixed', reservations);
    await contention(Math.min(4, cores), 'crash');
    await contention(1, 'busy-timeout');
    await conflictingClaims();
  }
} finally {
  fs.rmSync(scratch, { recursive: true, force: true });
}
