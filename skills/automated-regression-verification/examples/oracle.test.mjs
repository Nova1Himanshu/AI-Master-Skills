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

// Shared oracle for transactional rollback: asserts final persisted state, not thrown error wording.
function assertRollbackOracle(applyMutation) {
  const state = { balance: 100, auditRows: [] };
  assert.throws(() => applyMutation(state, { amount: -30, failAfterAudit: true }));
  assert.deepEqual(state, { balance: 100, auditRows: [] });

  applyMutation(state, { amount: -20, failAfterAudit: false });
  assert.deepEqual(state, { balance: 80, auditRows: [-20] });
}

function buggyNoRollback(state, { amount, failAfterAudit }) {
  state.balance += amount;
  state.auditRows.push(amount);
  if (failAfterAudit) throw new Error('boom');
}

function fixedWithRollback(state, { amount, failAfterAudit }) {
  const snapshot = { balance: state.balance, auditRows: [...state.auditRows] };
  try {
    state.balance += amount;
    state.auditRows.push(amount);
    if (failAfterAudit) throw new Error('boom');
  } catch (err) {
    state.balance = snapshot.balance;
    state.auditRows = snapshot.auditRows;
    throw err;
  }
}

test('rollback oracle verifies final state and rejects partial-write regression', () => {
  assertRollbackOracle(fixedWithRollback);
  assert.throws(() => assertRollbackOracle(buggyNoRollback), { name: 'AssertionError' });
});

// Shared oracle for post-mutation session invalidation: checks outcome against live account record.
function assertSessionInvalidationOracle(verifyToken) {
  const activeAccount = { id: 7, active: true, tokenVersion: 2, role: 'viewer' };
  const valid = { uid: 7, ver: 2, role: 'viewer', exp: 500 };
  const staleVersion = { uid: 7, ver: 1, role: 'viewer', exp: 500 };
  const staleRole = { uid: 7, ver: 2, role: 'admin', exp: 500 };
  const disabledAccount = { id: 7, active: false, tokenVersion: 2, role: 'viewer' };

  assert.equal(verifyToken(valid, activeAccount, 100), true);
  assert.equal(verifyToken(staleVersion, activeAccount, 100), false);
  assert.equal(verifyToken(staleRole, activeAccount, 100), false);
  assert.equal(verifyToken(valid, disabledAccount, 100), false);
}

const buggyExpiryOnlyVerifier = (token, _account, now) => token.exp > now;
const fixedAccountAwareVerifier = (token, account, now) =>
  token.exp > now &&
  account.active === true &&
  account.id === token.uid &&
  account.tokenVersion === token.ver &&
  account.role === token.role;

test('session oracle rejects expiry-only verifier and accepts version-checked verifier', () => {
  assertSessionInvalidationOracle(fixedAccountAwareVerifier);
  assert.throws(() => assertSessionInvalidationOracle(buggyExpiryOnlyVerifier), { name: 'AssertionError' });
});
