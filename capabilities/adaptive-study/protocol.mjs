import { createHash } from 'node:crypto';
import { scoreTrial } from '../intelligence-v2/runner.mjs';
import { planTask } from '../intelligence/retrieval.mjs';

export const STRATEGIES = Object.freeze(['A', 'B', 'C']);
export const BUDGET = Object.freeze({
  maxCalls: 3, maxToolCallsPerCall: 2, maxResponseBytes: 8192,
  maxElapsedMsPerCall: 180000, vmTimeoutMsPerCheck: 100
});

const sha256 = value => createHash('sha256').update(value).digest('hex');
const isId = value => typeof value === 'string' && /^[a-z0-9][a-z0-9._-]{0,79}$/.test(value);
const isHash = value => typeof value === 'string' && /^[0-9a-f]{64}$/.test(value);
const isCount = value => Number.isSafeInteger(value) && value >= 0;
const scoreBudget = {
  maxSourceBytes: BUDGET.maxResponseBytes, timeoutMs: BUDGET.vmTimeoutMsPerCheck,
  maxToolCalls: BUDGET.maxToolCallsPerCall, maxElapsedMs: BUDGET.maxElapsedMsPerCall
};

// The caller gives a digest of the raw hidden fixture. Neither planning nor
// selection takes the fixture itself.
export function freezeStudy(cases) {
  if (!Array.isArray(cases) || cases.length !== 4) throw Error('Expected four frozen cases');
  const seen = new Set();
  return {
    schema: 1,
    budget: BUDGET,
    selection: 'Keep all previously passing public checks. Prefer the first valid primary to the starter on a tie.',
    trigger: 'A public failure, including invalid or missing primary output. A passing probe does not trigger assistance.',
    cases: cases.map(({id, publicSpec, probe, hiddenSha256, starterSource}, index) => {
      if (!isId(id) || seen.has(id) || publicSpec?.id !== id || probe?.id !== id ||
          !isHash(hiddenSha256) || typeof starterSource !== 'string' || !starterSource.trim()) {
        throw Error('Invalid frozen case');
      }
      seen.add(id);
      const starterPublic = publicProbe(probe, starterSource, {
        reviewed: true, metadata: {toolCalls: 0, elapsedMs: 0}
      });
      if (starterPublic.status !== 'scored') throw Error('Invalid starter public result: ' + id);
      return {id, publicSha256: sha256(JSON.stringify(publicSpec)),
        probeSha256: sha256(JSON.stringify(probe)), hiddenSha256,
        starterSha256: sha256(starterSource), starterPublic,
        order: STRATEGIES.map((_, offset) => STRATEGIES[(index + offset) % STRATEGIES.length])};
    })
  };
}

export function publicProbe(probe, source, {reviewed, metadata} = {}) {
  const result = scoreTrial({...probe, budget: scoreBudget}, source, {reviewed, metadata});
  return {status: result.status, ...(result.reason && {reason: result.reason}),
    checks: result.checks.map(({id, kind, pass, error}) => ({id, kind, pass, ...(error && {error})}))};
}

export function trialContext(publicSpec, action, {storeRoot, repoRoot} = {}) {
  const experience = action.retrieval === true;
  return planTask({
    task: {id: publicSpec.id, domain: publicSpec.domain, concerns: [publicSpec.concern],
      skillQueries: publicSpec.skillQueries ?? ['automated regression verification']},
    request: {task: 'engineering.advisory', budgetMicroUsd: 0, allowNetwork: false, allowExperimental: true},
    environment: {ramGiB: 0, vramGiB: 0, readyAdapters: ['native-advisory-plan']},
    experience, storeRoot, repoRoot
  });
}

function verifyPublic(result, baseline) {
  if (!result || !['scored', 'invalid'].includes(result.status) || !Array.isArray(result.checks) ||
      !result.checks.length || result.checks.some(check => !isId(check.id) || typeof check.pass !== 'boolean') ||
      new Set(result.checks.map(check => check.id)).size !== result.checks.length ||
      (result.status === 'invalid' && result.checks.some(check => check.pass)) ||
      (baseline && (baseline.checks.length !== result.checks.length ||
        baseline.checks.some((check, index) => check.id !== result.checks[index].id ||
          check.kind !== result.checks[index].kind)))) throw Error('Mismatched public result');
  // Persist only the public fields the selector reads or the caller can pass
  // to solvers. Inputs, expected outputs, and arbitrary fields are excluded.
  return {status: result.status, ...(result.reason && {reason: result.reason}),
    checks: result.checks.map(({id, kind, pass, error}) => ({id, kind, pass, ...(error && {error})}))};
}

