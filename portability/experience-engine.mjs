import { changeLearning, findLearning, learningHistory, PROMOTION_DISABLED, updateLessons } from './experience-lifecycle.mjs';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { discover } from '../scripts/discover.mjs';
import { compare, digest, requireThat } from '../scripts/registry.mjs';

export const EXPERIENCE_SCHEMA_VERSION = 1;
export const OUTCOMES = Object.freeze(['success', 'failure', 'partial', 'blocked']);
export const SIGNAL_KINDS = Object.freeze(['success_pattern', 'failure', 'discovery_gap', 'inefficient_workflow', 'missing_capability', 'verification_blind_spot']);
export const EVIDENCE_TYPES = Object.freeze(['observed', 'self_reported']);

const SECRET_OR_PII_PATTERNS = [
  /\b(?:sk-[a-zA-Z0-9]{16,}|ghp_[a-zA-Z0-9]{20,}|AKIA[0-9A-Z]{16}|Bearer\s+[A-Za-z0-9\-._~+/]+=*)\b/,
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
  /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/,
  /(?:[A-Za-z]:\\Users\\[^\\\s]+|\/Users\/[^/\s]+|\/home\/[^/\s]+)/,
];

function hasUnsafeKeys(obj) {
  if (!obj || typeof obj !== 'object') return false;
  for (const key of Object.keys(obj)) {
    if (key === '__proto__' || key === 'constructor' || key === 'prototype') return true;
    if (hasUnsafeKeys(obj[key])) return true;
  }
  return false;
}

function assertSafeText(value, field) {
  requireThat(typeof value === 'string' && value.length <= 4000, `Invalid text field: ${field}`);
  for (const pattern of SECRET_OR_PII_PATTERNS) {
    requireThat(!pattern.test(value), `Privacy/security gate blocked sensitive pattern in ${field}`);
  }
}

export function hashIdentifier(raw) {
  requireThat(typeof raw === 'string' && raw.length > 0, 'Identifier must be a non-empty string');
  return crypto.createHash('sha256').update(raw).digest('hex').slice(0, 12);
}

export function setConsent(storeDir, { projectId, actorId, optedIn, metacognitionEnabled = false }) {
  requireThat(typeof optedIn === 'boolean', 'optedIn must be boolean');
  requireThat(typeof metacognitionEnabled === 'boolean', 'metacognitionEnabled must be boolean');
  const projectHash = hashIdentifier(projectId);
  const actorHash = hashIdentifier(actorId);
  const file = path.join(storeDir, 'consent.json');
  fs.mkdirSync(storeDir, { recursive: true });
  const state = {
    projectHash,
    actorHash,
    optedIn,
    metacognitionEnabled: optedIn ? metacognitionEnabled : false,
    updatedAt: new Date().toISOString(),
  };
  fs.writeFileSync(file, JSON.stringify(state, null, 2) + '\n', 'utf8');
  return state;
}

export function setMetacognitionEnabled(storeDir, { projectId, actorId, enabled }) {
  requireThat(typeof enabled === 'boolean', 'enabled must be boolean');
  const current = getConsent(storeDir, projectId);
  requireThat(current.optedIn === true, 'Project Experience Engine opt-in consent is required before enabling metacognition.');
  return setConsent(storeDir, { projectId, actorId, optedIn: true, metacognitionEnabled: enabled });
}

export function getConsent(storeDir, expectedProjectId = null) {
  const file = path.join(storeDir, 'consent.json');
  if (!fs.existsSync(file)) return { optedIn: false, metacognitionEnabled: false };
  try {
    const data = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (!data || typeof data !== 'object' || Array.isArray(data) || hasUnsafeKeys(data)) {
      return { optedIn: false, metacognitionEnabled: false };
    }
    const metacognitionEnabled = data.optedIn === true && data.metacognitionEnabled === true;
    if (data.optedIn !== true) {
      return { ...data, optedIn: false, metacognitionEnabled: false };
    }
    if (expectedProjectId) {
      const expectedHash = hashIdentifier(expectedProjectId);
      if (data.projectHash !== expectedHash) {
        return { optedIn: false, metacognitionEnabled: false, projectHash: data.projectHash, reason: 'project_mismatch' };
      }
    }
    return { ...data, metacognitionEnabled };
  } catch {
    return { optedIn: false, metacognitionEnabled: false };
  }
}

export function revokeConsent(storeDir, { projectId, actorId }) {
  return setConsent(storeDir, { projectId, actorId, optedIn: false });
}

export function deleteProjectExperiences(storeDir, { projectId, actorId }) {
  const state = revokeConsent(storeDir, { projectId, actorId });
  const projectDir = path.join(storeDir, 'projects', state.projectHash);
  const existed = fs.existsSync(projectDir);
  if (existed) fs.rmSync(projectDir, { recursive: true, force: true });

  const sessionsDir = path.join(storeDir, 'sessions');
  if (fs.existsSync(sessionsDir)) fs.rmSync(sessionsDir, { recursive: true, force: true });

  const removeProjectLessons = research => updateLessons(storeDir, records => {
    const kept = records.filter(item => item.projectHash !== state.projectHash);
    const count = records.length - kept.length;
    if (count) records.splice(0, records.length, ...kept);
    return count;
  }, { removeEmpty: true, research });
  const approvedRemoved = removeProjectLessons(false) + removeProjectLessons(true);

  let rejectedRemoved = 0;
  const rejectedFile = path.join(storeDir, 'rejected', 'lessons.jsonl');
  if (fs.existsSync(rejectedFile)) {
    const lines = fs.readFileSync(rejectedFile, 'utf8').trim().split('\n').filter(Boolean);
    const parsed = lines.map((l) => JSON.parse(l));
    const kept = parsed.filter((item) => item.projectHash !== state.projectHash);
    rejectedRemoved = parsed.length - kept.length;
    if (kept.length === 0) {
      fs.rmSync(rejectedFile, { force: true });
    } else if (rejectedRemoved > 0) {
      fs.writeFileSync(rejectedFile, kept.map((k) => JSON.stringify(k)).join('\n') + '\n', 'utf8');
    }
  }

  return { deleted: existed, projectHash: state.projectHash, optedIn: state.optedIn, approvedRemoved, rejectedRemoved };
}

export function sanitizeExperience(record) {
  requireThat(record && typeof record === 'object' && !Array.isArray(record), 'Experience must be an object');
  requireThat(!hasUnsafeKeys(record), 'Rejected unsafe object key');
  requireThat(record.schemaVersion === EXPERIENCE_SCHEMA_VERSION, 'Unsupported experience schemaVersion');
  requireThat(record.consent === true, 'Explicit opt-in consent is required');
  requireThat(typeof record.projectHash === 'string' && /^[a-f0-9]{12}$/.test(record.projectHash), 'Invalid projectHash');
  requireThat(typeof record.host === 'string' && record.host.length > 0, 'host is required');
  requireThat(typeof record.model === 'string' && record.model.length > 0, 'model is required');
  requireThat(typeof record.libraryVersion === 'string' && record.libraryVersion.length > 0, 'libraryVersion is required');
  requireThat(OUTCOMES.includes(record.outcome), `Invalid outcome: ${record.outcome}`);
  requireThat(SIGNAL_KINDS.includes(record.signalKind), `Invalid signalKind: ${record.signalKind}`);
  requireThat(EVIDENCE_TYPES.includes(record.evidenceType), `Invalid evidenceType: ${record.evidenceType}`);

  assertSafeText(record.taskDomain, 'taskDomain');
  assertSafeText(record.taskSummary, 'taskSummary');
  assertSafeText(record.observation, 'observation');
  if (record.targetSkill != null) assertSafeText(record.targetSkill, 'targetSkill');

  const usage = record.catalogUsage ?? {};
  const stages = ['discovered', 'selected', 'read', 'applied', 'demonstrablyUseful'];
  const cleanUsage = {};
  for (const stage of stages) {
    const arr = usage[stage] ?? [];
    requireThat(Array.isArray(arr) && arr.every((v) => typeof v === 'string' && v.length <= 100), `Invalid catalogUsage.${stage}`);
    cleanUsage[stage] = [...new Set(arr)];
  }

  const m = record.metrics ?? {};
  const nullableInt = (v) => (v === null || v === undefined ? null : (requireThat(Number.isSafeInteger(v) && v >= 0, 'Invalid metric'), v));
  const cleanMetrics = {
    inputTokens: nullableInt(m.inputTokens),
    outputTokens: nullableInt(m.outputTokens),
    durationMs: nullableInt(m.durationMs),
    ...(m.retrievalTokens !== undefined ? { retrievalTokens: nullableInt(m.retrievalTokens) } : {}),
  };

  const evidenceSha = record.evidenceSha256 ?? null;
  if (evidenceSha !== null) requireThat(/^[a-f0-9]{64}$/.test(evidenceSha), 'Invalid evidenceSha256');

  const sanitizeList = (arr, field) => {
    if (arr === undefined || arr === null) return [];
    requireThat(Array.isArray(arr) && arr.length <= 10, `Invalid list field: ${field}`);
    return arr.map((item, idx) => {
      assertSafeText(item, `${field}[${idx}]`);
      return item;
    });
  };
  const cleanDiscoveries = sanitizeList(record.discoveries, 'discoveries');
  const cleanLimitations = sanitizeList(record.limitations, 'limitations');

  const clean = {
    schemaVersion: EXPERIENCE_SCHEMA_VERSION,
    id: record.id || digest(JSON.stringify([record.projectHash, record.taskSummary, record.observation, record.createdAt || ''])).slice(0, 16),
    consent: true,
    projectHash: record.projectHash,
    host: record.host,
    model: record.model,
    libraryVersion: record.libraryVersion,
    taskDomain: record.taskDomain,
    taskSummary: record.taskSummary,
    signalKind: record.signalKind,
    outcome: record.outcome,
    evidenceType: record.evidenceType,
    verificationStatus: record.verificationStatus || 'unverified',
    ...(record.verificationTier ? { verificationTier: record.verificationTier } : {}),
    targetSkill: record.targetSkill ?? null,
    catalogUsage: cleanUsage,
    observation: record.observation,
    ...(cleanDiscoveries.length > 0 ? { discoveries: cleanDiscoveries } : {}),
    ...(cleanLimitations.length > 0 ? { limitations: cleanLimitations } : {}),
    evidenceSha256: evidenceSha,
    metrics: cleanMetrics,
    createdAt: record.createdAt || new Date().toISOString(),
  };
  return clean;
}

const MAX_EXPERIENCES_BYTES = 5 * 1024 * 1024;
const MAX_CANDIDATES_BYTES = 1 * 1024 * 1024;

export function recordProjectExperience(storeDir, rawRecord) {
  const consent = getConsent(storeDir);
  requireThat(consent.optedIn === true, 'Experience collection is disabled or consent was revoked');
  const clean = sanitizeExperience(rawRecord);
  requireThat(consent.projectHash === clean.projectHash, 'Consent projectHash does not match experience projectHash');
  const projectDir = path.join(storeDir, 'projects', clean.projectHash);
  fs.mkdirSync(projectDir, { recursive: true });
  const file = path.join(projectDir, 'experiences.jsonl');
  if (fs.existsSync(file)) {
    requireThat(fs.statSync(file).size < MAX_EXPERIENCES_BYTES, 'Project experiences store reached bounded 5 MiB limit');
  }
  fs.appendFileSync(file, JSON.stringify(clean) + '\n', 'utf8');
  return clean;
}

export function loadProjectExperiences(storeDir, projectHash) {
  const file = path.join(storeDir, 'projects', projectHash, 'experiences.jsonl');
  if (!fs.existsSync(file)) return [];
  return fs.readFileSync(file, 'utf8').trim().split('\n').filter(Boolean).map((line) => JSON.parse(line));
}

export function loadAllProjectExperiences(storeDir) {
  const projectsDir = path.join(storeDir, 'projects');
  if (!fs.existsSync(projectsDir)) return [];
  const all = [];
  for (const dir of fs.readdirSync(projectsDir)) {
    all.push(...loadProjectExperiences(storeDir, dir));
  }
  return all;
}

/**
 * Opt-in Antigravity session observer: automatically captures tool-level
 * discovery, selection, reads, application, and test verification without
 * manual benchmark forms or global hook activation.
 */
export function createAntigravityObserver({ storeDir, projectId, model, libraryVersion, taskDomain, taskSummary }) {
  const projectHash = hashIdentifier(projectId);
  const startedAt = Date.now();
  const session = {
    discovered: new Set(),
    selected: new Set(),
    read: new Set(),
    applied: new Set(),
    demonstrablyUseful: new Set(),
    notes: [],
    outcome: 'partial',
    signalKind: 'success_pattern',
    targetSkill: null,
    evidenceSha256: null,
  };

  return {
    projectHash,
    observeDiscover(index, args) {
      const results = discover(index, args);
      for (const r of results) session.discovered.add(r.name);
      if (results.length === 0) {
        session.signalKind = 'discovery_gap';
        session.notes.push(`Discovery returned 0 results for query: ${args.positionals.join(' ')}`);
      }
      return results;
    },
    observeSelect(skillName) {
      session.selected.add(skillName);
      session.targetSkill = session.targetSkill || skillName;
    },
    observeRead(skillName, relPath, repoRoot) {
      const target = path.join(repoRoot, 'skills', skillName, relPath);
      const content = fs.readFileSync(target, 'utf8');
      session.read.add(skillName);
      return content;
    },
    observeApply(skillName, useful = false, note = '') {
      session.applied.add(skillName);
      if (useful) session.demonstrablyUseful.add(skillName);
      if (note) session.notes.push(note);
    },
    observeVerification({ passed, total, evidenceBytes = null, signalKind = null, observation = '' }) {
      session.outcome = passed === total && total > 0 ? 'success' : passed > 0 ? 'partial' : 'failure';
      if (signalKind) session.signalKind = signalKind;
      if (observation) session.notes.push(observation);
      if (evidenceBytes) session.evidenceSha256 = digest(evidenceBytes);
      const durationMs = Math.max(0, Date.now() - startedAt);
      const record = {
        schemaVersion: EXPERIENCE_SCHEMA_VERSION,
        consent: true,
        projectHash,
        host: 'antigravity',
        model,
        libraryVersion,
        taskDomain,
        taskSummary,
        signalKind: session.signalKind,
        outcome: session.outcome,
        evidenceType: 'observed',
        verificationStatus: session.outcome === 'success' ? 'regression_passed' : 'unverified',
        targetSkill: session.targetSkill,
        catalogUsage: {
          discovered: [...session.discovered],
          selected: [...session.selected],
          read: [...session.read],
          applied: [...session.applied],
          demonstrablyUseful: [...session.demonstrablyUseful],
        },
        observation: session.notes.join(' | ') || `Completed ${passed}/${total} checks`,
        evidenceSha256: session.evidenceSha256,
        metrics: { inputTokens: null, outputTokens: null, durationMs },
      };
      return recordProjectExperience(storeDir, record);
    },
  };
}

