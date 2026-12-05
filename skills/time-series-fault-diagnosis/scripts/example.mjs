import assert from 'node:assert/strict';

function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
}

function firstPersistentShift(baseline, samples, consecutive, scaleFloor) {
  const location = median(baseline);
  const scale = Math.max(scaleFloor, 1.4826 * median(baseline.map((x) => Math.abs(x - location))));
  let run = 0;
  let direction = 0;
  for (const [index, value] of samples.entries()) {
    const outlier = Number.isFinite(value) && Math.abs(value - location) > 4 * scale;
    const sign = outlier ? Math.sign(value - location) : 0;
    run = sign ? (sign === direction ? run + 1 : 1) : 0;
    direction = sign;
    if (run === consecutive) return { start: index - consecutive + 1, confirmedAt: index };
  }
  return null;
}

const baseline = [9.9, 10, 10, 10, 10.1];
assert.deepEqual(firstPersistentShift(baseline, [10, 15, 10, 11, 11, 11], 3, 0.1), { start: 3, confirmedAt: 5 });
assert.equal(firstPersistentShift(baseline, [10, 15, null, 15, 10], 3, 0.1), null);
assert.equal(firstPersistentShift(baseline, [15, 5, 15], 3, 0.1), null);
console.log('signal diagnosis fixtures passed');
