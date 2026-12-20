import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { stringify } from 'yaml';
import { discover, readIndex } from '../scripts/discover.mjs';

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

test('reviewed upstream references retain provenance while using inert local basenames', () => {
  const index = readIndex(project);
  const references = [
    ['paperclip-runtime-reference', 'reference', ['dependencies/package.json', 'dependencies/pnpm-lock.yaml', 'dependencies/pnpm-workspace.yaml']],
    ['create-agent-adapter', 'reference', ['references/upstream/package.json', 'references/upstream/pnpm-workspace.yaml']],
    ['paperclip-evals', 'reference', ['references/upstream/package.json']],
    ['ollama-local', 'manual', ['go.mod', 'go.sum', 'version/version.go']],
  ];
  const recordedHash = (file) => createHash('sha256')
    .update(fs.readFileSync(file, 'utf8').replaceAll('\r\n', '\n')).digest('hex');
  for (const [name, activation, previousPaths] of references) {
    const entry = index.find((skill) => skill.name === name);
    const folder = path.join(project, 'skills', name);
    assert.equal(entry.activation, activation);
    assert.equal(entry.upstream.commit, activation === 'manual'
      ? '07798c63ed74a0ec8bfec0d825b01df8350f9bdc' : '6678554a5acc0ff9a0c4b412acbab1c5586afec5');
    assert.ok(entry.upstream.licenses.includes('MIT'));
    assert.ok(entry.upstream.licenseFiles.length);
    for (const license of entry.upstream.licenseFiles) {
      assert.ok(fs.statSync(path.join(folder, license)).isFile());
    }
    for (const previous of previousPaths) {
      const local = `${previous}.reference.txt`;
      assert.equal(fs.existsSync(path.join(folder, previous)), false);
      const resource = entry.resources.find(({ path }) => path === local);
      assert.equal(resource.type, previous.endsWith('.go') ? 'asset' : 'dependency');
      assert.equal(resource.source.sourcePath, previous.replace(/^(dependencies|references\/upstream)\//, ''));
      assert.equal(resource.source.mode, '100644');
      assert.equal(recordedHash(path.join(folder, local)), resource.source.sha256);
      assert.ok(!entry.entryPoints.includes(previous));
      assert.ok(entry.resources.every(({ requires }) => !requires.includes(previous)));
    }
    if (name === 'paperclip-runtime-reference') {
      const workflows = entry.resources.filter(({ source }) => source?.sourcePath.startsWith('.github/workflows/'));
      assert.equal(workflows.length, 5);
      for (const workflow of workflows) {
        assert.equal(workflow.path, `workflows/${path.basename(workflow.source.sourcePath)}`);
        assert.equal(recordedHash(path.join(folder, workflow.path)), workflow.source.sha256);
      }
    }
  }
});

test('native Ollama sync copies the renamed references and preserves an older installed copy', (t) => {
  const target = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), 'ollama-reference-sync-'));
  t.after(() => fs.rmSync(target, { recursive: true, force: true }));
  const sync = () => run(project, process.execPath,
    ['scripts/skills.mjs', 'sync', 'ollama-local', '--target', target, '--apply']);
  assert.match(success(sync()), /Installed:/);
  assert.match(success(sync()), /Already synchronized:/);
  const installed = path.join(target, 'ollama-local');
  const references = ['go.mod', 'go.sum', 'version/version.go'];
  const bytes = references.map((old) => {
    const renamed = `${old}.reference.txt`;
    const original = fs.readFileSync(path.join(project, 'skills/ollama-local', renamed));
    assert.deepEqual(fs.readFileSync(path.join(installed, renamed)), original);
    assert.equal(fs.existsSync(path.join(installed, old)), false);
    fs.renameSync(path.join(installed, renamed), path.join(installed, old));
    return original;
  });
  const existing = sync();
  assert.notEqual(existing.status, 0);
  assert.match(existing.stderr, /Existing skill differs/);
  for (const [position, old] of references.entries()) {
    assert.deepEqual(fs.readFileSync(path.join(installed, old)), bytes[position]);
    assert.equal(fs.existsSync(path.join(installed, `${old}.reference.txt`)), false);
  }
});

