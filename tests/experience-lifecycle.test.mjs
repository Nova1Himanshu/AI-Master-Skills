import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { hashIdentifier, manageLearning, manageReplayLearning, retrieveLessons, setConsent } from '../portability/experience-engine.mjs';

import { findLearning, readLessons } from '../portability/experience-lifecycle.mjs';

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
const unrelatedText = 'A separate fixture verifies formatting of monetary amounts.\n';
fs.writeFileSync(path.join(project, 'currency.md'), unrelatedText);
git('-c', 'core.autocrlf=false', 'add', '.');
git('-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.test', '-c', 'commit.gpgsign=false',
  'commit', '-qm', 'Independent fixture evidence');
const commit = git('rev-parse', 'HEAD');
const evidence = artifacts.map(([role, file, body]) => ({ role, path: file, commit, sha256: sum(body) }));

test.after(() => fs.rmSync(project, { recursive: true, force: true }));

function update(request, actorId = 'lesson-author') {
  return manageReplayLearning(store, { projectId, action: 'update', request, actorId, repoRoot: project });
}

function capture(id, overrides = {}) {
  return { action: 'capture', id, revision: null, topic: 'worktree-ownership', scope: 'task-registry',
    outcome: 'failure', title: 'Worktree relocation and ownership',
    summary: 'The incident showed unresolved checkout ownership.',
    instructions: 'Reconcile a missing checkout before admitting a competing writer.',
    limitations: 'Registry participants and local Git worktrees.', ...overrides };
}

function transition(id, revision, action, extra = {}) {
  return { id, revision, action, reason, ...extra };
}

function validation(id, extra = {}) {
  return transition(id, 2, 'validated', { evidence, verification: {
    procedure: 'historical-replay', result: 'simulated', subject: query('history', id).seal }, ...extra });
}

function approval(id, extra = {}) {
  return transition(id, 3, 'approved', { reviewBy: deadline, validationSeal: query('history', id).seal, ...extra });
}

