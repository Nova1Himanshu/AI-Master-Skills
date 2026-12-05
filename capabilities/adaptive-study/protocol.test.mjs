import test from 'node:test';
import assert from 'node:assert/strict';
import { BUDGET, freezeStudy, publicProbe, startTrial, nextAction, recordAttempt, finishTrial } from './protocol.mjs';

const good = 'function solve(input) { return input.number * 2; }';
const partial = 'function solve(input) { return input.number === 1 ? 2 : 0; }';
const otherPartial = 'function solve(input) { return input.number === 2 ? 4 : 0; }';
const metadata = {toolCalls: 2, elapsedMs: 190};
const probe = {
  id: 'fixture',
  checks: [
    {id: 'first', kind: 'core', input: {number: 1}, expected: 2},
    {id: 'second', kind: 'regression', input: {number: 2}, expected: 4}
  ]
};
const result = source => publicProbe(probe, source, {reviewed: true, metadata});
const repair = (state, source = good, usage = metadata) =>
  recordAttempt(state, {role: 'primary', publicResult: result(source), usage});
const assist = state => recordAttempt(state, {role: 'specialist', usage: metadata});

test('freeze pins four cases, rotated schedule, and known public failures', () => {
  const cases = ['one', 'two', 'three', 'four'].map(id => ({
    id,
    publicSpec: {id, prompt: 'A public goal'},
    probe: {...probe, id},
    hiddenSha256: 'b'.repeat(64),
    starterSource: partial,
    hiddenSource: 'this must not be retained'
  }));
  const frozen = freezeStudy(cases);
  assert.deepEqual(frozen.cases.map(item => item.order), [
    ['A', 'B', 'C'], ['B', 'C', 'A'], ['C', 'A', 'B'], ['A', 'B', 'C']
  ]);
  assert.equal(frozen.cases[0].starterPublic.checks[1].pass, false);
  assert.match(frozen.cases[0].starterSha256, /^[0-9a-f]{64}$/);
  assert.doesNotMatch(JSON.stringify(frozen), /must not|number|expected|observed/);
  assert.throws(() => freezeStudy(cases.slice(1)), /four/);
  assert.throws(() => freezeStudy([cases[0], cases[0], ...cases.slice(2)]), /Invalid/);
});

test('fixed assistance runs on a clean case, while adaptive and single do not', () => {
  const initial = result(good);
  for (const arm of ['A', 'C']) {
    const state = startTrial(arm, initial);
    assert.equal(nextAction(state).role, 'primary');
    assert.equal(nextAction(state).retrieval, false);
    const final = finishTrial(repair(state));
    assert.equal(final.nativeCalls, 1);
    assert.equal(final.specialistCalls, 0);
    assert.equal(final.selectedAttempt, 1);
    assert.equal(final.hiddenEvaluated, false);
  }
  const state = startTrial('B', initial);
  assert.equal(nextAction(state).role, 'specialist');
  assert.equal(nextAction(state).retrieval, true);
  assert.equal(nextAction(state).signal, false);
  const finished = finishTrial(repair(assist(state)));
  assert.equal(finished.nativeCalls, 2);
  assert.equal(finished.specialistWithoutPublicSignal, 1);
  assert.equal(finished.selectedAttempt, 2);
  assert.equal(finished.usage.toolCalls, 4);
  assert.equal(finished.usage.inputTokens, null);
});

test('adaptive retrieves after a known starter failure and records recovered probes', () => {
  const state = startTrial('C', result(partial));
  assert.deepEqual(nextAction(state), {role: 'specialist', retrieval: true, signal: true,
    reason: 'observable-public-failure', publicAttempt: 0, failedChecks: ['second']});
  const afterAssist = assist(state);
  assert.equal(state.calls.length, 0);
  const finished = finishTrial(repair(JSON.parse(JSON.stringify(afterAssist))));
  assert.equal(finished.recoveredPublicFailures, 1);
  assert.equal(finished.publicRegressions, 0);
  assert.equal(finished.specialistWithoutPublicSignal, 0);
});

test('adaptive can escalate after an initially clean starter and a failing primary', () => {
  const state = repair(startTrial('C', result(good)), partial);
  assert.equal(nextAction(state).role, 'specialist');
  assert.equal(nextAction(state).publicAttempt, 1);
  const finished = finishTrial(repair(assist(state)));
  assert.equal(finished.selectedAttempt, 3);
  assert.equal(finished.nativeCalls, BUDGET.maxCalls);
});

test('passing public probes hide an independently tested blind spot and do not escalate', () => {
  const flawed = 'function solve(input) { return input.number <= 2 ? input.number * 2 : 0; }';
  const state = startTrial('C', result(flawed));
  assert.equal(nextAction(state).role, 'primary');
  const finished = finishTrial(repair(state, flawed));
  assert.equal(finished.specialistCalls, 0);
  const hiddenControl = {...probe, checks: [
    {id: 'shifted', kind: 'generalization', input: {number: 3}, expected: 6}
  ]};
  assert.equal(publicProbe(hiddenControl, flawed, {reviewed: true, metadata}).checks[0].pass, false);
});

test('public regression and invalid attempts cannot replace a better accepted result', () => {
  const state = startTrial('A', result(partial));
  const one = repair(state, partial);
  const two = repair(one, otherPartial);
  const three = recordAttempt(two, {role: 'primary', status: 'error', usage: metadata});
  const finished = finishTrial(three);
  assert.equal(finished.selectedAttempt, 1);
  assert.equal(finished.nativeCalls, BUDGET.maxCalls);
  assert.equal(finished.calls[2].publicResult.status, 'invalid');
  assert.equal(finished.publicRegressions, 0);
  assert.throws(() => repair(three), /frozen policy/);
});

test('budget and public evidence constraints fail closed', () => {
  const state = startTrial('A', result(partial));
  assert.throws(() => finishTrial(state), /scheduled/);
  assert.throws(() => assist(state), /frozen policy/);
  assert.throws(() => recordAttempt(state, {
    role: 'primary', publicResult: {status: 'scored', checks: [{id: 'hidden', pass: true}]}
  }), /Mismatched/);
  let trial = repair(state, good, {...metadata, elapsedMs: 180001});
  trial = repair(trial, good, {...metadata, responseBytes: 8193});
  trial = repair(trial, good, {...metadata, toolCalls: 3});
  assert.equal(finishTrial(trial).selectedAttempt, 0);
  assert.ok(trial.calls.every(call => call.status === 'over-budget'));
});
