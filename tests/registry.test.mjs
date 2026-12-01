import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { stringify } from 'yaml';

const project = fileURLToPath(new URL('../', import.meta.url));
const repository = 'https://github.com/example/skills';
const notice = Buffer.from('Sample test license with CRLF.\r\n');

function run(cwd, program, args, options) {
  const result = spawnSync(program, args, { cwd, encoding: 'utf8', windowsHide: true, ...options });
  if (result.error) throw result.error;
  return result;
}

function success(result) {
  assert.equal(result.status, 0, result.stderr);
  return result.stdout.trim();
}

const git = (cwd, ...args) => success(run(cwd, 'git', ['-c', 'core.autocrlf=false', ...args]));
const cli = (cwd, ...args) => run(cwd, process.execPath, ['scripts/skills.mjs', ...args]);
const skill = (name, body) => `---\nname: ${name}\ndescription: |\n  Describe ${name}.\n---\n\n${body}\n`;
const provenance = (commit, sourcePath) => ({
  kind: 'vendored', repository, commit, sourcePath, licenses: ['MIT'], licenseFiles: ['LICENSE'],
  dependencies: [], changes: 'Test fixture.', review: 'Test fixture inspected.', validation: 'Test fixture checked.',
});

function mkdir(directory) {
  fs.mkdirSync(directory, { recursive: true });
  return directory;
}

function fixture(t) {
  const temporary = fs.mkdtempSync(path.join(project, '.skill-tests-'));
  t.after(() => fs.rmSync(temporary, { recursive: true, force: true }));
  const root = mkdir(path.join(temporary, 'registry'));
  fs.cpSync(path.join(project, 'scripts'), path.join(root, 'scripts'), { recursive: true });
  mkdir(path.join(root, 'skills'));
  fs.writeFileSync(path.join(root, 'README.md'), '# Test\n<!-- skill-index:start -->\n<!-- skill-index:end -->\n');
  return { temporary, root };
}

function init(cwd) {
  git(cwd, 'init', '-b', 'main');
  git(cwd, 'config', 'user.name', 'Registry test');
  git(cwd, 'config', 'user.email', 'registry-test@example.invalid');
  git(cwd, 'config', 'commit.gpgsign', 'false');
}

function commit(cwd, message) {
  git(cwd, 'add', '--all');
  git(cwd, 'commit', '-m', message);
  return git(cwd, 'rev-parse', 'HEAD');
}

function writeSkill(root, name, body, sourcePath = name) {
  const directory = mkdir(path.join(root, 'skills', name));
  fs.writeFileSync(path.join(directory, 'SKILL.md'), skill(name, body));
  fs.writeFileSync(path.join(directory, 'LICENSE'), notice);
  fs.writeFileSync(path.join(directory, 'UPSTREAM.md'),
    `---\n${stringify(provenance('a'.repeat(40), sourcePath))}---\n`);
  return directory;
}

test('validates metadata and references, and detects duplicate source and content', (t) => {
  const { root } = fixture(t);
  const alpha = writeSkill(root, 'alpha', 'Read [notes](notes.md).');
  assert.match(cli(root, 'validate').stderr, /missing local link target/);
  fs.writeFileSync(path.join(alpha, 'notes.md'), 'Notes.');
  success(cli(root, 'validate'));
  const zeta = writeSkill(root, 'zeta', 'Use this other workflow.', 'alpha');
  assert.match(cli(root, 'validate').stderr, /upstream skill path duplicates alpha/);
  writeSkill(root, 'zeta', 'Read  [notes](notes.md).');
  fs.copyFileSync(path.join(alpha, 'notes.md'), path.join(zeta, 'notes.md'));
  assert.match(cli(root, 'validate').stderr, /skill instructions duplicate alpha/);
});