const passes = score => score.status === 'scored' && score.checks.every(check => check.pass);
const failed = score => score.checks.filter(check => !check.pass).map(check => check.id);

export function startTrial(strategy, starterPublic) {
  if (!STRATEGIES.includes(strategy)) throw Error('Unknown strategy');
  const starter = verifyPublic(starterPublic);
  if (starter.status !== 'scored') throw Error('Expected a scored starter');
  return {strategy, starter, calls: [], selected: {attempt: 0, publicResult: starter}};
}

export function nextAction(state) {
  if (state.calls.length >= BUDGET.maxCalls) return null;
  const lastPrimary = state.calls.findLast(call => call.role === 'primary');
  const specialist = state.calls.find(call => call.role === 'specialist');
  const current = lastPrimary?.publicResult ?? state.starter;
  if (lastPrimary && passes(current)) return null;
  const signal = !passes(current);
  const canAssist = !specialist && state.calls.length + 1 < BUDGET.maxCalls;
  if (canAssist && (state.strategy === 'B' || (state.strategy === 'C' && signal))) {
    return {role: 'specialist', retrieval: true, signal,
      reason: state.strategy === 'B' ? 'fixed-assistance' : 'observable-public-failure',
      publicAttempt: lastPrimary?.attempt ?? 0, failedChecks: failed(current)};
  }
  return {role: 'primary', retrieval: false, signal,
    reason: lastPrimary ? 'self-repair' : 'initial-primary',
    publicAttempt: lastPrimary?.attempt ?? 0, failedChecks: failed(current)};
}

function callUsage(usage) {
  const fields = ['toolCalls', 'elapsedMs', 'responseBytes', 'promptBytes', 'inputTokens', 'outputTokens'];
  return Object.fromEntries(fields.map(key => {
    const value = usage?.[key] ?? null;
    if (value !== null && !isCount(value)) throw Error('Invalid call usage: ' + key);
    return [key, value];
  }));
}

function invalidPublic(starter, reason) {
  return {status: 'invalid', reason,
    checks: starter.checks.map(({id, kind}) => ({id, kind, pass: false, error: reason}))};
}

function exceedsBudget(usage) {
  return usage.toolCalls > BUDGET.maxToolCallsPerCall || usage.elapsedMs > BUDGET.maxElapsedMsPerCall ||
    usage.responseBytes > BUDGET.maxResponseBytes;
}

export function recordAttempt(state, {role, publicResult, usage, status = 'completed'}) {
  const action = nextAction(state);
  if (!action || action.role !== role || !['completed', 'error', 'blocked'].includes(status)) {
    throw Error('Attempt does not match the frozen policy');
  }
  const measured = callUsage(usage);
  const entry = {...action, attempt: state.calls.length + 1, status, usage: measured};
  if (exceedsBudget(measured)) entry.status = 'over-budget';
  let selected = state.selected;
  if (role === 'primary') {
    entry.publicResult = entry.status === 'completed'
      ? verifyPublic(publicResult, state.starter) : invalidPublic(state.starter, entry.status);
    const next = entry.publicResult;
    const previous = selected.publicResult;
    const preserves = previous.checks.every((check, index) => !check.pass || next.checks[index].pass);
    const improves = next.checks.some((check, index) => check.pass && !previous.checks[index].pass);
    if (next.status === 'scored' && preserves && (improves || selected.attempt === 0)) {
      selected = {attempt: entry.attempt, publicResult: next};
    }
  }
  return {...state, calls: [...state.calls, entry], selected};
}

export function finishTrial(state) {
  if (nextAction(state)) throw Error('Trial still has a scheduled call');
  const specialist = state.calls.filter(call => call.role === 'specialist');
  const chosen = state.selected.publicResult;
  const total = field => state.calls.every(call => call.usage[field] !== null)
    ? state.calls.reduce((sum, call) => sum + call.usage[field], 0) : null;
  return {strategy: state.strategy, selectedAttempt: state.selected.attempt, publicResult: chosen,
    nativeCalls: state.calls.length,
    specialistCalls: specialist.length, specialistWithoutPublicSignal: specialist.filter(call => !call.signal).length,
    recoveredPublicFailures: state.starter.checks.filter((check, index) => !check.pass && chosen.checks[index].pass).length,
    publicRegressions: state.starter.checks.filter((check, index) => check.pass && !chosen.checks[index].pass).length,
    calls: state.calls,
    usage: Object.fromEntries(Object.keys(callUsage()).map(field => [field, total(field)])),
    hiddenEvaluated: false, activation: false};
}