/**
 * Analyze experiences across project and collective scopes.
 * Preserves single-occurrence observations locally without global promotion.
 */
export function analyzeExperiences(records, index) {
  const groups = new Map();
  for (const r of records) {
    const key = `${r.signalKind}::${r.targetSkill || 'new'}::${r.taskDomain}`;
    const g = groups.get(key) ?? {
      key,
      signalKind: r.signalKind,
      targetSkill: r.targetSkill,
      taskDomain: r.taskDomain,
      projects: new Set(),
      occurrences: [],
    };
    g.projects.add(r.projectHash);
    g.occurrences.push(r);
    groups.set(key, g);
  }

  const indexNames = new Set(index.map((e) => e.name));
  return [...groups.values()].map((g) => {
    const action = g.targetSkill && indexNames.has(g.targetSkill) ? 'update-existing' : 'create-new';
    const crossProject = g.projects.size >= 2;
    return {
      key: g.key,
      signalKind: g.signalKind,
      targetSkill: g.targetSkill,
      taskDomain: g.taskDomain,
      action,
      occurrenceCount: g.occurrences.length,
      projectCount: g.projects.size,
      scope: crossProject ? 'collective_candidate' : 'project_only',
      autoPromoteGlobally: false,
      observations: g.occurrences.map((o) => o.observation),
      evidenceSha256s: g.occurrences.map((o) => o.evidenceSha256).filter(Boolean),
    };
  }).sort((a, b) => compare(a.key, b.key));
}

export function generateCandidate(finding, index, { title, summary, instructions }) {
  const existing = index.find((e) => e.name === finding.targetSkill);
  const norm = (s) => s.toLowerCase().replace(/\s+/g, ' ').trim();
  const duplicateMatch = existing && norm(existing.description) === norm(summary);

  return {
    id: `cand-${digest(JSON.stringify([finding.key, title, summary])).slice(0, 10)}`,
    action: finding.action,
    targetSkill: finding.targetSkill,
    title,
    summary,
    instructions,
    duplicateDetected: Boolean(duplicateMatch),
    contradictionReview: 'requires_human_review',
    status: duplicateMatch ? 'rejected_duplicate' : 'pending_verification',
    heldOutVerification: null,
  };
}

const UNSAFE_TEST_PATTERNS = [
  /\b(?:node:)?(?:child_process|net|http|https|dgram|tls|vm|worker_threads|cluster)\b/,
  /\b(?:eval|Function)\s*\(/,
  /\bprocess\.(?:dlopen|binding|kill)\b/,
  /\bfetch\s*\(/,
];

function computeVerificationIntegrityHash(candidate, testSha256, evidenceSha256) {
  return digest(JSON.stringify([
    candidate.id,
    candidate.action || null,
    candidate.targetSkill || null,
    candidate.title,
    candidate.summary,
    candidate.instructions,
    testSha256,
    evidenceSha256,
    'verified_regression_only',
  ]));
}

/**
 * Run a statically-screened, explicitly reviewed verification script in an isolated temp workspace.
 * Defaults `reviewed` to `false` so untrusted generated candidate scripts are never executed automatically.
 */
export function verifyCandidateInIsolation(candidate, testSource, { reviewed = false } = {}) {
  if (reviewed !== true) {
    return {
      ...candidate,
      status: 'rejected_unreviewed_code',
      rejectionReason: 'Execution of untrusted candidate scripts is disabled by default; explicit reviewed=true is required.',
      heldOutVerification: { regressionPassed: false, comparativeEffectivenessClaimed: false },
    };
  }
  if (typeof testSource !== 'string' || testSource.length > 65536) {
    return {
      ...candidate,
      status: 'rejected_unsafe_test',
      rejectionReason: 'Verification script must be a string <= 64 KiB.',
      heldOutVerification: { regressionPassed: false, comparativeEffectivenessClaimed: false },
    };
  }
  for (const pat of UNSAFE_TEST_PATTERNS) {
    if (pat.test(testSource)) {
      return {
        ...candidate,
        status: 'rejected_unsafe_test',
        rejectionReason: `Verification script blocked by static safety gate (${pat}).`,
        heldOutVerification: { regressionPassed: false, comparativeEffectivenessClaimed: false },
      };
    }
  }

  const sandbox = fs.mkdtempSync(path.join(os.tmpdir(), 'exp-verify-'));
  try {
    const testFile = path.join(sandbox, 'candidate.test.mjs');
    fs.writeFileSync(testFile, testSource, 'utf8');
    const cleanEnv = process.platform === 'win32'
      ? { SystemRoot: process.env.SystemRoot || 'C:\\Windows', PATH: path.dirname(process.execPath) }
      : { PATH: path.dirname(process.execPath) };

    const stdout = execFileSync(process.execPath, [
      '--permission',
      `--allow-fs-read=${sandbox}`,
      `--allow-fs-write=${sandbox}`,
      testFile,
    ], {
      cwd: sandbox,
      env: cleanEnv,
      encoding: 'utf8',
      timeout: 15000,
      windowsHide: true,
      stdio: ['ignore', 'pipe', 'pipe'],
    });

    const testSha256 = digest(testSource);
    const evidenceSha256 = digest(stdout);
    const verificationSeal = computeVerificationIntegrityHash(candidate, testSha256, evidenceSha256);

    return {
      ...candidate,
      status: 'verified_regression_only',
      heldOutVerification: {
        regressionPassed: true,
        comparativeEffectivenessClaimed: false,
        staticSafetyChecked: true,
        permissionRestricted: true,
        testSha256,
        evidenceSha256,
        verificationSeal,
        sandboxedEnvKeys: Object.keys(cleanEnv),
      },
    };
  } catch (err) {
    return {
      ...candidate,
      status: 'rejected',
      rejectionReason: err.message,
      heldOutVerification: {
        regressionPassed: false,
        comparativeEffectivenessClaimed: false,
      },
    };
  } finally {
    fs.rmSync(sandbox, { recursive: true, force: true });
  }
}

export function recordRejectedLesson(storeDir, candidate) {
  const dir = path.join(storeDir, 'rejected');
  fs.mkdirSync(dir, { recursive: true });
  const entry = {
    id: candidate.id,
    projectHash: candidate.projectHash || null,
    targetSkill: candidate.targetSkill,
    title: candidate.title,
    reason: candidate.rejectionReason || candidate.status,
    recordedAt: new Date().toISOString(),
  };
  fs.appendFileSync(path.join(dir, 'lessons.jsonl'), JSON.stringify(entry) + '\n', 'utf8');
  return entry;
}

export function approveCandidateToCollective() {
  requireThat(false, PROMOTION_DISABLED);
}

export function manageLearning(storeDir, options) {
  return runLearning(storeDir, options, false);
}

export function manageReplayLearning(storeDir, options) {
  return runLearning(storeDir, options, true);
}

function runLearning(storeDir, { projectId, action, request, actorId, repoRoot, scope, query = '', id }, research) {
  const assertConsent = () => requireThat(getConsent(storeDir, projectId).optedIn, 'Project experience learning requires opt-in');
  assertConsent();
  const projectHash = hashIdentifier(projectId);
  if (action === 'update') {
    requireThat(typeof actorId === 'string' && actorId.trim().length >= 3 && actorId.length <= 120
      && !/^(?:auto|bot|system|agent|ai|llm|hook|ci)$/i.test(actorId.trim()), 'Explicit actor ID required');
    return changeLearning(storeDir, request, { projectHash, actor: hashIdentifier(actorId.trim().toLowerCase()),
      repo: repoRoot, checkText: assertSafeText, assertConsent, research });
  }
  if (action === 'history') return learningHistory(storeDir, { projectHash, id, research });
  requireThat(action === 'find' || action === 'show', 'Unknown learning command');
  requireThat(typeof scope === 'string' && /^[a-z0-9][a-z0-9-]{0,79}$/.test(scope), 'Exact applicability scope required');
  requireThat(typeof query === 'string' && query.length <= 240, 'Learning query exceeds 240 characters');
  if (action === 'show') requireThat(typeof id === 'string' && id.length > 0, 'Learning ID required');
  return findLearning(storeDir, { projectHash, scope, terms: [...new Set(query.toLowerCase().match(/[a-z0-9]+/g))],
    id: action === 'show' ? id : undefined, research });
}

export function retrieveLessons(storeDir, query, { projectHash = null } = {}) {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const project = projectHash ? loadProjectExperiences(storeDir, projectHash) : [];

  const score = (text) => terms.filter((t) => text.toLowerCase().includes(t)).length;
  return {
    collective: [],
    project: project
      .map((p) => ({ ...p, hits: score(`${p.taskDomain} ${p.taskSummary} ${p.observation}`) }))
      .filter((p) => p.hits > 0)
      .sort((a, b) => b.hits - a.hits),
  };
}

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'that', 'this', 'from', 'into', 'your', 'have', 'will',
  'are', 'was', 'were', 'been', 'being', 'about', 'after', 'before', 'between', 'under',
  'over', 'only', 'also', 'just', 'make', 'made', 'using', 'used', 'need', 'needs',
  'please', 'help', 'want', 'task', 'file', 'files', 'code', 'work', 'run', 'check',
]);

/**
 * Redact secrets, emails, and local user home paths from untrusted host text
 * before constructing privacy-safe summaries.
 */
export function redactSensitiveText(value, maxLen = 400) {
  if (typeof value !== 'string') return '';
  let text = value
    .replace(/-----BEGIN [A-Z ]*PRIVATE KEY-----[\s\S]*?-----END [A-Z ]*PRIVATE KEY-----/g, '<redacted-key>')
    .replace(/\b(?:sk-[a-zA-Z0-9]{16,}|ghp_[a-zA-Z0-9]{20,}|AKIA[0-9A-Z]{16}|Bearer\s+[A-Za-z0-9\-._~+/]+=*)\b/g, '<redacted-secret>')
    .replace(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g, '<redacted-email>')
    .replace(/(?:[A-Za-z]:\\Users\\[^\\\s"']+|\/Users\/[^/\s"']+|\/home\/[^/\s"']+)/g, '<home-path>')
    .replace(/\s+/g, ' ')
    .trim();
  if (text.length > maxLen) {
    text = text.slice(0, Math.max(0, maxLen - 3)).trimEnd() + '...';
  }
  return text;
}

const GENERIC_SKILL_NOISE = new Set([
  'utility', 'build', 'reusable', 'create', 'make', 'handle', 'process', 'system',
  'tool', 'tools', 'file', 'files', 'record', 'records', 'report', 'reports', 'data',
  'item', 'items', 'entry', 'entries', 'expected', 'actual', 'against', 'identifies',
  'generate', 'generates', 'structured', 'existing', 'latest', 'native', 'experience',
  'perform', 'inspection', 'task', 'tasks', 'check', 'checks', 'test', 'tests',
  'synthetic', 'practical', 'actions', 'improve', 'following', 'analyze', 'recommend',
]);

const SPECIALIZED_DOMAIN_GUARD = [
  { domainTerms: /\b(3d|blender|mesh|rigging|character|armature|skeleton|gltf|fbx|obj|uv|shader|render)\b/i, skillNames: /\b(character-rigging|blender|mesh|3d|showcase)\b/i },
  { domainTerms: /\b(godot|gdscript|unity|unreal|game)\b/i, skillNames: /\b(godot)\b/i },
  { domainTerms: /\b(robot|robotics|mujoco|franka|so101|yam|aloha|gripper|servo|kinematics)\b/i, skillNames: /\b(mujoco|fr3|so101|i2rt|robotics|visual-servoing|motion-planning|pick-and-place)\b/i },
  { domainTerms: /\b(flutter|dart|widget|pubspec)\b/i, skillNames: /\b(flutter|dart-)\b/i },
  { domainTerms: /\b(xcode|swift|ios|macos|pbxproj)\b/i, skillNames: /\b(xcode)\b/i },
  { domainTerms: /\b(firebase|firestore|apphosting|crashlytics)\b/i, skillNames: /\b(firebase|firestore)\b/i },
  { domainTerms: /\b(bigquery|dataform|dbt|dataproc|spark|dataflow|composer)\b/i, skillNames: /\b(bigquery|dataform|dbt|gcp-spark|gcp-dataflow|gcp-pipeline)\b/i },
  { domainTerms: /\b(orchestration|multi-agent|subagent|swarm|hook|harness|ecc|bot|discord|slack)\b/i, skillNames: /\b(ecc-agent-orchestration|ecc-harness|ecc-skills-reference|create-external-bot)\b/i },
  { domainTerms: /\b(comfyui|stable-diffusion|workflow|image-generation|flux|lora|checkpoint)\b/i, skillNames: /\b(comfyui)\b/i },
  { domainTerms: /\b(testgrid|oscilloscope|circuit|pyserial|loopback|pcb|firmware|embedded)\b/i, skillNames: /\b(testgrid-)\b/i },
  { domainTerms: /\b(screen\s*recording|screencast|video|mp4|ffmpeg|capture\s*screen)\b/i, skillNames: /\b(synthetic-screen-recording|video)\b/i },
];

