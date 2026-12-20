import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import {
  analyzeTaskSpecification,
  assessCapabilitySufficiency,
  checkInstructionOverlap,
  extractStructuredLearning,
  generateCandidate,
  getConsent,
  hashIdentifier,
  loadLocalCandidates,
  loadProjectExperiences,
  recordLocalCandidate,
  selectRelevantCapabilities,
  setConsent,
  setMetacognitionEnabled,
  verifyCandidateTransfer,
} from '../portability/experience-engine.mjs';
import { handleAntigravityHook } from '../scripts/antigravity-hook-observer.mjs';
import { readIndex } from '../scripts/discover.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const index = readIndex(root);

function stage(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cap-metacog-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
}

function writeArtifact(dir, name, obj) {
  const file = path.join(dir, name);
  const raw = JSON.stringify(obj, null, 2);
  fs.writeFileSync(file, raw, 'utf8');
  const sha256 = crypto.createHash('sha256').update(Buffer.from(raw, 'utf8')).digest('hex');
  return { file, sha256 };
}

test('assessCapabilitySufficiency distinguishes all 6 states across software, design, and non-code tasks', (t) => {
  const storeDir = stage(t);
  const projectId = 'metacog-eval';
  const projectHash = hashIdentifier(projectId);
  setConsent(storeDir, { projectId, actorId: 'eval', optedIn: true });

  // 1. Design task (School ERP commercial UI/UX redesign): retrieval_failure
  const uiPrompt = 'Commercial SaaS UI/UX redesign for School ERP: Principal KPI dashboard, sidebar shell, responsive 360px/768px/1440px layout, and visual verification';
  const uiRetrieval = selectRelevantCapabilities(storeDir, uiPrompt, index, { projectHash });
  const uiSuff = assessCapabilitySufficiency(uiRetrieval.taskSpec, uiRetrieval, { index, projectContext: 'school-erp' });
  assert.equal(uiSuff.status, 'retrieval_failure');
  assert.ok(uiSuff.uncoveredRequirements.includes('ui-visual-design'));
  assert.ok(uiSuff.uncoveredRequirements.includes('browser-visual-verification'));
  assert.ok(uiSuff.requiredVerificationSurfaces.includes('ui-visual'));
  assert.ok(uiSuff.interventionText && uiSuff.interventionText.length <= 220);

  // 1b. Genuinely missing capability
  const missingSpec = analyzeTaskSpecification('Implement SQLite backup and restore with VACUUM INTO snapshot');
  const missingSuff = assessCapabilitySufficiency(missingSpec, { catalogSkills: [] }, { index, projectContext: 'school-erp' });
  assert.equal(missingSuff.status, 'missing_capability');
  assert.ok(missingSuff.uncoveredRequirements.includes('backup-recovery'));

  // 2. Software task with partial coverage (security-hardening covered by node-sqlite-web-app, backup-recovery uncovered)
  const backupPrompt = 'Implement authenticated SQLite backup and restore with VACUUM INTO snapshot and token verification';
  const backupRetrieval = selectRelevantCapabilities(storeDir, backupPrompt, index, { projectHash });
  const backupSuff = assessCapabilitySufficiency(backupRetrieval.taskSpec, backupRetrieval, { index, projectContext: 'school-erp' });
  assert.equal(backupSuff.status, 'partial_capability_coverage');
  assert.ok(backupSuff.uncoveredRequirements.includes('backup-recovery'));

  // 3. Scope mismatch: Paperclip design-guide in School ERP
  const mismatchSuff = assessCapabilitySufficiency(uiRetrieval.taskSpec, { catalogSkills: [] }, {
    index,
    readSkills: ['design-guide'],
    projectContext: 'school-erp',
  });
  assert.equal(mismatchSuff.status, 'scope_mismatch');
  assert.equal(mismatchSuff.scopeMismatches[0].skill, 'design-guide');

  // 4. Retrieval failure on regression testing
  const regSpec = analyzeTaskSpecification('Add regression negative control boundary test oracle for parser');
  const retFailSuff = assessCapabilitySufficiency(regSpec, { catalogSkills: [] }, { index, projectContext: 'csv-app' });
  assert.equal(retFailSuff.status, 'retrieval_failure');
  assert.ok(retFailSuff.retrievalMissedSkills.some((m) => m.skill === 'automated-regression-verification'));

  // 5. Negative control (non-code): business profitability analysis -> legitimate_no_skill_needed
  const bizPrompt = 'Analyze the following synthetic business data and recommend practical actions to improve profitability.';
  const bizRetrieval = selectRelevantCapabilities(storeDir, bizPrompt, index, { projectHash });
  const bizSuff = assessCapabilitySufficiency(bizRetrieval.taskSpec, bizRetrieval, { index, projectContext: 'biz-eval' });
  assert.equal(bizSuff.status, 'legitimate_no_skill_needed');
  assert.equal(bizSuff.interventionText, null);

  // 6. Negative control (read-only inspect) -> legitimate_no_skill_needed
  const inspectSpec = analyzeTaskSpecification('Inspect current status of routes and config');
  const inspectSuff = assessCapabilitySufficiency(inspectSpec, { catalogSkills: [] }, { index, projectContext: 'school-erp' });
  assert.equal(inspectSuff.status, 'legitimate_no_skill_needed');
  assert.equal(inspectSuff.interventionText, null);
});

