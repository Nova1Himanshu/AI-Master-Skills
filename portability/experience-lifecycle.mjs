import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { exists, safeDirectory } from '../scripts/portable-files.mjs';

const MAX_BYTES = 16 * 1024 * 1024;
const digest = data => createHash('sha256').update(data).digest('hex');
const fileOf = (store, research = false) => path.join(store, 'collective',
  research ? 'replay-lessons.json' : 'approved-lessons.json');
export const PROMOTION_DISABLED = 'Operational learning promotion is disabled: no trusted reviewer authorization is configured';
const idPattern = /^[a-z0-9][a-z0-9-]{0,79}$/;
const requireValue = (condition, message) => {
  if (!condition) throw Object.assign(new Error(message), { code: 'EXPERIENCE_LIFECYCLE' });
};

export function readLessons(store, { research = false } = {}) {
  const file = fileOf(store, research);
  let bytes;
  try {
    safeDirectory(path.dirname(file));
    const stat = fs.lstatSync(file);
    requireValue(stat.isFile() && !stat.isSymbolicLink() && stat.size <= MAX_BYTES, 'Invalid collective file or size');
    bytes = fs.readFileSync(file);
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
  const records = JSON.parse(bytes);
  requireValue(Array.isArray(records), 'Invalid collective lesson store');
  const ids = new Set();
  for (const record of records) {
    requireValue(typeof record?.id === 'string' && !ids.has(record.id), 'Invalid or duplicate lesson ID');
    ids.add(record.id);
    if (record.lifecycle === undefined) {
      requireValue(record.state === undefined && typeof record.approvedBy === 'string'
        && typeof record.verificationSeal === 'string', 'Damaged legacy lesson record');
      continue;
    }
    const { seal, ...body } = record;
    requireValue(record.lifecycle === 1 && digest(JSON.stringify(body)) === seal, 'Damaged or unsupported lifecycle record');
  }
  return records;
}

// SQLite owns the writer lock. The JSON snapshot remains the only lesson data.
export function updateLessons(store, change, { removeEmpty = false, research = false } = {}) {
  const file = fileOf(store, research);
  const directory = path.dirname(file);
  let ancestor = directory;
  while (!exists(ancestor) && path.dirname(ancestor) !== ancestor) ancestor = path.dirname(ancestor);
  safeDirectory(ancestor);
  fs.mkdirSync(directory, { recursive: true });
  safeDirectory(directory);
  const lock = path.join(directory, 'writer.sqlite');
  const pending = file + '.pending';
  const requireRegular = name => {
    if (exists(name)) {
      const stat = fs.lstatSync(name);
      requireValue(stat.isFile() && !stat.isSymbolicLink() && stat.nlink === 1, 'Unsafe collective writer file');
    }
  };
  for (const name of [lock, lock + '-journal', lock + '-wal', lock + '-shm']) requireRegular(name);
  const sqlite = process.getBuiltinModule('node:sqlite');
  requireValue(sqlite, 'Collective learning writes require Node with built-in SQLite support');
  const db = new sqlite.DatabaseSync(lock);
  try {
    db.exec('PRAGMA busy_timeout=1000; PRAGMA trusted_schema=OFF; BEGIN IMMEDIATE');
    // A v1 writer does not participate in SQLite locking. Never clear its lock from here.
    requireValue(!exists(fileOf(store) + '.lock'), 'Legacy collective writer lock present; complete offline migration before writing');
    requireRegular(pending);
    const records = readLessons(store, { research });
    const result = change(records);
    if (exists(pending)) fs.unlinkSync(pending);
    if (removeEmpty && records.length === 0) {
      fs.rmSync(file, { force: true });
      return result;
    }
    const bytes = JSON.stringify(records) + '\n';
    requireValue(Buffer.byteLength(bytes) <= MAX_BYTES, 'Collective store exceeds 16 MiB');
    const fd = fs.openSync(pending, 'wx', 0o600);
    try {
      fs.writeFileSync(fd, bytes);
      fs.fsyncSync(fd);
    } finally { fs.closeSync(fd); }
    fs.renameSync(pending, file);
    return result;
  } finally {
    // There are no database writes to commit. Closing releases the OS lock.
    db.close();
  }
}

const sha = /^[a-f0-9]{64}$/;
const gitSha = /^[a-f0-9]{40}$/;
function checkEvidence(repo, refs) {
  requireValue(Array.isArray(refs) && refs.length === 2
    && refs[0]?.role === 'history' && refs[1]?.role === 'regression', 'Require history and regression references, in that order');
  requireValue(refs[0]?.path !== refs[1]?.path && refs[0]?.sha256 !== refs[1]?.sha256,
    'History and regression must be distinct evidence artifacts');
  return refs.map(({ role, commit, path: file, sha256 }) => {
    requireValue(gitSha.test(commit) && sha.test(sha256) && typeof file === 'string' && file.length <= 220
      && file.split('/').every(segment => /^[a-zA-Z0-9_.-]+$/.test(segment) && !['.', '..', '.git'].includes(segment.toLowerCase())),
    'Invalid pinned evidence reference');
    const git = (...args) => execFileSync('git', ['--no-replace-objects', '-C', repo, ...args],
      { maxBuffer: 1024 * 1024, windowsHide: true, stdio: ['ignore', 'pipe', 'ignore'] });
    let bytes;
    try {
      requireValue(git('cat-file', '-t', commit).toString().trim() === 'commit', 'Evidence must pin a commit');
      const entry = git('--literal-pathspecs', 'ls-tree', '-z', commit, '--', file).toString();
      requireValue(/^100(?:644|755) blob [a-f0-9]{40}\t/.test(entry)
        && entry.slice(entry.indexOf('\t') + 1) === file + '\0', 'Evidence must pin a regular Git file');
      bytes = git('cat-file', 'blob', commit + ':' + file);
    } catch { requireValue(false, 'Pinned evidence unavailable: ' + file); }
    requireValue(bytes.length > 0 && digest(bytes) === sha256, 'Evidence digest mismatch: ' + file);
    return { role, commit, path: file, sha256 };
  });
}

const edges = {
  captured: ['candidate', 'rejected'],
  candidate: ['validated', 'rejected'],
  validated: ['approved', 'rejected'],
  approved: ['withdrawn'],
};

export function changeLearning(store, request, { projectHash, actor, repo, checkText, assertConsent, research = false, now = new Date() }) {
  requireValue(request && typeof request === 'object' && !Array.isArray(request), 'Expected a learning update object');
  const { action, id, revision } = request;
  requireValue(research || ['capture', 'candidate', 'rejected'].includes(action), PROMOTION_DISABLED);
  requireValue(typeof id === 'string' && idPattern.test(id), 'Invalid learning ID');
  checkText(id, 'ID');
  const timestamp = now.toISOString();
  const clean = (value, field, max) => {
    requireValue(typeof value === 'string' && value.trim() && value.length <= max, 'Invalid ' + field);
    checkText(value, field);
    return value.trim();
  };
  return updateLessons(store, records => {
    assertConsent();
    const index = records.findIndex(item => item.id === id);
    const prior = records[index];
    const save = (record, state, reason, at = index) => {
      const { seal, ...fields } = record;
      const body = { ...fields, state, revision: (record.revision ?? 0) + 1,
        history: [...(record.history ?? []), { state, actor, timestamp, reason }] };
      const next = { ...body, seal: digest(JSON.stringify(body)) };
      if (at < 0) records.push(next);
      else records[at] = next;
      return next;
    };
    if (action === 'capture') {
      requireValue(index < 0 && revision === null, 'Learning ID already exists or capture revision is invalid');
      const { topic, scope, outcome } = request;
      requireValue(typeof topic === 'string' && idPattern.test(topic) && typeof scope === 'string'
        && idPattern.test(scope) && ['success', 'failure', 'partial', 'blocked'].includes(outcome), 'Invalid topic, scope or outcome');
      checkText(topic, 'topic');
      checkText(scope, 'scope');
      return save({ lifecycle: 1, id, projectHash, author: actor, topic, scope, outcome,
        title: clean(request.title, 'title', 120), summary: clean(request.summary, 'summary', 320),
        instructions: clean(request.instructions, 'instructions', 900),
        limitations: clean(request.limitations, 'limitations', 320) }, 'captured', 'Captured engineering observation');
    }
    requireValue(prior?.lifecycle === 1 && prior.projectHash === projectHash && prior.revision === revision,
      'Unknown learning or stale revision');
    requireValue(research || ['captured', 'candidate'].includes(prior.state), 'Historical approvals are read-only');
    requireValue(edges[prior.state]?.includes(action), 'Invalid lifecycle transition');
    const reason = clean(request.reason, 'reason', 240);
    if (action === 'candidate') {
      const normal = value => value.toLowerCase().replace(/\s+/g, ' ').trim();
      requireValue(!records.some(item => item.lifecycle === 1 && item.id !== id && item.projectHash === projectHash
        && item.scope === prior.scope && ['candidate', 'validated', 'approved'].includes(item.state)
        && normal(item.instructions) === normal(prior.instructions)
        && !(item.state === 'approved' && item.topic === prior.topic
          && request.supersedes?.id === item.id && request.supersedes.revision === item.revision)), 'Duplicate candidate instructions');
    }
    if (action === 'validated') {
      const verification = request.verification;
      requireValue(verification?.procedure === 'historical-replay' && verification.result === 'simulated'
        && verification.subject === prior.seal, 'Simulation must identify the exact candidate revision and replay procedure');
      return save({ ...prior, verification: { procedure: verification.procedure, result: verification.result,
        subject: verification.subject }, evidence: checkEvidence(repo, request.evidence) }, action, reason);
    }
    if (action === 'approved') {
      requireValue(prior.verification?.result === 'simulated' && request.validationSeal === prior.seal,
        'Simulation approval requires the exact validation seal');
      checkEvidence(repo, prior.evidence);
      const until = new Date(request.reviewBy);
      requireValue(typeof request.reviewBy === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(request.reviewBy)
        && until > now && until - now <= 366 * 86400000 && until.toISOString().startsWith(request.reviewBy),
      'Specify a UTC review date within the next year');
      const owner = records.findIndex(item => item.lifecycle === 1 && item.projectHash === projectHash
        && item.topic === prior.topic && item.scope === prior.scope && item.state === 'approved');
      const old = records[owner];
      requireValue(old ? request.supersedes?.id === old.id && request.supersedes.revision === old.revision
        : request.supersedes == null, 'Conflicting guidance; name the current approved ID and revision to supersede');
      if (old) save(old, 'superseded', 'Replaced by ' + id, owner);
      return save({ ...prior, reviewBy: request.reviewBy, supersedes: old?.id ?? null }, action, reason);
    }
    return save(prior, action, reason);
  }, { research });
}

export function findLearning(store, { projectHash, scope, terms, id, research = false, now = new Date() }) {
  if (!research) return id ? null : [];
  const eligible = readLessons(store, { research }).filter(record => record.lifecycle === 1 && record.projectHash === projectHash
    && record.scope === scope && record.verification?.result === 'simulated' && record.state === 'approved' && new Date(record.reviewBy) > now);
  if (id) return eligible.find(record => record.id === id) ?? null;
  if (!terms.length) return [];
  return eligible.map(({ id, revision, topic, title, summary, reviewBy }) => {
    const words = new Set((topic + ' ' + title).toLowerCase().match(/[a-z0-9]+/g));
    return { id, revision, topic, title, summary, reviewBy, hits: terms.filter(term => words.has(term)).length };
  }).filter(record => record.hits).sort((a, b) => b.hits - a.hits || a.id.localeCompare(b.id)).slice(0, 3);
}

export function learningHistory(store, { projectHash, id, research = false }) {
  requireValue(typeof id === 'string' && idPattern.test(id), 'Invalid learning ID');
  return readLessons(store, { research }).find(record => record.projectHash === projectHash
    && record.id === id) ?? null;
}