const SEMANTIC_CONCEPT_MAP = [
  [/\b(reconcil\w*|discrepanc\w*|mismatch\w*|inventory|stock|ledger|compare|diff)\b/i, ['reconciliation', 'comparison', 'deduplication', 'validation', 'data-processing']],
  [/\b(csv|tsv|json|yaml|parse|parser|sanitiz\w*|normaliz\w*)\b/i, ['parsing', 'normalization', 'sanitization', 'schema-validation']],
  [/\b(debug\w*|bug|crash|stack|trace|broken|root-cause)\b/i, ['debugging', 'systematic-debugging', 'root-cause']],
  [/\b(regression|boundary|edge-case|negative-control|invariant|oracle)\b/i, ['regression', 'boundary', 'verification', 'automated-regression-verification']],
  [/\b(sql|sqlite|postgres|database|migration|transaction)\b/i, ['database', 'sqlite', 'transactions']],
  [/\b(security|auth|token|secret|xss|injection|permission|sandbox)\b/i, ['security', 'sanitization', 'sandboxing']],
];

/**
 * Strip prompt wrapper tags and extract ONLY the user's original task objective
 * without mixing in implementation filenames or test summaries.
 */
export function extractOriginalObjective(rawInput) {
  const cleaned = String(rawInput || '')
    .replace(/<ADDITIONAL_METADATA>[\s\S]*?<\/ADDITIONAL_METADATA>/gi, ' ')
    .replace(/<USER_SETTINGS_CHANGE>[\s\S]*?<\/USER_SETTINGS_CHANGE>/gi, ' ')
    .replace(/<\/?USER_REQUEST>/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!cleaned) return '';
  const firstSentence = cleaned.split(/(?<=[.!?])\s+|\r?\n/)[0] || cleaned;
  return redactSensitiveText(firstSentence, 180);
}

/**
 * Strip prompt wrapper tags and extract a concise, privacy-safe task summary.
 */
export function summarizeTaskObjective(rawInput, { files = [], testSummary = null } = {}) {
  const objective = extractOriginalObjective(rawInput) ||
    (files.length > 0 ? `Update ${files.slice(0, 3).join(', ')}` : 'Workspace development task');

  const parts = [objective];
  if (files.length > 0 && !files.some((f) => objective.includes(f))) {
    parts.push(`files: ${files.slice(0, 4).join(', ')}`);
  }
  if (testSummary && testSummary.total > 0) {
    parts.push(`tests: ${testSummary.passed}/${testSummary.total} passed`);
  }
  return redactSensitiveText(parts.join('; '), 240);
}

/**
 * Classify the original task objective independently of filenames, helper scripts, and test summaries,
 * separating taskDomain, taskIntent, requiredCapabilities, and verificationRequirements across all domains.
 */
export function analyzeTaskSpecification(rawInput) {
  const objective = extractOriginalObjective(rawInput);
  const lower = objective.toLowerCase();

  const hasSoftwareDeliverableNoun = /\b(utility|module|library|package|cli|api|endpoint|server|app|application|component|function|class|script|plugin|hook|pipeline)\b/.test(lower);

  let taskIntent = 'analyze';
  if (/\b(read-only|inspect|inspection|check status|what is|audit|review)\b/.test(lower) && !/\b(build|create|implement|fix|write|add|update|refactor|analyze|solve|design)\b/.test(lower)) {
    taskIntent = 'inspect';
  } else if (/\b(fix|debug|resolve|repair|diagnose|patch)\b/.test(lower)) {
    taskIntent = 'fix';
  } else if (/\b(refactor|clean up|cleanup|modularize|simplify)\b/.test(lower)) {
    taskIntent = 'refactor';
  } else if (/\b(verify|test|benchmark|validate)\b/.test(lower) && !hasSoftwareDeliverableNoun) {
    taskIntent = 'verify';
  } else if (/\b(solve|prove|derive|compute|calculate|optimize)\b/.test(lower) && !hasSoftwareDeliverableNoun) {
    taskIntent = 'solve';
  } else if (/\b(teach|explain|tutor|lesson|curriculum|quiz|rubric)\b/.test(lower) && !hasSoftwareDeliverableNoun) {
    taskIntent = 'teach';
  } else if (/\b(research|investigate|survey|synthesize|literature|study)\b/.test(lower) && !hasSoftwareDeliverableNoun) {
    taskIntent = 'research';
  } else if (/\b(analyze|evaluate|assess|compare|forecast|profitability|margin|recommend)\b/.test(lower) && !hasSoftwareDeliverableNoun) {
    taskIntent = 'analyze';
  } else if (/\b(design|wireframe|layout|story|narrative|poem|draft|compose|write)\b/.test(lower) && !hasSoftwareDeliverableNoun) {
    taskIntent = 'create';
  } else if (/\b(document|readme|docs|guide)\b/.test(lower) && !hasSoftwareDeliverableNoun) {
    taskIntent = 'document';
  } else if (/\b(build|create|implement|develop|add|update)\b/.test(lower) || hasSoftwareDeliverableNoun) {
    taskIntent = 'implement';
  }

  // Domain classification across software, business, math, research, design, education, creative
  const domainRules = [
    ['security', /\b(security|auth|token|secret|sanitize|permission|sandbox|crypto|hash|xss|injection|privacy|consent)\b/],
    ['business-finance', /\b(business|profitability|profit|revenue|margin|cost|pricing|market|customer|budget|roi|sales|financial|operating|expense|unit economics)\b/],
    ['mathematics', /\b(equation|proof|theorem|matrix|integral|derivative|probability|statistics|optimization|algebra|geometry|calculus|eigenvalue|variance)\b/],
    ['education-pedagogy', /\b(lesson|curriculum|student|quiz|rubric|learning objective|pedagogy|tutorial|syllabus|teaching)\b/],
    ['design-ux', /\b(wireframe|typography|layout|accessibility|wcag|color contrast|interface|ux|ui design|prototype|figma)\b/],
    ['creative-writing', /\b(story|narrative|poem|screenplay|dialogue|character arc|fiction|copywriting|editorial)\b/],
    ['research-analysis', /\b(literature|citation|methodology|hypothesis|systematic review|meta-analysis|empirical|survey|findings)\b/],
    ['data-analysis', /\b(inventory|reconcil\w*|stock|ledger|csv|tsv|json|yaml|xml|parse|parser|clean|cleaner|normalize|schema|etl|transform|dedupe|deduplicat\w*|discrepanc\w*|dataset|cohort|anomaly)\b/],
    ['database', /\b(sql|sqlite|postgres|database|query|migration|table)\b/],
    ['web-app', /\b(html|css|react|next|express|http|server|api|endpoint|frontend|dom|browser)\b/],
    ['cli-tooling', /\b(cli|argv|stdin|stdout|hook|observer|automation|script)\b/],
    ['debugging', /\b(debug|bug|crash|stack|trace|broken)\b/],
    ['testing-verification', /\b(test suite|unit test|regression test|integration test|benchmark|coverage|fixture|oracle|test harness)\b/],
    ['documentation', /\b(readme|docs|markdown|guide|jsdoc|documentation)\b/],
    ['code-refactoring', /\b(refactor|cleanup|modularize|extract|rename)\b/],
  ];

  let taskDomain = hasSoftwareDeliverableNoun ? 'software-engineering' : 'general-analytical';
  for (const [domain, pattern] of domainRules) {
    if (pattern.test(lower)) {
      taskDomain = domain;
      break;
    }
  }

  const requiredCapabilities = [];
  const capabilityChecks = [
    ['quantitative-analysis', /\b(profitability|margin|cost|revenue|calculate|compute|statistics|variance|probability|forecast|financial|metrics?)\b/],
    ['decision-recommendation', /\b(recommend\w*|action\w*|strateg\w*|prioritiz\w*|trade-?off)\b/],
    ['reconciliation', /\b(reconcil\w*|compare|mismatch|discrepanc\w*|missing items?)\b/],
    ['deduplication', /\b(dedupe|deduplicat\w*|duplicate)\b/],
    ['validation', /\b(validat\w*|invalid|malformed|schema|boundary|verify|proof)\b/],
    ['reporting', /\b(report|summary|structured output|synthesis)\b/],
    ['parsing', /\b(parse|parser|csv|tsv|json|yaml)\b/],
    ['debugging', /\b(debug|fix|diagnose|root cause|error)\b/],
    ['regression-testing', /\b(regression|negative control|boundary test)\b/],
    ['security-hardening', /\b(sanitize|redact|permission|sandbox|auth|token)\b/],
    ['pedagogical-design', /\b(lesson|curriculum|quiz|rubric|teach|explain)\b/],
    ['creative-composition', /\b(story|narrative|poem|dialogue|tone|creative)\b/],
    ['design-evaluation', /\b(wireframe|typography|layout|accessibility|wcag|contrast)\b/],
    ['ui-visual-design', /\b(ui\/ux|ux|ui redesign|dashboard|sidebar|responsive|360px|768px|1440px|saas|visual design|theme|palette)\b/],
    ['browser-visual-verification', /\b(visual verification|browser|screenshot|rendered|pixel|responsive|360px|768px|1440px|live dom)\b/],
    ['backup-recovery', /\b(backup|restore|vacuum|snapshot|recovery)\b/],
    ['accessibility-audit', /\b(accessibility|a11y|wcag|aria|screen reader|tap target|44px)\b/],
  ];
  for (const [cap, pattern] of capabilityChecks) {
    if (pattern.test(lower)) requiredCapabilities.push(cap);
  }

  const requiredVerificationSurfaces = [];
  if (/\b(ui\/ux|ux|ui redesign|dashboard|sidebar|responsive|360px|768px|1440px|visual verification|browser|screenshot|rendered|pixel|layout|wireframe|wcag|contrast|tap target)\b/.test(lower)) {
    requiredVerificationSurfaces.push('ui-visual');
  }
  if (/\b(http|server|api|endpoint|sqlite|postgres|database|backup|restore|migration|portal|auth)\b/.test(lower)) {
    requiredVerificationSurfaces.push('runtime-integration');
  }
  if (hasSoftwareDeliverableNoun || taskIntent === 'implement' || taskIntent === 'fix' || taskIntent === 'refactor') {
    requiredVerificationSurfaces.push('unit-logic');
  }
  if (taskIntent === 'analyze' || taskIntent === 'solve' || taskDomain === 'business-finance' || taskDomain === 'mathematics' || requiredCapabilities.includes('quantitative-analysis')) {
    requiredVerificationSurfaces.push('quantitative-check');
  }
  if (taskIntent === 'research') {
    requiredVerificationSurfaces.push('source-grounding');
  }

  let verificationRequirements = 'rubric_or_structural_check';
  if (taskIntent === 'inspect') {
    verificationRequirements = 'read_only_observation';
  } else if (taskIntent === 'implement' || taskIntent === 'fix' || taskIntent === 'refactor' || taskIntent === 'verify') {
    verificationRequirements = 'automated_tests';
  } else if (taskIntent === 'analyze' || taskIntent === 'solve' || taskDomain === 'business-finance' || taskDomain === 'mathematics' || taskDomain === 'data-analysis') {
    verificationRequirements = 'quantitative_check';
  } else if (taskIntent === 'research') {
    verificationRequirements = 'source_grounding';
  }

  return {
    taskObjective: objective || 'Workspace task',
    taskDomain,
    taskIntent,
    requiredCapabilities,
    requiredVerificationSurfaces,
    verificationRequirements,
  };
}

/**
 * Infer a structured task domain strictly from objective text (or fallback to files/commands only when objective is absent).
 */
export function classifyTaskDomain(objective, { files = [], commands = [] } = {}) {
  const spec = analyzeTaskSpecification(objective);
  if (spec.taskDomain !== 'general-analytical' && spec.taskDomain !== 'software-engineering') return spec.taskDomain;
  if (!objective || objective === 'Workspace task' || objective === 'Workspace development task') {
    const fallback = analyzeTaskSpecification(`${files.join(' ')} ${commands.join(' ')}`);
    return fallback.taskDomain;
  }
  return spec.taskDomain;
}

function extractQueryTerms(query, maxTerms = 10) {
  const raw = redactSensitiveText(String(query || ''), 500).toLowerCase();
  const matches = raw.match(/[a-z0-9][a-z0-9-]{2,}/g) ?? [];
  const unique = [];
  for (const term of matches) {
    if (STOP_WORDS.has(term) || GENERIC_SKILL_NOISE.has(term) || /^\d+$/.test(term)) continue;
    if (!unique.includes(term)) unique.push(term);
    if (unique.length >= maxTerms) break;
  }
  return unique;
}

function expandSemanticConcepts(text, baseTerms) {
  const expanded = new Set(baseTerms);
  for (const [pattern, concepts] of SEMANTIC_CONCEPT_MAP) {
    if (pattern.test(text)) {
      for (const c of concepts) expanded.add(c);
    }
  }
  return [...expanded];
}

function tokenizeSet(text, { splitHyphens = false } = {}) {
  const raw = String(text || '').toLowerCase();
  const pattern = splitHyphens ? /[a-z0-9]{2,}/g : /[a-z0-9][a-z0-9-]{2,}/g;
  return new Set((raw.match(pattern) ?? []).filter((t) => !STOP_WORDS.has(t)));
}

