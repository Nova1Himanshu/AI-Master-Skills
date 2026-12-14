import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { hashIdentifier, manageLearning, retrieveLessons, setConsent } from '../portability/experience-engine.mjs';

import { findLearning } from '../portability/experience-lifecycle.mjs';

const project = fs.mkdtempSync(path.join(os.tmpdir(), 'ams-learning-'));
const projectId = path.basename(project);
const store = path.join(project, '.experience-store');
const lessonFile = path.join(store, 'collective', 'approved-lessons.json');
const cli = fileURLToPath(new URL('../scripts/experience.mjs', import.meta.url));
const lifecycle = new URL('../portability/experience-lifecycle.mjs', import.meta.url).href;
const git = (...args) => execFileSync('git', ['-C', project, ...args], { encoding: 'utf8' }).trim();
const sum = bytes => createHash('sha256').update(bytes).digest('hex');
const reviewer = 'independent-reviewer';
const reason = 'Replay matched the documented failure and the corrected behavior.';
const deadline = new Date(Date.now() + 180 * 86400000).toISOString().slice(0, 10);

git('init', '-q');
const artifacts = [['history', 'incident.md', 'A fixture records two simultaneous grants.\n'],
  ['regression', 'check.mjs', 'A fixture asserts one successful grant.\n']];
for (const [, file, text] of artifacts) fs.writeFileSync(path.join(project, file), text);
git('-c', 'core.autocrlf=false', 'add', '.');
git('-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.test', '-c', 'commit.gpgsign=false',
  'commit', '-qm', 'Independent fixture evidence');
const commit = git('rev-parse', 'HEAD');
const evidence = artifacts.map(([role, file, body]) => ({ role, path: file, commit, sha256: sum(body) }));

test.after(() => fs.rmSync(project, { recursive: true, force: true }));

function update(request, actorId = 'lesson-author') {
  return manageLearning(store, { projectId, action: 'update', request, actorId, repoRoot: project });
}

function capture(id, overrides = {}) {
  return { action: 'capture', id, revision: null, topic: 'worktree-ownership', scope: 'task-registry',
    outcome: 'failure', title: 'Worktree relocation and ownership',
    summary: 'The incident showed unresolved checkout ownership.',
    instructions: 'Reconcile a missing checkout before admitting a competing writer.',
    limitations: 'Registry participants and local Git worktrees.', ...overrides };
}

function transition(id, revision, action, extra = {}) {
  return { id, revision, action, reason, confirmedHumanReview: true, ...extra };
}

function validation(id, extra = {}) {
  return transition(id, 2, 'validated', { evidence, regressionPassed: true,
    finding: 'supported-engineering-lesson', ...extra });
}

function query(action, id) {
  return manageLearning(store, { projectId, action, id, scope: 'task-registry', query: 'relocation ownership' });
}

function child(args) {
  return new Promise((resolve, reject) => {
    const process = spawn(globalThis.process.execPath, args, { windowsHide: true });
    let stdout = '';
    let stderr = '';
    process.stdout.setEncoding('utf8').on('data', data => { stdout += data; });
    process.stderr.setEncoding('utf8').on('data', data => { stderr += data; });
    process.on('error', reject);
    process.on('close', code => resolve({ code, stdout, stderr }));
  });
}

