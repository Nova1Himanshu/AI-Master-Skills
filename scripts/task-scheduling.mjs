import { setTimeout as delay } from 'node:timers/promises';

export const agentLimit = 128;
export const attemptLimit = 128;
export const defaultLimits = Object.freeze({ running: 4, writers: 4 });
export const failureReasons = [
  'quota-exhausted', 'provider-unavailable', 'restricted', 'interrupted', 'stalled', 'implementation-failure',
];
const classes = ['routine', 'complex', 'critical', 'security', 'architecture'];
const statuses = ['available', 'busy', 'unavailable', 'quota-exhausted', 'restricted'];
const permissions = ['read', 'write'];
const routes = ['deterministic', 'routine', 'complex', 'critical-codex', 'escalated-codex'];

function integer(value, min, max) {
  return Number.isSafeInteger(value) && value >= min && value <= max;
}

// The registry passes its existing schema validators. This keeps policy independent of task state.
export function validatePolicy(policy, { check, exact }) {
  exact(policy, ['class', 'permissions'], 'task scheduling policy');
  check(classes.includes(policy.class), 'Invalid task scheduling class');
  validatePermissions(policy.permissions, check);
}

function validatePermissions(values, check) {
  check(Array.isArray(values) && values.length <= permissions.length
    && values.every(value => permissions.includes(value)) && new Set(values).size === values.length,
  'Invalid scheduling permissions');
}

export function validateAgent(agent, { check, exact, id, text }) {
  exact(agent, ['id', 'revision', 'host', 'kind', 'trusted', 'capabilities', 'permissions', 'verification',
    'limitations', 'status', 'quota', 'cost', 'slots'], 'agent record');
  id(agent.id, 'agent ID');
  check(agent.id === agent.id.toLowerCase() && integer(agent.revision, 0, Number.MAX_SAFE_INTEGER), 'Invalid agent identity or revision');
  check((agent.host === 'local' && agent.kind === 'tool')
    || (agent.host === 'codex' && ['agent', 'codex'].includes(agent.kind)), 'Unsupported scheduling host or execution kind');
  check(typeof agent.trusted === 'boolean', 'Expected explicit trust flag');
  check(Array.isArray(agent.capabilities) && agent.capabilities.length >= 1 && agent.capabilities.length <= 32
    && new Set(agent.capabilities).size === agent.capabilities.length, 'Invalid agent capabilities');
  for (const cap of agent.capabilities) id(cap, 'agent capability');
  validatePermissions(agent.permissions, check);
  exact(agent.verification, ['passed', 'failed', 'reference'], 'agent verification');
  const { passed, failed, reference } = agent.verification;
  check(integer(passed, 0, 1000000) && integer(failed, 0, 1000000), 'Invalid agent verification counts');
  if (passed || failed || reference !== null) id(reference, 'agent verification reference');
  check(Array.isArray(agent.limitations) && agent.limitations.length <= 8, 'Invalid agent limitations');
  for (const limitation of agent.limitations) text(limitation, 'agent limitation');
  check(statuses.includes(agent.status) && ['low', 'standard', 'high', 'unknown'].includes(agent.cost)
    && integer(agent.slots, 1, defaultLimits.running), 'Invalid agent availability or cost');
  if (agent.quota !== null) {
    exact(agent.quota, ['remaining', 'unit', 'reportedAt'], 'reported quota');
    check(integer(agent.quota.remaining, 0, Number.MAX_SAFE_INTEGER)
      && ['tokens', 'requests'].includes(agent.quota.unit) && integer(agent.quota.reportedAt, 1, 8640000000000000),
    'Invalid reported quota');
  }
}

export function validateLimits(limits, { check, exact }) {
  exact(limits, ['running', 'writers'], 'scheduling limits');
  check(integer(limits.running, 1, defaultLimits.running) && integer(limits.writers, 1, defaultLimits.writers),
    'Scheduling limits must be between 1 and 4');
}

const meters = ['inputTokens', 'outputTokens', 'childInputTokens', 'childOutputTokens',
  'executionMs', 'retries', 'humanInterventions'];

export function validateUsage(usage, { check, exact }) {
  check(usage && typeof usage === 'object' && !Array.isArray(usage), 'Invalid resource usage');
  for (const [meter, reading] of Object.entries(usage)) {
    check(meters.includes(meter), 'Unknown resource meter');
    exact(reading, ['source', 'value'], 'resource reading');
    check(['measured', 'estimated'].includes(reading.source) && integer(reading.value, 0, Number.MAX_SAFE_INTEGER),
      'Invalid resource reading');
  }
}