/**
 * Hybrid lexical (IDF-weighted) + semantic concept capability retrieval with
 * domain-mismatch suppression, relevance threshold, and empty-retrieval support.
 */
export function selectRelevantCapabilities(storeDir, query, index = [], { projectHash = null, limit = 3, minScore = 5.0 } = {}) {
  const spec = analyzeTaskSpecification(query);
  const terms = extractQueryTerms(spec.taskObjective || query, 8);
  const semanticTerms = expandSemanticConcepts(spec.taskObjective || query, terms);
  const cleanQuery = terms.join(' ');
  const lessons = cleanQuery
    ? retrieveLessons(storeDir, cleanQuery, { projectHash })
    : { collective: [], project: [] };

  // Do not retrieve implementation skills for pure read-only inspection queries
  if (spec.taskIntent === 'inspect') {
    return {
      taskSpec: spec,
      queryTerms: terms,
      collectiveLessons: lessons.collective.filter((l) => l.hits >= 2).slice(0, limit),
      projectLessons: [],
      catalogSkills: [],
      retrievalTokens: 0,
    };
  }

  const NON_SOFTWARE_ANALYTICAL_DOMAINS = new Set([
    'business-finance', 'mathematics', 'research-analysis', 'education-pedagogy', 'creative-writing',
  ]);
  const SOFTWARE_MEDIA_SKILL_TERMS = /\b(screen-recording|video|blender|rigging|godot|flutter|xcode|firebase|orchestration|harness|runner|ci|docker|testgrid|comfyui|keccak)\b/i;

  const scored = [];
  if (Array.isArray(index) && index.length > 0 && semanticTerms.length > 0) {
    // Compute corpus document frequencies for IDF weighting
    const df = new Map();
    const skillDocs = index.map((skill) => {
      const primaryTokens = tokenizeSet([skill.name, ...(skill.capabilities || [])].join(' '));
      const detailTokens = tokenizeSet([skill.description, ...(skill.resources || []).map((r) => `${r.description} ${(r.capabilities || []).join(' ')}`)].join(' '));
      const allTokens = new Set([...primaryTokens, ...detailTokens]);
      for (const tok of allTokens) df.set(tok, (df.get(tok) ?? 0) + 1);
      return { skill, primaryTokens, detailTokens };
    });

    const N = index.length;
    const objectiveText = spec.taskObjective || query;
    const isNonSoftwareTask = NON_SOFTWARE_ANALYTICAL_DOMAINS.has(spec.taskDomain);

    for (const { skill, primaryTokens, detailTokens } of skillDocs) {
      const skillText = `${skill.name} ${(skill.capabilities || []).join(' ')} ${skill.description}`;
      if (isNonSoftwareTask && SOFTWARE_MEDIA_SKILL_TERMS.test(skillText)) {
        continue;
      }

      let score = 0;
      let specificHits = 0;
      let baseTermHits = 0;

      for (const term of semanticTerms) {
        const docFreq = df.get(term) ?? 0;
        const idf = Math.log(1 + N / (1 + docFreq));
        const isBase = terms.includes(term);
        const weightFactor = isBase ? 1.0 : 0.55;

        if (primaryTokens.has(term)) {
          score += 1.6 * idf * weightFactor;
          if (idf >= 1.8) specificHits += 1;
          if (isBase) baseTermHits += 1;
        } else if (detailTokens.has(term)) {
          score += 0.8 * idf * weightFactor;
          if (idf >= 2.2) specificHits += 1;
          if (isBase) baseTermHits += 1;
        }
      }

      // Domain-mismatch suppression for specialized domains and meta-orchestration skills
      for (const guard of SPECIALIZED_DOMAIN_GUARD) {
        if (guard.skillNames.test(skillText) && !guard.domainTerms.test(objectiveText)) {
          score *= 0.15;
        }
      }

      // Require >= 2 base term hits (or >= 1 base hit + high multi-concept score >= 6.5) for justified retrieval
      const passesMultiSignal = baseTermHits >= 2 || (baseTermHits >= 1 && score >= 6.5 && specificHits >= 2);
      if (score >= minScore && specificHits >= 1 && passesMultiSignal) {
        scored.push({
          name: skill.name,
          kind: skill.kind,
          description: skill.description,
          entryPoints: (skill.entryPoints || []).map((p) => `skills/${skill.name}/${p}`),
          verification: skill.verification?.status || 'unverified',
          relevanceScore: Number(score.toFixed(2)),
          specificHits,
          baseTermHits,
        });
      }
    }
  }

  const catalogSkills = scored
    .sort((a, b) => b.relevanceScore - a.relevanceScore || compare(a.name, b.name))
    .slice(0, limit);

  const abstentionReason = catalogSkills.length === 0
    ? `No catalog skill met domain/capability relevance threshold for ${spec.taskDomain} (${spec.taskIntent}).`
    : null;

  return {
    taskSpec: spec,
    queryTerms: terms,
    collectiveLessons: lessons.collective.slice(0, limit),
    projectLessons: lessons.project.slice(0, limit),
    catalogSkills,
    retrievalAbstained: catalogSkills.length === 0,
    abstentionReason,
  };
}

const CAPABILITY_MATCH_TERMS = {
  'quantitative-analysis': ['quantitative', 'profitability', 'margin', 'forecast', 'statistics'],
  'decision-recommendation': ['trade-off', 'brainstorming', 'decision-framework'],
  'reconciliation': ['reconcile', 'reconciliation', 'discrepancy'],
  'deduplication': ['dedupe', 'deduplicate', 'deduplication'],
  'validation': ['validate', 'validation', 'schema', 'boundary'],
  'reporting': ['reporting', 'synthesis'],
  'parsing': ['parse', 'parser', 'csv', 'tsv', 'yaml'],
  'debugging': ['debug', 'debugging', 'diagnose', 'systematic'],
  'regression-testing': ['regression', 'fixture', 'oracle', 'negative-control'],
  'security-hardening': ['security', 'sanitize', 'auth', 'token', 'sandbox'],
  'pedagogical-design': ['lesson', 'curriculum', 'pedagogy', 'rubric'],
  'creative-composition': ['story', 'narrative', 'editorial', 'screenplay'],
  'design-evaluation': ['design-critique', 'ux', 'wireframe', 'accessibility', 'wcag'],
  'ui-visual-design': ['ui', 'ux', 'design-system', 'layout', 'responsive', 'dashboard', 'css', 'frontend'],
  'browser-visual-verification': ['browser', 'playwright', 'screenshot', 'visual', 'rendered'],
  'backup-recovery': ['backup', 'restore', 'vacuum', 'snapshot', 'recovery'],
  'accessibility-audit': ['accessibility', 'a11y', 'wcag', 'aria', 'contrast'],
};

const SPECIALIZED_SURFACE_CAPABILITIES = new Set([
  'ui-visual-design',
  'browser-visual-verification',
  'backup-recovery',
  'accessibility-audit',
  'security-hardening',
]);

const SCOPE_RESTRICTION_PATTERNS = [
  { scope: 'paperclip', skillPattern: /\bpaperclip\b/i, contextPattern: /\bpaperclip\b/i },
  { scope: 'openmontage', skillPattern: /\bopenmontage\b/i, contextPattern: /\bopenmontage\b/i },
  { scope: 'hyperframes', skillPattern: /\bhyperframes\b/i, contextPattern: /\bhyperframes\b/i },
];

