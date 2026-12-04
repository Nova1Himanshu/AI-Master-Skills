import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { digest } from '../experience/store.mjs';
import { planTask } from './retrieval.mjs';
import { productLessons, seedProductLessons } from './product-lessons.mjs';

const request = { task: 'engineering.advisory', budgetMicroUsd: 0, allowNetwork: false, allowExperimental: true };
const environment = { ramGiB: 0, vramGiB: 0, readyAdapters: ['native-advisory-plan'] };
const task = {
  id: 'calibration-publish', domain: 'industrial-instrumentation',
  skillQueries: ['industrial calibration persistence', 'atomic publication regression verification'],
  concerns: ['commit-boundary']
};

function fixture(t) {
  const parent = fs.mkdtempSync(path.join(os.tmpdir(), 'intelligence-retrieval-'));
  t.after(() => fs.rmSync(parent, { recursive: true, force: true }));
  const storeRoot = path.join(parent, 'store');
  fs.mkdirSync(storeRoot);
  return { parent, storeRoot };
}

function store(storeRoot, rows) {
  for (const entry of rows) {
    const { record, sha256 } = entry;
    fs.writeFileSync(path.join(storeRoot, record.id + '.json'), JSON.stringify({ record, sha256 }));
  }
}

const wrap = record => ({ record, sha256: digest(JSON.stringify(record, null, 2) + '\n') });

test('both arms choose the same real indexed skills and route', t => {
  const { storeRoot } = fixture(t);
  store(storeRoot, productLessons().flatMap(({ negative, positive, advice }) => [negative, positive, advice]));
  const baseline = planTask({ task, request, environment, experience: false });
  const treatment = planTask({ task, request, environment, storeRoot });
  assert.deepEqual(treatment.skills, baseline.skills);
  assert.deepEqual(treatment.route, baseline.route);
  assert.deepEqual(treatment.skills.map(skill => skill.name), ['electronics-instrumentation', 'automated-regression-verification']);
  assert.deepEqual(baseline.lessons, []);
  assert.deepEqual(baseline.hypotheses, []);
  assert.equal(treatment.route.executionPerformed, false);
  assert.equal(treatment.activation, false);
  assert.equal(treatment.reviewRequired, true);
});

test('each distinct concern returns only its scoped lesson, evidence and boundary', t => {
  const { storeRoot } = fixture(t);
  const references = productLessons();
  store(storeRoot, references.flatMap(({ negative, positive, advice }) => [negative, positive, advice]));
  for (const { concern, negative, positive, advice, applicability } of references) {
    const result = planTask({ task: { ...task, concerns: [concern] }, request, environment, storeRoot });
    assert.equal(result.lessons.length, 1);
    const [lesson] = result.lessons;
    assert.equal(lesson.id, advice.record.id);
    assert.equal(lesson.scope, 'cross-domain');
    assert.equal(lesson.applicability, applicability);
    assert.deepEqual(lesson.evidence, { priorFailure: negative.record.evidence, checkedOutcome: positive.record.evidence });
    assert.equal(result.hypotheses[0].recurring, false);
    assert.equal(result.hypotheses[0].activation, false);
  }
  const unrelated = planTask({ task: { ...task, concerns: [] }, request, environment, storeRoot });
  const sameDomain = planTask({ task: { ...task, domain: 'school-admissions' }, request, environment, storeRoot });
  assert.deepEqual(unrelated.lessons, []);
  assert.deepEqual(sameDomain.lessons, []);
});

test('missing or altered entries do not transfer even when recomputed hashes are internally valid', t => {
  const { storeRoot } = fixture(t);
  const { negative, positive, advice } = productLessons()[0];
  store(storeRoot, [positive, advice]);
  const plan = () => planTask({ task, request, environment, storeRoot });
  assert.deepEqual(plan().lessons, []);
  store(storeRoot, [negative, wrap({ ...advice.record, guidance: 'An unreviewed change.' })]);
  assert.deepEqual(plan().lessons, []);
  store(storeRoot, [advice]);
  assert.equal(plan().lessons.length, 1);
  store(storeRoot, [{ ...advice, record: { ...advice.record, guidance: 'Stale hash.' } }]);
  assert.throws(plan, /hash or identity mismatch/);
});

test('the router can block the experimental profile before touching any experience store', () => {
  const denied = { ...request, allowExperimental: false };
  const result = planTask({ task, request: denied, environment });
  assert.equal(result.route.status, 'blocked');
  assert.deepEqual(result.lessons, []);
  assert.throws(() => planTask({ task, request, environment }), /store is required/i);
  assert.throws(() => planTask({ task: { ...task, concerns: ['unreviewed'] }, request, environment }), /Invalid task/);
});

test('profile-specific eligible experience takes priority and result count is capped', t => {
  const { storeRoot } = fixture(t);
  const { negative, positive, advice } = productLessons()[0];
  const exactSource = wrap({
    ...positive.record, id: 'calibration-example', task: task.id, adapter: 'native-advisory-plan'
  });
  const exact = wrap({
    ...advice.record, id: 'calibration-review', task: task.id, adapter: 'native-advisory-plan',
    sourceId: exactSource.record.id, sourceSha256: exactSource.sha256
  });
  store(storeRoot, [negative, positive, advice, exactSource, exact]);
  const unrelated = planTask({ task: { ...task, id: 'other-bench' }, request, environment, storeRoot });
  assert.deepEqual(unrelated.lessons.map(({ scope }) => scope), ['cross-domain']);
  store(storeRoot, [wrap({ ...exact.record, id: 'calibration-review-second' })]);
  const result = planTask({ task, request, environment, storeRoot });
  assert.deepEqual(result.lessons.map(({ scope }) => scope), ['exact', 'exact']);
});

test('product seeding rejects mismatched artifact bytes before adding records', t => {
  const { parent, storeRoot } = fixture(t);
  fs.mkdirSync(path.join(parent, 'integration'));
  fs.writeFileSync(path.join(parent, 'integration', 'baseline.txt'), 'altered artifact');
  assert.throws(() => seedProductLessons({ storeRoot, evidenceRoot: parent }), /evidence hash/);
  assert.deepEqual(fs.readdirSync(storeRoot), []);
});