function query(action, id) {
  return manageReplayLearning(store, { projectId, action, id, scope: 'task-registry', query: 'relocation ownership' });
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

test('simulation validates pinned inputs and transfers sparse, scoped metadata to a fresh process', async () => {
  assert.throws(() => update(capture('relocation')), /requires opt-in/);
  setConsent(store, { projectId, actorId: 'owner', optedIn: true });
  assert.equal(update(capture('relocation')).state, 'captured');
  assert.equal(update(transition('relocation', 1, 'candidate')).state, 'candidate');
  const good = validation('relocation');
  for (const extra of [
    { verification: { ...good.verification, result: 'failed' } },
    { verification: { ...good.verification, result: 'inconclusive' } },
    { verification: { ...good.verification, subject: 'different-revision' } },
    { evidence: [] }, { evidence: [evidence[0], { ...evidence[1], sha256: '0'.repeat(64) }] },
    { evidence: [evidence[0], { ...evidence[1], path: 'unavailable.mjs' }] },
  ]) assert.throws(() => update(validation('relocation', extra), reviewer), /evidence|Simulation|references/i);
  assert.deepEqual(query('find'), []);
  update(good, reviewer);
  assert.equal(query('show', 'relocation'), null);
  assert.throws(() => update(approval('relocation', { validationSeal: good.verification.subject }), reviewer), /exact validation seal/);
  const approved = approval('relocation');
  update(approved, reviewer);
  assert.throws(() => update(approved, reviewer), /stale revision/);
  assert.deepEqual(retrieveLessons(store, 'ownership').collective, []);
  update(capture('duplicate'));
  assert.throws(() => update(transition('duplicate', 1, 'candidate')), /Duplicate/);
  const engine = new URL('../portability/experience-engine.mjs', import.meta.url).href;
  const fresh = await child(['--input-type=module', '-e', `
    import { manageReplayLearning } from ${JSON.stringify(engine)};
    const [store, projectId] = process.argv.slice(1);
    const options = { projectId, scope: 'task-registry', query: 'ownership' };
    const [match] = manageReplayLearning(store, { ...options, action: 'find' });
    console.log(JSON.stringify({ match, full: manageReplayLearning(store, { ...options, action: 'show', id: match.id }),
      other: manageReplayLearning(store, { ...options, action: 'show', id: match.id, scope: 'unrelated' }) }));
  `, store, projectId]);
  assert.equal(fresh.code, 0, fresh.stderr);
  const { match, full, other } = JSON.parse(fresh.stdout);
  assert.equal(match.id, 'relocation');
  assert.equal(match.instructions, undefined);
  assert.match(full.instructions, /competing writer/);
  assert.equal(other, null);
});

test('operational promotion blocks all reviewer claims, evidence and restored approvals', async () => {
  const operational = (action, fields) => manageLearning(store, { projectId, repoRoot: project,
    action, scope: 'task-registry', query: 'ownership', ...fields });
  const write = (request, actorId = 'lesson-author') => operational('update', { request, actorId });
  write(capture('operational'));
  const candidate = write(transition('operational', 1, 'candidate'));
  const unrelated = [evidence[0], { role: 'regression', path: 'currency.md', commit, sha256: sum(unrelatedText) }];
  for (const { actor, action, fields } of [
    { actor: 'lesson-author', action: 'approved' },
    { actor: 'made-up-reviewer', action: 'approved' },
    { actor: 'claimed-owner', action: 'approved', fields: { confirmedHumanReview: true } },
    { actor: 'lesson-author', action: 'validated', fields: { evidence } },
    { actor: 'claimed-reviewer', action: 'validated', fields: { evidence, regressionPassed: false } },
    { actor: 'claimed-reviewer', action: 'validated', fields: { evidence, finding: 'inconclusive' } },
    { actor: 'claimed-reviewer', action: 'validated', fields: { evidence: unrelated, regressionPassed: true } },
    { actor: 'claimed-reviewer', action: 'validated', fields: { evidence,
      verification: { procedure: 'historical-replay', result: 'simulated', subject: candidate.seal } } },
  ]) {
    assert.throws(() => write(transition('operational', 2, action, fields), actor), /promotion is disabled/);
  }
  const input = path.join(project, 'promotion.json');
  fs.writeFileSync(input, JSON.stringify(transition('operational', 2, 'approved', { reviewBy: deadline })));
  const cliResult = await child([cli, 'learning-update', '--project', project, '--actor', 'claimed-owner', '--input', input]);
  assert.notEqual(cliResult.code, 0);
  assert.match(cliResult.stderr, /promotion is disabled/);
  assert.equal(operational('history', { id: 'operational' }).seal, candidate.seal);
  assert.throws(() => operational('update', { research: true, actorId: 'claimed-reviewer',
    request: { ...validation('relocation'), id: 'operational', research: true } }), /promotion is disabled/);
  // Simulate a backup restore into the operational snapshot. Both genuine replay approval and pre-upgrade
  // records with legacy provenance can be inspected historically but cannot enter active retrieval.
  const archived = query('history', 'relocation');
  const historicBody = { ...archived, id: 'historic' };
  delete historicBody.seal;
  delete historicBody.verification;
  const previous = fs.readFileSync(lessonFile);
  fs.writeFileSync(lessonFile, JSON.stringify([...readLessons(store), archived,
    { ...historicBody, seal: sum(JSON.stringify(historicBody)) }]));
  try {
    assert.equal(operational('history', { id: archived.id }).state, 'approved');
    assert.equal(operational('history', { id: historicBody.id }).state, 'approved');
    assert.deepEqual(operational('find'), []);
    assert.equal(operational('show', { id: archived.id }), null);
    assert.throws(() => write(transition('historic', 4, 'withdrawn'), 'claimed-reviewer'), /promotion is disabled/);
    const found = await child([cli, 'learning-find', '--project', project, '--scope', 'task-registry', '--query', 'ownership']);
    assert.equal(found.code, 0, found.stderr);
    assert.deepEqual(JSON.parse(found.stdout).learning, []);
    const changed = { ...archived, scope: 'changed-after-approval' };
    fs.writeFileSync(lessonFile, JSON.stringify([changed]));
    assert.throws(() => operational('history', { id: archived.id }), /Damaged/);
    assert.equal(operational('show', { id: archived.id, scope: changed.scope }), null);
  } finally { fs.writeFileSync(lessonFile, previous); }
});

test('contradictory guidance requires exact supersession and withdrawal never revives obsolete guidance', () => {
  update(capture('replacement', { instructions: 'Require verified relocation and explicitly release previous ownership.' }));
  update(transition('replacement', 1, 'candidate'));
  update(validation('replacement'), reviewer);
  const approve = approval('replacement');
  assert.throws(() => update(approve, reviewer), /Conflicting guidance/);
  assert.throws(() => update({ ...approve, supersedes: { id: 'relocation', revision: 3 } }, reviewer), /Conflicting guidance/);
  update({ ...approve, supersedes: { id: 'relocation', revision: 4 } }, reviewer);
  assert.equal(query('history', 'relocation').state, 'superseded');
  assert.deepEqual(query('history', 'relocation').evidence, evidence);
  assert.throws(() => update(transition('replacement', 3, 'withdrawn'), reviewer), /stale revision/);
  update(transition('replacement', 4, 'withdrawn'), reviewer);
  assert.deepEqual(query('find'), []);
  const expired = new Date(Date.now() - 86400000);
  update(capture('revalidate'));
  update(transition('revalidate', 1, 'candidate'));
  update(validation('revalidate'), reviewer);
  assert.throws(() => update(approval('revalidate', { reviewBy: expired.toISOString().slice(0, 10) }), reviewer), /UTC review date/);
  update(transition('duplicate', 1, 'rejected'));
  assert.equal(query('history', 'duplicate').state, 'rejected');
});


test('revalidation requires an exact current predecessor and expired guidance stays out of normal retrieval', () => {
  const current = capture('reviewable', { topic: 'current-guidance', scope: 'revalidation' });
  update(current);
  update(transition(current.id, 1, 'candidate'));
  update(validation(current.id), reviewer);
  update(approval(current.id), reviewer);
  const now = new Date(deadline + 'T00:00:00Z');
  const params = { projectHash: hashIdentifier(projectId), scope: current.scope, terms: ['ownership'], now, research: true };
  assert.deepEqual(findLearning(store, params), []);
  assert.equal(query('history', current.id).state, 'approved');
  const successor = { ...current, id: 'revalidated' };
  update(successor);
  assert.throws(() => update(transition(successor.id, 1, 'candidate')), /Duplicate/);
  const supersedes = { id: current.id, revision: 4 };
  update(transition(successor.id, 1, 'candidate', { supersedes }));
  update(validation(successor.id), reviewer);
  update(approval(successor.id, { supersedes }), reviewer);
  assert.equal(query('history', current.id).state, 'superseded');
});

test('concurrent simulation updates serialize revision checks and bind approval to the validation snapshot', async () => {
  const id = 'concurrent-review';
  update(capture(id, { scope: 'concurrent-review' }));
  const nominated = update(transition(id, 1, 'candidate'));
  const validate = validation(id);
  const engine = new URL('../portability/experience-engine.mjs', import.meta.url).href;
  const source = `
    import { manageReplayLearning } from ${JSON.stringify(engine)};
    const [store, projectId, repoRoot, request] = process.argv.slice(1);
    manageReplayLearning(store, { projectId, repoRoot, action: 'update',
      actorId: 'simulation-reviewer', request: JSON.parse(request) });
  `;
  const submit = request => child(['--input-type=module', '-e', source, store, projectId, project, JSON.stringify(request)]);
  const early = transition(id, 3, 'approved', { reviewBy: deadline, validationSeal: nominated.seal });
  const validating = await Promise.all([submit(validate), submit(early), submit(validate)]);
  assert.equal(validating.filter(result => result.code === 0).length, 1);
  for (const result of validating.filter(result => result.code !== 0)) assert.match(result.stderr, /stale revision|exact validation seal|locked/);
  const validated = query('history', id);
  assert.equal(validated.revision, 3);
  assert.equal(validated.verification.subject, nominated.seal);
  const approve = approval(id);
  const approving = await Promise.all([submit(approve), submit(approve)]);
  assert.equal(approving.filter(result => result.code === 0).length, 1);
  for (const result of approving.filter(result => result.code !== 0)) assert.match(result.stderr, /stale revision|locked/);
  assert.deepEqual(query('history', id).history.map(item => item.state),
    ['captured', 'candidate', 'validated', 'approved']);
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
  for (const result of results.filter(result => result.code !== 0)) assert.match(result.stderr, /busy|locked|already exists/);
  const competingFile = path.join(project, 'other-input.json');
  fs.writeFileSync(commandFile, JSON.stringify(capture('worker-one')));
  fs.writeFileSync(competingFile, JSON.stringify(capture('worker-two')));
  const other = [...command.slice(0, -1), competingFile];
  const competing = await Promise.all([child(command), child(other)]);
  assert.ok(competing.some(result => result.code === 0));
  for (const [index, result] of competing.entries()) {
    if (result.code !== 0) {
      assert.match(result.stderr, /busy|locked/);
      const retried = await child(index === 0 ? command : other);
      assert.equal(retried.code, 0, retried.stderr);
    }
  }
  const history = id => manageLearning(store, { projectId, action: 'history', id });
  assert.equal(history('worker-one').revision, 1);
  assert.equal(history('worker-two').revision, 1);
  const before = fs.readFileSync(lessonFile);
  const writer = spawn(process.execPath, ['--input-type=module', '-e', `
    import fs from 'node:fs';
    import { updateLessons } from ${JSON.stringify(lifecycle)};
    updateLessons(${JSON.stringify(store)}, records => {
      records.length = 0;
      fs.writeFileSync(${JSON.stringify(lessonFile + '.pending')}, '[');
      console.log('holding-lock');
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 30000);
      throw new Error('Test did not stop the writer');
    });
  `], { windowsHide: true });
  const exited = new Promise(resolve => writer.once('close', resolve));
  try {
    await new Promise((resolve, reject) => {
      writer.stdout.setEncoding('utf8').once('data', data => data.includes('holding-lock') ? resolve() : reject(Error(data)));
      writer.once('error', reject);
      writer.once('close', () => reject(Error('Writer exited before locking')));
    });
    assert.deepEqual(fs.readFileSync(lessonFile), before);
    const blocked = await child(command);
    assert.notEqual(blocked.code, 0);
    assert.match(blocked.stderr, /locked|busy/i);
    assert.equal(writer.exitCode, null);
    assert.deepEqual(fs.readFileSync(lessonFile), before);
  } finally {
    writer.kill('SIGKILL');
    await exited;
  }
  assert.deepEqual(fs.readFileSync(lessonFile), before);
  assert.equal(history('concurrent').state, 'captured');
  fs.mkdirSync(lessonFile + '.lock');
  try {
    const blocked = await child(command);
    assert.notEqual(blocked.code, 0);
    assert.match(blocked.stderr, /Legacy collective writer lock present/);
    assert.ok(fs.existsSync(lessonFile + '.lock'));
  } finally { fs.rmdirSync(lessonFile + '.lock'); }
  fs.writeFileSync(commandFile, JSON.stringify(capture('resumed-write')));
  const resumed = await child(command);
  assert.equal(resumed.code, 0, resumed.stderr);
  assert.equal(history('resumed-write').state, 'captured');
  const snapshot = fs.readFileSync(lessonFile, 'utf8');
  const corrupted = snapshot.replace('Captured engineering observation', 'untrusted');
  fs.writeFileSync(lessonFile, corrupted);
  assert.throws(() => history('concurrent'), /Damaged/);
  const failed = await child(command);
  assert.notEqual(failed.code, 0);
  assert.match(failed.stderr, /Damaged/);
  assert.equal(fs.readFileSync(lessonFile, 'utf8'), corrupted);
});