function matchesCapabilityTerm(text, term) {
  const escaped = String(term).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(?:^|[^a-z0-9])${escaped}(?:$|[^a-z0-9])`, 'i').test(text);
}

/**
 * Assess capability sufficiency across all material requirements, distinguishing
 * sufficient, legitimate_no_skill_needed, partial_capability_coverage,
 * missing_capability, retrieval_failure, and scope_mismatch.
 */
export function assessCapabilitySufficiency(
  taskSpec,
  retrieval = {},
  { index = [], readSkills = [], projectContext = '' } = {},
) {
  const spec = taskSpec || analyzeTaskSpecification('');
  const required = Array.isArray(spec.requiredCapabilities) ? spec.requiredCapabilities : [];
  const requiredVerificationSurfaces = Array.isArray(spec.requiredVerificationSurfaces) ? spec.requiredVerificationSurfaces : [];
  const catalogSkills = Array.isArray(retrieval.catalogSkills) ? retrieval.catalogSkills : [];
  const objectiveAndProject = `${spec.taskObjective || ''} ${projectContext || ''}`.trim();

  const inspectedNames = [...new Set([...catalogSkills.map((s) => s.name), ...readSkills].filter(Boolean))];
  const inspectedEntries = inspectedNames
    .map((name) => index.find((e) => e.name === name) || catalogSkills.find((s) => s.name === name))
    .filter(Boolean);

  // 1. Detect scope mismatches on selected or read skills
  const scopeMismatches = [];
  for (const entry of inspectedEntries) {
    const entryText = `${entry.name || ''} ${entry.description || ''} ${(entry.capabilities || []).join(' ')}`;
    for (const rule of SCOPE_RESTRICTION_PATTERNS) {
      if (rule.skillPattern.test(entryText) && !rule.contextPattern.test(objectiveAndProject)) {
        scopeMismatches.push({
          skill: entry.name,
          restrictedTo: rule.scope,
          reason: `Skill '${entry.name}' is scoped to ${rule.scope} and does not match the target project/task.`,
        });
      }
    }
  }

  // 2. Check requirement coverage across all non-mismatched active skills
  const mismatchedNames = new Set(scopeMismatches.map((m) => m.skill));
  const validEntries = inspectedEntries.filter((e) => !mismatchedNames.has(e.name));
  const validSkillText = validEntries
    .map((e) => `${e.name || ''} ${(e.capabilities || []).join(' ')} ${e.description || ''}`.toLowerCase())
    .join(' ');

  const coveredRequirements = [];
  const uncoveredRequirements = [];
  for (const req of required) {
    const terms = CAPABILITY_MATCH_TERMS[req] || [req];
    if (validEntries.length > 0 && terms.some((t) => matchesCapabilityTerm(validSkillText, t))) {
      coveredRequirements.push(req);
    } else {
      uncoveredRequirements.push(req);
    }
  }

  // 3. Check whether uncovered specialized requirements exist in the catalog (retrieval_failure vs missing_capability)
  const retrievalMissedSkills = [];
  if (uncoveredRequirements.length > 0 && Array.isArray(index) && index.length > 0) {
    for (const req of uncoveredRequirements) {
      if (!SPECIALIZED_SURFACE_CAPABILITIES.has(req) && req !== 'regression-testing') continue;
      const terms = CAPABILITY_MATCH_TERMS[req] || [req];
      for (const entry of index) {
        if (inspectedNames.includes(entry.name)) continue;
        const text = `${entry.name || ''} ${(entry.capabilities || []).join(' ')} ${entry.description || ''}`.toLowerCase();
        const isScopeRestricted = SCOPE_RESTRICTION_PATTERNS.some(
          (rule) => rule.skillPattern.test(text) && !rule.contextPattern.test(objectiveAndProject),
        );
        if (isScopeRestricted) continue;
        const hits = terms.filter((t) => matchesCapabilityTerm(text, t)).length;
        if (hits >= 2 && !retrievalMissedSkills.some((m) => m.skill === entry.name)) {
          retrievalMissedSkills.push({ skill: entry.name, requirement: req, activation: entry.activation || 'reference' });
        }
      }
    }
  }

  const hasSpecializedGap = uncoveredRequirements.some((r) => SPECIALIZED_SURFACE_CAPABILITIES.has(r));

  let status = 'sufficient';
  if (scopeMismatches.length > 0) {
    status = 'scope_mismatch';
  } else if (spec.taskIntent === 'inspect' || (coveredRequirements.length === 0 && catalogSkills.length === 0 && !hasSpecializedGap && retrievalMissedSkills.length === 0)) {
    status = 'legitimate_no_skill_needed';
  } else if (uncoveredRequirements.length > 0 && retrievalMissedSkills.length > 0) {
    status = 'retrieval_failure';
  } else if (uncoveredRequirements.length > 0 && coveredRequirements.length > 0) {
    status = 'partial_capability_coverage';
  } else if (uncoveredRequirements.length > 0 && hasSpecializedGap) {
    status = 'missing_capability';
  } else if (uncoveredRequirements.length > 0) {
    status = 'legitimate_no_skill_needed';
  }

  let interventionText = null;
  if (status === 'scope_mismatch') {
    const m = scopeMismatches[0];
    interventionText = `[Capability Check: scope_mismatch] '${m.skill}' targets ${m.restrictedTo}; verify applicability or discover domain-matched capabilities.`;
  } else if (status === 'retrieval_failure') {
    const missed = retrievalMissedSkills.slice(0, 2).map((m) => m.skill).join(', ');
    interventionText = `[Capability Check: retrieval_failure] Uncovered (${uncoveredRequirements.slice(0, 3).join(', ')}); inspect catalog candidate(s): ${missed}.`;
  } else if (status === 'partial_capability_coverage') {
    interventionText = `[Capability Check: partial_capability_coverage] Uncovered requirements: ${uncoveredRequirements.slice(0, 3).join(', ')}. Search external/catalog skills or verify explicitly.`;
  } else if (status === 'missing_capability') {
    interventionText = `[Capability Check: missing_capability] No catalog skill covers ${uncoveredRequirements.slice(0, 3).join(', ')}; seek external guidance and verify all required surfaces.`;
  }

  return {
    status,
    coveredRequirements,
    uncoveredRequirements,
    scopeMismatches,
    retrievalMissedSkills,
    requiredVerificationSurfaces,
    interventionText: interventionText ? redactSensitiveText(interventionText, 220) : null,
  };
}

const DEFAULT_REPO_ROOT = fileURLToPath(new URL('..', import.meta.url));

function extractBigrams(tokens) {
  const arr = [...tokens];
  const bigrams = new Set();
  for (let i = 0; i < arr.length - 1; i += 1) {
    bigrams.add(`${arr[i]}_${arr[i + 1]}`);
  }
  return bigrams;
}

/**
 * Compare proposed learning against existing skill instructions (SKILL.md / entryPoints)
 * as well as catalog descriptions, using both unigram and bigram overlap to avoid
 * false duplicate rejection from superficial vocabulary overlap in large docs.
 */
const MECHANISM_IGNORED = new Set([
  'PRAGMA', 'CREATE', 'TABLE', 'BEGIN', 'COMMIT', 'ROLLBACK', 'IMMEDIATE', 'INTO', 'WITH',
  'FROM', 'WHERE', 'SELECT', 'INSERT', 'UPDATE', 'DELETE', 'CHECK', 'NOT', 'NULL', 'AND',
  'OR', 'STRICT', 'PRIMARY', 'KEY', 'DEFAULT', 'FOR', 'THE', 'RUN', 'USE', 'VERIFY',
  'SQL', 'API', 'HTTP', 'HTTPS', 'JSON', 'HTML', 'CSS', 'CLI', 'URL', 'NODE', 'WAL', 'SHM',
]);

function extractTechnicalMechanisms(text) {
  const out = new Set();
  const s = String(text || '');
  // Named protocol/algorithm/command tokens (e.g., SHA-256, AES-256-GCM, Ed25519, FTS5, VACUUM)
  for (const m of s.matchAll(/\b(?:[A-Z]{2,}[A-Z0-9]*(?:-[A-Z0-9]+)*|[A-Z][a-z]+\d+(?:-\w+)*)\b/g)) {
    const raw = m[0];
    if (raw.length < 3 || MECHANISM_IGNORED.has(raw)) continue;
    out.add(raw.toLowerCase());
  }
  // Underscored identifiers (e.g., busy_timeout, wal_checkpoint, integrity_check, token_version)
  for (const m of s.matchAll(/\b[a-z][a-z0-9]*(?:_[a-z0-9]+)+\b/g)) {
    out.add(m[0].toLowerCase());
  }
  return out;
}

export function checkInstructionOverlap(candidateSpec, index = [], repoRoot = DEFAULT_REPO_ROOT) {
  const titleSummary = `${candidateSpec.title || ''} ${candidateSpec.summary || ''}`;
  const instructionsText = `${candidateSpec.instructions || ''}`;
  const candText = `${titleSummary} ${instructionsText}`;
  const candList = (candText.toLowerCase().match(/[a-z0-9]{2,}/g) ?? []).filter(
    (t) => !STOP_WORDS.has(t) && !GENERIC_SKILL_NOISE.has(t),
  );
  const candTokens = new Set(candList);
  const candBigrams = extractBigrams(candList);
  if (candTokens.size === 0 || !Array.isArray(index) || index.length === 0) {
    return {
      duplicateDetected: false,
      noveltyStatus: 'novel',
      requiresReview: false,
      noveltyVerified: false,
      authorizationDecision: 'requires_novelty_review',
      novelMechanisms: [],
      overlappingSkill: null,
      overlapScore: 0,
      bigramOverlap: 0,
      reason: null,
    };
  }

  const instList = (instructionsText.toLowerCase().match(/[a-z0-9]{2,}/g) ?? []).filter(
    (t) => !STOP_WORDS.has(t) && !GENERIC_SKILL_NOISE.has(t),
  );
  const instTokens = new Set(instList);
  const instBigrams = extractBigrams(instList);

  const headerMechs = extractTechnicalMechanisms(titleSummary);
  const instMechs = extractTechnicalMechanisms(instructionsText);
  const allCandMechs = new Set([...headerMechs, ...instMechs]);
  const groundedCandMechs = new Set([...headerMechs].filter((m) => instMechs.has(m)));

  let best = { skill: null, score: 0, bigramScore: 0, instScore: 0, instBigram: 0, intersection: 0, bigramHits: 0, instBigramHits: 0, bodyLower: '' };

  for (const skill of index) {
    let bodyText = `${skill.name} ${skill.description || ''} ${(skill.capabilities || []).join(' ')}`;
    const descTokens = tokenizeSet(bodyText, { splitHyphens: true });
    let quickHits = 0;
    for (const t of candTokens) if (descTokens.has(t)) quickHits += 1;

    if (quickHits >= 1 && repoRoot) {
      const entry = skill.entryPoints?.[0] || 'SKILL.md';
      const fullPath = path.join(repoRoot, 'skills', skill.name, entry);
      if (fs.existsSync(fullPath)) {
        try {
          bodyText += ' ' + fs.readFileSync(fullPath, 'utf8').slice(0, 6000);
        } catch {
          // Ignore unreadable optional file
        }
      }
    }

    const bodyLower = bodyText.toLowerCase();
    const skillList = (bodyLower.match(/[a-z0-9]{2,}/g) ?? []).filter(
      (t) => !STOP_WORDS.has(t) && !GENERIC_SKILL_NOISE.has(t),
    );
    const skillTokens = new Set(skillList);
    if (skillTokens.size === 0) continue;

    let intersection = 0;
    for (const t of candTokens) {
      if (skillTokens.has(t)) intersection += 1;
    }
    const containment = intersection / candTokens.size;

    const skillBigrams = extractBigrams(skillList);
    let bigramHits = 0;
    let bigramOverlap = 0;
    if (candBigrams.size > 0) {
      for (const bg of candBigrams) {
        if (skillBigrams.has(bg)) bigramHits += 1;
      }
      bigramOverlap = bigramHits / candBigrams.size;
    }

    let instScore = 0;
    let instBigram = 0;
    let instBigramHits = 0;
    if (instTokens.size > 0) {
      let instHits = 0;
      for (const t of instTokens) if (skillTokens.has(t)) instHits += 1;
      instScore = instHits / instTokens.size;
    }
    if (instBigrams.size > 0) {
      for (const bg of instBigrams) if (skillBigrams.has(bg)) instBigramHits += 1;
      instBigram = instBigramHits / instBigrams.size;
    }

    if (
      containment > best.score ||
      (containment === best.score && bigramOverlap > best.bigramScore) ||
      (containment === best.score && bigramOverlap === best.bigramScore && bigramHits > best.bigramHits)
    ) {
      best = { skill: skill.name, score: containment, bigramScore: bigramOverlap, instScore, instBigram, intersection, bigramHits, instBigramHits, bodyLower };
    }
  }

  const overlapScore = Number(best.score.toFixed(2));
  const bigramOverlap = Number(best.bigramScore.toFixed(2));
  const baseDuplicate = best.skill && (
    (best.score >= 0.50 && best.bigramScore >= 0.06) ||
    best.score >= 0.65 ||
    (best.instScore >= 0.50 && best.instBigram >= 0.06)
  );
  // Padding-invariant raw overlap signal: adding unrelated identifiers dilutes containment ratios
  // but cannot reduce absolute matched phrases/tokens against an existing skill.
  const rawOverlapStrong = best.skill && (
    best.bigramScore >= 0.25 ||
    best.bigramHits >= 4 ||
    (best.intersection >= 8 && best.bigramHits >= 3) ||
    best.instBigramHits >= 3
  );

  if (!baseDuplicate && !rawOverlapStrong) {
    return {
      duplicateDetected: false,
      noveltyStatus: 'novel',
      requiresReview: false,
      noveltyVerified: false,
      authorizationDecision: 'requires_novelty_review',
      novelMechanisms: [...groundedCandMechs].filter((m) => !best.bodyLower.includes(m)).sort(),
      overlappingSkill: best.skill,
      overlapScore,
      bigramOverlap,
      reason: null,
    };
  }

  // If raw overlap fired despite diluted ratios, never auto-qualify as novel: block strong
  // phrase duplicates outright or route unresolved padding/partial overlap to review.
  if (!baseDuplicate && rawOverlapStrong) {
    const paddedNovel = [...groundedCandMechs].filter((m) => !best.bodyLower.includes(m)).sort();
    if (best.bigramScore >= 0.25 || (best.bigramHits >= 6 && paddedNovel.length === 0)) {
      return {
        duplicateDetected: true,
        noveltyStatus: 'duplicate',
        requiresReview: false,
        noveltyVerified: false,
        authorizationDecision: 'reject_duplicate',
        novelMechanisms: paddedNovel,
        overlappingSkill: best.skill,
        overlapScore,
        bigramOverlap,
        reason: `Redundant with existing skill '${best.skill}' instructions despite diluted ratio (overlap=${overlapScore}, bigram=${bigramOverlap}, bigramHits=${best.bigramHits}).`,
      };
    }
    return {
      duplicateDetected: false,
      noveltyStatus: 'uncertain',
      requiresReview: true,
      noveltyVerified: false,
      authorizationDecision: 'requires_novelty_review',
      novelMechanisms: paddedNovel,
      overlappingSkill: best.skill,
      overlapScore,
      bigramOverlap,
      reason: `Unresolved overlap with '${best.skill}' despite low ratio (overlap=${overlapScore}, bigram=${bigramOverlap}, hits=${best.intersection}, bigramHits=${best.bigramHits}); requires review.`,
    };
  }

  const novelGrounded = [...groundedCandMechs].filter((m) => !best.bodyLower.includes(m)).sort();
  const novelUngrounded = [...allCandMechs]
    .filter((m) => !groundedCandMechs.has(m) && !best.bodyLower.includes(m))
    .sort();

  // Strong phrase overlap (>= 0.25) always indicates a genuine/paraphrased/keyword-stuffed duplicate.
  if (best.bigramScore >= 0.25) {
    return {
      duplicateDetected: true,
      noveltyStatus: 'duplicate',
      requiresReview: false,
      noveltyVerified: false,
      authorizationDecision: 'reject_duplicate',
      novelMechanisms: novelGrounded,
      overlappingSkill: best.skill,
      overlapScore,
      bigramOverlap,
      reason: `Redundant with existing skill '${best.skill}' instructions (overlap=${overlapScore}, bigram=${bigramOverlap}).`,
    };
  }

  // Distinct grounded technical mechanisms absent from the matched skill (>= 2) prevent automatic duplicate
  // rejection, but still require review rather than auto-qualifying as new learning.
  if (novelGrounded.length >= 2) {
    return {
      duplicateDetected: false,
      noveltyStatus: 'uncertain',
      requiresReview: true,
      noveltyVerified: false,
      authorizationDecision: 'requires_novelty_review',
      novelMechanisms: novelGrounded,
      overlappingSkill: best.skill,
      overlapScore,
      bigramOverlap,
      reason: `Potential novel mechanisms vs '${best.skill}' (overlap=${overlapScore}, bigram=${bigramOverlap}, mechanisms=${novelGrounded.join(', ')}); requires review.`,
    };
  }

  // Uncertain novelty: 1 grounded novel mechanism, OR ungrounded novel identifier with moderate overlap
  // (excluding cases where instructions alone heavily duplicate the existing skill).
  if (novelGrounded.length === 1 || (novelUngrounded.length >= 1 && best.instScore < 0.70 && !(best.score < 0.50 && best.instScore >= 0.50))) {
    return {
      duplicateDetected: false,
      noveltyStatus: 'uncertain',
      requiresReview: true,
      noveltyVerified: false,
      authorizationDecision: 'requires_novelty_review',
      novelMechanisms: [...novelGrounded, ...novelUngrounded],
      overlappingSkill: best.skill,
      overlapScore,
      bigramOverlap,
      reason: `Uncertain novelty vs '${best.skill}' (overlap=${overlapScore}, bigram=${bigramOverlap}, mechanisms=${[...novelGrounded, ...novelUngrounded].join(', ')}); requires review.`,
    };
  }

  return {
    duplicateDetected: true,
    noveltyStatus: 'duplicate',
    requiresReview: false,
    noveltyVerified: false,
    authorizationDecision: 'reject_duplicate',
    novelMechanisms: novelGrounded,
    overlappingSkill: best.skill,
    overlapScore,
    bigramOverlap,
    reason: `Redundant with existing skill '${best.skill}' instructions (overlap=${overlapScore}, bigram=${bigramOverlap}).`,
  };
}

/**
 * Extract structured learning with verified facts separated from agent interpretations,
 * task-specific techniques, causal-attribution guards, and instruction-overlap checks.
 */
export function extractStructuredLearning(evidence, index = [], { repoRoot = DEFAULT_REPO_ROOT } = {}) {
  const {
    taskObjective = 'Workspace task',
    taskDomain: providedDomain = null,
    taskSpec: providedSpec = null,
    testResults = { runs: 0, passed: 0, failed: 0, skipped: 0, total: 0, lastRunPassed: null },
    calculationEvidence = { executedScripts: [], verified: false, numericOutputsCount: 0, summary: '' },
    deliverableEvidence = { hasFinalResponse: false, citedSourcesCount: 0, verified: false },
    toolFailures = [],
    corrections = { recoveredFromFailure: false, retryCount: 0 },
    filesModified = [],
    testFilesModified = [],
    catalogUsage = { discovered: [], selected: [], read: [], applied: [], demonstrablyUseful: [] },
    terminationReason = 'NO_TOOL_CALL',
    stopError = '',
    toolCount = 0,
    observedVerificationSurfaces = null,
    limitations: providedLimitations = [],
  } = evidence;

  const taskSpec = providedSpec || analyzeTaskSpecification(taskObjective);
  const taskDomain = providedDomain || taskSpec.taskDomain;

  const isNonSoftwareIntent = ['analyze', 'solve', 'research', 'teach', 'create', 'document', 'inspect'].includes(taskSpec.taskIntent);
  const toolUsageRole = taskSpec.taskIntent === 'inspect'
    ? 'read_only_inspection'
    : (isNonSoftwareIntent && filesModified.length > 0 && testFilesModified.length === 0)
      ? 'helper_calculator'
      : (filesModified.length > 0 || testFilesModified.length > 0)
        ? 'primary_deliverable'
        : 'none';

  const hasTests = testResults.total > 0;
  const testsAllPassed = hasTests && testResults.failed === 0 && testResults.lastRunPassed !== false;
  const testsFailed = hasTests && (testResults.failed > 0 || testResults.lastRunPassed === false);
  const hasStopError = Boolean(stopError) || terminationReason === 'ERROR' || terminationReason === 'TERMINAL_CUSTOM_HOOK';
  const interrupted = terminationReason === 'USER_CANCELED' || terminationReason === 'MAX_INVOCATIONS' || terminationReason === 'MAX_TOKEN_BUDGET_EXCEEDED';

  let outcome = 'partial';
  let verificationStatus = 'unverified';
  let verificationTier = 'unverified';
  let verificationMethod = 'none';

  if (hasStopError || (testsFailed && testResults.passed === 0)) {
    outcome = 'failure';
    verificationStatus = testsFailed ? 'tests_failed' : 'unverified';
    verificationTier = 'failed';
    verificationMethod = testsFailed ? 'automated_tests' : 'none';
  } else if (interrupted) {
    outcome = 'partial';
    verificationStatus = testsAllPassed ? 'tests_passed' : testsFailed ? 'tests_failed' : 'unverified';
    verificationTier = testsAllPassed ? 'self_checked' : testsFailed ? 'failed' : 'unverified';
    verificationMethod = hasTests ? 'automated_tests' : 'none';
  } else if (testsAllPassed) {
    outcome = 'success';
    verificationStatus = 'tests_passed';
    verificationTier = evidence.independentlyVerified ? 'independently_verified' : 'self_checked';
    verificationMethod = 'automated_tests';
  } else if (testsFailed) {
    outcome = 'partial';
    verificationStatus = 'tests_failed';
    verificationTier = 'failed';
    verificationMethod = 'automated_tests';
  } else if (calculationEvidence.verified && toolFailures.length === 0) {
    outcome = 'success';
    verificationStatus = 'calculation_verified';
    verificationTier = evidence.independentlyVerified ? 'independently_verified' : 'self_checked';
    verificationMethod = 'quantitative_check';
  } else if (deliverableEvidence.verified && toolFailures.length === 0 && (isNonSoftwareIntent || taskSpec.taskIntent === 'inspect')) {
    outcome = 'success';
    verificationStatus = 'completed_unverified';
    verificationTier = 'completed_unverified';
    verificationMethod = taskSpec.verificationRequirements;
  } else if (filesModified.length === 0 && toolFailures.length === 0 && terminationReason === 'NO_TOOL_CALL') {
    outcome = 'success';
    verificationStatus = isNonSoftwareIntent ? 'completed_unverified' : 'unverified';
    verificationTier = 'completed_unverified';
    verificationMethod = isNonSoftwareIntent ? taskSpec.verificationRequirements : 'read_only_observation';
  } else {
    outcome = 'partial';
    verificationStatus = 'unverified';
    verificationTier = 'unverified';
    verificationMethod = 'none';
  }

  const sufficiency = assessCapabilitySufficiency(
    taskSpec,
    { catalogSkills: [] },
    { index, readSkills: [...new Set([...(catalogUsage.discovered || []), ...(catalogUsage.read || [])])] },
  );
  const irrelevantDiscoveryOnly =
    catalogUsage.discovered.length > 0 &&
    sufficiency.coveredRequirements.length === 0 &&
    sufficiency.uncoveredRequirements.length > 0;

  let signalKind = 'success_pattern';
  if (outcome === 'failure' || (testsFailed && !corrections.recoveredFromFailure)) {
    signalKind = 'failure';
  } else if (corrections.retryCount >= 2 || (toolFailures.length >= 2 && outcome !== 'success')) {
    signalKind = 'inefficient_workflow';
  } else if (
    (catalogUsage.discovered.length === 0 || irrelevantDiscoveryOnly || sufficiency.status === 'partial_capability_coverage') &&
    sufficiency.status !== 'legitimate_no_skill_needed' &&
    (filesModified.length > 0 || calculationEvidence.verified || deliverableEvidence.verified) &&
    taskSpec.taskIntent !== 'inspect'
  ) {
    signalKind = sufficiency.status === 'retrieval_failure' ? 'discovery_gap' : 'missing_capability';
  } else if (catalogUsage.discovered.length > 0 && catalogUsage.read.length === 0 && outcome === 'success') {
    signalKind = 'discovery_gap';
  }

  // Separate technical correctness, expected outcome quality, verification coverage, and learning verification
  const requiredSurfaces = Array.isArray(taskSpec.requiredVerificationSurfaces) ? taskSpec.requiredVerificationSurfaces : [];
  const inferredObservedSurfaces = new Set(Array.isArray(observedVerificationSurfaces) ? observedVerificationSurfaces : []);
  if (hasTests) {
    inferredObservedSurfaces.add('unit-logic');
    if (
      observedVerificationSurfaces === null ||
      (Array.isArray(observedVerificationSurfaces) && observedVerificationSurfaces.length === 0) ||
      testFilesModified.some((f) => /integration|server|api|http|db|sqlite|backup|e2e/i.test(f))
    ) {
      inferredObservedSurfaces.add('runtime-integration');
    }
  }
  if (calculationEvidence.verified) inferredObservedSurfaces.add('quantitative-check');
  if (deliverableEvidence.citedSourcesCount > 0) inferredObservedSurfaces.add('source-grounding');
  const blockedSurfaces = [];
  const limText = (Array.isArray(providedLimitations) ? providedLimitations : []).join(' ').toLowerCase();
  if (/\b(crashpad|headless|chromium|browser|visual.*unexecuted|visual.*blocked|0x6d)\b/.test(limText)) {
    blockedSurfaces.push('ui-visual');
    inferredObservedSurfaces.delete('ui-visual');
  }
  const provisionalSurfaces = [];
  if (inferredObservedSurfaces.has('ui-visual-provisional')) {
    provisionalSurfaces.push('ui-visual-provisional');
    inferredObservedSurfaces.delete('ui-visual-provisional');
  }
  const observedSurfaces = [...inferredObservedSurfaces];
  const missingSurfaces = requiredSurfaces.filter((s) => !inferredObservedSurfaces.has(s));
  const surfaceRatio = requiredSurfaces.length > 0
    ? Number(((requiredSurfaces.length - missingSurfaces.length) / requiredSurfaces.length).toFixed(2))
    : 1;
  const hasSurfaceBlindSpot = (testsAllPassed || calculationEvidence.verified) && missingSurfaces.length > 0;

  if (hasSurfaceBlindSpot) {
    verificationStatus = 'partial_surface_verified';
    verificationTier = 'partial_surface';
    if (signalKind === 'success_pattern' || signalKind === 'missing_capability' || signalKind === 'discovery_gap') {
      signalKind = 'verification_blind_spot';
    }
  }

  const technicalCorrectness = testsAllPassed || calculationEvidence.verified
    ? 'passed'
    : (testsFailed || hasStopError ? 'failed' : 'unverified');
  const expectedOutcomeQuality = technicalCorrectness === 'failed'
    ? 'inadequate'
    : hasSurfaceBlindSpot || missingSurfaces.length > 0
      ? 'unverified_surface'
      : technicalCorrectness === 'passed'
        ? 'verified'
        : 'unknown';
  const verificationCoverage = {
    requiredSurfaces,
    observedSurfaces,
    provisionalSurfaces,
    missingSurfaces,
    blockedSurfaces,
    ratio: surfaceRatio,
  };
  const environmentalLimitations = [];
  const envErrorText = `${limText} ${toolFailures.map((f) => f.reason || '').join(' ').toLowerCase()}`;
  if (blockedSurfaces.length > 0 || /\b(crashpad|0x6d|oauth2\.googleapis\.com|eperm|eacces|enotfound|etimedout|sandbox|browser unavailable)\b/.test(envErrorText)) {
    environmentalLimitations.push('Environment/sandbox restriction blocked full runtime or browser verification.');
  }

  let gapClassification = 'none';
  if (environmentalLimitations.length > 0) {
    gapClassification = 'environmental_limitation';
  } else if (
    sufficiency.status === 'scope_mismatch' ||
    (catalogUsage.read.length > 0 && (outcome === 'failure' || testsFailed) && sufficiency.status === 'sufficient')
  ) {
    gapClassification = 'incorrect_application';
  } else if (sufficiency.status === 'retrieval_failure') {
    gapClassification = 'retrieval_failure';
  } else if (sufficiency.status === 'missing_capability' || sufficiency.status === 'partial_capability_coverage') {
    gapClassification = 'missing_knowledge';
  }

  const learningVerification = 'unverified';
  const assessment = {
    technicalCorrectness,
    expectedOutcomeQuality,
    verificationCoverage,
    learningVerification,
    gapClassification,
    environmentalLimitations,
    capabilitySufficiencyStatus: sufficiency.status,
  };

  const targetSkill = catalogUsage.applied[0] || catalogUsage.read[0] || null;
  const indexNames = new Set((index || []).map((e) => e.name));
  const action = targetSkill && indexNames.has(targetSkill) ? 'update-existing' : 'create-new';

  // Separate factual outputs, verified calculations, assumptions, hypotheses, recommendations, limitations
  const factualOutputs = [];
  if (hasTests) factualOutputs.push(`Test suite observed: ${testResults.passed}/${testResults.total} passed, ${testResults.failed} failed`);
  if (filesModified.length > 0) factualOutputs.push(`${toolUsageRole === 'helper_calculator' ? 'Helper files' : 'Modified source files'}: ${filesModified.join(', ')}`);
  if (testFilesModified.length > 0) factualOutputs.push(`Modified test files: ${testFilesModified.join(', ')}`);
  factualOutputs.push(`Tool errors observed: ${toolFailures.length}`);

  const verifiedCalculations = [];
  if (calculationEvidence.verified) {
    verifiedCalculations.push(calculationEvidence.summary || `Executed quantitative check (${calculationEvidence.numericOutputsCount} numeric outputs, exit=0).`);
  }

  const assumptions = ['Session observations reflect only tools and outputs recorded in this workspace turn.'];
  if (isNonSoftwareIntent && /synthetic/i.test(taskSpec.taskObjective)) {
    assumptions.push('Input dataset is synthetic and assumed representative of the target scenario.');
  }

  const causalHypotheses = [];
  const recommendations = [];
  const limitations = [
    'Single-session observation without paired control baseline; outcome does not prove skill causality.',
    ...(Array.isArray(providedLimitations) ? providedLimitations.map((l) => redactSensitiveText(String(l), 200)) : []),
  ];
  if (provisionalSurfaces.length > 0 && missingSurfaces.includes('ui-visual')) {
    limitations.push('Textual browser output is provisional and does not establish conclusive visual verification.');
  }
  if (provisionalSurfaces.length > 0 && missingSurfaces.includes('ui-visual')) {
    limitations.push('Textual browser output is provisional and does not establish conclusive visual verification.');
  }
  if (hasSurfaceBlindSpot) {
    limitations.push(`Verification blind spot: required surface(s) [${missingSurfaces.join(', ')}] not exercised despite passing tests.`);
  }
  if (verificationStatus === 'unverified' && toolUsageRole === 'primary_deliverable') {
    limitations.push('No automated test results were observed for primary software deliverables.');
  }
  if (toolUsageRole === 'helper_calculator' && !calculationEvidence.verified) {
    limitations.push('Helper script was created without observed execution output in transcript.');
  }

  const discoveries = [];
  if (catalogUsage.discovered.length === 0 && taskSpec.taskIntent !== 'inspect') {
    discoveries.push(`No existing catalog skill matched ${taskDomain} (${taskSpec.taskIntent}); abstained cleanly.`);
  }
  if (corrections.recoveredFromFailure) {
    discoveries.push('Recovered from an earlier execution or test failure within the same session.');
  }

  const approach = toolUsageRole === 'helper_calculator'
    ? `Analytical ${taskSpec.taskIntent} supported by helper script (${filesModified.join(', ')})`
    : toolUsageRole === 'primary_deliverable'
      ? `Direct ${taskSpec.taskIntent} modifying ${[...filesModified, ...testFilesModified].join(', ')}`
      : `Direct ${taskSpec.taskIntent} without code edits`;

  // Extract task-specific learning across all domains; permit explicit no_learning
  let learningDecision = 'no_learning';
  let learningReason = 'No new reusable technique or capability gap observed.';
  let candidateSpec = null;

  const capsLabel = taskSpec.requiredCapabilities.length > 0
    ? taskSpec.requiredCapabilities.join(', ')
    : taskDomain;

  if (taskSpec.taskIntent === 'inspect' && toolFailures.length === 0 && !testsFailed) {
    learningDecision = 'no_learning';
    learningReason = 'Read-only inspection task with no new reusable technique or failures.';
  } else if (outcome === 'failure' && (toolFailures.length > 0 || testsFailed || hasStopError)) {
    learningDecision = 'candidate_worthy';
    learningReason = 'Observed concrete execution or verification failure requiring diagnostic guidance.';
    const failSource = toolFailures[0]?.tool || (testsFailed ? 'test-suite' : 'session-execution');
    causalHypotheses.push(`Failure in ${failSource} blocked ${taskDomain} completion (${capsLabel}).`);
    recommendations.push(`Add pre-execution checks for ${failSource} before finalizing ${taskDomain} work.`);
    candidateSpec = {
      title: `Diagnose ${failSource} failure in ${taskDomain} (${capsLabel})`,
      summary: redactSensitiveText(`Address ${failSource} failure during ${taskSpec.taskObjective} (${testResults.failed}/${testResults.total} tests failed, ${toolFailures.length} tool errors).`, 240),
      instructions: `Isolate the failing ${capsLabel} case and inspect ${failSource} error output before proceeding.`,
      confidence: 0.6,
    };
  } else if (signalKind === 'inefficient_workflow') {
    learningDecision = 'candidate_worthy';
    learningReason = 'Observed repeated retries or failures before reaching resolution.';
    causalHypotheses.push(`Multiple retries (${corrections.retryCount}) occurred before stabilizing ${capsLabel}.`);
    candidateSpec = {
      title: `Reduce retry loops in ${taskDomain} (${capsLabel})`,
      summary: redactSensitiveText(`Validate ${capsLabel} assumptions early during ${taskSpec.taskObjective} to avoid ${corrections.retryCount} retry cycles.`, 240),
      instructions: `Run targeted ${capsLabel} checks before broad edits.`,
      confidence: 0.55,
    };
  } else if (testsAllPassed && filesModified.length > 0 && corrections.recoveredFromFailure) {
    learningDecision = 'candidate_worthy';
    learningReason = 'Recovered from initial failure to verified passing tests.';
    causalHypotheses.push(`Targeted fix after initial failure resolved ${capsLabel} defect.`);
    candidateSpec = {
      title: `Recovery pattern for ${taskDomain} (${capsLabel})`,
      summary: redactSensitiveText(`Resolved initial failure in ${taskSpec.taskObjective} and verified ${testResults.passed}/${testResults.total} passing tests.`, 240),
      instructions: `Reproduce the failing ${capsLabel} edge case first, apply the minimal fix, and re-run verification.`,
      confidence: 0.75,
    };
  } else if (outcome === 'success' && (verificationStatus === 'tests_passed' || verificationStatus === 'calculation_verified' || (verificationStatus === 'completed_unverified' && taskSpec.requiredCapabilities.length > 0)) && toolCount >= 1 && taskSpec.requiredCapabilities.length > 0) {
    const methodLabel = verificationMethod === 'quantitative_check'
      ? 'verified quantitative calculation'
      : verificationMethod === 'automated_tests'
        ? `${testResults.passed}/${testResults.total} passing tests`
        : `structured ${verificationMethod}`;
    const proposed = {
      title: `${taskDomain} (${taskSpec.taskIntent}): ${taskSpec.requiredCapabilities.slice(0, 3).join(' + ')}`,
      summary: redactSensitiveText(`${taskSpec.taskObjective} — approached via ${approach} (${methodLabel}).`, 240),
      instructions: `For ${taskDomain} ${taskSpec.taskIntent} tasks, separate factual/calculated evidence from assumptions and recommendations, and verify via ${verificationMethod}.`,
      confidence: verificationStatus === 'tests_passed' || verificationStatus === 'calculation_verified' ? 0.68 : 0.58,
    };
    const overlap = checkInstructionOverlap(proposed, index, repoRoot);
    if (overlap.duplicateDetected) {
      learningDecision = 'no_learning';
      learningReason = overlap.reason;
    } else {
      // Fail-closed authorization: heuristic overlap checks cannot verify novelty,
      // so both 'uncertain' and apparently 'novel' proposals are routed to review.
      learningDecision = 'needs_review';
      learningReason = overlap.reason || `Unverified novelty (heuristic=${overlap.noveltyStatus}) vs '${overlap.overlappingSkill || 'catalog'}' (overlap=${overlap.overlapScore}, bigram=${overlap.bigramOverlap}); requires review before candidate qualification.`;
      causalHypotheses.push(`Structured ${capsLabel} approach co-occurred with ${methodLabel}; novelty unverified.`);
      recommendations.push(`Review ${taskDomain} (${capsLabel}) proposal against existing catalog before qualifying as a candidate.`);
    }
  } else if (verificationStatus === 'unverified' && toolUsageRole === 'primary_deliverable') {
    learningDecision = 'no_learning';
    learningReason = 'Primary software deliverable was unverified (no test results observed); withholding candidate generation.';
  } else {
    learningDecision = 'no_learning';
    learningReason = 'Routine or trivial session with no new reusable technique.';
  }

  const universalModel = {
    objective: taskSpec.taskObjective,
    approach,
    outcome,
    verificationMethod,
    evidence: {
      factualOutputs,
      verifiedCalculations,
      assumptions,
      hypotheses: causalHypotheses,
      recommendations,
      limitations,
    },
    discoveries,
    reusableLearning: {
      decision: learningDecision,
      reason: learningReason,
      technique: candidateSpec?.title || null,
      domain: taskDomain,
      confidence: candidateSpec?.confidence ?? 0,
    },
  };

  return {
    taskSpec,
    toolUsageRole,
    outcome,
    verificationMethod,
    verificationStatus,
    verificationTier,
    signalKind,
    targetSkill,
    action,
    verifiedFacts: factualOutputs,
    agentInterpretations: {
      causalHypotheses,
      limitations,
      causalAttributionVerified: false,
    },
    universalModel,
    assessment,
    learningDecision,
    learningReason,
    candidateSpec,
  };
}

/**
 * Bounded optional local-model (Ollama) semantic analyzer for comparison/investigation.
 * Never runs by default in hooks without explicit opt-in, enforces strict timeout,
 * sends only privacy-redacted summaries, and falls back to deterministic analysis.
 */
export async function analyzeWithLocalModel(summaryPayload, {
  endpoint = 'http://127.0.0.1:11434',
  model = 'qwen2.5:3b',
  timeoutMs = 2000,
} = {}) {
  const startedAt = Date.now();
  const safeObjective = redactSensitiveText(String(summaryPayload?.taskObjective || ''), 240);
  if (!safeObjective) {
    return { used: false, reason: 'empty_objective', latencyMs: 0 };
  }
  const prompt = [
    'Classify the following redacted task summary into JSON with keys: domain, intent, verificationMethod.',
    `Summary: ${safeObjective}`,
  ].join('\n');

  try {
    const res = await fetch(`${endpoint.replace(/\/$/, '')}/api/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model, prompt, stream: false, format: 'json', options: { num_predict: 120, temperature: 0 } }),
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!res.ok) {
      return { used: false, reason: `http_${res.status}`, latencyMs: Date.now() - startedAt };
    }
    const data = await res.json();
    const parsed = typeof data.response === 'string' ? JSON.parse(data.response) : null;
    return {
      used: true,
      model,
      latencyMs: Date.now() - startedAt,
      tokens: (data.prompt_eval_count ?? 0) + (data.eval_count ?? 0),
      result: parsed,
    };
  } catch (err) {
    return {
      used: false,
      reason: err?.name === 'TimeoutError' ? 'timeout' : 'unavailable',
      latencyMs: Date.now() - startedAt,
    };
  }
}

