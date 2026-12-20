import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createPlan, preview, install, rollback, verifyPack, updatePack, recoverUpdate } from '../scripts/portability.mjs';
import { readIndex, discover } from '../scripts/discover.mjs';
import { digest } from '../scripts/registry.mjs';
import { cluster } from '../scripts/phase005-cluster.mjs';
import { authorizeIntent, judgeEvidence } from '../portability/contracts.mjs';
import { documentIndex, pointerDelta, sceneEvidence, reviewTimeline, captureEvidence, chapterAt } from '../skills/portable-workflow-fixtures/fixtures.mjs';
import { linkDirectory } from './support/directory-link.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const index = readIndex(root);
const profiles = ['codex', 'claude-code', 'cursor', 'gemini', 'antigravity', 'local-llm'];
const stage = (t) => {
  const directory = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), 'portable-test-'));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  return directory;
};
const plan = (profile = 'local-llm') => createPlan(root, index, { profile, id: 'fixture', selections: ['portable-agent-contract'] });

test('all reviewed reference files are excluded from passive payloads', (t) => {
  const target = stage(t);
  const selections = [
    'paperclip-runtime-reference:dependencies/package.json.reference.txt',
    'paperclip-runtime-reference:dependencies/pnpm-lock.yaml.reference.txt',
    'paperclip-runtime-reference:dependencies/pnpm-workspace.yaml.reference.txt',
    'create-agent-adapter:references/upstream/package.json.reference.txt',
    'create-agent-adapter:references/upstream/pnpm-workspace.yaml.reference.txt',
    'paperclip-evals:references/upstream/package.json.reference.txt',
    'ollama-local:go.mod.reference.txt',
    'ollama-local:go.sum.reference.txt',
    'ollama-local:version/version.go.reference.txt',
  ];
  const candidate = createPlan(root, index, { profile: 'local-llm', id: 'reference-only', selections });
  assert.deepEqual(candidate.manifest.blocked, selections.map((selection) =>
    `${selection.replace(':', '/')} (${selection.endsWith('.go.reference.txt') ? 'asset' : 'dependency'})`).sort());
  assert.ok(candidate.manifest.files.length > 0);
  assert.ok(candidate.manifest.files.every(({ type }) => type === 'license'));
  assert.throws(() => install(candidate, target, candidate.sha256), /unsupported for passive installation/);
  assert.deepEqual(fs.readdirSync(target), []);
});

function writeReceipt(packs, record) {
  const receipt = path.join(packs, '.update-fixture.json');
  fs.writeFileSync(receipt, JSON.stringify({ ...record, sha256: digest(JSON.stringify(record)) }, null, 2) + '\n');
}

function snapshot(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).map((entry) => {
    const location = path.join(directory, entry.name);
    if (entry.isSymbolicLink()) return [entry.name, 'link', fs.readlinkSync(location)];
    if (entry.isDirectory()) return [entry.name, 'directory', snapshot(location)];
    return [entry.name, 'file', fs.readFileSync(location)];
  }).sort(([left], [right]) => left.localeCompare(right));
}

function interruptedUpdate(t, phase, activePack) {
  const target = stage(t);
  const initial = plan();
  const candidate = createPlan(root, index, { profile: 'local-llm', id: 'fixture', selections: ['portable-evaluation-evidence'] });
  install(initial, target, initial.sha256);
  const { destination, archived } = updatePack(candidate, target, initial.sha256, candidate.sha256);
  const packs = path.dirname(destination);
  const archive = path.dirname(archived);
  const stageName = `.update-stage-fixture-${candidate.sha256.slice(0, 16)}`;
  const staging = path.join(packs, stageName);
  if (activePack === 'staged') fs.renameSync(destination, staging);
  if (activePack === 'modified') fs.appendFileSync(path.join(destination, candidate.manifest.files[0].path), 'local edit');
  writeReceipt(packs, {
    version: 1, profile: 'local-llm', id: 'fixture',
    previousSha256: initial.sha256, candidateSha256: candidate.sha256,
    stage: stageName, archive: path.basename(archive), phase,
  });
  fs.writeFileSync(path.join(target, 'unmanaged.txt'), 'workspace notes');
  fs.writeFileSync(path.join(packs, 'unmanaged.txt'), 'profile notes');
  return { target, initial, candidate, packs, destination, archive, archived, staging };
}