test('catalog ranking preserves entry-point priority and applies terms per resource', () => {
  const item = (path, description = '', type = 'workflow') => ({ path, description, type, capabilities: [] });
  const skill = (name, resources) => ({
    name, resources, kind: 'skill', description: 'Audit checklist', compatibility: ['Codex'],
    capabilities: ['planning'], dependencies: [], entryPoints: ['z-entry.md'], verification: { status: 'tested' },
  });
  const skills = [
    skill('zulu', [item('z-entry.md'), item('a-guide.md', 'beta'), item('x-alpha.md'), item('a-tool.mjs', '', 'script')]),
    skill('alpha', [item('z-entry.md'), item('a-guide.md', 'beta')]),
  ];
  const paths = hit => hit.resources.map(resource => resource.path);
  const filter = discover(skills, { positionals: [], values: { compatibility: 'CODEX', type: 'workflow' } });
  assert.deepEqual(filter.map(hit => hit.name), ['alpha', 'zulu']);
  assert.deepEqual(paths(filter[1]), ['skills/zulu/z-entry.md', 'skills/zulu/a-guide.md', 'skills/zulu/x-alpha.md']);

  const strict = discover(skills, { positionals: ['ＡＬＰＨＡ', 'beta'], values: { type: 'workflow' } });
  assert.deepEqual(strict.map(hit => hit.name), ['alpha']);
  assert.deepEqual(paths(strict[0]), ['skills/alpha/a-guide.md']);
  const partial = discover(skills, { positionals: ['alpha', 'beta'], values: { type: 'workflow', any: true } });
  assert.deepEqual(partial.map(hit => hit.name), ['alpha', 'zulu']);
  assert.deepEqual(paths(partial[0]), ['skills/alpha/a-guide.md', 'skills/alpha/z-entry.md']);
  assert.deepEqual(paths(partial[1]), ['skills/zulu/a-guide.md', 'skills/zulu/x-alpha.md']);
});

test('catalog discovery reports missing, malformed and unsupported index envelopes', (t) => {
  const { root } = fixture(t);
  const index = path.join(root, 'SKILL_INDEX.json');
  for (const [body, problem] of [
    [null, 'is missing'],
    ['{ PRIVATE_FIXTURE', 'contains invalid JSON'],
    ['null', 'requires schema version 2'],
    ['{"version":1,"skills":[]}', 'requires schema version 2'],
  ]) {
    if (body !== null) fs.writeFileSync(index, body);
    const result = cli(root, 'discover', 'planning');
    assert.equal(result.status, 1, result.stderr);
    assert.ok(result.stderr.includes('SKILL_INDEX.json ' + problem), result.stderr);
    assert.ok(result.stderr.includes('npm run index:generate'), result.stderr);
    assert.doesNotMatch(result.stderr, /PRIVATE_FIXTURE/);
  }
});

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
  mkdir(path.join(root, 'docs'));
  fs.writeFileSync(path.join(root, 'docs', 'catalog.md'), '# Catalog\n<!-- skill-index:start -->\n<!-- skill-index:end -->\n');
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
  fs.writeFileSync(path.join(source, 'guide.md'), 'Additional documentation.');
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
  writeManifest({ 'guide.md': 'license' });
  assert.match(cli(root, 'import', manifest, source).stderr, /Destination collision/);
  assert.deepEqual(fs.readdirSync(path.join(root, 'skills')), []);
});

