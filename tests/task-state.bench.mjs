import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { TaskRegistry } from '../scripts/task-registry.mjs';
import { digest } from '../scripts/task-schema.mjs';
import { git, heldCheckpoint, worker } from './support/task-state-fixture.mjs';

const workers = 4;
const updatesPerWorker = 20;
const now = Date.now();
const baseline = git(process.cwd(), 'rev-parse', 'HEAD');

function records(count) {
  return Array.from({ length: count }, (_, n) => ({
    spec: {
      id: 'task-' + String(n).padStart(5, '0'), objective: 'Measure registry overhead', coordinator: 'lead',
      capability: 'node-test', dependencies: [], repository: process.cwd(), worktree: process.cwd(),
      branch: 'refs/heads/main', baseline, paths: [],
    },
    revision: 1, status: 'running', attempt: 1, lastAgent: 'fixture', leaseUntil: now + 3600000,
    candidate: null, checkpoint: null, approval: null, reviewHistory: [],
  }));
}

function measure(action) {
  const start = performance.now();
  action();
  return Math.round(100 * (performance.now() - start)) / 100;
}

for (const count of [100, 1000, 10000]) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ams-state-bench-'));
  const file = path.join(dir, 'state.sqlite');
  const store = new TaskRegistry(file, { initialize: true });
  const children = [];
  try {
    const payload = { format: 'ams-task-state/v2', records: records(count) };
    const restoreMs = measure(() => store.restore({ ...payload, integrity: digest(JSON.stringify(payload)) }));
    const listMs = measure(() => store.list());
    const exportMs = measure(() => store.export());
    for (let n = 0; n < workers; n++) children.push(worker(file));
    await Promise.all(children.map(child => child.ready));

    const start = performance.now();
    const replies = await Promise.all(children.map((child, n) => {
      const first = n * updatesPerWorker;
      return child.request({ operation: 'checkpoint', updates: payload.records.slice(first, first + updatesPerWorker)
        .map(record => ({ id: record.spec.id, input: heldCheckpoint(record) })) });
    }));
    const concurrentWallMs = Math.round(100 * (performance.now() - start)) / 100;
    const results = replies.flatMap(reply => reply.results);
    const saved = store.list().filter(record => record.status === 'blocked');
    if (results.some(item => item.error) || saved.length !== workers * updatesPerWorker) throw new Error('Concurrent benchmark lost an update');
    const samples = results.map(item => item.ms).sort((a, b) => a - b);
    console.log(JSON.stringify({
      tasks: count, restoreMs, listMs, exportMs, workers, updates: saved.length, concurrentWallMs,
      updateP95Ms: Math.round(samples[Math.ceil(samples.length * 0.95) - 1] * 100) / 100,
    }));
  } finally {
    await Promise.all(children.map(child => child.stop()));
    store.close();
    fs.rmSync(dir, { recursive: true, force: true });
  }
}
