import fs from 'node:fs';
import path from 'node:path';
import { append, digest, inspect } from '../experience/store.mjs';

const baselineRevision = 'c6e752a53f1e5719d74ea4e0635bf35915ccb2ad';
const candidateRevision = '95f40e1e483cb7f573edb14377c290e3a5a2f3bc';
const reviewReference = 'https://github.com/Nova1Himanshu/AI-Master-Skills/pull/18';
const sourceTask = 'product.admissions';
const sourceAdapter = 'native-product-review';
const sourceDomain = 'school-admissions';

const artifacts = {
  apiBaseline: {
    reference: 'integration/baseline.txt',
    sha256: '58d7a15de7995a6d8aad02366df247c75e83ec7116db04f27515a80dc1c74a32',
    revision: baselineRevision
  },
  apiCandidate: {
    reference: 'integration/candidate.txt',
    sha256: '886c25689fae0c63e527412551c59b55e4d98f46031db0272c23aa78123cf712',
    revision: candidateRevision
  },
  browserBaseline: {
    reference: 'reviewer/baseline-browser.json',
    sha256: 'ea0e46dc29cd593e7bdbfbd4e26594edca0f2c252afb10e8c07ebe3577c3d9f1',
    revision: baselineRevision
  },
  browserCandidate: {
    reference: 'reviewer/candidate-browser.json',
    sha256: 'c4fae575de273db85103b4c499701a48aef135aef85b05c1b2129a83242c28c0',
    revision: candidateRevision
  }
};

const principles = [
  {
    concern: 'commit-boundary',
    objective: 'Report the outcome of atomic admissions state writes accurately.',
    baseline: 'The state file committed successfully, then a simulated redundant cleanup error caused HTTP 500.',
    candidate: 'The identical injected-failure test returned HTTP 201 and the state persisted.',
    baselineStrategy: 'Apply one failure outcome path to write, replacement, and final cleanup.',
    strategy: 'Use the successful replacement as the publication decision.',
    guidance: 'Identify the operation that actually commits state. Classify later housekeeping errors separately from commit failures, and check both the reported result and saved state under an injected fault.',
    applicability: 'Use only when the commit point and post-commit cleanup have separate effects. Do not infer power-loss durability or multi-writer safety from a successful replacement.',
    evidence: ['apiBaseline', 'apiCandidate']
  },
  {
    concern: 'stale-state',
    objective: 'Bring a stale admissions tab back to authoritative availability.',
    baseline: 'A peer tab still displayed open capacity after the server rejected its request for a full slot.',
    candidate: 'The peer tab converged on the full slot and current count without manual reload in the same browser checklist.',
    baselineStrategy: 'Retain each tab snapshot until explicit refresh.',
    strategy: 'Reconcile invalidated local state from the authoritative snapshot.',
    guidance: 'Treat a conflict or change notification as a signal to reconcile local state against the authority. Avoid retrying a write blindly or assuming a notification contains complete state.',
    applicability: 'Use when the state authority is identifiable and the client can refresh without discarding unrelated local work. The source evaluated same-browser tabs, so delivery outside that setting needs separate tests.',
    evidence: ['browserBaseline', 'browserCandidate']
  },
  {
    concern: 'focus-continuity',
    objective: 'Keep keyboard interaction predictable through an admissions update.',
    baseline: 'After keyboard submit the browser moved focus to the document body.',
    candidate: 'Keyboard submit focused the named receipt, and peer synchronization preserved focus on the alias field.',
    baselineStrategy: 'Disable submission during the request without directing focus after completion.',
    strategy: 'Preserve keyboard context during async updates.',
    guidance: 'Distinguish a user-triggered completion from a background update. Check where focus lands after content changes, then preserve an active control when it still exists or select a meaningful fallback when it is removed.',
    applicability: 'Use with tracked focus and state changes that can remove or replace controls. The observed result is Chrome keyboard and accessibility-tree behavior. Manual screen-reader speech was outside the source checks.',
    evidence: ['browserBaseline', 'browserCandidate']
  },
  {
    concern: 'normalization',
    objective: 'Accept the documented admissions alias grammar and retain duplicate detection.',
    baseline: 'The documented leading-hyphen alias was rejected with HTTP 400.',
    candidate: 'The alias was accepted after normalization, a normalized duplicate returned HTTP 409, and punctuation-only input still failed.',
    baselineStrategy: 'Require an alphanumeric first character in the accepted alias grammar.',
    strategy: 'Separate the documented grammar from normalization and test their boundary.',
    guidance: 'Check that normalization, validation, and equality apply a compatible grammar. Test a valid boundary case and a nearby invalid case, plus a duplicate that differs only before normalization.',
    applicability: 'Use only with a task-specific grammar and equivalence rule. The admissions ASCII alias policy is evidence for the testing approach, not a reusable identifier standard.',
    evidence: ['apiBaseline', 'apiCandidate']
  }
];

export const productConcerns = Object.freeze(principles.map(({ concern }) => concern));

function wrap(record) {
  return { record, sha256: digest(JSON.stringify(record, null, 2) + '\n') };
}

export function productLessons() {
  return principles.map(({ concern, objective, baseline, candidate, baselineStrategy, strategy, guidance, applicability, evidence }) => {
    const [failedEvidence, passedEvidence] = evidence.map(key => artifacts[key]);
    const common = { schema: 1, task: sourceTask, adapter: sourceAdapter };
    const negative = wrap({
      ...common, kind: 'experience', id: 'product-baseline-' + concern, objective,
      outcome: 'failure', strategy: baselineStrategy, observation: baseline, evidence: { ...failedEvidence }
    });
    const positive = wrap({
      ...common, kind: 'experience', id: 'product-candidate-' + concern, objective,
      outcome: 'success', strategy, observation: candidate, evidence: { ...passedEvidence }
    });
    const advice = wrap({
      ...common, kind: 'lesson', id: 'product-lesson-' + concern,
      sourceId: positive.record.id, sourceSha256: positive.sha256, action: 'check', guidance,
      review: { reviewer: 'CAP-PRODUCT-001 independent review', reference: reviewReference }
    });
    return { concern, sourceDomain, applicability, negative, positive, advice };
  });
}

export function seedProductLessons({ storeRoot, evidenceRoot }) {
  for (const { reference, sha256 } of Object.values(artifacts)) {
    const file = path.join(evidenceRoot, reference);
    if (!fs.lstatSync(file).isFile() || digest(fs.readFileSync(file)) !== sha256) {
      throw Error('Product evidence hash or file type mismatch: ' + reference);
    }
  }
  const expected = productLessons().flatMap(({ negative, positive, advice }) => [negative, positive, advice]);
  const existing = new Map(inspect(storeRoot).map(row => [row.record.id, row.sha256]));
  // Reject conflicts before adding anything. Retrying a partially seeded store is safe.
  for (const { record, sha256 } of expected) {
    if (existing.has(record.id) && existing.get(record.id) !== sha256) {
      throw Error('Product experience conflicts with pinned record: ' + record.id);
    }
  }
  let inserted = 0;
  for (const { record } of expected) {
    if (!existing.has(record.id)) {
      append(storeRoot, record);
      inserted++;
    }
  }
  return { inserted, total: expected.length };
}