test('selective discovery opens only the chosen entry, preserving dependency order through a plan', () => {
  const found = discover(index, { positionals: ['exact', 'approval'], values: { kind: 'knowledge' } });
  assert(found.some(({ name }) => name === 'portable-agent-contract'));
  assert.deepEqual(plan().manifest.files.map(({ sourceFile }) => sourceFile), ['portable-agent-contract/contract.md', 'portable-agent-contract/decisions.md']);
  const selections = ['portable-agent-contract', 'portable-evaluation-evidence'];
  const combined = (selection) => createPlan(root, index, { profile: 'local-llm', id: 'fixture', selections: selection });
  assert.equal(combined(selections).sha256, combined([...selections].reverse()).sha256);
  assert.throws(() => createPlan(root, index, { profile: 'unknown', id: 'fixture', selections: ['portable-agent-contract'] }), /Unsupported profile/);
});

test('all profiles preview, install, update and roll back passive packs without changing unmanaged files', (t) => {
  const target = stage(t);
  for (const profile of profiles) assert.equal(preview(plan(profile), target).conflict, false);
  assert.deepEqual(fs.readdirSync(target), []);
  const adjacent = path.join(target, 'unmanaged-adjacent.txt');
  fs.writeFileSync(adjacent, 'preserve adjacent user file');
  for (const profile of profiles) {
    const initial = createPlan(root, index, { profile, id: 'fixture', selections: ['portable-agent-contract'] });
    const candidate = createPlan(root, index, { profile, id: 'fixture', selections: ['portable-evaluation-evidence'] });
    assert.equal(preview(initial, target).conflict, false);
    assert.equal(initial.manifest.delivery, 'passive');
    const profileRoot = path.join(target, '.agent-portability', profile);
    fs.mkdirSync(profileRoot, { recursive: true });
    const adjacentPackFile = path.join(profileRoot, 'unmanaged-notes.txt');
    fs.writeFileSync(adjacentPackFile, 'preserve adjacent managed-directory file');
    assert.throws(() => install(initial, target, 'bad'), /exact preview/);
    const installed = install(initial, target, initial.sha256);
    assert.equal(verifyPack(target, profile, 'fixture', initial.sha256).status, 'verified');
    assert.throws(() => verifyPack(target, profile, 'fixture', '0'.repeat(64)), /differs/);
    assert.throws(() => install(initial, target, initial.sha256), /conflicts/);
    assert.throws(() => updatePack(candidate, target, '0'.repeat(64), candidate.sha256), /exact installed/);
    const updated = updatePack(candidate, target, initial.sha256, candidate.sha256);
    assert.equal(updated.status, 'updated');
    assert.equal(updated.previousSha256, initial.sha256);
    assert.equal(verifyPack(target, profile, 'fixture', candidate.sha256).status, 'verified');
    const result = rollback(target, profile, 'fixture', candidate.sha256);
    assert.equal(fs.existsSync(installed.destination), false);
    assert.equal(fs.existsSync(path.join(result.archived, 'INSTALL.json')), true);
    assert.equal(fs.readFileSync(adjacentPackFile, 'utf8'), 'preserve adjacent managed-directory file');
    assert.equal(fs.readFileSync(adjacent, 'utf8'), 'preserve adjacent user file');
  }
});

test('failed update removes temporary directories and keeps the original installation', (t) => {
  const target = stage(t);
  const initial = plan();
  const candidate = createPlan(root, index, { profile: 'local-llm', id: 'fixture', selections: ['portable-evaluation-evidence'] });
  install(initial, target, initial.sha256);
  const originalWrite = fs.writeFileSync;
  t.mock.method(fs, 'writeFileSync', (...args) => {
    if (String(args[0]).includes('.update-stage-') && path.basename(args[0]) === 'INSTALL.json') {
      throw new Error('injected stage failure');
    }
    return originalWrite(...args);
  });
  assert.throws(() => updatePack(candidate, target, initial.sha256, candidate.sha256), /injected stage failure/);
  assert.equal(verifyPack(target, 'local-llm', 'fixture', initial.sha256).status, 'verified');
  const profileRoot = path.join(target, '.agent-portability', 'local-llm');
  assert.deepEqual(fs.readdirSync(profileRoot), ['fixture']);
});