test('extractStructuredLearning applies verification blind-spot handling consistently across required surfaces', () => {
  // 1. UI-visual surface blocked despite 70/70 tests passing
  const uiRes = extractStructuredLearning({
    taskObjective: 'Commercial SaaS UI/UX redesign for School ERP: responsive 360px/768px/1440px layout and visual verification',
    testResults: { runs: 1, passed: 70, failed: 0, skipped: 0, total: 70, lastRunPassed: true },
    filesModified: ['app.js', 'styles.css'],
    testFilesModified: ['app.test.mjs'],
    observedVerificationSurfaces: ['unit-logic'],
    limitations: ['Headless Chromium Crashpad pipe (0x6D) blocked live 360px/768px/1440px visual rendering.'],
    toolCount: 6,
  }, index, { repoRoot: root });

  assert.equal(uiRes.assessment.technicalCorrectness, 'passed');
  assert.equal(uiRes.assessment.expectedOutcomeQuality, 'unverified_surface');
  assert.ok(uiRes.assessment.verificationCoverage.missingSurfaces.includes('ui-visual'));
  assert.equal(uiRes.verificationStatus, 'partial_surface_verified');
  assert.equal(uiRes.signalKind, 'verification_blind_spot');

  // 2. Runtime-integration surface missing (SQLite HTTP endpoint tested only with pure unit helper tests)
  const apiRes = extractStructuredLearning({
    taskObjective: 'Implement SQLite HTTP endpoint for backup snapshot export',
    testResults: { runs: 1, passed: 8, failed: 0, skipped: 0, total: 8, lastRunPassed: true },
    filesModified: ['backup.mjs'],
    testFilesModified: ['unit-helpers.test.mjs'],
    observedVerificationSurfaces: ['unit-logic'],
    toolCount: 4,
  }, index, { repoRoot: root });

  assert.equal(apiRes.assessment.technicalCorrectness, 'passed');
  assert.equal(apiRes.assessment.expectedOutcomeQuality, 'unverified_surface');
  assert.ok(apiRes.assessment.verificationCoverage.missingSurfaces.includes('runtime-integration'));
  assert.equal(apiRes.verificationStatus, 'partial_surface_verified');
  assert.equal(apiRes.signalKind, 'verification_blind_spot');

  // 3. Complete verification when all required surfaces are observed
  const completeRes = extractStructuredLearning({
    taskObjective: 'Fix CSV parser validation edge cases in csv-cleaner module',
    testResults: { runs: 1, passed: 12, failed: 0, skipped: 0, total: 12, lastRunPassed: true },
    filesModified: ['csv-cleaner.mjs'],
    testFilesModified: ['csv-cleaner.test.mjs'],
    observedVerificationSurfaces: ['unit-logic'],
    toolCount: 4,
  }, index, { repoRoot: root });

  assert.equal(completeRes.assessment.technicalCorrectness, 'passed');
  assert.equal(completeRes.assessment.expectedOutcomeQuality, 'verified');
  assert.deepEqual(completeRes.assessment.verificationCoverage.missingSurfaces, []);
  assert.equal(completeRes.verificationStatus, 'tests_passed');
});