test('imports literal cross-directory Git resources as inert files with exact provenance', (t) => {
  const { temporary, root } = fixture(t);
  const source = mkdir(path.join(temporary, 'source'));
  init(source);
  git(source, 'remote', 'add', 'origin', repository);
  const native = '.agents/skills/alpha';
  const workflow = '.github/workflows/build.yml';
  const shared = 'shared/helper.js';
  const guide = 'docs/public-guide.md';
  const resources = {
    [`${native}/SKILL.md`]: skill('alpha', 'Read the [guide](../../../docs/public-guide.md) first.'),
    [`${native}/AGENTS.md`]: 'Example agent configuration.',
    [workflow]: 'name: Example\n',
    [shared]: 'throw new Error("Registry commands must not run this file");\n',
    [guide]: 'Useful public guide.\n',
    'templates/[id].txt': 'Template\n',
    'examples/optional.md': 'Optional material',
    LICENSE: notice,
  };
  for (const [filename, contents] of Object.entries(resources)) {
    mkdir(path.dirname(path.join(source, filename)));
    fs.writeFileSync(path.join(source, filename), contents);
  }
  const pin = commit(source, 'Cross-directory snapshot');
  const manifest = path.join(temporary, 'import.json');
  const data = {
    name: 'alpha',
    files: { [`${native}/SKILL.md`]: 'SKILL.md', [`${native}/AGENTS.md`]: 'references/agent-layout.md',
      [workflow]: 'workflows/build.yml', [shared]: 'scripts/helper.js', [guide]: 'references/public-guide.md',
      'templates/[id].txt': 'templates/[id].txt', LICENSE: 'LICENSE' },
    upstream: { ...provenance(pin, native), dependencies: ['Node.js'],
      catalog: { capabilities: ['agent deployment'], compatibility: ['Codex'], verification: 'static',
        entryPoints: ['SKILL.md', 'workflows/build.yml'],
        resources: { 'workflows/build.yml': { capabilities: ['package artifacts'], requires: ['scripts/helper.js'], licenses: ['MIT'] } },
        omittedResources: [{ sourcePath: 'examples/optional.md', reason: 'Outside the documented deployment workflow.' }] } },
  };
  const writeManifest = () => fs.writeFileSync(manifest, JSON.stringify(data));
  for (const invalid of ['.github/workflows/build.yml', '.agent/config.md', 'references/AGENTS.md', 'references/SKILL.md', '../elsewhere.yml']) {
    data.files[workflow] = invalid;
    writeManifest();
    assert.match(cli(root, 'import', manifest, source).stderr, /Unsafe or nonportable relative path/);
  }
  data.files[workflow] = 'workflows/build.yml';
  data.files['../shared/helper.js'] = 'other.js';
  writeManifest();
  assert.match(cli(root, 'import', manifest, source).stderr, /Unsafe upstream Git path/);
  delete data.files['../shared/helper.js'];
  writeManifest();
  const preview = JSON.parse(success(cli(root, 'import', manifest, source)));
  success(cli(root, 'import', manifest, source, '--apply', preview.fingerprint));
  const entryRoot = path.join(root, 'skills', 'alpha');
  assert.equal(fs.existsSync(path.join(root, '.github')), false);
  assert.equal(fs.existsSync(path.join(entryRoot, '.agents')), false);
  assert.equal(fs.readFileSync(path.join(entryRoot, 'workflows', 'build.yml'), 'utf8'), resources[workflow]);
  assert.deepEqual(fs.readFileSync(path.join(entryRoot, 'LICENSE')), notice);
  success(cli(root, 'index'));
  const index = JSON.parse(fs.readFileSync(path.join(root, 'SKILL_INDEX.json'), 'utf8'));
  const [entry] = index.skills;
  assert.equal(index.version, 2);
  assert.equal(entry.upstream.sourcePath, native);
  assert.equal(entry.upstream.commit, pin);
  assert.deepEqual(entry.capabilities, ['agent deployment']);
  assert.deepEqual(entry.entryPoints, ['SKILL.md', 'workflows/build.yml']);
  assert.deepEqual(entry.dependencies, ['Node.js']);
  assert.deepEqual(entry.compatibility, ['Codex']);
  assert.equal(entry.verification.status, 'static');
  assert.equal(entry.verification.registry, 'passed');
  assert.deepEqual(entry.omittedResources, data.upstream.catalog.omittedResources);
  assert.equal(entry.omissionsRecorded, true);
  assert.ok(entry.resourceTypes.includes('template'));
  const workflowResource = entry.resources.find((file) => file.type === 'workflow');
  const workflowPlan = preview.files.find((file) => file.filename === workflow);
  assert.deepEqual(workflowResource.source, { sourcePath: workflow, mode: '100644', sha256: workflowPlan.sha256 });
  assert.deepEqual(workflowResource.requires, ['scripts/helper.js']);
  assert.deepEqual(workflowResource.licenses, ['MIT']);
  // Discovery depends only on the generated metadata and does not open library bodies.
  fs.unlinkSync(path.join(entryRoot, 'workflows', 'build.yml'));
  const found = JSON.parse(success(cli(root, 'discover', 'package', 'artifacts', '--type', 'workflow', '--compatibility', 'codex')));
  assert.deepEqual(found[0].resources.map(({ path: file }) => file), ['skills/alpha/workflows/build.yml']);
  assert.equal(JSON.parse(success(cli(root, 'inspect', 'alpha'))).upstream.commit, pin);
  assert.deepEqual(JSON.parse(success(cli(root, 'discover', 'package', 'artifacts', '--type', 'script'))), []);
});

