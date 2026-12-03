import assert from 'node:assert/strict';
import { test } from 'node:test';

const closedOnTime = ({ openedTick, closedTick, deadlineTicks }) => closedTick - openedTick <= deadlineTicks;
const strictBeforeDeadline = ({ openedTick, closedTick, deadlineTicks }) => closedTick - openedTick < deadlineTicks;

function assertDeadlineOracle(implementation) {
  for (const [elapsed, expected] of [[4, true], [5, true], [6, false]]) {
    assert.equal(implementation({ openedTick: 100, closedTick: 100 + elapsed, deadlineTicks: 5 }), expected);
  }
}

test('oracle accepts exact deadline and fails an off-by-one implementation', () => {
  assertDeadlineOracle(closedOnTime);
  assert.throws(() => assertDeadlineOracle(strictBeforeDeadline), { name: 'AssertionError' });
});