const GENERIC_REFLECTION_PHRASES = [
  /^(?:write|add|run)\s+(?:unit\s+|regression\s+)?tests?\.?$/i,
  /^(?:follow|use|apply)\s+best\s+practices\.?$/i,
  /^(?:handle|check)\s+edge\s+cases\.?$/i,
  /^(?:verify|validate)\s+(?:inputs|outputs)\.?$/i,
];

/**
 * Parse a compact <!-- experience-reflection: {...} --> comment from an agent's final response.
 * Returns { found, reflection, tokenOverhead } without throwing on malformed input.
 */
export function parseAgentReflection(text) {
  if (typeof text !== 'string' || !text.trim()) {
    return { found: false, reflection: null, tokenOverhead: 0 };
  }
  const matches = [...text.matchAll(/<!--\s*experience-reflection:\s*(\{[\s\S]*?\})\s*-->/gi)];
  if (matches.length === 0) {
    return { found: false, reflection: null, tokenOverhead: 0 };
  }
  const last = matches.at(-1);
  const tokenOverhead = Math.ceil(last[0].length / 4);
  try {
    const parsed = JSON.parse(last[1]);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed) || hasUnsafeKeys(parsed)) {
      return { found: true, reflection: null, invalid: 'unsafe_or_non_object', tokenOverhead };
    }
    return { found: true, reflection: parsed, tokenOverhead };
  } catch {
    return { found: true, reflection: null, invalid: 'malformed_json', tokenOverhead };
  }
}

