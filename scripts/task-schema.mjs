import path from 'node:path';
import { createHash, randomUUID } from 'node:crypto';
import { validateAttempts, validatePolicy } from './task-scheduling.mjs';

export const queued = 'queued';
export const running = 'running';
export const blocked = 'blocked';
export const review = 'ready-for-review';
export const verified = 'verified';
export const released = 'released';

export function check(condition, message) {
  if (!condition) throw new Error(message);
}

export function exact(value, keys, label) {
  check(value && typeof value === 'object' && !Array.isArray(value)
    && Object.keys(value).length === keys.length && keys.every(key => Object.hasOwn(value, key)), 'Invalid ' + label + ' fields');
}

const credential = /(?:-----BEGIN |:\/\/|@[^/\s]+\.|(?:api[_ -]?key|password|secret|token)\s*[:=]|\b(?:sk-[\w-]{16,}|gh[pousr]_[\w-]{20,}|github_pat_[\w-]{15,}|AKIA[A-Z0-9]{16}|Bearer\s+\S+))/i;

export function text(value, label, length = 240) {
  check(typeof value === 'string' && value.length > 0 && value.length <= length
    && value === value.trim() && !/[\x00-\x1f\x7f]/.test(value) && !credential.test(value), 'Invalid or sensitive ' + label);
}

export function id(value, label = 'identifier') {
  text(value, label, 96);
  check(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/.test(value), 'Invalid ' + label);
}

export function sha(value, label = 'commit SHA') {
  check(typeof value === 'string' && /^(?:[0-9a-f]{40}|[0-9a-f]{64})$/.test(value), 'Invalid ' + label + ' (expected full lowercase SHA)');
}

function digestHex(value) {
  check(typeof value === 'string' && /^[0-9a-f]{64}$/.test(value), 'Invalid evidence digest');
}

export function digest(value) {
  return createHash('sha256').update(value).digest('hex');
}

function array(values, validator, label, limit = 100) {
  check(Array.isArray(values) && values.length <= limit, 'Invalid ' + label + ' list');
  for (const value of values) validator(value, label);
  check(new Set(values).size === values.length, 'Duplicate ' + label);
}

