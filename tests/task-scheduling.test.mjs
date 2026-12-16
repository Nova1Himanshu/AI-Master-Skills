import assert from 'node:assert/strict';
import test from 'node:test';
import { selectAgent, withContentionRetry } from '../scripts/task-scheduling.mjs';

export function profile(id, overrides = {}) {
  return {
    id, revision: 0, host: 'codex', kind: 'agent', trusted: false, capabilities: ['implementation'],
    permissions: ['read', 'write'], verification: { passed: 0, failed: 0, reference: null },
    limitations: [], status: 'available', quota: null, cost: 'low', slots: 1, ...overrides,
  };
}

const tool = profile('tool', { host: 'local', kind: 'tool' });
const helper = profile('helper');
const lead = profile('lead', {
  kind: 'codex', trusted: true, cost: 'high', verification: { passed: 1, failed: 0, reference: 'verified-fixture' },
});
const task = (category, paths = [], executions = []) => ({
  spec: { capability: 'implementation', paths, scheduling: { class: category, permissions: [] } }, executions,
});

test('resource policy selects deterministic, low-cost and critical routes and explains escalation', () => {
  const roster = [lead, helper, tool];
  const idle = new Map();
  assert.deepEqual(selectAgent(task('routine'), roster, idle), { agent: 'tool', host: 'local', route: 'deterministic', quota: null });
  assert.equal(selectAgent(task('routine'), roster, new Map([['tool', 1]])).agent, 'helper');
  assert.equal(selectAgent(task('critical'), roster, idle).route, 'critical-codex');
  assert.equal(selectAgent(task('architecture'), [helper, tool], idle), null);
  assert.equal(selectAgent(task('security', ['repo.md']), [{ ...lead, permissions: ['read'] }], idle), null);
  assert.equal(selectAgent(task('routine', [], [{ failure: 'interrupted' }]), roster, idle).agent, 'tool');
  const failures = Array.from({ length: 2 }, () => ({ failure: 'implementation-failure' }));
  assert.equal(selectAgent(task('routine', [], failures), roster, idle).route, 'escalated-codex');
});

test('availability, capacity, reliability, capabilities and reported quota affect eligibility', () => {
  const choice = roster => selectAgent(task('complex'), roster, new Map());
  const good = profile('good', { verification: { passed: 4, failed: 0, reference: 'fixture' } });
  assert.equal(choice([helper, good, tool]).agent, 'good');
  for (const status of ['busy', 'unavailable', 'quota-exhausted', 'restricted']) {
    assert.equal(choice([{ ...good, status }]), null);
  }
  assert.equal(choice([{ ...good, capabilities: ['other'] }]), null);
  assert.equal(choice([{ ...good, quota: { remaining: 0, unit: 'requests', reportedAt: 1 } }]), null);
  assert.equal(choice([good]).quota, null);
  assert.deepEqual(choice([{ ...good, quota: { remaining: 12, unit: 'requests', reportedAt: 1 } }]).quota,
    { remaining: 12, unit: 'requests', reportedAt: 1 });
});

test('retry is bounded and does not retry ordinary conflicts', async () => {
  const busy = Object.assign(new Error('busy'), { registryBeginBusy: true });
  const waits = [];
  const options = { retries: 2, wait: async ms => waits.push(ms) };
  await assert.rejects(withContentionRetry(() => { throw busy; }, options), { message: 'busy' });
  assert.deepEqual(waits, [50, 100]);
  waits.length = 0;
  await assert.rejects(withContentionRetry(() => { throw new Error('ownership conflict'); }, options), /ownership conflict/);
  assert.deepEqual(waits, []);
});