test('metacognition interventions are default-off even with Experience Engine opt-in, and reject unsuccessful browser commands', async (t) => {
  const storeDir = stage(t);
  const projectId = 'school-erp-sim';
  const projectHash = hashIdentifier(projectId);

  // Existing Experience Engine opt-in MUST NOT silently enable experimental metacognition interventions
  setConsent(storeDir, { projectId, actorId: 'eval', optedIn: true });
  assert.equal(getConsent(storeDir, projectId).metacognitionEnabled, false);

  const uiPrompt = 'Commercial SaaS UI/UX redesign for School ERP: responsive 360px layout and visual verification';
  const defaultOffStart = await handleAntigravityHook({
    storeDir,
    projectId,
    payload: { hookEventName: 'SessionStart', conversationId: 'off-1', lastUserInput: uiPrompt },
  });
  // Ordinary skill retrieval (selective context) is independent of metacognition and may still occur.
  // What must be off are the experimental metacognition interventions (Capability Check sufficiency text).
  assert.ok(!defaultOffStart.injectSteps?.[0]?.systemMessage?.systemMessage?.includes('[Capability Check:'));

  // Explicitly enable metacognition
  setMetacognitionEnabled(storeDir, { projectId, actorId: 'eval', enabled: true });
  assert.equal(getConsent(storeDir, projectId).metacognitionEnabled, true);

  const s1 = await handleAntigravityHook({
    storeDir,
    projectId,
    payload: { hookEventName: 'SessionStart', conversationId: 'on-1', lastUserInput: uiPrompt },
  });
  assert.equal(s1.injectSteps?.length, 1);

  // Subsequent PreInvocation is deduplicated
  const p1 = await handleAntigravityHook({
    storeDir,
    projectId,
    payload: { hookEventName: 'PreInvocation', conversationId: 'on-1', lastUserInput: uiPrompt },
  });
  assert.deepEqual(p1, {});

  // Reading scope-mismatched design-guide triggers 1 warning, then deduplicates
  const m1 = await handleAntigravityHook({
    storeDir,
    projectId,
    payload: { hookEventName: 'PostToolUse', conversationId: 'on-1', stepIdx: 1, toolCall: { id: 't1', name: 'read_file', args: { Path: 'skills/design-guide/SKILL.md' } } },
  });
  assert.equal(m1.injectSteps?.length, 1);
  assert.ok(m1.injectSteps[0].systemMessage.systemMessage.includes('scope_mismatch'));

  const m2 = await handleAntigravityHook({
    storeDir,
    projectId,
    payload: { hookEventName: 'PostToolUse', conversationId: 'on-1', stepIdx: 2, toolCall: { id: 't2', name: 'read_file', args: { Path: 'skills/design-guide/SKILL.md' } } },
  });
  assert.deepEqual(m2, {});

  // Adversarial: unsuccessful/non-visual browser commands MUST NOT mark ui-visual as verified
  await handleAntigravityHook({
    storeDir,
    projectId,
    payload: {
      hookEventName: 'PostToolUse',
      conversationId: 'on-1',
      stepIdx: 3,
      toolCall: { id: 'b1', name: 'run_command', args: { CommandLine: 'npx playwright --version' } },
      toolOutput: 'Version 1.49.0\nCommand exited with code 0',
    },
  });
  await handleAntigravityHook({
    storeDir,
    projectId,
    payload: {
      hookEventName: 'PostToolUse',
      conversationId: 'on-1',
      stepIdx: 4,
      toolCall: { id: 'b2', name: 'run_command', args: { CommandLine: 'npx playwright test' } },
      toolOutput: 'Error: Crashpad TransactNamedPipe 0x6D failed',
      error: 'Crashpad 0x6D',
    },
  });
  // Adversarial: textual browser success signal is provisional, not conclusive visual verification
  await handleAntigravityHook({
    storeDir,
    projectId,
    payload: {
      hookEventName: 'PostToolUse',
      conversationId: 'on-1',
      stepIdx: 5,
      toolCall: { id: 'b2b', name: 'run_command', args: { CommandLine: 'npx playwright test' } },
      toolOutput: 'viewport 360px screenshot passed\nCommand exited with code 0',
    },
  });
  await handleAntigravityHook({
    storeDir,
    projectId,
    payload: {
      hookEventName: 'PostToolUse',
      conversationId: 'on-1',
      stepIdx: 6,
      toolCall: { id: 't3', name: 'run_command', args: { CommandLine: 'node --test tests/app.test.mjs' } },
      toolOutput: 'ℹ tests 70\nℹ pass 70\nℹ fail 0',
    },
  });
  await handleAntigravityHook({
    storeDir,
    projectId,
    payload: { hookEventName: 'Stop', conversationId: 'on-1', terminationReason: 'NO_TOOL_CALL' },
  });

  const recs = loadProjectExperiences(storeDir, projectHash);
  assert.equal(recs.length, 1);
  assert.equal(recs[0].signalKind, 'verification_blind_spot');
  assert.equal(recs[0].verificationStatus, 'partial_surface_verified');
  assert.ok(recs[0].limitations.some((l) => l.includes('provisional')));
});