test('imports reviewed Git blobs in independent worktrees and generates consistent indexes', (t) => {
  const { temporary, root } = fixture(t);
  init(root);
  const base = commit(root, 'Registry base');
  const source = mkdir(path.join(temporary, 'source'));
  init(source);
  git(source, 'remote', 'add', 'origin', repository + '.git');
  for (const name of ['alpha', 'zeta']) {
    const folder = mkdir(path.join(source, name));
    fs.writeFileSync(path.join(folder, 'SKILL.md'), skill(name, `Use the ${name} workflow.`));
  }
  fs.writeFileSync(path.join(source, 'LICENSE'), notice);
  const pin = commit(source, 'Upstream snapshot');
  fs.writeFileSync(path.join(source, 'alpha', 'SKILL.md'), 'Uncommitted edits must not be imported.');
  const worktrees = ['alpha', 'zeta'].map((name) => {
    const worktree = path.join(temporary, name);
    git(root, 'worktree', 'add', '-b', name, worktree, base);
    mkdir(path.join(worktree, 'skills'));
    return { name, worktree };
  });
  for (const { name, worktree } of worktrees) {
    const manifest = path.join(temporary, `${name}.json`);
    fs.writeFileSync(manifest, JSON.stringify({
      name, files: { [`${name}/SKILL.md`]: 'SKILL.md', LICENSE: 'LICENSE' }, upstream: provenance(pin, name),
    }));
    const preview = JSON.parse(success(cli(worktree, 'import', manifest, source)));
    assert.equal(preview.commit, pin);
    assert.equal(fs.existsSync(path.join(worktree, 'skills', name)), false);
    assert.match(cli(worktree, 'import', manifest, source, '--apply', 'invalid').stderr, /fingerprint changed/);
    success(cli(worktree, 'import', manifest, source, '--apply', preview.fingerprint));
    assert.deepEqual(fs.readFileSync(path.join(worktree, 'skills', name, 'LICENSE')), notice);
    success(cli(worktree, 'validate'));
    git(worktree, 'add', '--', `skills/${name}`);
    git(worktree, 'commit', '-m', `Import ${name}`);
    assert.match(cli(worktree, 'import', manifest, source, '--apply', preview.fingerprint).stderr, /already exists/);
  }
  git(root, 'cherry-pick', 'alpha', 'zeta');
  assert.match(cli(root, 'index', '--check').stderr, /stale/);
  success(cli(root, 'index'));
  const indexPath = path.join(root, 'SKILL_INDEX.json');
  const generated = fs.readFileSync(indexPath, 'utf8');
  assert.deepEqual(JSON.parse(generated).skills.map(({ name }) => name), ['alpha', 'zeta']);
  success(cli(root, 'index'));
  assert.equal(fs.readFileSync(indexPath, 'utf8'), generated);
  success(cli(root, 'index', '--check'));
});

test('previews Codex sync, installs once, and preserves existing skills on collision', (t) => {
  const { temporary, root } = fixture(t);
  writeSkill(root, 'alpha', 'Use this workflow.');
  writeSkill(root, 'zeta', 'Use another workflow.');
  const codex = path.join(temporary, 'codex');
  const target = path.join(codex, 'skills');
  const sync = (...args) => run(root, process.execPath, ['scripts/skills.mjs', 'sync', ...args],
    { env: { ...process.env, CODEX_HOME: codex } });
  assert.match(success(sync('alpha')), /Would install/);
  assert.equal(fs.existsSync(target), false);
  assert.match(success(sync('alpha', '--apply')), /Installed:/);
  assert.match(success(sync('alpha', '--apply')), /Already synchronized:/);
  const installed = path.join(target, 'alpha', 'SKILL.md');
  fs.writeFileSync(installed, 'Existing local content.');
  assert.match(sync('--all', '--apply').stderr, /Existing skill differs/);
  assert.equal(fs.readFileSync(installed, 'utf8'), 'Existing local content.');
  assert.equal(fs.existsSync(path.join(target, 'zeta')), false);
});

test('rejects non-regular Git entries and case-colliding destinations before copying', (t) => {
  const { temporary, root } = fixture(t);
  const source = mkdir(path.join(temporary, 'source'));
  init(source);
  git(source, 'remote', 'add', 'origin', repository);
  fs.writeFileSync(path.join(source, 'LICENSE'), notice);
  fs.writeFileSync(path.join(source, 'SKILL.md'), skill('alpha', 'Sample workflow.'));
  git(source, 'add', '--all');
  const object = success(run(source, 'git', ['hash-object', '-w', '--stdin'], { input: 'LICENSE' }));
  git(source, 'update-index', '--add', '--cacheinfo', `120000,${object},link`);
  git(source, 'commit', '-m', 'Upstream snapshot with symlink object');
  const pin = git(source, 'rev-parse', 'HEAD');
  const manifest = path.join(temporary, 'import.json');
  const writeManifest = (selection) => fs.writeFileSync(manifest, JSON.stringify({
    name: 'alpha', files: { 'SKILL.md': 'SKILL.md', LICENSE: 'LICENSE', ...selection }, upstream: provenance(pin, '.'),
  }));
  writeManifest({ link: 'notes' });
  assert.match(cli(root, 'import', manifest, source).stderr, /Expected a regular Git blob/);
  writeManifest({ LICENSE: 'LICENSE', 'SKILL.md': 'skill.md' });
  assert.match(cli(root, 'import', manifest, source).stderr, /Select SKILL.md/);
  writeManifest({ LICENSE: 'LICENSE', 'SKILL.md': 'SKILL.md', link: '../unsafe' });
  assert.match(cli(root, 'import', manifest, source).stderr, /Unsafe or nonportable relative path/);
  fs.writeFileSync(manifest, JSON.stringify({
    name: 'alpha', files: { 'SKILL.md': 'skill.md', LICENSE: 'LICENSE' }, upstream: provenance(pin, '.'),
    instructions: skill('alpha', 'New local instructions.'),
  }));
  assert.match(cli(root, 'import', manifest, source).stderr, /Destination collision/);
  assert.deepEqual(fs.readdirSync(path.join(root, 'skills')), []);
});
