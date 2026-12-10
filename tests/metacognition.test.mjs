import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import {
  analyzeTaskSpecification,
  assessCapabilitySufficiency,
  extractStructuredLearning,
  generateCandidate,
  hashIdentifier,
  loadLocalCandidates,
  recordLocalCandidate,
  selectRelevantCapabilities,
  setConsent,
  verifyCandidateTransfer,
} from '../portability/experience-engine.mjs';
import { handleAntigravityHook } from '../scripts/antigravity-hook-observer.mjs';
import { readIndex } from '../scripts/discover.mjs';
import { digest } from '../scripts/registry.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const index = readIndex(root);

function stage(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cap-metacog-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
}

test('assessCapabilitySufficiency distinguishes all 6 states across software, design, and non-code tasks', (t) => {
  const storeDir = stage(t);
  const projectId = 'metacog-eval';
  const projectHash = hashIdentifier(projectId);
  setConsent(storeDir, { projectId, actorId: 'eval', optedIn: true });

  // 1. Design task (School ERP commercial UI/UX redesign): retrieval_failure (catalog has browser/qa/ui skills that strict retrieval missed)
  const uiPrompt = 'Commercial SaaS UI/UX redesign for School ERP: Principal KPI dashboard, sidebar shell, responsive 360px/768px/1440px layout, and visual verification';
  const uiRetrieval = selectRelevantCapabilities(storeDir, uiPrompt, index, { projectHash });
  const uiSuff = assessCapabilitySufficiency(uiRetrieval.taskSpec, uiRetrieval, { index, projectContext: 'school-erp' });
  assert.equal(uiSuff.status, 'retrieval_failure');
  assert.ok(uiSuff.uncoveredRequirements.includes('ui-visual-design'));
  assert.ok(uiSuff.uncoveredRequirements.includes('browser-visual-verification'));
  assert.ok(uiSuff.requiredVerificationSurfaces.includes('ui-visual'));
  assert.ok(uiSuff.interventionText && uiSuff.interventionText.length <= 220);

  // 1b. Genuinely missing capability (no catalog skill covers backup-recovery when retrieval is empty)
  const missingSpec = analyzeTaskSpecification('Implement SQLite backup and restore with VACUUM INTO snapshot');
  const missingSuff = assessCapabilitySufficiency(missingSpec, { catalogSkills: [] }, { index, projectContext: 'school-erp' });
  assert.equal(missingSuff.status, 'missing_capability');
  assert.ok(missingSuff.uncoveredRequirements.includes('backup-recovery'));

  // 2. Software task with partial coverage: SQLite backup & restore (retrieves node-sqlite-web-app, misses backup-recovery)
  const backupPrompt = 'Implement SQLite backup and restore with VACUUM INTO snapshot and SHA-256 verification';
  const backupRetrieval = selectRelevantCapabilities(storeDir, backupPrompt, index, { projectHash });
  const backupSuff = assessCapabilitySufficiency(backupRetrieval.taskSpec, backupRetrieval, { index, projectContext: 'school-erp' });
  assert.equal(backupSuff.status, 'partial_capability_coverage');
  assert.ok(backupSuff.uncoveredRequirements.includes('backup-recovery'));
  assert.ok(backupSuff.interventionText && backupSuff.interventionText.length <= 220);

  // 3. Scope mismatch: reading Paperclip design-guide in a non-Paperclip School ERP project
  const mismatchSuff = assessCapabilitySufficiency(uiRetrieval.taskSpec, { catalogSkills: [] }, {
    index,
    readSkills: ['design-guide'],
    projectContext: 'school-erp',
  });
  assert.equal(mismatchSuff.status, 'scope_mismatch');
  assert.equal(mismatchSuff.scopeMismatches[0].skill, 'design-guide');
  assert.equal(mismatchSuff.scopeMismatches[0].restrictedTo, 'paperclip');

  // 4. Retrieval failure: catalog contains automated-regression-verification for regression-testing, but retrieval missed it
  const regSpec = analyzeTaskSpecification('Add regression negative control boundary test oracle for parser');
  const retFailSuff = assessCapabilitySufficiency(regSpec, { catalogSkills: [] }, { index, projectContext: 'csv-app' });
  assert.equal(retFailSuff.status, 'retrieval_failure');
  assert.ok(retFailSuff.retrievalMissedSkills.some((m) => m.skill === 'automated-regression-verification'));

  // 5. Negative control (non-code): business profitability analysis -> legitimate_no_skill_needed (0 extra tokens)
  const bizPrompt = 'Analyze the following synthetic business data and recommend practical actions to improve profitability.';
  const bizRetrieval = selectRelevantCapabilities(storeDir, bizPrompt, index, { projectHash });
  const bizSuff = assessCapabilitySufficiency(bizRetrieval.taskSpec, bizRetrieval, { index, projectContext: 'biz-eval' });
  assert.equal(bizSuff.status, 'legitimate_no_skill_needed');
  assert.equal(bizSuff.interventionText, null);

  // 6. Negative control (read-only inspect) -> legitimate_no_skill_needed (0 extra tokens)
  const inspectSpec = analyzeTaskSpecification('Inspect current status of routes and config');
  const inspectSuff = assessCapabilitySufficiency(inspectSpec, { catalogSkills: [] }, { index, projectContext: 'school-erp' });
  assert.equal(inspectSuff.status, 'legitimate_no_skill_needed');
  assert.equal(inspectSuff.interventionText, null);
});

