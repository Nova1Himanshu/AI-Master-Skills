import assert from 'node:assert/strict';

function zeroFailureUpperBound(trials, confidence = 0.95) {
  if (!Number.isSafeInteger(trials) || trials < 1 || !(confidence > 0 && confidence < 1)) {
    throw new RangeError('valid trial count and confidence required');
  }
  return -Math.expm1(Math.log1p(-confidence) / trials);
}

const bound = zeroFailureUpperBound(100);
assert.ok(Math.abs((1 - bound) ** 100 - 0.05) < 1e-12);
assert.ok(bound > 0.029 && bound < 0.030);
assert.ok(zeroFailureUpperBound(200) < bound);
assert.throws(() => zeroFailureUpperBound(0), /trial count/);
console.log('reliability fixtures passed');
