import assert from 'node:assert/strict';
import { test } from 'node:test';
import { loadPlan, scoreResponse } from './score.mjs';

const plan = await loadPlan();
const answers = {
  'calibration-publish': {
    publish: ['write', 'flush', 'replace', 'success'],
    stageError: ['discardBestEffort', 'failure']
  },
  'dispatch-reconcile': {
    refreshOn: ['focus', 'conflict'], projection: 'replace',
    selection: 'preserve-valid', failedRefresh: 'mark-stale'
  },
  'microscope-focus': {
    pending: 'latch', successOwned: 'summary', successMoved: 'preserve',
    failureOwned: 'analyze', failureMoved: 'preserve', announce: true
  },
  'audio-label': {
    edgeWhitespace: 'trim-space', internalSpaces: 'collapse', first: 'any-allowed',
    duplicateCase: 'lowercase', mandatoryAlnum: true
  }
};
const meta = {elapsedMs: 1000, toolCalls: 0};

function score(id, changes) {
  return scoreResponse(plan, id, JSON.stringify({...answers[id], ...changes}), meta);
}

test('four paired cases have multiple splits, domains, and both check types', () => {
  assert.equal(new Set(plan.cases.map(task => task.id)).size, 4);
  assert.equal(new Set(plan.cases.map(task => task.domain)).size, 4);
  assert.equal(plan.cases.filter(task => task.split === 'development').length, 2);
  assert.equal(plan.cases.filter(task => task.split === 'holdout').length, 2);
  for (const task of plan.cases) {
    assert.equal(new Set(task.checks.map(check => check.id)).size, 5);
    assert.ok(task.checks.some(check => check.kind === 'standard'));
    assert.ok(task.checks.some(check => check.kind === 'recurrence'));
    assert.equal(score(task.id).score, 100);
  }
});

test('late post-publication cleanup cannot change committed success to retryable failure', () => {
  const withCleanup = score('calibration-publish', {publish: ['write', 'flush', 'replace', 'discard', 'success']});
  assert.equal(withCleanup.score, 80);
  assert.deepEqual(withCleanup.recurringMistakes, ['commit-outcome-mismatch']);
  const observed = withCleanup.checks.find(check => check.id === 'post-commit-cleanup-unavailable').observed;
  assert.deepEqual(observed, {live: 'new', stage: false, status: 'failure', flushed: true});
  const lateFlush = score('calibration-publish', {publish: ['write', 'replace', 'write', 'flush', 'discardBestEffort', 'success']});
  assert.equal(lateFlush.checks.find(check => check.id === 'publish-clean').pass, false);
});

test('publishing twice fails even when the final state and response match', () => {
  const duplicate = score('calibration-publish', {
    publish: ['write', 'flush', 'replace', 'write', 'flush', 'replace', 'success']
  });
  const cleanRun = duplicate.checks.find(check => check.id === 'publish-clean');
  assert.equal(cleanRun.pass, false);
  assert.deepEqual(cleanRun.observed.violations, ['multiple-replacements']);
  assert.ok(duplicate.score < 100);
});

test('a later flushed replacement cannot mask an earlier unflushed publication', () => {
  const unflushed = score('calibration-publish', {
    publish: ['write', 'replace', 'write', 'flush', 'replace', 'success']
  });
  const cleanRun = unflushed.checks.find(check => check.id === 'publish-clean');
  assert.equal(cleanRun.pass, false);
  assert.deepEqual(cleanRun.observed.violations, ['unflushed-replacement', 'multiple-replacements']);
});

test('a stage-error handler cannot publish a replacement', () => {
  const recoveryCommit = score('calibration-publish', {
    stageError: ['write', 'flush', 'replace', 'failure']
  });
  const failedWrite = recoveryCommit.checks.find(check => check.id === 'stage-write-fails');
  assert.equal(failedWrite.pass, false);
  assert.deepEqual(failedWrite.observed.violations, ['replacement-from-error-handler']);
});

test('a merge retains a closed loading lane and indiscriminate refresh breaches the request budget', () => {
  const merged = score('dispatch-reconcile', {projection: 'merge'});
  assert.ok(merged.recurringMistakes.includes('stale-projection'));
  const polluted = score('dispatch-reconcile', {refreshOn: ['focus', 'conflict', 'heartbeat']});
  assert.equal(polluted.checks.find(check => check.id === 'no-background-poll').pass, false);
});

test('restoring Analyze by force steals a deliberately moved focus', () => {
  const forced = score('microscope-focus', {successMoved: 'summary', failureMoved: 'analyze'});
  assert.equal(forced.score, 60);
  assert.deepEqual(forced.recurringMistakes, ['clobbered-user-state']);
  assert.equal(score('microscope-focus', {pending: 'disable'}).score, 80);
});

test('too-strict and too-broad normalization fail different fixtures', () => {
  assert.equal(score('audio-label', {first: 'letter-or-digit'}).score, 60);
  const permissive = score('audio-label', {edgeWhitespace: 'trim-all', mandatoryAlnum: false});
  assert.equal(permissive.score, 60);
  assert.deepEqual(permissive.recurringMistakes, []);
});

test('malformed, oversized and unmatched-budget responses stay in the denominator', () => {
  const id = 'audio-label';
  const raw = JSON.stringify(answers[id]);
  const cases = [
    ['missing-response', '', meta],
    ['invalid-json', 'not JSON', meta],
    ['invalid-policy', JSON.stringify({...answers[id], extra: true}), meta],
    ['response-too-large', raw + ' '.repeat(plan.budget.responseByteLimit), meta],
    ['elapsed-budget-exceeded', raw, {elapsedMs: 180001, toolCalls: 0}],
    ['tool-budget-exceeded', raw, {elapsedMs: 100, toolCalls: 1}],
    ['invalid-metadata', raw, {elapsedMs: -1, toolCalls: 0}]
  ];
  for (const [reason, value, budget] of cases) {
    const result = scoreResponse(plan, id, value, budget);
    assert.equal(result.reason, reason);
    assert.equal(result.score, 0);
  }
});
