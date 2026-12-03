import assert from 'node:assert/strict';
import { test } from 'node:test';

function readAt(lastSample, tick, maxAge) {
  if (!lastSample) return { status: 'unavailable' };
  if (tick - lastSample.tick > maxAge) return { status: 'stale' };
  return { status: 'fresh', value: lastSample.value };
}

test('missing samples become stale and a fresh zero reading restores service', () => {
  const lastSample = { tick: 10, value: 42 };
  assert.deepEqual(readAt(null, 10, 2), { status: 'unavailable' });
  assert.deepEqual(readAt(lastSample, 12, 2), { status: 'fresh', value: 42 });
  assert.deepEqual(readAt(lastSample, 13, 2), { status: 'stale' });
  assert.deepEqual(readAt({ tick: 14, value: 0 }, 14, 2), { status: 'fresh', value: 0 });
});