export function validateAttempts(record, validators, { legacy = false } = {}) {
  const { check, exact, id } = validators;
  check(Array.isArray(record.executions) && record.executions.length === record.attempt
    && record.executions.length <= attemptLimit, 'Invalid execution history');
  const fields = ['agent', 'route', 'failure', 'usage', 'storageRetries'];
  const ids = new Set();
  const last = record.executions.at(-1);
  for (const execution of record.executions) {
    exact(execution, legacy ? fields : [...fields, 'id', 'state'], 'execution record');
    if (!legacy) {
      check(typeof execution.id === 'string' && /^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/.test(execution.id)
        && !ids.has(execution.id), 'Invalid or duplicate execution ID');
      ids.add(execution.id);
      check(execution.state === 'stopped' || (execution === last && execution.state === 'unresolved'),
        'Only the latest execution attempt can remain unresolved');
    }
    id(execution.agent, 'execution agent');
    check(routes.includes(execution.route) && (execution.failure === null || failureReasons.includes(execution.failure))
      && integer(execution.storageRetries, 0, Number.MAX_SAFE_INTEGER), 'Invalid execution outcome');
    validateUsage(execution.usage, validators);
  }
  if (record.attempt) {
    check(last.agent === record.lastAgent, 'Execution history and assignment disagree');
    check(record.status !== 'running' || (last.failure === null && (legacy || last.state === 'unresolved')),
      'Running task requires an unresolved attempt without a reported failure');
    check(legacy || record.status !== 'released' || last.state === 'stopped',
      'Released task requires confirmed termination');
  }
}

export function updateUsage(execution, usage, check) {
  for (const [meter, reading] of Object.entries(usage)) {
    const prior = execution.usage[meter];
    check(prior?.source !== 'measured' || (reading.source === 'measured' && reading.value >= prior.value),
      'Measured counters must remain cumulative within an attempt');
    execution.usage[meter] = reading;
  }
}

function reliability(agent) {
  const { passed, failed } = agent.verification;
  return (passed + 1) / (passed + failed + 2);
}

export function selectAgent(record, agents, slotsUsed) {
  const policy = record.spec.scheduling;
  const escalated = record.executions.filter(item => item.failure === 'implementation-failure').length >= 2;
  const critical = ['critical', 'security', 'architecture'].includes(policy.class);
  const routine = policy.class === 'routine' && !escalated;
  const required = new Set(['read', ...policy.permissions]);
  if (record.spec.paths.length) required.add('write');
  const eligible = agents.filter(agent =>
    agent.status === 'available' && agent.quota?.remaining !== 0
    && (slotsUsed.get(agent.id) ?? 0) < agent.slots
    && agent.capabilities.includes(record.spec.capability)
    && [...required].every(permission => agent.permissions.includes(permission))
    && (critical || escalated
      ? agent.kind === 'codex' && agent.trusted && agent.verification.passed > 0
      : agent.kind !== 'codex')
    && (policy.class !== 'complex' || agent.kind !== 'tool'));
  if (!eligible.length) return null;

  const preferredKind = ['tool', 'agent', 'codex'];
  const costs = ['low', 'standard', 'high', 'unknown'];
  eligible.sort((left, right) =>
    (routine ? preferredKind.indexOf(left.kind) - preferredKind.indexOf(right.kind)
      || costs.indexOf(left.cost) - costs.indexOf(right.cost) : 0)
    || reliability(right) - reliability(left)
    || (slotsUsed.get(left.id) ?? 0) - (slotsUsed.get(right.id) ?? 0)
    || (left.id === right.id ? 0 : left.id < right.id ? -1 : 1));
  const agent = eligible[0];
  const route = escalated ? 'escalated-codex' : critical ? 'critical-codex'
    : agent.kind === 'tool' ? 'deterministic' : routine ? 'routine' : 'complex';
  return { agent: agent.id, host: agent.host, route, quota: agent.quota };
}

export function markBeginContention(error) {
  if (error.code === 'ERR_SQLITE_ERROR' && (error.errcode & 255) === 5) error.registryBeginBusy = true;
}

// Only a refused BEGIN can be retried. The operation keeps its original revision and attempt.
export async function withContentionRetry(operation, { retries = 1, wait = delay } = {}) {
  if (!integer(retries, 0, 2)) throw new Error('SQLite contention retries must be between 0 and 2');
  for (let attempt = 0; ; attempt++) {
    try {
      return operation(attempt);
    } catch (error) {
      if (!error.registryBeginBusy || attempt === retries) throw error;
      await wait(50 * (attempt + 1));
    }
  }
}