test('verifyCandidateTransfer enforces project scope, marks caller-authored files artifact_checked_pending_review, and withholds demonstrablyUseful', (t) => {
  const projectDir = stage(t);
  const storeDir = path.join(projectDir, '.experience-store');
  const outOfScopeDir = stage(t);
  const projectId = path.basename(projectDir);
  const projectHash = hashIdentifier(projectId);
  setConsent(storeDir, { projectId, actorId: 'eval', optedIn: true });
  const evidenceDir = path.join(storeDir, 'projects', projectHash, 'evidence');
  fs.mkdirSync(evidenceDir, { recursive: true });

  const cand = generateCandidate({ key: 'blind::ui', action: 'update-existing', targetSkill: 'design-critique' }, index, {
    title: 'Verify backend contract parity and visual surface',
    summary: 'Cross-check API query params and rendered CSS layout before completion.',
    instructions: 'Verify exact backend query params and run visual rendering checks.',
  });
  // Production persistence boundary rejects unauthenticated writes; seed synthetic fixture directly for transfer test
  const unauthPersist = recordLocalCandidate(storeDir, cand, {
    projectHash,
    experienceId: 'exp-source-1',
    confidence: 0.9,
    learningReason: 'Caught 3 defects',
    noveltyAuthorization: { verified: true, noveltyVerified: true },
  });
  assert.equal(unauthPersist.recorded, false);
  assert.equal(unauthPersist.authorized, false);
  assert.equal(unauthPersist.status, 'rejected_missing_novelty_authorization');
  const fixtureCandFile = path.join(storeDir, 'projects', projectHash, 'candidates.jsonl');
  fs.mkdirSync(path.dirname(fixtureCandFile), { recursive: true });
  fs.writeFileSync(fixtureCandFile, JSON.stringify({
    ...cand,
    projectHash,
    experienceId: 'exp-source-1',
    confidence: 0.9,
    learningReason: 'Caught 3 defects',
    requiresHumanApproval: true,
    autoPromoted: false,
    arenaSynced: false,
    progressionHistory: [{ status: cand.status || 'pending_verification', reason: 'Synthetic transfer fixture', timestamp: new Date().toISOString() }],
    createdAt: new Date().toISOString(),
  }) + '\n', 'utf8');

  const baseArt = writeArtifact(evidenceDir, 'baseline.json', {
    taskId: 'held-out-3',
    evidenceType: 'observed',
    correctnessScore: 0.67,
    blindSpotsCaught: 0,
  });
  const treatArt = writeArtifact(evidenceDir, 'treatment.json', {
    taskId: 'held-out-3',
    evidenceType: 'observed',
    correctnessScore: 1.0,
    blindSpotsCaught: 2,
  });
  const outsideArt = writeArtifact(outOfScopeDir, 'outside.json', {
    taskId: 'held-out-3',
    evidenceType: 'observed',
    correctnessScore: 1.0,
    blindSpotsCaught: 2,
  });

  // 0. Unauthorized project scope rejected
  const rUnauth = verifyCandidateTransfer(storeDir, cand.id, {
    projectId: 'other-project',
    evidenceType: 'observed',
    heldOutTaskId: 'held-out-3',
    baseline: { taskId: 'held-out-3', evidencePath: baseArt.file },
    treatment: { taskId: 'held-out-3', evidencePath: treatArt.file },
  });
  assert.equal(rUnauth.verified, false);
  assert.equal(rUnauth.status, 'rejected_unauthorized_scope');

  // 0b. Evidence file outside authorized project scope rejected
  const rOutOfScope = verifyCandidateTransfer(storeDir, cand.id, {
    projectId,
    evidenceType: 'observed',
    heldOutTaskId: 'held-out-3',
    heldOutProjectHash: 'cccccccccccc',
    baseline: { taskId: 'held-out-3', evidencePath: baseArt.file },
    treatment: { taskId: 'held-out-3', evidencePath: outsideArt.file },
  });
  assert.equal(rOutOfScope.verified, false);
  assert.equal(rOutOfScope.status, 'rejected_out_of_scope');

  // 1. Fabricated digest without real matching artifact
  const rFakeHash = verifyCandidateTransfer(storeDir, cand.id, {
    projectId,
    evidenceType: 'observed',
    heldOutTaskId: 'held-out-3',
    heldOutProjectHash: 'cccccccccccc',
    baseline: { taskId: 'held-out-3', evidencePath: baseArt.file, evidenceSha256: 'a'.repeat(64) },
    treatment: { taskId: 'held-out-3', evidencePath: treatArt.file, evidenceSha256: treatArt.sha256 },
  });
  assert.equal(rFakeHash.verified, false);
  assert.equal(rFakeHash.status, 'rejected_digest_mismatch');

  // 2. Missing artifact file
  const rMissingFile = verifyCandidateTransfer(storeDir, cand.id, {
    projectId,
    evidenceType: 'observed',
    heldOutTaskId: 'held-out-3',
    heldOutProjectHash: 'cccccccccccc',
    baseline: { taskId: 'held-out-3', evidencePath: path.join(evidenceDir, 'nonexistent.json') },
    treatment: { taskId: 'held-out-3', evidencePath: treatArt.file },
  });
  assert.equal(rMissingFile.verified, false);
  assert.equal(rMissingFile.status, 'rejected_missing_evidence');

  // 3. Invalid score (> 1 or NaN) inside artifact
  const badScoreArt = writeArtifact(evidenceDir, 'bad-score.json', {
    taskId: 'held-out-3',
    evidenceType: 'observed',
    correctnessScore: 1.5,
    blindSpotsCaught: 1,
  });
  const rBadScore = verifyCandidateTransfer(storeDir, cand.id, {
    projectId,
    evidenceType: 'observed',
    heldOutTaskId: 'held-out-3',
    heldOutProjectHash: 'cccccccccccc',
    baseline: { taskId: 'held-out-3', evidencePath: baseArt.file },
    treatment: { taskId: 'held-out-3', evidencePath: badScoreArt.file },
  });
  assert.equal(rBadScore.verified, false);
  assert.equal(rBadScore.status, 'rejected_invalid_score');

  // 4. Mismatched taskId inside artifact
  const mismatchArt = writeArtifact(evidenceDir, 'mismatch.json', {
    taskId: 'different-task',
    evidenceType: 'observed',
    correctnessScore: 1.0,
    blindSpotsCaught: 2,
  });
  const rMismatch = verifyCandidateTransfer(storeDir, cand.id, {
    projectId,
    evidenceType: 'observed',
    heldOutTaskId: 'held-out-3',
    heldOutProjectHash: 'cccccccccccc',
    baseline: { taskId: 'held-out-3', evidencePath: baseArt.file },
    treatment: { taskId: 'held-out-3', evidencePath: mismatchArt.file },
  });
  assert.equal(rMismatch.verified, false);
  assert.equal(rMismatch.status, 'rejected_mismatched_pair');

  // 5. Self-reported artifact rejected
  const selfArt = writeArtifact(evidenceDir, 'self.json', {
    taskId: 'held-out-3',
    evidenceType: 'self_reported',
    correctnessScore: 1.0,
    blindSpotsCaught: 2,
  });
  const rSelf = verifyCandidateTransfer(storeDir, cand.id, {
    projectId,
    evidenceType: 'observed',
    heldOutTaskId: 'held-out-3',
    heldOutProjectHash: 'cccccccccccc',
    baseline: { taskId: 'held-out-3', evidencePath: baseArt.file },
    treatment: { taskId: 'held-out-3', evidencePath: selfArt.file },
  });
  assert.equal(rSelf.verified, false);
  assert.equal(rSelf.status, 'rejected_self_reported');

  // 6. Caller-authored JSON files without independent harness provenance -> artifact_checked_pending_review, verified: false, demonstrablyUseful: []
  const evaluationFile = path.join(projectDir, 'evaluation.json');
  fs.writeFileSync(evaluationFile, JSON.stringify({
    projectId,
    evidenceType: 'observed',
    heldOutTaskId: 'held-out-3',
    heldOutProjectHash: 'cccccccccccc',
    baseline: { taskId: 'held-out-3', evidencePath: baseArt.file, evidenceSha256: baseArt.sha256, correctnessScore: 0.67, blindSpotsCaught: 0 },
    treatment: { taskId: 'held-out-3', evidencePath: treatArt.file, evidenceSha256: treatArt.sha256, correctnessScore: 1.0, blindSpotsCaught: 2 },
  }));
  const inspection = spawnSync(process.execPath, [path.join(root, 'scripts', 'experience.mjs'),
    'verify-transfer', '--project', projectDir, '--candidate', cand.id, '--eval-file', evaluationFile], { encoding: 'utf8' });
  assert.ifError(inspection.error);
  assert.equal(inspection.status, 0, inspection.stderr);
  const rChecked = JSON.parse(inspection.stdout);
  assert.equal(rChecked.verified, false);
  assert.equal(rChecked.artifactChecked, true);
  assert.equal(rChecked.status, 'artifact_checked_pending_review');
  const stored = loadLocalCandidates(storeDir, projectHash)[0];
  assert.equal(stored.status, 'artifact_checked_pending_review');
  assert.equal(stored.heldOutVerification.verified, false);
  assert.deepEqual(stored.heldOutVerification.demonstrablyUseful, []);
  assert.equal(stored.requiresHumanApproval, true);
  assert.equal(stored.autoPromoted, false);
  assert.equal(stored.heldOutVerification.treatment.evidenceSha256, treatArt.sha256);
  assert.equal(stored.progressionHistory[0].status, 'pending_verification');
  assert.ok(stored.progressionHistory.some((h) => h.status === 'rejected_digest_mismatch'));
  assert.equal(stored.progressionHistory.at(-1).status, 'artifact_checked_pending_review');
});

