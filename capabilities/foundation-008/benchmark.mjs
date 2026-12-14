import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { createHash } from 'node:crypto';
import { performance } from 'node:perf_hooks';
import { findLearning, updateLessons } from '../../portability/experience-lifecycle.mjs';

const projectHash = 'benchmark-fixture';
const scope = 'task-registry';
const now = new Date('2026-01-01T00:00:00Z');
const store = fs.mkdtempSync(path.join(os.tmpdir(), 'ams-learning-bench-'));
const results = [];
try {
  for (const count of [100, 1000, 10000]) {
    const setupStart = performance.now();
    updateLessons(store, records => {
      records.length = 0;
      for (let number = 0; number < count; number++) {
        const row = { lifecycle: 1, projectHash, id: 'lesson-' + String(number).padStart(5, '0'), scope,
          state: 'approved', verification: { result: 'simulated' }, revision: 4, topic: 'registry-' + number, title: 'Registry fixture ' + number,
          reviewBy: '2026-06-01', summary: 'Bounded benchmark record.',
          instructions: 'Confirm the previous execution stopped and inspect the saved checkpoint before recovery.',
          limitations: 'Synthetic data only.', evidence: [{ role: 'history', commit: '1'.repeat(40),
            path: 'docs/fixture.md', sha256: '2'.repeat(64) }, { role: 'regression', commit: '1'.repeat(40),
            path: 'tests/fixture.mjs', sha256: '3'.repeat(64) }],
          history: ['captured', 'candidate', 'validated', 'approved'].map(state => ({
            state, actor: 'fixture-actor', timestamp: now.toISOString(), reason: 'Synthetic record for benchmark',
          })) };
        records.push({ ...row, seal: createHash('sha256').update(JSON.stringify(row)).digest('hex') });
      }
    }, { research: true });
    const setupMs = performance.now() - setupStart;
    const times = [];
    let metadataBytes;
    for (let index = 0; index < 24; index++) {
      const expected = String((index * 17) % count);
      const start = performance.now();
      const found = findLearning(store, { projectHash, scope, terms: ['registry', expected], now, research: true });
      const elapsed = performance.now() - start;
      if (found[0]?.topic !== 'registry-' + expected || found.length !== 3) throw Error('Benchmark retrieval mismatch');
      metadataBytes = Buffer.byteLength(JSON.stringify(found));
      if (index >= 4) times.push(elapsed);
    }
    times.sort((a, b) => a - b);
    const rewriteStart = performance.now();
    updateLessons(store, () => {}, { research: true });
    const rewriteMs = performance.now() - rewriteStart;
    results.push({ count, bytes: fs.statSync(path.join(store, 'collective', 'replay-lessons.json')).size,
      metadataBytes, setupMs, rewriteMs, findP50Ms: times[9], findP95Ms: times[18] });
  }
  console.log(JSON.stringify({ node: process.version, platform: process.platform, timedReadsPerSize: 20, results }, null, 2));
} finally {
  fs.rmSync(store, { recursive: true, force: true });
}