export function ref(value) {
  text(value, 'branch ref', 200);
  check(value.startsWith('refs/heads/') && !/[ ~^:?*[\x5c]/.test(value) && !value.includes('..')
    && !value.includes('@{') && value.split('/').every(part => part && !part.startsWith('.') && !part.endsWith('.') && !part.endsWith('.lock')), 'Invalid local branch ref');
}

function absolute(value, label) {
  text(value, label, 1024);
  check(path.posix.isAbsolute(value) || /^[a-z]:[/\\]/i.test(value), 'Expected absolute ' + label);
}

function relative(value, label) {
  text(value, label, 320);
  check(!/[\\:]/.test(value) && value.split('/').every(part => part && !['.', '..'].includes(part)), 'Invalid relative ' + label);
}

function time(value) {
  check(Number.isSafeInteger(value) && value > 0 && value <= 8640000000000000, 'Invalid timestamp');
}

const validators = { check, exact, id, text };

export function specification(value) {
  const hasPolicy = value && Object.hasOwn(value, 'scheduling');
  const fields = ['id', 'objective', 'coordinator', 'capability', 'dependencies', 'repository', 'worktree', 'branch', 'baseline', 'paths'];
  exact(value, hasPolicy ? [...fields, 'scheduling'] : fields, 'task specification');
  if (hasPolicy) validatePolicy(value.scheduling, validators);
  id(value.id, 'task ID');
  text(value.objective, 'objective');
  id(value.coordinator, 'coordinator');
  id(value.capability, 'capability');
  array(value.dependencies, id, 'dependency');
  check(!value.dependencies.includes(value.id), 'Task cannot depend on itself');
  absolute(value.repository, 'repository');
  absolute(value.worktree, 'worktree');
  ref(value.branch);
  sha(value.baseline, 'baseline SHA');
  array(value.paths, relative, 'owned path');
}

export function checkpoint(value, candidate) {
  exact(value, ['completed', 'remaining', 'blockers', 'nextAction', 'evidence'], 'checkpoint');
  for (const name of ['completed', 'remaining', 'blockers']) array(value[name], text, name);
  if (value.nextAction !== null) text(value.nextAction, 'next action');
  array(value.evidence, item => {
    exact(item, ['check', 'commit', 'exitCode', 'artifact', 'sha256'], 'evidence');
    id(item.check, 'check name');
    sha(item.commit, 'checked SHA');
    check(Number.isInteger(item.exitCode) && item.exitCode >= 0 && item.exitCode <= 255, 'Invalid evidence exit code');
    relative(item.artifact, 'evidence reference');
    digestHex(item.sha256);
    check(item.commit === candidate, 'Evidence must name the current candidate');
  }, 'evidence', 32);
  check(new Set(value.evidence.map(item => item.check)).size === value.evidence.length, 'Duplicate check name');
}

const recordFields = ['spec', 'revision', 'status', 'attempt', 'lastAgent', 'leaseUntil', 'candidate', 'checkpoint', 'approval'];

export function legacyTask(value, version) {
  if (version === 4) {
    task(value, { legacyExecutions: true });
    if (!value.spec.scheduling) return value;
    return task({
      ...value,
      executions: value.executions.map((execution, index) => ({
        ...execution,
        id: randomUUID(),
        // v4 required a stop attestation for replaced and released attempts only.
        state: index < value.attempt - 1 || value.status === released ? 'stopped' : 'unresolved',
      })),
    });
  }
  const fields = recordFields.concat(version >= 2 ? ['reviewHistory'] : [], version >= 3 ? ['writer'] : []);
  exact(value, fields, 'legacy task record');
  check(!value.spec?.scheduling, 'Unsupported scheduling policy in legacy task');
  check(version !== 1 || value.status !== released, 'Invalid v1 task status');
  return task({ reviewHistory: [], writer: null, ...value });
}

function validateDecision(value) {
  if (value.candidate !== null) sha(value.candidate, 'candidate SHA');
  if (value.checkpoint !== null) checkpoint(value.checkpoint, value.candidate);
  if ([blocked, released].includes(value.status)) check(value.checkpoint?.blockers.length && value.checkpoint.nextAction, 'Inactive task requires a blocker and next action');
  if ([review, verified].includes(value.status)) {
    check(value.candidate && value.checkpoint?.evidence.length && !value.checkpoint.blockers.length
      && !value.checkpoint.remaining.length && value.checkpoint.evidence.every(item => item.exitCode === 0), 'Review requires a candidate and passing checks');
  }
  if (value.approval !== null) {
    exact(value.approval, ['owner', 'candidate', 'targetRef', 'targetSha', 'decision', 'recordedAt'], 'integration approval');
    check(value.status === verified && value.approval.candidate === value.candidate, 'Approval must bind the verified candidate');
    id(value.approval.owner, 'approval owner');
    ref(value.approval.targetRef);
    sha(value.approval.targetSha, 'approved target SHA');
    id(value.approval.decision, 'decision reference');
    time(value.approval.recordedAt);
  }
}

export function task(value, { legacyExecutions = false } = {}) {
  const fields = [...recordFields, 'reviewHistory', 'writer'];
  exact(value, value?.spec?.scheduling ? [...fields, 'executions'] : fields, 'task record');
  specification(value.spec);
  check(Number.isSafeInteger(value.revision) && Number.isSafeInteger(value.attempt)
    && value.attempt >= 0 && value.revision >= value.attempt, 'Invalid task counters');
  check([queued, running, blocked, review, verified, released].includes(value.status), 'Invalid task status');
  if (value.status === queued) {
    check(value.revision === 0 && value.attempt === 0 && value.lastAgent === null && value.candidate === null
      && value.checkpoint === null, 'Invalid queued task');
  } else {
    check(value.attempt > 0, 'Missing task attempt');
    id(value.lastAgent, 'assigned agent');
  }
  if (value.status === running) time(value.leaseUntil);
  else check(value.leaseUntil === null, 'Inactive task has an active lease');
  if (value.writer !== null) {
    check(value.spec.paths.length && [running, blocked, review].includes(value.status), 'Writer identity requires an active reservation');
    exact(value.writer, ['repository', 'worktree'], 'writer identity');
    for (const key of ['repository', 'worktree']) {
      check(typeof value.writer[key] === 'string' && /^\d{1,24}:[1-9]\d{0,23}:-?\d{1,24}$/.test(value.writer[key]), 'Invalid local writer identity');
    }
  }
  if (value.spec.scheduling) validateAttempts(value, validators, { legacy: legacyExecutions });
  validateDecision(value);
  check(Array.isArray(value.reviewHistory), 'Invalid review history');
  let lastRevision = 0;
  let lastAttempt = 0;
  for (const entry of value.reviewHistory) {
    exact(entry, ['revision', 'status', 'attempt', 'lastAgent', 'candidate', 'checkpoint', 'approval',
      'disposition', 'reason', 'nextAction', 'recordedAt'], 'review history entry');
    check(Number.isSafeInteger(entry.revision) && entry.revision > lastRevision && entry.revision < value.revision
      && Number.isSafeInteger(entry.attempt) && entry.attempt > 0 && entry.attempt >= lastAttempt
      && entry.attempt <= value.attempt && entry.attempt <= entry.revision, 'Invalid review history counters');
    check([running, blocked, review, verified].includes(entry.status), 'Invalid archived status');
    check(entry.disposition === 'retain' || (entry.disposition === 'release' && entry === value.reviewHistory.at(-1)
      && value.status === released && entry.revision === value.revision - 1), 'Invalid archived reservation disposition');
    id(entry.lastAgent, 'archived agent');
    text(entry.reason, 'return reason');
    text(entry.nextAction, 'return next action');
    time(entry.recordedAt);
    validateDecision(entry);
    lastRevision = entry.revision;
    lastAttempt = entry.attempt;
  }
  if (value.status === released) check(value.reviewHistory.at(-1)?.disposition === 'release' && value.candidate === null, 'Invalid released task');
  return value;
}