test('extractStructuredLearning separates technical correctness, outcome quality, verification coverage, and learning verification', () => {
  // Reproduces School ERP UI redesign: 70/70 unit/DOM-string tests pass, but ui-visual surface was blocked/unverified
  const res = extractStructuredLearning({
    taskObjective: 'Commercial SaaS UI/UX redesign for School ERP: responsive 360px/768px/1440px layout and visual verification',
    testResults: { runs: 1, passed: 70, failed: 0, skipped: 0, total: 70, lastRunPassed: true },
    filesModified: ['app.js', 'styles.css'],
    testFilesModified: ['app.test.mjs'],
    observedVerificationSurfaces: ['unit-logic'],
    limitations: ['Headless Chromium Crashpad pipe (0x6D) blocked live 360px/768px/1440px visual rendering.'],
    toolCount: 6,
  }, index, { repoRoot: root });

  assert.equal(res.assessment.technicalCorrectness, 'passed');
  assert.equal(res.assessment.expectedOutcomeQuality, 'unverified_surface');
  assert.ok(res.assessment.verificationCoverage.missingSurfaces.includes('ui-visual'));
  assert.ok(res.assessment.verificationCoverage.blockedSurfaces.includes('ui-visual'));
  assert.equal(res.assessment.learningVerification, 'unverified');
  assert.equal(res.verificationStatus, 'partial_surface_verified');
  assert.equal(res.signalKind, 'verification_blind_spot');

  // Contrast with a pure backend unit-logic task where all required surfaces are verified
  const backendRes = extractStructuredLearning({
    taskObjective: 'Fix CSV parser validation edge cases in csv-cleaner module',
    testResults: { runs: 1, passed: 12, failed: 0, skipped: 0, total: 12, lastRunPassed: true },
    filesModified: ['csv-cleaner.mjs'],
    testFilesModified: ['csv-cleaner.test.mjs'],
    observedVerificationSurfaces: ['unit-logic'],
    toolCount: 4,
  }, index, { repoRoot: root });

  assert.equal(backendRes.assessment.technicalCorrectness, 'passed');
  assert.equal(backendRes.assessment.expectedOutcomeQuality, 'verified');
  assert.deepEqual(backendRes.assessment.verificationCoverage.missingSurfaces, []);
  assert.equal(backendRes.verificationStatus, 'tests_passed');
});

test('hook observer interventions are selective, evidence-triggered, deduplicated, and zero-overhead on negative controls', async (t) => {
  const storeDir = stage(t);
  const projectId = 'school-erp-sim';
  setConsent(storeDir, { projectId, actorId: 'eval', optedIn: true });

  // Uncovered UI redesign triggers exactly 1 concise intervention at SessionStart
  const uiPrompt = 'Commercial SaaS UI/UX redesign for School ERP: responsive 360px layout and visual verification';
  const s1 = await handleAntigravityHook({ storeDir, projectId, payload: { hookEventName: 'SessionStart', conversationId: 'c1', lastUserInput: uiPrompt } });
  assert.equal(s1.injectSteps?.length, 1);
  assert.ok(/retrieval_failure|missing_capability/.test(s1.injectSteps[0].systemMessage.systemMessage));

  // Subsequent PreInvocation is deduplicated (0 extra tokens)
  const p1 = await handleAntigravityHook({ storeDir, projectId, payload: { hookEventName: 'PreInvocation', conversationId: 'c1', lastUserInput: uiPrompt } });
  assert.deepEqual(p1, {});

  // Reading scope-mismatched design-guide (Paperclip) mid-task triggers 1 scope_mismatch warning, then deduplicates
  const m1 = await handleAntigravityHook({
    storeDir,
    projectId,
    payload: { hookEventName: 'PostToolUse', conversationId: 'c1', stepIdx: 1, toolCall: { id: 't1', name: 'read_file', args: { Path: 'skills/design-guide/SKILL.md' } } },
  });
  assert.equal(m1.injectSteps?.length, 1);
  assert.ok(m1.injectSteps[0].systemMessage.systemMessage.includes('scope_mismatch'));

  const m2 = await handleAntigravityHook({
    storeDir,
    projectId,
    payload: { hookEventName: 'PostToolUse', conversationId: 'c1', stepIdx: 2, toolCall: { id: 't2', name: 'read_file', args: { Path: 'skills/design-guide/SKILL.md' } } },
  });
  assert.deepEqual(m2, {});

  // Negative control: read-only inspect gets {} (0 tokens)
  const neg = await handleAntigravityHook({
    storeDir,
    projectId,
    payload: { hookEventName: 'SessionStart', conversationId: 'c2', lastUserInput: 'Inspect routes in src/server.mjs' },
  });
  assert.deepEqual(neg, {});
});

