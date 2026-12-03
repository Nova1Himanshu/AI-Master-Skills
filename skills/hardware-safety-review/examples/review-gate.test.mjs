import assert from 'node:assert/strict';
import { test } from 'node:test';

const necessaryEvidence = ['limits', 'isolation', 'procedure', 'operator'];
function reviewEvidence(evidence) {
  const unresolved = necessaryEvidence.filter((key) => evidence[key] !== true);
  return { status: unresolved.length ? 'blocked' : 'ready-for-operator-review', unresolved };
}

test('missing or unknown evidence blocks review; complete records never grant authorization', () => {
  assert.deepEqual(reviewEvidence({ limits: true, isolation: 'unknown', procedure: true }), {
    status: 'blocked', unresolved: ['isolation', 'operator'],
  });
  assert.deepEqual(reviewEvidence({ limits: true, isolation: true, procedure: true, operator: true }), {
    status: 'ready-for-operator-review', unresolved: [],
  });
});