test('archive and final rename faults restore the prior verified pack', (t) => {
  for (const stageFault of ['archive', 'rename']) {
    const target = stage(t);
    const initial = plan();
    const candidate = createPlan(root, index, { profile: 'local-llm', id: 'fixture', selections: ['portable-evaluation-evidence'] });
    const { destination } = install(initial, target, initial.sha256);
    const packs = path.dirname(destination);
    const originalRename = fs.renameSync;
    t.mock.method(fs, 'renameSync', (...args) => {
      if (stageFault === 'archive' && args[0] === destination &&
        String(args[1]).includes('.rollback-update-')) throw new Error('injected archive fault');
      if (stageFault === 'rename' && String(args[0]).includes('.update-stage-') &&
        String(args[1]).endsWith(path.sep + 'fixture')) throw new Error('injected final rename fault');
      return originalRename(...args);
    });
    assert.throws(() => updatePack(candidate, target, initial.sha256, candidate.sha256),
      stageFault === 'archive' ? /injected archive fault/ : /injected final rename fault/);
    assert.equal(verifyPack(target, 'local-llm', 'fixture', initial.sha256).status, 'verified');
    assert.deepEqual(fs.readdirSync(packs).filter((name) =>
      name.startsWith('.update-') || name.startsWith('.rollback-update-')), []);
  }
});

test('process-style interrupted states recover or refuse ambiguously', (t) => {
  const interruptedBeforeRename = stage(t);
  const initial = plan();
  const candidate = createPlan(root, index, { profile: 'local-llm', id: 'fixture', selections: ['portable-evaluation-evidence'] });
  install(initial, interruptedBeforeRename, initial.sha256);
  const packs = path.join(interruptedBeforeRename, '.agent-portability', 'local-llm');
  const stageName = `.update-stage-fixture-${candidate.sha256.slice(0, 16)}`;
  const archiveName = `.rollback-update-fixture-${candidate.sha256.slice(0, 16)}`;
  const stagePath = path.join(packs, stageName);
  const archivePath = path.join(packs, archiveName);
  const destination = path.join(packs, 'fixture');
  fs.mkdirSync(stagePath);
  fs.mkdirSync(archivePath);
  fs.renameSync(destination, path.join(archivePath, 'fixture'));
  writeReceipt(packs, {
    version: 1, profile: 'local-llm', id: 'fixture',
    previousSha256: initial.sha256, candidateSha256: candidate.sha256,
    stage: stageName, archive: archiveName, phase: 'archived',
  });
  assert.equal(recoverUpdate(interruptedBeforeRename, 'local-llm', 'fixture').status, 'recovered-restored');
  assert.equal(verifyPack(interruptedBeforeRename, 'local-llm', 'fixture', initial.sha256).status, 'verified');

  const interruptedAfterRename = stage(t);
  install(initial, interruptedAfterRename, initial.sha256);
  const newPacks = path.join(interruptedAfterRename, '.agent-portability', 'local-llm');
  const newStage = path.join(newPacks, stageName);
  const newArchive = path.join(newPacks, archiveName);
  const newDestination = path.join(newPacks, 'fixture');
  fs.mkdirSync(newStage);
  for (const { bytes, meta } of candidate.payload.values()) {
    const file = path.join(newStage, meta.path);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, bytes);
  }
  fs.writeFileSync(path.join(newStage, 'INSTALL.json'),
    JSON.stringify({ manifest: candidate.manifest, sha256: candidate.sha256 }, null, 2));
  fs.mkdirSync(newArchive);
  fs.renameSync(newDestination, path.join(newArchive, 'fixture'));
  fs.renameSync(newStage, newDestination);
  writeReceipt(newPacks, {
    version: 1, profile: 'local-llm', id: 'fixture',
    previousSha256: initial.sha256, candidateSha256: candidate.sha256,
    stage: stageName, archive: archiveName, phase: 'archived',
  });
  assert.equal(recoverUpdate(interruptedAfterRename, 'local-llm', 'fixture').status, 'recovered-committed');
  assert.equal(verifyPack(interruptedAfterRename, 'local-llm', 'fixture', candidate.sha256).status, 'verified');
  const committed = snapshot(interruptedAfterRename);
  assert.equal(recoverUpdate(interruptedAfterRename, 'local-llm', 'fixture').status, 'no-recovery-needed');
  assert.deepEqual(snapshot(interruptedAfterRename), committed);

  const tamperedTarget = stage(t);
  install(initial, tamperedTarget, initial.sha256);
  const tamperedPacks = path.join(tamperedTarget, '.agent-portability', 'local-llm');
  fs.writeFileSync(path.join(tamperedPacks, '.update-fixture.json'),
    JSON.stringify({ version: 1, profile: 'local-llm', id: 'fixture',
      previousSha256: '0'.repeat(64), candidateSha256: candidate.sha256,
      stage: stageName, archive: archiveName, phase: 'archived', sha256: '0'.repeat(64) }));
  assert.throws(() => recoverUpdate(tamperedTarget, 'local-llm', 'fixture'), /Tampered update receipt/);
});