/**
 * Deterministically cross-check an agent's unverified reflection against observed
 * hook/transcript evidence, rejecting contradictions, unobserved skills, generic advice,
 * duplicates, and unsafe content while preserving explicit no-learning outcomes.
 */
export function verifyAgentReflection(reflection, observed, index = [], { repoRoot = DEFAULT_REPO_ROOT } = {}) {
  if (!reflection || typeof reflection !== 'object') {
    return { accepted: false, status: 'none', reason: 'No valid reflection provided.' };
  }

  // 1. Privacy & safety gate (fail closed on secrets, emails, home paths)
  const fieldsToCheck = [
    reflection.domain,
    reflection.intent,
    reflection.techniqueTitle,
    reflection.techniqueSummary,
    reflection.techniqueInstructions,
    ...(Array.isArray(reflection.discoveries) ? reflection.discoveries : []),
    ...(Array.isArray(reflection.limitations) ? reflection.limitations : []),
  ].filter((v) => typeof v === 'string');

  for (const val of fieldsToCheck) {
    for (const pattern of SECRET_OR_PII_PATTERNS) {
      if (pattern.test(val)) {
        return { accepted: false, status: 'rejected_unsafe', reason: 'Reflection contained sensitive/PII pattern.' };
      }
    }
  }

  // 2. Cross-check outcome against observed evidence
  const obsOutcome = observed.outcome;
  const obsVerification = observed.verificationStatus;
  if (reflection.outcome && reflection.outcome === 'success' && obsOutcome !== 'success') {
    return {
      accepted: false,
      status: 'rejected_contradiction',
      reason: `Reflection claimed outcome='success' contradicting observed outcome='${obsOutcome}' (verification='${obsVerification}').`,
    };
  }

  // 3. Cross-check claimed skill usage against observed reads
  const observedReads = new Set(observed.catalogUsage?.read || []);
  const claimedSkills = Array.isArray(reflection.skillsUsed) ? reflection.skillsUsed : [];
  for (const s of claimedSkills) {
    if (typeof s === 'string' && !observedReads.has(s)) {
      return {
        accepted: false,
        status: 'rejected_unobserved_skill',
        reason: `Reflection claimed skill '${s}' was used, but it was never observed in read skills.`,
      };
    }
  }

  // 4. Preserve explicit no-learning outcomes
  if (reflection.learningDecision === 'no_learning' || !reflection.techniqueTitle) {
    return {
      accepted: true,
      status: 'accepted_no_learning',
      treatedAs: 'unverified_interpretation',
      learningDecision: 'no_learning',
      discoveries: (reflection.discoveries || []).map((d) => redactSensitiveText(d, 160)),
      limitations: (reflection.limitations || []).map((l) => redactSensitiveText(l, 160)),
      candidateSpec: null,
    };
  }

  // 5. Reject learning on read-only inspection or unverified primary software deliverables
  if (observed.taskSpec?.taskIntent === 'inspect' || (obsVerification === 'unverified' && observed.toolUsageRole === 'primary_deliverable')) {
    return {
      accepted: false,
      status: 'rejected_unsupported',
      reason: `Cannot accept reusable learning for ${observed.taskSpec?.taskIntent || 'unverified'} session.`,
    };
  }

  // 6. Reject generic boilerplate
  const title = redactSensitiveText(String(reflection.techniqueTitle || ''), 160);
  const summary = redactSensitiveText(String(reflection.techniqueSummary || title), 240);
  const instructions = redactSensitiveText(String(reflection.techniqueInstructions || summary), 300);

  if (title.length < 12 || GENERIC_REFLECTION_PHRASES.some((p) => p.test(title) || p.test(summary))) {
    return {
      accepted: false,
      status: 'rejected_generic',
      reason: 'Reflection proposed generic or underspecified advice.',
    };
  }

  // 7. Separate heuristic overlap detection from authorization (fail closed).
  // Reject clear duplicates outright; route both uncertain and apparently novel
  // proposals to human/independent novelty review while preserving research capture.
  const proposed = { title, summary, instructions, confidence: 0.6 };
  const overlap = checkInstructionOverlap(proposed, index, repoRoot);
  if (overlap.duplicateDetected) {
    return {
      accepted: false,
      status: 'rejected_redundant',
      learningDecision: 'no_learning',
      noveltyStatus: overlap.noveltyStatus,
      noveltyVerified: false,
      reason: overlap.reason,
    };
  }
  return {
    accepted: false,
    status: 'requires_novelty_review',
    learningDecision: 'needs_review',
    noveltyStatus: overlap.noveltyStatus,
    noveltyVerified: false,
    discoveries: (reflection.discoveries || []).map((d) => redactSensitiveText(d, 160)),
    limitations: (reflection.limitations || []).map((l) => redactSensitiveText(l, 160)),
    candidateSpec: null,
    reason: overlap.reason || `Unverified novelty (heuristic=${overlap.noveltyStatus}) vs '${overlap.overlappingSkill || 'catalog'}' (overlap=${overlap.overlapScore}, bigram=${overlap.bigramOverlap}); requires review before candidate qualification.`,
  };
}

export function loadLocalCandidates(storeDir, projectHash) {
  const file = path.join(storeDir, 'projects', projectHash, 'candidates.jsonl');
  if (!fs.existsSync(file)) return [];
  return fs.readFileSync(file, 'utf8').trim().split('\n').filter(Boolean).map((line) => JSON.parse(line));
}