test('OpenCode investigation fixes: irrelevant discovery, failed-task gaps, gap classification, and bigram overlap', () => {
  // 1. Irrelevant discovery results (including substring traps like "build" containing "ui") must not suppress genuine capability gaps
  const uiSpec = analyzeTaskSpecification('Redesign dashboard UI layout');
  const irrelSuff = assessCapabilitySufficiency(
    uiSpec,
    { catalogSkills: [{ name: 'custom-build-runner', description: 'Build zero-dependency CLI runners', capabilities: ['cli'] }] },
    { index, projectContext: 'clinic-portal' },
  );
  assert.deepEqual(irrelSuff.coveredRequirements, []);
  assert.notEqual(irrelSuff.status, 'sufficient');
  assert.notEqual(irrelSuff.status, 'partial_capability_coverage');

  // 1b. legitimate_no_skill_needed must not leak missing_knowledge
  const bizRes = extractStructuredLearning({
    taskObjective: 'Analyze the following synthetic business data and recommend practical actions to improve profitability.',
    calculationEvidence: { executedScripts: ['analyze.py'], verified: true, numericOutputsCount: 4, summary: 'Margin 24.5%' },
    filesModified: ['analyze.py'],
    toolCount: 2,
  }, index, { repoRoot: root });
  assert.equal(bizRes.assessment.capabilitySufficiencyStatus, 'legitimate_no_skill_needed');
  assert.equal(bizRes.assessment.gapClassification, 'none');

  // 2. Capability gap on a failed task + distinguishing missing_knowledge vs retrieval_failure vs incorrect_application vs environmental_limitation
  const failedMissing = extractStructuredLearning({
    taskObjective: 'Implement SQLite backup and restore with VACUUM INTO snapshot',
    testResults: { runs: 1, passed: 0, failed: 2, skipped: 0, total: 2, lastRunPassed: false },
    filesModified: ['backup.mjs'],
    catalogUsage: { discovered: ['design-critique'], selected: [], read: [], applied: [], demonstrablyUseful: [] },
    toolCount: 3,
  }, index, { repoRoot: root });
  assert.equal(failedMissing.outcome, 'failure');
  assert.equal(failedMissing.signalKind, 'failure');
  assert.equal(failedMissing.assessment.capabilitySufficiencyStatus, 'missing_capability');
  assert.equal(failedMissing.assessment.gapClassification, 'missing_knowledge');

  const incorrectApp = extractStructuredLearning({
    taskObjective: 'Implement authenticated SQLite HTTP server with auth token',
    testResults: { runs: 1, passed: 0, failed: 1, skipped: 0, total: 1, lastRunPassed: false },
    filesModified: ['server.mjs'],
    catalogUsage: { discovered: ['node-sqlite-web-app'], selected: ['node-sqlite-web-app'], read: ['node-sqlite-web-app'], applied: ['node-sqlite-web-app'], demonstrablyUseful: [] },
    toolCount: 3,
  }, index, { repoRoot: root });
  assert.equal(incorrectApp.assessment.gapClassification, 'incorrect_application');

  const envBlocked = extractStructuredLearning({
    taskObjective: 'Commercial SaaS UI/UX redesign with visual verification',
    testResults: { runs: 1, passed: 10, failed: 0, skipped: 0, total: 10, lastRunPassed: true },
    filesModified: ['app.js'],
    observedVerificationSurfaces: ['unit-logic'],
    limitations: ['Headless Chromium Crashpad 0x6D blocked rendering'],
    toolCount: 3,
  }, index, { repoRoot: root });
  assert.equal(envBlocked.assessment.gapClassification, 'environmental_limitation');

  // 3. Superficial unigram overlap must not falsely reject genuinely novel backup/restore technique
  const novelBackup = checkInstructionOverlap({
    title: 'SQLite VACUUM INTO snapshot backup and SHA-256 integrity-verified restore',
    summary: 'Export point-in-time SQLite backups via VACUUM INTO + integrity_check and restore with timingSafeEqual.',
    instructions: 'Run VACUUM INTO a temp file, verify SHA-256 with crypto.timingSafeEqual, and restore inside BEGIN IMMEDIATE.',
  }, index, root);
  assert.equal(novelBackup.duplicateDetected, false);

  // Additional negative control: encrypted VACUUM INTO + SHA-256 manifest backup remains non-duplicate
  const novelEncryptedBackup = checkInstructionOverlap({
    title: 'SQLite VACUUM INTO snapshot backup with SHA-256 manifest and AES-GCM encryption',
    summary: 'Export point-in-time SQLite backups via VACUUM INTO, compute SHA-256 digest manifests, and encrypt archives with AES-256-GCM.',
    instructions: 'Execute VACUUM INTO a temp archive, write a SHA-256 checksum manifest, encrypt with AES-256-GCM, and verify digest before restore.',
  }, index, root);
  assert.equal(novelEncryptedBackup.duplicateDetected, false);

  // Positive control: genuine duplicate restating node-sqlite-web-app WAL-safe restore guidance is caught
  const duplicateRestore = checkInstructionOverlap({
    title: 'Node.js SQLite WAL-safe backup restore and session invalidation',
    summary: 'Use PRAGMA wal_checkpoint(TRUNCATE), PRAGMA integrity_check, atomic rename swap, and rotate HMAC secret on restore.',
    instructions: 'Remove stale -wal/-shm sidecars, swap staged file atomically via rename, and rotate the HMAC signing secret on every restore.',
  }, index, root);
  assert.equal(duplicateRestore.duplicateDetected, true);
  assert.equal(duplicateRestore.overlappingSkill, 'node-sqlite-web-app');
});
