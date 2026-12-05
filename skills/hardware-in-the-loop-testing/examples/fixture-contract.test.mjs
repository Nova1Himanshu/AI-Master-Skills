import assert from 'node:assert/strict';
import { test } from 'node:test';

async function runContract(fixture, check) {
  await fixture.reserve();
  try {
    if (!(await fixture.ready())) return 'fixture-error';
    return (await check()) ? 'pass' : 'device-fail';
  } finally {
    await fixture.release();
  }
}

function stub(ready) {
  const observations = [];
  return {
    observations,
    reserve: async () => observations.push('reserved'),
    ready: async () => ready,
    release: async () => observations.push('released'),
  };
}

test('fixture faults skip assertions and release the reservation', async () => {
  const fixture = stub(false);
  assert.equal(await runContract(fixture, () => assert.fail('Device assertion ran')), 'fixture-error');
  assert.deepEqual(fixture.observations, ['reserved', 'released']);
});

test('device exceptions still release the reservation', async () => {
  const fixture = stub(true);
  await assert.rejects(runContract(fixture, async () => { throw new Error('Device fault'); }), /Device fault/);
  assert.deepEqual(fixture.observations, ['reserved', 'released']);
});