test('independent process retrieves only approved scoped guidance; invalid evidence and duplicates stay ineligible', async () => {
  assert.throws(() => update(capture('relocation')), /requires opt-in/);
  setConsent(store, { projectId, actorId: 'owner', optedIn: true });
  assert.equal(update(capture('relocation')).state, 'captured');
  assert.equal(update(transition('relocation', 1, 'candidate')).state, 'candidate');
  assert.throws(() => update(validation('relocation')), /Independent human/);
  for (const extra of [
    { finding: 'inconclusive-experiment' }, { finding: 'self-reported-skill-use' }, { regressionPassed: false },
    { evidence: [] }, { evidence: [evidence[0], { ...evidence[1], sha256: '0'.repeat(64) }] },
    { evidence: [evidence[0], { ...evidence[1], path: 'unavailable.mjs' }] },
  ]) assert.throws(() => update(validation('relocation', extra), reviewer), /evidence|Validation|references/i);
  assert.deepEqual(query('find'), []);
  update(validation('relocation'), reviewer);
  assert.equal(query('show', 'relocation'), null);
  update(transition('relocation', 3, 'approved', { reviewBy: deadline }), reviewer);
  assert.equal(retrieveLessons(store, 'ownership').collective.length, 0);
  update(capture('duplicate'));
  assert.throws(() => update(transition('duplicate', 1, 'candidate')), /Duplicate/);
  const cliFind = await child([cli, 'learning-find', '--project', project, '--scope', 'task-registry', '--query', 'ownership']);
  assert.equal(cliFind.code, 0, cliFind.stderr);
  const [found] = JSON.parse(cliFind.stdout).learning;
  assert.equal(found.id, 'relocation');
  assert.equal(found.instructions, undefined);
  const cliShow = await child([cli, 'learning-show', '--project', project, '--scope', 'task-registry', '--candidate', found.id]);
  assert.equal(cliShow.code, 0, cliShow.stderr);
  assert.match(JSON.parse(cliShow.stdout).learning.instructions, /competing writer/);
  assert.equal(manageLearning(store, { projectId, action: 'show', id: found.id, scope: 'another-project' }), null);
});

test('contradictory guidance requires exact supersession and withdrawal never revives obsolete guidance', () => {
  update(capture('replacement', { instructions: 'Require verified relocation and explicitly release previous ownership.' }));
  update(transition('replacement', 1, 'candidate'));
  update(validation('replacement'), reviewer);
  const approval = transition('replacement', 3, 'approved', { reviewBy: deadline });
  assert.throws(() => update(approval, reviewer), /Conflicting guidance/);
  assert.throws(() => update({ ...approval, supersedes: { id: 'relocation', revision: 3 } }, reviewer), /Conflicting guidance/);
  update({ ...approval, supersedes: { id: 'relocation', revision: 4 } }, reviewer);
  assert.equal(query('history', 'relocation').state, 'superseded');
  assert.deepEqual(query('history', 'relocation').evidence, evidence);
  assert.throws(() => update(transition('replacement', 3, 'withdrawn'), reviewer), /stale revision/);
  assert.throws(() => update(transition('replacement', 4, 'withdrawn')), /Independent human/);
  update(transition('replacement', 4, 'withdrawn'), reviewer);
  assert.deepEqual(query('find'), []);
  const expired = new Date(Date.now() - 86400000);
  update(capture('revalidate'));
  update(transition('revalidate', 1, 'candidate'));
  update(validation('revalidate'), reviewer);
  assert.throws(() => update(transition('revalidate', 3, 'approved', { reviewBy: expired.toISOString().slice(0, 10) }), reviewer), /UTC review date/);
  update(transition('duplicate', 1, 'rejected'));
  assert.equal(query('history', 'duplicate').state, 'rejected');
});


test('revalidation requires an exact current predecessor and expired guidance stays out of normal retrieval', () => {
  const current = capture('reviewable', { topic: 'current-guidance', scope: 'revalidation' });
  update(current);
  update(transition(current.id, 1, 'candidate'));
  update(validation(current.id), reviewer);
  update(transition(current.id, 3, 'approved', { reviewBy: deadline }), reviewer);
  const now = new Date(deadline + 'T00:00:00Z');
  const params = { projectHash: hashIdentifier(projectId), scope: current.scope, terms: ['ownership'], now };
  assert.deepEqual(findLearning(store, params), []);
  assert.equal(query('history', current.id).state, 'approved');
  const successor = { ...current, id: 'revalidated' };
  update(successor);
  assert.throws(() => update(transition(successor.id, 1, 'candidate')), /Duplicate/);
  const supersedes = { id: current.id, revision: 4 };
  update(transition(successor.id, 1, 'candidate', { supersedes }));
  update(validation(successor.id), reviewer);
  update(transition(successor.id, 3, 'approved', { reviewBy: deadline, supersedes }), reviewer);
  assert.equal(query('history', current.id).state, 'superseded');
});

