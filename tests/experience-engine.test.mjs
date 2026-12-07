import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { readIndex } from '../scripts/discover.mjs';
import {
  analyzeExperiences,
  approveCandidateToCollective,
  createAntigravityObserver,
  deleteProjectExperiences,
  generateCandidate,
  hashIdentifier,
  loadProjectExperiences,
  recordProjectExperience,
  recordRejectedLesson,
  retrieveLessons,
  revokeConsent,
  sanitizeExperience,
  setConsent,
  verifyCandidateInIsolation,
} from '../portability/experience-engine.mjs';
import { handleAntigravityHook } from '../scripts/antigravity-hook-observer.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const index = readIndex(root);

const stage = (t) => {
  const dir = fs.mkdtempSync(path.join(fs.realpathSync.native(os.tmpdir()), 'exp-mvp-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
};

test('privacy gate, revocable consent, and malicious input protections fail closed', async (t) => {
  const storeDir = stage(t);
  const projectId = 'proj-alpha';
  const actorId = 'dev-1';

  // Collection blocked before opt-in
  assert.throws(() => recordProjectExperience(storeDir, {
    schemaVersion: 1, consent: true, projectHash: hashIdentifier(projectId),
    host: 'antigravity', model: 'gemini-4-hydrogen', libraryVersion: '511e0e7',
    taskDomain: 'security', taskSummary: 'Test', signalKind: 'failure', outcome: 'failure',
    evidenceType: 'observed', catalogUsage: {}, observation: 'None',
  }), /disabled or consent was revoked/);

  setConsent(storeDir, { projectId, actorId, optedIn: true });

  // Reject secrets, emails, local home paths, and __proto__ keys
  const base = {
    schemaVersion: 1, consent: true, projectHash: hashIdentifier(projectId),
    host: 'antigravity', model: 'gemini-4-hydrogen', libraryVersion: '511e0e7',
    taskDomain: 'security', taskSummary: 'Check config', signalKind: 'failure', outcome: 'failure',
    evidenceType: 'observed', catalogUsage: {}, observation: 'Clean observation',
  };
  assert.throws(() => sanitizeExperience({ ...base, observation: 'leaked ghp_1234567890123456789012345' }), /sensitive pattern/);
  assert.throws(() => sanitizeExperience({ ...base, observation: 'user@example.org' }), /sensitive pattern/);
  assert.throws(() => sanitizeExperience({ ...base, observation: 'C:\\Users\\alice\\secret.txt' }), /sensitive pattern/);
  assert.throws(() => sanitizeExperience(JSON.parse('{"schemaVersion":1,"__proto__":{"polluted":true}}')), /unsafe object key/);

  // Untrusted script/shell payloads are stored as inert data only
  const inert = recordProjectExperience(storeDir, { ...base, observation: '<script>alert(1)</script> $(echo pwn)' });
  assert.equal(inert.observation, '<script>alert(1)</script> $(echo pwn)');

  // Revoking consent stops further collection and deletion removes project records
  revokeConsent(storeDir, { projectId, actorId });
  assert.throws(() => recordProjectExperience(storeDir, base), /revoked/);
  assert.deepEqual(await handleAntigravityHook({ storeDir, projectId, payload: { hookEventName: 'PostToolUse', toolCall: { id: 'x', name: 'run_command' } } }), {});
  const del = deleteProjectExperiences(storeDir, { projectId, actorId });
  assert.equal(del.deleted, true);
  assert.equal(del.optedIn, false);
  assert.deepEqual(loadProjectExperiences(storeDir, hashIdentifier(projectId)), []);
});

test('live automatic Antigravity observation captures 5-stage usage, generates candidate, verifies on unfamiliar task, and retrieves lesson', (t) => {
  const storeDir = stage(t);
  const projectDir = stage(t);
  const projectId = 'live-config-validator';
  setConsent(storeDir, { projectId, actorId: 'antigravity-user', optedIn: true });

  // 1. Live task: build & verify a strict JSON config validator using catalog skills automatically
  const observer = createAntigravityObserver({
    storeDir,
    projectId,
    model: 'gemini-4-hydrogen',
    libraryVersion: '511e0e7',
    taskDomain: 'config-validation',
    taskSummary: 'Validate runtime JSON config with negative control and boundary checks',
  });

  // Step A: automatic discovery observation (captures discovery gap first, then exact match)
  const miss = observer.observeDiscover(index, { positionals: ['config', 'regression', 'oracle', 'boundary'], values: { limit: '3' } });
  assert.equal(miss.length, 0);
  const hits = observer.observeDiscover(index, { positionals: ['regression'], values: { limit: '3' } });
  assert.ok(hits.some((h) => h.name === 'automated-regression-verification'));

  // Step B: select, read, apply, and verify in isolated projectDir
  observer.observeSelect('automated-regression-verification');
  const guideText = observer.observeRead('automated-regression-verification', 'SKILL.md', root);
  assert.ok(guideText.includes('negative control'));

  const validatorTest = path.join(projectDir, 'config-check.test.mjs');
  const testCode = `
import test from 'node:test';
import assert from 'node:assert/strict';
const validatePort = (p) => Number.isInteger(p) && p >= 1 && p <= 65535;
test('port boundary and negative control', () => {
  assert.equal(validatePort(0), false);
  assert.equal(validatePort(65535), true);
  assert.equal(validatePort(65536), false);
});
`;
  fs.writeFileSync(validatorTest, testCode, 'utf8');
  const out = execFileSync(process.execPath, ['--test', validatorTest], { cwd: projectDir, env: { ...process.env, NODE_TEST_CONTEXT: undefined }, encoding: 'utf8' });
  observer.observeApply('automated-regression-verification', true, 'Applied negative-control and boundary oracle pattern');

  const captured = observer.observeVerification({
    passed: 1,
    total: 1,
    evidenceBytes: Buffer.from(out, 'utf8'),
    signalKind: 'discovery_gap',
    observation: 'Multi-term query missed skill until narrowed; skill applied cleanly to config validation',
  });

  assert.equal(captured.evidenceType, 'observed');
  assert.ok(captured.catalogUsage.discovered.includes('automated-regression-verification'));
  assert.ok(captured.catalogUsage.discovered.length > captured.catalogUsage.selected.length);
  assert.deepEqual(captured.catalogUsage.selected, ['automated-regression-verification']);
  assert.deepEqual(captured.catalogUsage.read, ['automated-regression-verification']);
  assert.deepEqual(captured.catalogUsage.applied, ['automated-regression-verification']);
  assert.deepEqual(captured.catalogUsage.demonstrablyUseful, ['automated-regression-verification']);
  assert.equal(captured.metrics.inputTokens, null);
  assert.equal(typeof captured.metrics.durationMs, 'number');

  // 2. Analyze: single-occurrence stays project_only (no automatic global promotion)
  const localRecords = loadProjectExperiences(storeDir, observer.projectHash);
  const findings = analyzeExperiences(localRecords, index);
  assert.equal(findings.length, 1);
  assert.equal(findings[0].scope, 'project_only');
  assert.equal(findings[0].autoPromoteGlobally, false);
  assert.equal(findings[0].action, 'update-existing');

  // 3. Duplicate check vs semantic contradiction separation + rejected lesson preservation
  const existingEntry = index.find((e) => e.name === 'automated-regression-verification');
  const dupCand = generateCandidate(findings[0], index, {
    title: 'Duplicate',
    summary: existingEntry.description,
    instructions: 'No-op',
  });
  assert.equal(dupCand.duplicateDetected, true);
  assert.equal(dupCand.status, 'rejected_duplicate');

  const candidate = generateCandidate(findings[0], index, {
    title: 'Add multi-term discovery cue to automated-regression-verification',
    summary: 'Note narrow discovery terms and apply boundary/negative controls to config schemas.',
    instructions: 'Search with single terms (e.g. regression) or --any; pair boundary checks with failing negative controls.',
  });
  assert.equal(candidate.duplicateDetected, false);
  assert.equal(candidate.contradictionReview, 'requires_human_review');

  // Verify a failing candidate is preserved in rejected/lessons.jsonl
  const badVerified = verifyCandidateInIsolation(candidate, 'import assert from "node:assert/strict"; import test from "node:test"; test("fail", () => assert.equal(1, 2));');
  assert.equal(badVerified.status, 'rejected');
  const rejectedEntry = recordRejectedLesson(storeDir, badVerified);
  assert.equal(rejectedEntry.id, candidate.id);

  // 4. Verify candidate on an unfamiliar held-out task (event-stream monotonicity) in isolated sandbox
  const unfamiliarTest = `
import test from 'node:test';
import assert from 'node:assert/strict';
const isMonotonic = (seq) => seq.every((v, i) => i === 0 || v > seq[i - 1]);
test('unfamiliar event-stream boundary and negative control', () => {
  assert.equal(isMonotonic([1, 2, 3]), true);
  assert.equal(isMonotonic([1, 2, 2]), false);
});
`;
  const verified = verifyCandidateInIsolation(candidate, unfamiliarTest);
  assert.equal(verified.heldOutVerification.regressionPassed, true);
  assert.equal(verified.heldOutVerification.comparativeEffectivenessClaimed, false);
  assert.equal(verified.heldOutVerification.sandboxedEnvKeys.includes('GITHUB_TOKEN'), false);

  // 5. Human-approved promotion to isolated collective store + retrieval by subsequent session
  const approved = approveCandidateToCollective(storeDir, verified, { reviewerId: 'maintainer-1' });
  assert.equal(approved.id, candidate.id);

  const retrieved = retrieveLessons(storeDir, 'regression boundary config', { projectHash: observer.projectHash });
  assert.equal(retrieved.collective.length, 1);
  assert.equal(retrieved.collective[0].targetSkill, 'automated-regression-verification');
  assert.equal(retrieved.project.length, 1);
});

test('historical Test 001 replay fixture clusters cross-project patterns without treating replay as live collection', (t) => {
  const storeDir = stage(t);
  const p1 = 'historical-test-001';
  const p2 = 'historical-transfer-001';
  setConsent(storeDir, { projectId: p1, actorId: 'replay', optedIn: true });
  recordProjectExperience(storeDir, {
    schemaVersion: 1, consent: true, projectHash: hashIdentifier(p1),
    host: 'antigravity', model: 'gemini-4-hydrogen', libraryVersion: '511e0e7',
    taskDomain: 'web-app', taskSummary: 'Historical Test 001 replay: school admissions',
    signalKind: 'missing_capability', outcome: 'success', evidenceType: 'self_reported',
    verificationStatus: 'independently_verified', targetSkill: 'node-sqlite-web-app',
    catalogUsage: { discovered: ['accessibility'], selected: ['accessibility'], read: ['accessibility'], applied: ['accessibility'], demonstrablyUseful: ['accessibility'] },
    observation: 'Needed consolidated Node+SQLite+WCAG guidance',
  });
  setConsent(storeDir, { projectId: p2, actorId: 'replay', optedIn: true });
  recordProjectExperience(storeDir, {
    schemaVersion: 1, consent: true, projectHash: hashIdentifier(p2),
    host: 'antigravity', model: 'gemini-4-hydrogen', libraryVersion: '511e0e7',
    taskDomain: 'web-app', taskSummary: 'Historical Test 001 replay: equipment reservation',
    signalKind: 'missing_capability', outcome: 'success', evidenceType: 'self_reported',
    verificationStatus: 'regression_passed', targetSkill: 'node-sqlite-web-app',
    catalogUsage: { discovered: [], selected: [], read: [], applied: [], demonstrablyUseful: [] },
    observation: 'Reused BEGIN IMMEDIATE pattern across domain',
  });

  const combined = [...loadProjectExperiences(storeDir, hashIdentifier(p1)), ...loadProjectExperiences(storeDir, hashIdentifier(p2))];
  const findings = analyzeExperiences(combined, index);
  assert.equal(findings[0].projectCount, 2);
  assert.equal(findings[0].scope, 'collective_candidate');
});

test('hook observer handles malformed failures, deduplicates events, and injects approved lessons at SessionStart', async (t) => {
  const storeDir = stage(t);
  const projectId = 'hook-resilience';
  setConsent(storeDir, { projectId, actorId: 'agent', optedIn: true });

  // 1. Malformed JSON never throws
  assert.deepEqual(await handleAntigravityHook({ storeDir, projectId, payload: '{bad json' }), {});

  // 2. Duplicate PostToolUse event is deduplicated
  await handleAntigravityHook({ storeDir, projectId, payload: { hookEventName: 'SessionStart', conversationId: 'c1', modelName: 'gemini-4-hydrogen' } });
  await handleAntigravityHook({ storeDir, projectId, payload: { hookEventName: 'PostToolUse', conversationId: 'c1', stepIdx: 1, toolCall: { id: 'dup-1', name: 'read_file', args: { Path: 'skills/systematic-debugging/SKILL.md' } } } });
  await handleAntigravityHook({ storeDir, projectId, payload: { hookEventName: 'PostToolUse', conversationId: 'c1', stepIdx: 1, toolCall: { id: 'dup-1', name: 'read_file', args: { Path: 'skills/systematic-debugging/SKILL.md' } } } });
  await handleAntigravityHook({ storeDir, projectId, payload: { hookEventName: 'Stop', conversationId: 'c1', arenaUrl: 'http://127.0.0.1:1', arenaToken: 'bad' } });

  const records = loadProjectExperiences(storeDir, hashIdentifier(projectId));
  assert.equal(records.length, 1);
  assert.ok(records[0].observation.includes('Observed 1 tool events'));

  // 3. SessionStart automatically injects matching approved lesson
  const cand = verifyCandidateInIsolation({ id: 'cand-hook-1', action: 'update-existing', targetSkill: 'systematic-debugging', title: 'Check boundary', summary: 'Check boundary inputs', instructions: 'Verify boundaries.' }, 'import assert from "node:assert/strict"; assert.equal(1, 1);');
  approveCandidateToCollective(storeDir, cand, { reviewerId: 'rev-1' });
  const startOut = await handleAntigravityHook({ storeDir, projectId, payload: { hookEventName: 'SessionStart', conversationId: 'c2', lastUserInput: 'Check boundary' } });
  assert.ok(startOut.injectSteps?.[0]?.systemMessage?.systemMessage.includes('cand-hook-1'));
});