test('interrupted recovery verifies the archive and leaves invalid transactions intact on retry', async (t) => {
  const cases = [
    ['modified resource in prepared archive', 'prepared', 'staged', ({ archived, initial }) => {
      fs.appendFileSync(path.join(archived, initial.manifest.files[0].path), 'archive edit');
    }, /Pack resource changed/],
    ['missing resource in archived pack', 'archived', 'staged', ({ archived, initial }) => {
      fs.unlinkSync(path.join(archived, initial.manifest.files[0].path));
    }, /added or missing/],
    ['missing installation manifest', 'archived', 'modified', ({ archived }) => {
      fs.unlinkSync(path.join(archived, 'INSTALL.json'));
    }, /ENOENT/],
    ['self-consistent manifest with the wrong hash', 'archived', 'modified', ({ archived }) => {
      const manifestPath = path.join(archived, 'INSTALL.json');
      const { manifest } = JSON.parse(fs.readFileSync(manifestPath));
      manifest.requested.push('different-selection');
      fs.writeFileSync(manifestPath, JSON.stringify({ manifest, sha256: digest(JSON.stringify(manifest)) }));
    }, /pack hash differs/],
    ['extra file inside the archived pack', 'archived', 'modified', ({ archived }) => {
      fs.writeFileSync(path.join(archived, 'unmanaged.txt'), 'archive notes');
    }, /added or missing/],
    ['extra file beside the archived pack', 'archived', 'modified', ({ archive }) => {
      fs.writeFileSync(path.join(archive, 'unmanaged.txt'), 'archive notes');
    }, /Unexpected contents in update archive/],
    ['linked archive directory', 'archived', 'modified', ({ archive, target }) => {
      const other = path.join(target, 'linked-target');
      fs.renameSync(archive, other);
      linkDirectory(other, archive);
    }, /real directory/],
    ['linked resource directory', 'archived', 'modified', ({ archived, target }) => {
      const directory = path.join(archived, 'resources');
      const other = path.join(target, 'linked-target');
      fs.renameSync(directory, other);
      linkDirectory(other, directory);
    }, /Unexpected link in pack/],
    ['hard-linked resource', 'archived', 'modified', ({ archived, initial, target }) => {
      const file = path.join(archived, initial.manifest.files[0].path);
      const other = path.join(target, 'linked-file.txt');
      fs.renameSync(file, other);
      fs.linkSync(other, file);
    }, /Unexpected hard link in pack/],
    ['missing archive directory', 'archived', 'modified', ({ archive, target }) => {
      fs.renameSync(archive, path.join(target, 'moved-archive'));
    }, /archive is missing/],
    ['empty archive directory with the candidate active', 'prepared', 'active', ({ archive, archived, target }) => {
      fs.renameSync(archived, path.join(target, 'moved-pack'));
      assert.deepEqual(fs.readdirSync(archive), []);
    }, /pack hash differs/],
    ['modified archive with a committed candidate', 'committed', 'active', ({ archived, initial }) => {
      fs.appendFileSync(path.join(archived, initial.manifest.files[0].path), 'archive edit');
    }, /Pack resource changed/],
  ];
  for (const [name, phase, activePack, tamper, error] of cases) {
    await t.test(name, (t) => {
      const fixture = interruptedUpdate(t, phase, activePack);
      tamper(fixture);
      const before = snapshot(fixture.target);
      for (let attempt = 0; attempt < 2; attempt++) {
        assert.throws(() => recoverUpdate(fixture.target, 'local-llm', 'fixture'), error);
        assert.deepEqual(snapshot(fixture.target), before);
      }
    });
  }
});

