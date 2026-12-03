import assert from 'node:assert/strict';

function pilotGate(requirements, evidenceById) {
  return requirements.filter((item) => item.mandatory).flatMap(({ id, revision }) => {
    const evidence = evidenceById.get(id);
    if (evidence?.status === 'pass' && evidence.requirementRevision === revision && evidence.artifactDigest) {
      return [];
    }
    return [id];
  });
}

const requirements = [
  { id: 'capture-recovery', revision: 2, mandatory: true },
  { id: 'rollback', revision: 1, mandatory: true },
  { id: 'export-display', revision: 1, mandatory: false },
];
const fixture = new Map([
  ['capture-recovery', { status: 'pass', requirementRevision: 2, artifactDigest: 'synthetic-a' }],
  ['rollback', { status: 'pass', requirementRevision: 0, artifactDigest: 'synthetic-b' }],
]);
assert.deepEqual(pilotGate(requirements, fixture), ['rollback']);
fixture.set('rollback', { status: 'pass', requirementRevision: 1, artifactDigest: 'synthetic-c' });
assert.deepEqual(pilotGate(requirements, fixture), []);
assert.deepEqual(pilotGate(requirements, new Map()), ['capture-recovery', 'rollback']);
console.log('pilot gate fixtures passed');
