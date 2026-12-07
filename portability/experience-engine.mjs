import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { discover } from '../scripts/discover.mjs';
import { compare, digest, requireThat } from '../scripts/registry.mjs';

export const EXPERIENCE_SCHEMA_VERSION = 1;
export const OUTCOMES = Object.freeze(['success', 'failure', 'partial', 'blocked']);
export const SIGNAL_KINDS = Object.freeze(['success_pattern', 'failure', 'discovery_gap', 'inefficient_workflow', 'missing_capability']);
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

export function setConsent(storeDir, { projectId, actorId, optedIn }) {
  requireThat(typeof optedIn === 'boolean', 'optedIn must be boolean');
  const projectHash = hashIdentifier(projectId);
  const actorHash = hashIdentifier(actorId);
  const file = path.join(storeDir, 'consent.json');
  fs.mkdirSync(storeDir, { recursive: true });
  const state = { projectHash, actorHash, optedIn, updatedAt: new Date().toISOString() };
  fs.writeFileSync(file, JSON.stringify(state, null, 2) + '\n', 'utf8');
  return state;
}

export function getConsent(storeDir) {
  const file = path.join(storeDir, 'consent.json');
  if (!fs.existsSync(file)) return { optedIn: false };
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

export function revokeConsent(storeDir, { projectId, actorId }) {
  return setConsent(storeDir, { projectId, actorId, optedIn: false });
}

export function deleteProjectExperiences(storeDir, { projectId, actorId }) {
  const state = revokeConsent(storeDir, { projectId, actorId });
  const projectDir = path.join(storeDir, 'projects', state.projectHash);
  const existed = fs.existsSync(projectDir);
  if (existed) fs.rmSync(projectDir, { recursive: true, force: true });
  return { deleted: existed, projectHash: state.projectHash, optedIn: state.optedIn };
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
  };

  const evidenceSha = record.evidenceSha256 ?? null;
  if (evidenceSha !== null) requireThat(/^[a-f0-9]{64}$/.test(evidenceSha), 'Invalid evidenceSha256');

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
    targetSkill: record.targetSkill ?? null,
    catalogUsage: cleanUsage,
    observation: record.observation,
    evidenceSha256: evidenceSha,
    metrics: cleanMetrics,
    createdAt: record.createdAt || new Date().toISOString(),
  };
  return clean;
}

export function recordProjectExperience(storeDir, rawRecord) {
  const consent = getConsent(storeDir);
  requireThat(consent.optedIn === true, 'Experience collection is disabled or consent was revoked');
  const clean = sanitizeExperience(rawRecord);
  const projectDir = path.join(storeDir, 'projects', clean.projectHash);
  fs.mkdirSync(projectDir, { recursive: true });
  const file = path.join(projectDir, 'experiences.jsonl');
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

/**
 * Run a candidate's transfer/verification script in an isolated temp workspace
 * with minimal environment (no host secrets or tokens leaked).
 */
export function verifyCandidateInIsolation(candidate, testSource) {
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

    return {
      ...candidate,
      status: 'verified_regression_only',
      heldOutVerification: {
        regressionPassed: true,
        comparativeEffectivenessClaimed: false,
        permissionRestricted: true,
        evidenceSha256: digest(stdout),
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
    targetSkill: candidate.targetSkill,
    title: candidate.title,
    reason: candidate.rejectionReason || candidate.status,
    recordedAt: new Date().toISOString(),
  };
  fs.appendFileSync(path.join(dir, 'lessons.jsonl'), JSON.stringify(entry) + '\n', 'utf8');
  return entry;
}

export function approveCandidateToCollective(storeDir, candidate, { reviewerId }) {
  requireThat(candidate.heldOutVerification?.regressionPassed === true, 'Cannot approve unverified candidate');
  requireThat(typeof reviewerId === 'string' && reviewerId.length > 0, 'Human reviewerId is required');
  const dir = path.join(storeDir, 'collective');
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, 'approved-lessons.json');
  const current = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : [];
  const lesson = {
    id: candidate.id,
    action: candidate.action,
    targetSkill: candidate.targetSkill,
    title: candidate.title,
    summary: candidate.summary,
    instructions: candidate.instructions,
    approvedBy: hashIdentifier(reviewerId),
    evidenceSha256: candidate.heldOutVerification.evidenceSha256,
    approvedAt: new Date().toISOString(),
  };
  const updated = [...current.filter((item) => item.id !== lesson.id), lesson];
  fs.writeFileSync(file, JSON.stringify(updated, null, 2) + '\n', 'utf8');
  return lesson;
}

export function retrieveLessons(storeDir, query, { projectHash = null } = {}) {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const collectiveFile = path.join(storeDir, 'collective', 'approved-lessons.json');
  const collective = fs.existsSync(collectiveFile) ? JSON.parse(fs.readFileSync(collectiveFile, 'utf8')) : [];
  const project = projectHash ? loadProjectExperiences(storeDir, projectHash) : [];

  const score = (text) => terms.filter((t) => text.toLowerCase().includes(t)).length;
  return {
    collective: collective
      .map((l) => ({ ...l, hits: score(`${l.title} ${l.summary} ${l.instructions}`) }))
      .filter((l) => l.hits > 0)
      .sort((a, b) => b.hits - a.hits),
    project: project
      .map((p) => ({ ...p, hits: score(`${p.taskDomain} ${p.taskSummary} ${p.observation}`) }))
      .filter((p) => p.hits > 0)
      .sort((a, b) => b.hits - a.hits),
  };
}
