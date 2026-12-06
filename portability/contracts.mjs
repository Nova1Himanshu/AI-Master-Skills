import { digest } from '../scripts/registry.mjs';

const revision = /^[a-f0-9]{40}(?:[a-f0-9]{24})?$/;
const identifier = /^[a-z][a-z0-9.-]{0,63}$/;
const actions = new Map([['scene.inspect', 'read'], ['evidence.read', 'read'], ['scene.update', 'write']]);
const roles = new Map([['observer', 'read'], ['reviewer', 'read'], ['operator', 'write']]);
const events = new Set(['tool.requested', 'tool.completed']);
const outcomes = new Set(['passed', 'failed', 'skipped', 'timeout', 'denied', 'unsupported']);
const hexDigest = /^[a-f0-9]{64}$/;

export function authorizeIntent(request, grant) {
  const actionScope = actions.get(request.action);
  const roleScope = roles.get(request.role);
  if (!events.has(request.event) || !actionScope || !roleScope) return 'unsupported';
  if (request.event !== 'tool.requested' || !revision.test(request.candidate) || !revision.test(request.target) ||
    grant?.candidate !== request.candidate || grant?.target !== request.target || grant?.role !== request.role || grant?.action !== request.action ||
    (roleScope === 'read' && actionScope !== 'read')) return 'denied';
  const memory = request.memory;
  if (memory && (!['run', 'project'].includes(memory.scope) || memory.disclosure !== 'internal' ||
    !Number.isSafeInteger(memory.retentionDays) || memory.retentionDays < 1 || memory.retentionDays > 30 ||
    (request.role === 'observer' && memory.scope !== 'run'))) return 'denied';
  return 'authorized';
}

export function judgeEvidence(reference, observed, bytes) {
  if (!identifier.test(reference.runner) || !revision.test(reference.fixture) || !revision.test(reference.candidate) || !revision.test(reference.target) ||
    !observed || !outcomes.has(observed.outcome) || !hexDigest.test(observed.artifactSha256) || !(bytes instanceof Uint8Array) || digest(bytes) !== observed.artifactSha256) return 'unverified';
  let artifact;
  try { artifact = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes)); } catch { return 'unverified'; }
  if (!artifact || !Object.hasOwn(artifact, 'value') || artifact.outcome !== observed.outcome) return 'unverified';
  for (const key of ['runner', 'fixture', 'candidate', 'target']) {
    if (artifact[key] !== observed[key]) return 'unverified';
    if (observed[key] !== reference[key]) return 'contradicted';
  }
  if (observed.outcome === 'skipped' || observed.outcome === 'timeout') return 'unverified';
  return observed.outcome === 'passed' && Object.is(artifact.value, reference.expectedValue) ? 'verified' : 'contradicted';
}