test('supports non-native catalog entries and syncs only native skills', (t) => {
  const { temporary, root } = fixture(t);
  writeSkill(root, 'native-skill', 'Existing native skill.');
  const source = mkdir(path.join(temporary, 'source'));
  init(source);
  git(source, 'remote', 'add', 'origin', repository);
  const kinds = ['tool', 'knowledge', 'workflow', 'example', 'project'];
  for (const kind of kinds) fs.writeFileSync(path.join(source, `${kind}.md`), `Documentation for the ${kind} fixture.\n`);
  fs.writeFileSync(path.join(source, 'package.json'), '{"name":"demo-tool","bin":"cli.js"}\n');
  fs.writeFileSync(path.join(source, 'cli.js'), 'throw new Error("The registry must not run this tool");\n');
  fs.writeFileSync(path.join(source, 'LICENSE'), notice);
  const pin = commit(source, 'Non-native entries');
  const manifest = path.join(temporary, 'import.json');
  for (const kind of kinds) {
    const file = `${kind}.md`;
    const toolFiles = kind === 'tool' ? { 'package.json': 'package.json', 'cli.js': 'cli.js' } : {};
    fs.writeFileSync(manifest, JSON.stringify({
      name: `demo-${kind}`, files: { [file]: 'README.md', LICENSE: 'LICENSE', ...toolFiles },
      upstream: { ...provenance(pin, file), catalog: { kind, description: `Standalone ${kind} package.`, entryPoints: ['README.md'] } },
    }));
    const preview = JSON.parse(success(cli(root, 'import', manifest, source)));
    success(cli(root, 'import', manifest, source, '--apply', preview.fingerprint));
  }
  success(cli(root, 'index'));
  const tools = JSON.parse(success(cli(root, 'discover', '--kind', 'tool', '--limit', '1')));
  assert.deepEqual(tools.map(({ name }) => name), ['demo-tool']);
  const tool = JSON.parse(success(cli(root, 'inspect', 'demo-tool')));
  assert.ok(tool.resourceTypes.includes('script') && tool.resourceTypes.includes('dependency'));
  assert.match(fs.readFileSync(path.join(root, 'docs', 'catalog.md'), 'utf8'), /\/blob\/[^/]+\/tool\.md/);
  const legacy = JSON.parse(success(cli(root, 'inspect', 'native-skill')));
  assert.equal(legacy.path, 'skills/native-skill/SKILL.md');
  assert.equal(legacy.verification.status, 'unverified');
  assert.equal(legacy.omissionsRecorded, false);
  const target = path.join(temporary, 'codex-skills');
  success(cli(root, 'sync', '--all', '--target', target, '--apply'));
  assert.deepEqual(fs.readdirSync(target), ['native-skill']);
  assert.match(cli(root, 'sync', 'demo-tool', '--target', target).stderr, /Unknown native skill/);
});

test('reference-only native skills remain discoverable but cannot be synchronized', (t) => {
  const { temporary, root } = fixture(t);
  writeSkill(root, 'active-skill', 'Local guidance for active work.');
  writeSkill(root, 'archived-skill', 'Example historical guidance for review.');
  const policy = path.join(root, 'catalog-activation.json');
  fs.writeFileSync(policy, JSON.stringify({ 'archived-skill': 'Unreviewed executable resources.' }));
  success(cli(root, 'index'));
  const hit = JSON.parse(success(cli(root, 'discover', 'archived')))[0];
  assert.equal(hit.activation, 'reference');
  const entry = JSON.parse(success(cli(root, 'inspect', 'archived-skill')));
  assert.equal(entry.activationReason, 'Unreviewed executable resources.');
  const target = path.join(temporary, 'approved-sync-target');
  assert.match(cli(root, 'sync', 'archived-skill', '--target', target, '--apply').stderr, /Reference-only skill/);
  success(cli(root, 'sync', '--all', '--target', target, '--apply'));
  assert.deepEqual(fs.readdirSync(target), ['active-skill']);
  fs.writeFileSync(policy, JSON.stringify({ 'misspelled-skill': 'Must fail closed.' }));
  assert.match(cli(root, 'validate').stderr, /refers to an absent entry/);
});
