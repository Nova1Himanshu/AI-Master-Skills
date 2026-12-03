import assert from 'node:assert/strict';
import { test } from 'node:test';

function summarize(baseline, candidate) {
  const byRun = new Map(candidate.map((row) => [row.run, row.durationUs]));
  if (!baseline.length || byRun.size !== candidate.length || baseline.length !== candidate.length || new Set(baseline.map((row) => row.run)).size !== baseline.length) {
    throw new Error('Invalid pairing');
  }
  const deltas = baseline.map(({ run, durationUs }) => {
    if (!byRun.has(run)) throw new Error('Missing paired run');
    return byRun.get(run) - durationUs;
  }).toSorted((a, b) => a - b);
  const middle = Math.floor(deltas.length / 2);
  return { medianUs: deltas.length % 2 ? deltas[middle] : (deltas[middle - 1] + deltas[middle]) / 2, n: deltas.length };
}

test('paired summary matches by workload ID and preserves the direction of improvement', () => {
  const baseline = [{ run: 'a', durationUs: 100 }, { run: 'b', durationUs: 125 }];
  assert.deepEqual(summarize(baseline, [{ run: 'b', durationUs: 120 }, { run: 'a', durationUs: 90 }]), { medianUs: -7.5, n: 2 });
  assert.throws(() => summarize(baseline, [{ run: 'a', durationUs: 90 }, { run: 'c', durationUs: 120 }]), /Missing paired/);
});
