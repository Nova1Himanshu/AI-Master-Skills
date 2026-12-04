import assert from 'node:assert/strict';
import test from 'node:test';
import { scoreTrial } from './runner.mjs';

const task = {
  id: 'bench-asset-resolution',
  checks: [
    { id: 'direct', kind: 'core', input: {asset: 'clip'}, expected: 'clip' },
    { id: 'unavailable', kind: 'regression', input: {asset: 'clip', unavailable: true}, expected: null },
    { id: 'empty', kind: 'generalization', input: {asset: ''}, expected: '' }
  ]
};
const goodSource = 'function solve(input) { return input.unavailable ? null : input.asset; }';

test('scores a reviewed pure function, retaining outcomes, categories and resource metadata', () => {
  const source = goodSource + ';';
  const result = scoreTrial(task, source, { reviewed: true, metadata: { toolCalls: 0, elapsedMs: 42 } });
  assert.equal(result.status, 'scored');
  assert.equal(result.score, 100);
  assert.equal(result.total, 3);
  assert.equal(result.passed, 3);
  assert.equal(result.responseBytes, Buffer.byteLength(source));
  assert.match(result.responseSha256, /^[0-9a-f]{64}$/);
  assert.deepEqual(result.byKind, {
    core: { passed: 1, total: 1, score: 100 },
    regression: { passed: 1, total: 1, score: 100 },
    generalization: { passed: 1, total: 1, score: 100 }
  });
  assert.ok(result.elapsedMs >= 0);
  assert.ok(result.cpuMicros.user >= 0);
  assert.ok(result.cpuMicros.system >= 0);
  assert.deepEqual(result.agent, { toolCalls: 0, elapsedMs: 42 });
  assert.deepEqual(result.checks.map(({ observed }) => observed), ['clip', null, '']);
});

test('a wrong response remains in the scored denominator and fails the intended regression only', () => {
  const result = scoreTrial(task, 'function solve(input) { return input.asset; }', { reviewed: true });
  assert.equal(result.passed, 2);
  assert.equal(result.total, 3);
  assert.equal(result.byKind.regression.passed, 0);
  assert.deepEqual(result.checks.filter(({ pass }) => !pass), [
    { id: 'unavailable', kind: 'regression', pass: false, expected: null, observed: 'clip' }
  ]);
});

test('rejects same-output solvers that mutate nested input data or replace a property with a getter', () => {
  const input = { items: ['a', 'b'] };
  const fixture = { id: 'mutation', checks: [{ id: 'retained', kind: 'regression', input, expected: 2 }] };
  const possibleOutputs = [
    'function solve(input) { input.items.reverse(); return input.items.length; }',
    'function solve(input) { Object.defineProperty(input, "items", { get() { throw Error("unreadable"); } }); return 2; }',
    'function solve(input) { Object.preventExtensions(input.items); return 2; }',
    'function solve(input) { return { toJSON() { input.items.reverse(); return 2; } }; }'
  ];
  for (const source of possibleOutputs) {
    const result = scoreTrial(fixture, source, { reviewed: true });
    assert.equal(result.score, 0);
    assert.equal(result.checks[0].error, 'input-mutated');
  }
  const result = scoreTrial(fixture, 'function solve(input) { return [...input.items].reverse().length; }', { reviewed: true });
  assert.equal(result.score, 100);
  assert.deepEqual(input, { items: ['a', 'b'] });
});

test('missing, malformed, unreviewed and oversize artifacts all count as zero', () => {
  const cases = [
    [task, null, true, 'missing-response'],
    [task, '  ', true, 'missing-response'],
    [task, 'function solve(input) {', true, 'malformed-response'],
    [task, 'function solve(input) {};;', true, 'malformed-response'],
    [task, 'async function solve(input) {}', true, 'malformed-response'],
    [task, goodSource, false, 'unreviewed-source'],
    [{ ...task, budget: { maxSourceBytes: 10 } }, goodSource, true, 'source-budget-exceeded']
  ];
  for (const [descriptor, source, reviewed, expectedReason] of cases) {
    const result = scoreTrial(descriptor, source, { reviewed });
    assert.equal(result.status, 'invalid');
    assert.equal(result.reason, expectedReason);
    assert.equal(result.score, 0);
    assert.equal(result.total, 3);
    assert.equal(result.checks[0].error, expectedReason);
  }
});

test('measured agent budgets and missing or malformed telemetry are accounted for explicitly', () => {
  const matched = { ...task, budget: { maxToolCalls: 0, maxElapsedMs: 1000 } };
  const trials = [
    [undefined, 'missing-metadata'],
    [null, 'invalid-metadata'],
    [{toolCalls: -1, elapsedMs: 1}, 'invalid-metadata'],
    [{toolCalls: 0, elapsedMs: NaN}, 'invalid-metadata'],
    [{toolCalls: 1, elapsedMs: 1}, 'tool-budget-exceeded'],
    [{toolCalls: 0, elapsedMs: 1001}, 'elapsed-budget-exceeded']
  ];
  for (const [metadata, reason] of trials) {
    const result = scoreTrial(matched, goodSource, { reviewed: true, metadata });
    assert.equal(result.reason, reason);
    assert.equal(result.score, 0);
  }
  const atLimit = scoreTrial(matched, goodSource, { reviewed: true, metadata: {toolCalls: 0, elapsedMs: 1000} });
  assert.equal(atLimit.score, 100);
});

test('a hung invocation and malformed runtime outputs retain per-check error rows', () => {
  const constrained = { ...task, budget: { timeoutMs: 20 } };
  const result = scoreTrial(constrained,
    'function solve(input) { if (input.unavailable) for (;;) {} return input.asset; }', { reviewed: true });
  assert.equal(result.passed, 2);
  assert.equal(result.checks[1].error, 'execution-timeout');

  const invalidSource = 'function solve(input) { if (input.unavailable) return Promise.resolve(null); return input.asset; }';
  assert.equal(scoreTrial(task, invalidSource, { reviewed: true }).checks[1].error, 'invalid-output');
  const thrown = 'function solve(input) { if (input.unavailable) throw null; return input.asset; }';
  assert.equal(scoreTrial(task, thrown, { reviewed: true }).checks[1].error, 'execution-error');
});

test('fresh contexts do not carry state and expose no host API, and dynamic imports are rejected', () => {
  const check = { id: 'clean', kind: 'core', input: null, expected: [1, 'undefined', 'undefined', 'undefined'] };
  const isolate = { id: 'isolated', checks: [check, { ...check, id: 'again' }] };
  const source = 'function solve() { globalThis.counter = (globalThis.counter || 0) + 1; return [globalThis.counter, typeof process, typeof require, typeof fetch]; }';
  assert.equal(scoreTrial(isolate, source, { reviewed: true }).score, 100);
  const dynamic = 'function solve() { return import /* comment */ ("node:fs"); }';
  assert.equal(scoreTrial(isolate, dynamic, { reviewed: true }).reason, 'malformed-response');
});

test('invalid hidden fixtures fail before candidate execution', () => {
  assert.throws(() => scoreTrial({ ...task, checks: [task.checks[0], task.checks[0]] }, goodSource), /duplicate/);
  assert.throws(() => scoreTrial({ ...task, checks: [{...task.checks[0], expected: undefined}] }, goodSource), /JSON/);
  assert.throws(() => scoreTrial({ ...task, budget: { timeoutMs: 50000 } }, goodSource), /budget/);
});