/**
 * Persist a learning candidate locally with privacy validation, provenance,
 * deduplication, and explicit human-approval gating (even when Arena sync is off).
 */
export function recordLocalCandidate(storeDir, candidate, { projectHash, experienceId, confidence = 0.6, learningReason = '' }) {
  requireThat(typeof projectHash === 'string' && /^[a-f0-9]{12}$/.test(projectHash), 'Invalid projectHash');
  assertSafeText(candidate.title, 'candidate.title');
  assertSafeText(candidate.summary, 'candidate.summary');
  assertSafeText(candidate.instructions, 'candidate.instructions');

  const existing = loadLocalCandidates(storeDir, projectHash);
  const norm = (s) => String(s || '').toLowerCase().replace(/\s+/g, ' ').trim();
  const duplicate = existing.find((c) => c.id === candidate.id || (c.targetSkill === candidate.targetSkill && norm(c.summary) === norm(candidate.summary)));
  if (duplicate) {
    return { recorded: false, duplicate: true, candidate: duplicate };
  }

  const now = new Date().toISOString();
  const entry = {
    ...candidate,
    projectHash,
    experienceId,
    confidence,
    learningReason: redactSensitiveText(learningReason, 240),
    requiresHumanApproval: true,
    autoPromoted: false,
    arenaSynced: false,
    progressionHistory: [
      {
        status: candidate.status || 'pending_verification',
        reason: redactSensitiveText(learningReason || 'Candidate recorded', 200),
        timestamp: now,
      },
    ],
    createdAt: now,
  };

  const projectDir = path.join(storeDir, 'projects', projectHash);
  fs.mkdirSync(projectDir, { recursive: true });
  const candFile = path.join(projectDir, 'candidates.jsonl');
  if (fs.existsSync(candFile)) {
    requireThat(fs.statSync(candFile).size < MAX_CANDIDATES_BYTES, 'Project candidates store reached bounded 1 MiB limit');
  }
  fs.appendFileSync(candFile, JSON.stringify(entry) + '\n', 'utf8');
  return { recorded: true, duplicate: false, candidate: entry };
}

function hasLinkedAncestorPath(targetPath) {
  let current = path.resolve(targetPath);
  while (true) {
    if (fs.existsSync(current) && fs.lstatSync(current).isSymbolicLink()) {
      return true;
    }
    const parent = path.dirname(current);
    if (parent === current) break;
    current = parent;
  }
  return false;
}

function isWithinAuthorizedRoots(canonicalPath, authorizedRoots) {
  for (const root of authorizedRoots) {
    const rel = path.relative(root, canonicalPath);
    if (rel && !rel.startsWith('..') && !path.isAbsolute(rel)) {
      return true;
    }
  }
  return false;
}

function readVerifiedEvidenceArtifact(evidencePath, expectedTaskId, claimedSide, authorizedRoots = []) {
  if (!evidencePath || typeof evidencePath !== 'string') {
    return { ok: false, status: 'rejected_missing_evidence', reason: 'Evidence artifact path is required.' };
  }
  if (hasLinkedAncestorPath(evidencePath)) {
    return { ok: false, status: 'rejected_unsafe_evidence', reason: 'Symlinked evidence paths are rejected.' };
  }
  const resolved = path.resolve(evidencePath);
  if (!fs.existsSync(resolved)) {
    return { ok: false, status: 'rejected_missing_evidence', reason: 'Evidence artifact file does not exist.' };
  }
  const stat = fs.lstatSync(resolved);
  if (!stat.isFile() || stat.isSymbolicLink() || stat.size > 2 * 1024 * 1024) {
    return { ok: false, status: 'rejected_unsafe_evidence', reason: 'Evidence artifact must be a regular file <= 2 MiB.' };
  }
  const canonicalPath = fs.realpathSync.native(resolved);
  if (!isWithinAuthorizedRoots(canonicalPath, authorizedRoots)) {
    return { ok: false, status: 'rejected_out_of_scope', reason: 'Evidence artifact path is outside authorized project scope.' };
  }
  const rawBytes = fs.readFileSync(canonicalPath);
  const recomputedSha256 = crypto.createHash('sha256').update(rawBytes).digest('hex');
  if (claimedSide.evidenceSha256 && String(claimedSide.evidenceSha256).toLowerCase() !== recomputedSha256) {
    return { ok: false, status: 'rejected_digest_mismatch', reason: 'Claimed evidenceSha256 does not match recomputed artifact digest.' };
  }
  let artifact;
  try {
    artifact = JSON.parse(rawBytes.toString('utf8'));
  } catch {
    return { ok: false, status: 'rejected_invalid_evidence', reason: 'Evidence artifact is not valid JSON.' };
  }
  if (!artifact || typeof artifact !== 'object' || Array.isArray(artifact) || hasUnsafeKeys(artifact)) {
    return { ok: false, status: 'rejected_invalid_evidence', reason: 'Evidence artifact structure is invalid or unsafe.' };
  }
  if (artifact.evidenceType !== 'observed') {
    return { ok: false, status: 'rejected_self_reported', reason: 'Evidence artifact must have evidenceType="observed".' };
  }
  if (artifact.taskId !== expectedTaskId) {
    return { ok: false, status: 'rejected_mismatched_pair', reason: 'Evidence artifact taskId does not match heldOutTaskId.' };
  }
  const score = artifact.correctnessScore;
  if (typeof score !== 'number' || !Number.isFinite(score) || score < 0 || score > 1) {
    return { ok: false, status: 'rejected_invalid_score', reason: 'Artifact correctnessScore must be a finite number in [0, 1].' };
  }
  if (claimedSide.correctnessScore !== undefined && claimedSide.correctnessScore !== score) {
    return { ok: false, status: 'rejected_score_mismatch', reason: 'Claimed correctnessScore does not match evidence artifact.' };
  }
  const blindSpotsCaught = artifact.blindSpotsCaught ?? 0;
  if (!Number.isInteger(blindSpotsCaught) || blindSpotsCaught < 0) {
    return { ok: false, status: 'rejected_invalid_score', reason: 'Artifact blindSpotsCaught must be a non-negative integer.' };
  }
  if (claimedSide.blindSpotsCaught !== undefined && claimedSide.blindSpotsCaught !== blindSpotsCaught) {
    return { ok: false, status: 'rejected_score_mismatch', reason: 'Claimed blindSpotsCaught does not match evidence artifact.' };
  }
  return { ok: true, recomputedSha256, score, blindSpotsCaught, artifact };
}

/**
 * Verify candidate transfer within the authorized project scope. Recomputes SHA-256
 * digests from real evidence files inside authorized roots. Unless independent
 * execution provenance is established, validated files are marked
 * `artifact_checked_pending_review` (never proven transfer or `demonstrablyUseful`).
 */
export function verifyCandidateTransfer(storeDir, candidateId, evaluation) {
  requireThat(typeof candidateId === 'string' && candidateId.length > 0, 'candidateId is required');
  if (!evaluation || typeof evaluation !== 'object' || hasUnsafeKeys(evaluation)) {
    return { verified: false, status: 'rejected_invalid', reason: 'Invalid evaluation payload.' };
  }

  // Enforce authorized project scope (never scan unrelated projects)
  const consent = evaluation.projectId ? getConsent(storeDir, evaluation.projectId) : getConsent(storeDir);
  if (consent.optedIn !== true || !consent.projectHash) {
    return { verified: false, status: 'rejected_unauthorized_scope', reason: 'Active project opt-in consent is required for transfer verification.' };
  }
  const authorizedProjectHash = evaluation.projectId ? hashIdentifier(evaluation.projectId) : evaluation.projectHash;
  if (!authorizedProjectHash || authorizedProjectHash !== consent.projectHash) {
    return { verified: false, status: 'rejected_unauthorized_scope', reason: 'Candidate project scope does not match authorized store consent.' };
  }

  const targetFile = path.join(storeDir, 'projects', authorizedProjectHash, 'candidates.jsonl');
  if (!fs.existsSync(targetFile)) {
    return { verified: false, status: 'not_found', reason: `Candidate ${candidateId} not found in authorized project scope.` };
  }
  const candidates = fs.readFileSync(targetFile, 'utf8').trim().split('\n').filter(Boolean).map((l) => JSON.parse(l));
  const idx = candidates.findIndex((r) => r.id === candidateId);
  if (idx === -1) {
    return { verified: false, status: 'not_found', reason: `Candidate ${candidateId} not found in authorized project scope.` };
  }

  const candidate = candidates[idx];
  const recordRejection = (status, reason) => {
    const history = Array.isArray(candidate.progressionHistory) ? [...candidate.progressionHistory] : [];
    history.push({ status, reason: redactSensitiveText(reason, 200), timestamp: new Date().toISOString() });
    candidates[idx] = {
      ...candidate,
      lastRejectionReason: redactSensitiveText(reason, 200),
      progressionHistory: history,
    };
    fs.writeFileSync(targetFile, candidates.map((c) => JSON.stringify(c)).join('\n') + '\n', 'utf8');
    return { verified: false, status, reason };
  };

  if (evaluation.evidenceType !== 'observed') {
    return recordRejection('rejected_self_reported', 'Only independently observed baseline/treatment evaluations (evidenceType="observed") are accepted.');
  }

  const { heldOutTaskId, heldOutProjectHash, baseline, treatment } = evaluation;
  if (!heldOutTaskId || typeof heldOutTaskId !== 'string') {
    return recordRejection('rejected_missing_task', 'heldOutTaskId is required for independent transfer verification.');
  }
  if (!baseline || !treatment || typeof baseline !== 'object' || typeof treatment !== 'object') {
    return recordRejection('rejected_unmatched', 'Both baseline and treatment runs are required.');
  }
  if (baseline.taskId && baseline.taskId !== heldOutTaskId) {
    return recordRejection('rejected_mismatched_pair', 'Baseline taskId does not match heldOutTaskId.');
  }
  if (treatment.taskId && treatment.taskId !== heldOutTaskId) {
    return recordRejection('rejected_mismatched_pair', 'Treatment taskId does not match heldOutTaskId.');
  }

  // Restrict evidence artifact reads strictly to the authorized project store (no caller-supplied directories)
  const authorizedRoots = [];
  const candidateStoreRoot = path.join(storeDir, 'projects', authorizedProjectHash);
  if (fs.existsSync(candidateStoreRoot) && !hasLinkedAncestorPath(candidateStoreRoot)) {
    authorizedRoots.push(fs.realpathSync.native(candidateStoreRoot));
  }

  const baseCheck = readVerifiedEvidenceArtifact(baseline.evidencePath, heldOutTaskId, baseline, authorizedRoots);
  if (!baseCheck.ok) return recordRejection(baseCheck.status, baseCheck.reason);

  const treatCheck = readVerifiedEvidenceArtifact(treatment.evidencePath, heldOutTaskId, treatment, authorizedRoots);
  if (!treatCheck.ok) return recordRejection(treatCheck.status, treatCheck.reason);

  if (heldOutTaskId === candidate.experienceId || (heldOutProjectHash && heldOutProjectHash === candidate.projectHash)) {
    return recordRejection('rejected_non_independent', 'Transfer verification must use an independent held-out task/project, not the source experience.');
  }

  const baseCorrect = baseCheck.score;
  const treatCorrect = treatCheck.score;
  const baseBlindSpotsCaught = baseCheck.blindSpotsCaught;
  const treatBlindSpotsCaught = treatCheck.blindSpotsCaught;

  if (treatCorrect < baseCorrect) {
    return recordRejection('rejected_regression', `Treatment correctness (${treatCorrect}) regressed below baseline (${baseCorrect}).`);
  }
  const improved = treatCorrect > baseCorrect || treatBlindSpotsCaught > baseBlindSpotsCaught;
  if (!improved) {
    return recordRejection('rejected_no_improvement', 'Treatment showed no measurable improvement over baseline on the held-out task.');
  }

  const verifiedAt = new Date().toISOString();
  const nextStatus = 'artifact_checked_pending_review';
  const heldOutVerification = {
    verified: false,
    provenanceStatus: nextStatus,
    heldOutTaskId: redactSensitiveText(heldOutTaskId, 120),
    heldOutProjectHash: heldOutProjectHash || null,
    evidenceType: 'observed',
    demonstrablyUseful: [],
    baseline: {
      correctnessScore: baseCorrect,
      blindSpotsCaught: baseBlindSpotsCaught,
      evidenceSha256: baseCheck.recomputedSha256,
    },
    treatment: {
      correctnessScore: treatCorrect,
      blindSpotsCaught: treatBlindSpotsCaught,
      evidenceSha256: treatCheck.recomputedSha256,
    },
    correctnessDelta: Number((treatCorrect - baseCorrect).toFixed(4)),
    blindSpotDelta: treatBlindSpotsCaught - baseBlindSpotsCaught,
    verifiedAt,
  };

  const history = Array.isArray(candidate.progressionHistory) ? [...candidate.progressionHistory] : [];
  history.push({
    status: nextStatus,
    reason: `Artifact digests validated on ${redactSensitiveText(heldOutTaskId, 80)}; pending independent review.`,
    timestamp: verifiedAt,
  });

  candidates[idx] = {
    ...candidate,
    status: nextStatus,
    heldOutVerification,
    progressionHistory: history,
    requiresHumanApproval: true,
    autoPromoted: false,
  };
  fs.writeFileSync(targetFile, candidates.map((c) => JSON.stringify(c)).join('\n') + '\n', 'utf8');

  return {
    verified: false,
    artifactChecked: true,
    status: nextStatus,
    candidate: candidates[idx],
    heldOutVerification,
  };
}