test('verified archives restore the previous pack and a second recovery is a no-op', async (t) => {
  for (const [phase, activePack] of [['prepared', 'staged'], ['archived', 'staged'], ['archived', 'modified']]) {
    await t.test(`${phase} with ${activePack} candidate`, (t) => {
      const { target, initial, packs, archive, staging } = interruptedUpdate(t, phase, activePack);
      assert.deepEqual(recoverUpdate(target, 'local-llm', 'fixture'),
        { status: 'recovered-restored', profile: 'local-llm', id: 'fixture', sha256: initial.sha256 });
      assert.equal(verifyPack(target, 'local-llm', 'fixture', initial.sha256).status, 'verified');
      for (const removed of [archive, staging, path.join(packs, '.update-fixture.json')]) {
        assert.equal(fs.existsSync(removed), false);
      }
      assert.equal(fs.readFileSync(path.join(target, 'unmanaged.txt'), 'utf8'), 'workspace notes');
      assert.equal(fs.readFileSync(path.join(packs, 'unmanaged.txt'), 'utf8'), 'profile notes');
      const restored = snapshot(target);
      assert.equal(recoverUpdate(target, 'local-llm', 'fixture').status, 'no-recovery-needed');
      assert.deepEqual(snapshot(target), restored);
    });
  }
});

test('automatic update recovery preserves the receipt, staging and archive when verification fails', (t) => {
  const target = stage(t);
  const initial = plan();
  const candidate = createPlan(root, index, { profile: 'local-llm', id: 'fixture', selections: ['portable-evaluation-evidence'] });
  const { destination } = install(initial, target, initial.sha256);
  const packs = path.dirname(destination);
  const archived = path.join(packs, `.rollback-update-fixture-${candidate.sha256.slice(0, 16)}`, 'fixture');
  const rename = fs.renameSync;
  let interrupted;
  t.mock.method(fs, 'renameSync', (from, to) => {
    if (path.basename(from).startsWith('.update-stage-') && to === destination) {
      fs.appendFileSync(path.join(archived, initial.manifest.files[0].path), 'archive edit');
      interrupted = snapshot(packs).filter(([name]) => name !== 'fixture.lock');
      throw new Error('injected final rename fault');
    }
    return rename(from, to);
  });
  assert.throws(() => updatePack(candidate, target, initial.sha256, candidate.sha256),
    /injected final rename fault; Update recovery failed: Pack resource changed/);
  assert.deepEqual(snapshot(packs), interrupted);
  assert.throws(() => recoverUpdate(target, 'local-llm', 'fixture'), /Pack resource changed/);
  assert.deepEqual(snapshot(packs), interrupted);
});

test('rollback preserves altered packs and reports existing locks', (t) => {
  const target = stage(t), candidate = plan();
  const installed = install(candidate, target, candidate.sha256);
  const packFile = path.join(installed.destination, candidate.manifest.files[0].path);
  fs.appendFileSync(packFile, 'local change');
  assert.throws(() => rollback(target, 'local-llm', 'fixture', candidate.sha256), /resource changed/);
  assert(fs.readFileSync(packFile, 'utf8').endsWith('local change'));
  fs.writeFileSync(path.join(path.dirname(installed.destination), 'another.lock'), 'active', { flag: 'wx' });
  const next = createPlan(root, index, { profile: 'local-llm', id: 'another', selections: ['portable-evaluation-evidence'] });
  assert.throws(() => install(next, target, next.sha256), { code: 'EEXIST' });
});