test('verifyCandidateTransfer rejects self-reported, non-independent, and regressive claims; accepts verified held-out improvement without auto-promotion', (t) => {
  const storeDir = stage(t);
  const projectId = 'source-proj';
  const projectHash = hashIdentifier(projectId);
  setConsent(storeDir, { projectId, actorId: 'eval', optedIn: true });

  const cand = generateCandidate({ key: 'blind::ui', action: 'update-existing', targetSkill: 'design-critique' }, index, {
    title: 'Verify backend contract parity and visual surface',
    summary: 'Cross-check API query params and rendered CSS layout before completion.',
    instructions: 'Verify exact backend query params and run visual rendering checks.',
  });
  recordLocalCandidate(storeDir, cand, { projectHash, experienceId: 'exp-source-1', confidence: 0.9, learningReason: 'Caught 3 defects' });

  // 1. Reject self-reported
  const rSelf = verifyCandidateTransfer(storeDir, cand.id, {
    evidenceType: 'self_reported',
    heldOutTaskId: 'held-out-1',
    heldOutProjectHash: 'aaaaaaaaaaaa',
    baseline: { taskId: 'held-out-1', correctnessScore: 0.5, blindSpotsCaught: 0, evidenceSha256: digest('b') },
    treatment: { taskId: 'held-out-1', correctnessScore: 1.0, blindSpotsCaught: 1, evidenceSha256: digest('t') },
  });
  assert.equal(rSelf.verified, false);
  assert.equal(rSelf.status, 'rejected_self_reported');

  // 2. Reject same-project / non-independent
  const rSame = verifyCandidateTransfer(storeDir, cand.id, {
    evidenceType: 'observed',
    heldOutTaskId: 'exp-source-1',
    heldOutProjectHash: projectHash,
    baseline: { taskId: 'exp-source-1', correctnessScore: 0.5, blindSpotsCaught: 0, evidenceSha256: digest('b') },
    treatment: { taskId: 'exp-source-1', correctnessScore: 1.0, blindSpotsCaught: 1, evidenceSha256: digest('t') },
  });
  assert.equal(rSame.verified, false);
  assert.equal(rSame.status, 'rejected_non_independent');

  // 3. Reject regression
  const rReg = verifyCandidateTransfer(storeDir, cand.id, {
    evidenceType: 'observed',
    heldOutTaskId: 'held-out-2',
    heldOutProjectHash: 'bbbbbbbbbbbb',
    baseline: { taskId: 'held-out-2', correctnessScore: 0.8, blindSpotsCaught: 1, evidenceSha256: digest('b') },
    treatment: { taskId: 'held-out-2', correctnessScore: 0.6, blindSpotsCaught: 2, evidenceSha256: digest('t') },
  });
  assert.equal(rReg.verified, false);
  assert.equal(rReg.status, 'rejected_regression');

  // 4. Accept genuine independent held-out improvement while keeping requiresHumanApproval: true, autoPromoted: false
  const rPass = verifyCandidateTransfer(storeDir, cand.id, {
    evidenceType: 'observed',
    heldOutTaskId: 'held-out-3',
    heldOutProjectHash: 'cccccccccccc',
    baseline: { taskId: 'held-out-3', correctnessScore: 0.67, blindSpotsCaught: 0, evidenceSha256: digest('baseline-evidence') },
    treatment: { taskId: 'held-out-3', correctnessScore: 1.0, blindSpotsCaught: 2, evidenceSha256: digest('treatment-evidence') },
  });
  assert.equal(rPass.verified, true);
  assert.equal(rPass.status, 'held_out_verified');
  const stored = loadLocalCandidates(storeDir, projectHash)[0];
  assert.equal(stored.status, 'held_out_verified');
  assert.equal(stored.requiresHumanApproval, true);
  assert.equal(stored.autoPromoted, false);
  assert.equal(stored.heldOutVerification.blindSpotDelta, 2);
});