test('a pinned Git link cannot stand in for a regression artifact', () => {
  const link = 'check.mjs';
  const oid = execFileSync('git', ['-C', project, 'hash-object', '-w', '--stdin'], { input: link, encoding: 'utf8' }).trim();
  git('update-index', '--add', '--cacheinfo', '120000,' + oid + ',shortcut.mjs');
  git('-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.test', '-c', 'commit.gpgsign=false',
    'commit', '-qm', 'Git link negative control');
  const pinnedLink = { role: 'regression', path: 'shortcut.mjs', commit: git('rev-parse', 'HEAD'), sha256: sum(link) };
  update(capture('git-link', { topic: 'git-link', scope: 'provenance' }));
  update(transition('git-link', 1, 'candidate'));
  assert.throws(() => update(validation('git-link', { evidence: [evidence[0], pinnedLink] }), reviewer), /Pinned evidence unavailable/);
  assert.equal(query('history', 'git-link').state, 'candidate');
});

test('concurrent clients prevent duplicate updates; a terminated writer leaves the last checkpoint readable', async () => {
  const commandFile = path.join(project, 'input.json');
  fs.writeFileSync(commandFile, JSON.stringify(capture('concurrent', { topic: 'writer-contention' })));
  const command = [cli, 'learning-update', '--project', project, '--actor', 'fixture-author', '--input', commandFile];
  const results = await Promise.all(Array.from({ length: 4 }, () => child(command)));
  assert.equal(results.filter(result => result.code === 0).length, 1);
  for (const result of results.filter(result => result.code !== 0)) assert.match(result.stderr, /busy|already exists/);
  const competingFile = path.join(project, 'other-input.json');
  fs.writeFileSync(commandFile, JSON.stringify(capture('worker-one')));
  fs.writeFileSync(competingFile, JSON.stringify(capture('worker-two')));
  const other = [...command.slice(0, -1), competingFile];
  const competing = await Promise.all([child(command), child(other)]);
  assert.ok(competing.some(result => result.code === 0));
  for (const [index, result] of competing.entries()) {
    if (result.code !== 0) {
      assert.match(result.stderr, /busy/);
      const retried = await child(index === 0 ? command : other);
      assert.equal(retried.code, 0, retried.stderr);
    }
  }
  assert.equal(query('history', 'worker-one').revision, 1);
  assert.equal(query('history', 'worker-two').revision, 1);
  const before = fs.readFileSync(lessonFile);
  const interrupted = await child(['--input-type=module', '-e', `
    import fs from 'node:fs';
    import path from 'node:path';
    import {updateLessons} from ${JSON.stringify(lifecycle)};
    updateLessons(${JSON.stringify(store)}, records => {
      records.length = 0;
      fs.writeFileSync(path.join(${JSON.stringify(lessonFile + '.lock')}, 'partial.json'), '[');
      process.exit(42);
    });
  `]);
  assert.equal(interrupted.code, 42, interrupted.stderr);
  assert.deepEqual(fs.readFileSync(lessonFile), before);
  assert.equal(query('history', 'concurrent').state, 'captured');
  assert.throws(() => update(capture('blocked-write')), /confirm writer stop/);
  fs.rmSync(lessonFile + '.lock', { recursive: true });
  assert.equal(update(capture('resumed-write')).state, 'captured');
  const snapshot = fs.readFileSync(lessonFile, 'utf8');
  fs.writeFileSync(lessonFile, snapshot.replace('Captured engineering observation', 'untrusted'));
  assert.throws(() => query('history', 'concurrent'), /Damaged/);
  assert.throws(() => update(capture('unsafe-overwrite')), /Damaged/);
  assert.equal(fs.readFileSync(lessonFile, 'utf8'), snapshot.replace('Captured engineering observation', 'untrusted'));
});