test('passive packs retain resource license scope and rollback preserves added directories', (t) => {
  const entry = structuredClone(index.find(({ name }) => name === 'portable-agent-contract'));
  entry.upstream.licenses = ['LicenseRef-Repository-Owner', 'LicenseRef-Scoped'];
  entry.resources.find(({ path }) => path === 'decisions.md').licenses = ['LicenseRef-Scoped'];
  const candidate = createPlan(root, [entry], { profile: 'local-llm', id: 'fixture', selections: [entry.name] });
  assert.deepEqual(candidate.manifest.files.find(({ sourceFile }) => sourceFile.endsWith('decisions.md')).licenses, ['LicenseRef-Scoped']);
  const target = stage(t);
  const { destination } = install(candidate, target, candidate.sha256);
  fs.mkdirSync(path.join(destination, 'local-notes'));
  assert.throws(() => rollback(target, 'local-llm', 'fixture', candidate.sha256), /added or missing/);
  assert(fs.statSync(path.join(destination, 'local-notes')).isDirectory());
});

test('dependencies fail closed for cycles, missing paths and executable resources', (t) => {
  const options = { profile: 'local-llm', id: 'fixture', selections: ['portable-agent-contract'] };
  const entry = structuredClone(index.find(({ name }) => name === 'portable-agent-contract'));
  entry.resources.find(({ path }) => path === 'decisions.md').requires = ['contract.md'];
  assert.throws(() => createPlan(root, [entry], options), /Resource cycle/);
  entry.resources.find(({ path }) => path === 'decisions.md').requires = ['missing.md'];
  assert.throws(() => createPlan(root, [entry], options), /Unknown resource/);
  const restricted = createPlan(root, index, { ...options, selections: ['portable-workflow-fixtures:fixtures.mjs'] });
  assert.equal(restricted.manifest.blocked.length, 1);
  const target = stage(t);
  assert.throws(() => install(restricted, target, restricted.sha256), /unsupported/);
  assert.deepEqual(fs.readdirSync(target), []);
});

test('a preexisting unrelated file at the managed path is preserved', (t) => {
  const target = stage(t), candidate = plan();
  const file = path.join(target, '.agent-portability');
  fs.writeFileSync(file, 'untouched');
  assert.throws(() => preview(candidate, target), /real directory/);
  assert.throws(() => install(candidate, target, candidate.sha256), /real directory/);
  assert.equal(fs.readFileSync(file, 'utf8'), 'untouched');
});

test('a linked management root is preserved', (t) => {
  const target = stage(t), other = stage(t), candidate = plan();
  const link = path.join(target, '.agent-portability');
  const canary = path.join(other, 'unmanaged.txt');
  fs.writeFileSync(canary, 'unchanged');
  linkDirectory(other, link);
  assert.throws(() => preview(candidate, target), /linked ancestors/);
  assert.throws(() => install(candidate, target, candidate.sha256), /linked ancestors/);
  assert.deepEqual(fs.readdirSync(other), ['unmanaged.txt']);
  assert.equal(fs.readFileSync(canary, 'utf8'), 'unchanged');
});

test('clustering preserves rows and separates exact content from approximate capability and dependency', () => {
  const audit = ['cap-1', 'cap-2'].map((id) => ({ id, type: 'skill', evidence: { provenance: [], matches: {}, witnesses: [{ normalized: 'shared' }] } }));
  const meta = audit.map(({ id }) => ({ id, name: 'Synthetic file search', purpose: 'Verify freshness of an index.', dependencies: ['SQLite'] }));
  const result = cluster(audit, meta);
  assert.deepEqual(cluster([...audit].reverse(), meta), result);
  assert.equal(result.records.length, 2);
  assert.deepEqual(result.clusters.find(({ dimension }) => dimension === 'content').members, ['cap-1', 'cap-2']);
  assert(result.clusters.some(({ dimension }) => dimension === 'dependency'));
  assert(result.clusters.some(({ dimension }) => dimension === 'similarity'));
});

