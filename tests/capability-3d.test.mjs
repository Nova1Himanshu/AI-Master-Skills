import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { spawnSync } from 'node:child_process';
import { compareQuality, corpus, gate, readJson, run } from '../capabilities/cap-3d-001/engine.mjs';
import { buildMesh, evaluate, parseObj, referenceImage, toObj } from '../capabilities/cap-3d-001/mesh.mjs';

const fixture = corpus.cases[0];

test('keeps bounds and silhouettes while joining fixture parts', () => {
  for (const { boxes } of corpus.cases) {
    const baseline = evaluate(buildMesh(boxes, 'parts'), boxes);
    const joined = evaluate(parseObj(toObj(buildMesh(boxes, 'union'))), boxes);
    assert.ok(baseline.components > 1);
    assert.deepEqual(joined.silhouettes, { xy: 1, xz: 1, yz: 1 });
    assert.equal(joined.boundsError, 0);
    assert.deepEqual(compareQuality(baseline, joined), { improved: true, violations: [] });
  }
});

test('detects broken topology, a shifted mesh, and malformed OBJ input', () => {
  const mesh = buildMesh(fixture.boxes, 'union');
  const good = evaluate(mesh, fixture.boxes);
  const missingFace = evaluate({ ...mesh, faces: mesh.faces.slice(1) }, fixture.boxes);
  assert.ok(missingFace.boundaryEdges > 0);
  const shifted = evaluate({ ...mesh, vertices: mesh.vertices.map(([x,y,z]) => [x + 2,y,z]) }, fixture.boxes);
  assert.equal(shifted.boundsError, 2);
  assert.ok(compareQuality(good, shifted).violations.includes('silhouette xy'));
  assert.throws(() => parseObj('v 0 0 0\nf 1 0 1'), /index/);
  assert.throws(() => parseObj('v 0 0 0\nf 1 1 1 1'), /triangulated/);
  assert.match(referenceImage(fixture.boxes).toString('ascii', 0, 13), /^P5\n24 24\n255\n$/);
});

test('requires a useful improvement in each split and rejects a regression or unchanged recipe', () => {
  assert.equal(gate({ method: 'parts' }, { method: 'union' }).passed, true);
  assert.equal(gate({ method: 'union' }, { method: 'parts' }).passed, false);
  assert.equal(gate({ method: 'union' }, { method: 'union' }).passed, false);
});

test('records paired artifacts, negative control, skips and separate execution errors without overwriting', (t) => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'cap-3d-001-'));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  const out = path.join(directory, 'cpu');
  const result = run({ out, repeats: 2 });
  assert.deepEqual(result.counts, { passed: 8, 'quality-failed': 8, skipped: 16, error: 0 });
  assert.throws(() => run({ out }), /EEXIST/);
  const manifest = readJson(path.join(out, 'manifest.json'));
  assert.equal(manifest.state, 'completed');
  assert.equal(manifest.skill.name, 'fixture-mesh-generation');
  assert.deepEqual(manifest.cases.slice(4, 8).map((row) => row.variant), ['triposg','blender','skill','baseline']);
  const skillRows = manifest.cases.filter((row) => row.variant === 'skill' && row.id === fixture.id);
  assert.equal(skillRows[0].meshSha256, skillRows[1].meshSha256);
  const pairs = readJson(path.join(out, 'comparisons.json'));
  assert.equal(pairs.find((pair) => pair.variant === 'skill').delta.components, -2);
  assert.equal(pairs.find((pair) => pair.variant === 'triposg').delta, null);
  assert.equal(readJson(path.join(out, 'proposals.json'))[0].evidence.length, 8);
  const failed = run({ out: path.join(directory, 'failed'), variant: 'blender',
    blender: path.join(directory, 'missing-blender') });
  assert.equal(failed.counts.error, 4);
});

test('scores a synthetic external import and records exact artifacts without inferring model performance', (t) => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'cap-3d-001-import-'));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  fs.writeFileSync(path.join(directory, fixture.id + '.obj'), toObj(buildMesh(fixture.boxes, 'union')));
  fs.writeFileSync(path.join(directory, 'source.pgm'), referenceImage(fixture.boxes));
  fs.writeFileSync(path.join(directory, fixture.id + '.json'), JSON.stringify({
    modelRevision: 'import-test', weightsRevision: 'import-test', parameters: { seed: 7 }, sourceImage: 'source.pgm',
  }));
  const out = path.join(directory, 'external');
  const result = run({ out, variant: 'triposg', external: directory });
  assert.deepEqual(result.counts, { passed: 1, 'quality-failed': 0, skipped: 0, error: 3 });
  const row = readJson(path.join(out, 'manifest.json')).cases[0];
  assert.match(row.provenance.imageSha256, /^[a-f0-9]{64}$/);
  assert.equal(row.costUsd, null);
  assert.equal(row.provenance.elapsedMs, null);
});

test('CLI exports fixture prompts and reports an unversioned proposal as an error', (t) => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'cap-3d-001-cli-'));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  const cli = (args) => spawnSync(process.execPath, ['capabilities/cap-3d-001/cli.mjs', ...args], { encoding: 'utf8' });
  const output = path.join(directory, 'inputs');
  assert.equal(cli(['fixtures', '--out', output]).status, 0);
  assert.equal(fs.readFileSync(path.join(output, fixture.id + '.txt'), 'utf8').trim(), fixture.prompt);
  const result = cli(['gate', '--candidate', '2', '--out', path.join(directory, 'gate.json')]);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /v2.json/);
});