test('portable approvals deny writes and broad memory and bind the candidate and target', () => {
  const grant = { candidate: 'a'.repeat(40), target: 'b'.repeat(40), role: 'observer', action: 'scene.inspect' };
  const request = { ...grant, event: 'tool.requested', memory: { scope: 'run', disclosure: 'internal', retentionDays: 7 } };
  assert.equal(authorizeIntent(request, grant), 'authorized');
  assert.equal(authorizeIntent({ ...request, event: 'unmapped' }, grant), 'unsupported');
  assert.equal(authorizeIntent({ ...request, event: 'tool.completed' }, grant), 'denied');
  assert.equal(authorizeIntent({ ...request, action: 'scene.update' }, { ...grant, action: 'scene.update' }), 'denied');
  assert.equal(authorizeIntent({ ...request, memory: { ...request.memory, scope: 'project' } }, grant), 'denied');
  assert.equal(authorizeIntent({ ...request, target: grant.candidate }, grant), 'denied');
});

test('replay evidence distinguishes malformed witnesses, digest identity, failure and correctness', () => {
  const reference = { runner: 'test-runner', fixture: 'a'.repeat(40), candidate: 'b'.repeat(40), target: 'c'.repeat(40), expectedValue: 12 };
  const result = (outcome, value) => {
    const bytes = Buffer.from(JSON.stringify({ ...reference, outcome, value }));
    return [{ ...reference, outcome, artifactSha256: digest(bytes) }, bytes];
  };
  assert.equal(judgeEvidence(reference, ...result('passed', 12)), 'verified');
  assert.equal(judgeEvidence(reference, ...result('passed', 13)), 'contradicted');
  assert.equal(judgeEvidence(reference, ...result('failed', 12)), 'contradicted');
  assert.equal(judgeEvidence(reference, ...result('timeout', 12)), 'unverified');
  assert.equal(judgeEvidence(reference, result('passed', 12)[0], Buffer.from('{}')), 'unverified');
});

test('synthetic workflow fixtures cover index freshness, pointer fallback and scene inspection', () => {
  const db = documentIndex();
  try {
    db.replace([{ id: 'group/a.txt', body: 'glass' }, { id: 'b.txt', body: 'glass' }]);
    assert.deepEqual(db.find('glass'), ['b.txt', 'group/a.txt']);
    db.replace([{ id: 'b.txt', body: 'plastic' }]);
    assert.deepEqual(db.find('glass'), []);
    assert.throws(() => db.replace([{ id: '../escape.txt', body: 'glass' }]), /Invalid/);
    assert.deepEqual(db.find('plastic'), ['b.txt']);
  } finally { db.close(); }
  assert.equal(pointerDelta({ kind: 'motion', tracking: false, dx: 1, dy: 2 }), null);
  assert.deepEqual(pointerDelta({ kind: 'keyboard', key: 'ArrowRight' }), [1, 0]);
  assert.deepEqual(sceneEvidence('scene.inspect', ['b', 'a']), sceneEvidence('scene.inspect', ['a', 'b']));
  assert.equal(sceneEvidence('scene.update', ['a']).status, 'denied');
});

test('synthetic workflow fixtures bind media and capture evidence and preserve reduced motion', () => {
  const clips = [{ id: 'intro', start: 0, end: 50, captions: [{ start: 0, end: 20, text: 'intro' }] }];
  const review = reviewTimeline(clips);
  assert.equal(review.status, 'reviewed');
  assert.equal(reviewTimeline(clips, review.sha256).status, 'authorized');
  assert.equal(reviewTimeline([{ ...clips[0], id: 'other' }], review.sha256).status, 'reviewed');
  assert.equal(reviewTimeline([{ ...clips[0], end: 10 }]).status, 'invalid');
  const frames = [{ milliseconds: 0, bytes: Buffer.from('a') }, { milliseconds: 8, bytes: Buffer.from('b') }];
  assert.equal(captureEvidence(frames).frames[1].sha256, digest('b'));
  assert.equal(captureEvidence([...frames].reverse()).status, 'invalid');
  assert.deepEqual(chapterAt(0.25, [0, 10, 20], false), { chapter: 0, state: 5 });
  assert.deepEqual(chapterAt(0.25, [0, 10, 20], true), { chapter: 0, state: 0 });
  assert.deepEqual(chapterAt(0.5, [0, 10, 20], true), { chapter: 1, state: 10 });
});
