import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawnSync } from 'node:child_process';
import { performance } from 'node:perf_hooks';
import { fileURLToPath } from 'node:url';
import { discover, readIndex } from '../../scripts/discover.mjs';
import { digest, requireThat } from '../../scripts/registry.mjs';
import { buildMesh, evaluate, MAX_OBJ_BYTES, parseObj, toObj } from './mesh.mjs';

export const ID = 'CAP-3D-001';
const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const skill = path.join(root, 'skills', 'fixture-mesh-generation');
const json = (value) => JSON.stringify(value, null, 2) + '\n';
export const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));
const normalizedText = (file) => fs.readFileSync(file, 'utf8').replaceAll('\r\n', '\n');
const fixturePath = path.join(here, 'fixtures.json');
const fixtureSource = normalizedText(fixturePath);
export const corpus = JSON.parse(fixtureSource);
const variants = ['baseline', 'skill', 'blender', 'triposg'];

function recipe(version) {
  requireThat(Number.isSafeInteger(version) && version > 0, 'Invalid recipe version');
  const source = normalizedText(path.join(skill, 'versions', 'v' + version + '.json'));
  const record = JSON.parse(source);
  requireThat(record.version === version && ['parts', 'union'].includes(record.method)
    && Object.keys(record).length === 2, 'Invalid recipe v' + version);
  return { ...record, sha256: digest(source) };
}

const measure = (fixture, method) => evaluate(parseObj(toObj(buildMesh(fixture.boxes, method))), fixture.boxes);
const defects = ['boundaryEdges', 'nonManifoldEdges', 'windingConflicts', 'degenerate', 'duplicateFaces'];

export function compareQuality(before, after) {
  const violations = defects.filter((key) => after[key] > before[key] || after[key] !== 0);
  for (const axis of ['xy', 'xz', 'yz']) {
    if (!(after.silhouettes[axis] >= 0.95 && after.silhouettes[axis] >= before.silhouettes[axis] - 0.001)) {
      violations.push('silhouette ' + axis);
    }
  }
  if (!(after.boundsError <= 0.01 && after.boundsError <= before.boundsError + 1e-9)) violations.push('bounds');
  if (after.components !== 1) violations.push('components');
  if (after.triangles > 2000) violations.push('triangle budget');
  return { violations, improved: before.components > after.components ||
    defects.some((key) => after[key] < before[key]) ||
    Object.keys(after.silhouettes).some((axis) => after.silhouettes[axis] - before.silhouettes[axis] >= 0.03) };
}

export function gate(previous, candidate) {
  const evidence = corpus.cases.map((fixture) => {
    const before = measure(fixture, previous.method);
    const after = measure(fixture, candidate.method);
    return { id: fixture.id, split: fixture.split, before, after, ...compareQuality(before, after) };
  });
  return { benchmark: ID, schema: 1, fixturesSha256: digest(fixtureSource), previous, candidate, evidence,
    passed: evidence.every((result) => result.violations.length === 0)
      && ['development', 'holdout'].every((split) => evidence.some((result) => result.split === split && result.improved)) };
}

function activeRecipe() {
  const activation = readJson(path.join(skill, 'active.json'));
  const current = recipe(activation.version);
  if (current.version === 1) {
    requireThat(current.method === 'union', 'Bootstrap recipe changed in place');
  } else {
    const { approval, evidence } = activation;
    const replay = gate(recipe(current.version - 1), current);
    requireThat(approval?.reviewer?.trim() && approval?.reference?.trim()
      && approval.evidenceSha256 === digest(json(replay)) && replay.passed
      && JSON.stringify(evidence) === JSON.stringify(replay),
    'Active recipe requires a matching approved passing gate');
  }
  return current;
}

export function review(candidateVersion, out, reviewer, approvalReference) {
  requireThat(Boolean(reviewer?.trim()) === Boolean(approvalReference?.trim()),
    'Supply both --reviewer and --approval-reference for an activation record');
  const previous = activeRecipe();
  requireThat(candidateVersion === previous.version + 1, 'Candidate must be the next recipe version');
  const candidate = recipe(candidateVersion);
  const evidence = gate(previous, candidate);
  const approval = evidence.passed && reviewer?.trim()
    ? { reviewer: reviewer.trim(), reference: approvalReference.trim(), evidenceSha256: digest(json(evidence)) }
    : null;
  const record = approval ? { version: candidate.version, approval, evidence } : { evidence, approval };
  fs.writeFileSync(out, json(record), { flag: 'wx' });
  return { passed: evidence.passed, activationProposed: Boolean(approval), output: path.resolve(out) };
}

export function verifyRelease(base) {
  const current = activeRecipe();
  if (!base) return current;
  requireThat(/^[0-9a-f]{40,64}$/.test(base), 'Pass a full Git commit SHA to --base');
  const git = (...args) => {
    const result = spawnSync('git', args, { cwd: root, encoding: 'utf8', timeout: 5000, windowsHide: true });
    requireThat(result.status === 0, 'Git release verification failed: ' + (result.stderr || result.error?.message));
    return result.stdout;
  };
  const prefix = 'skills/fixture-mesh-generation/';
  const files = git('ls-tree', '--name-only', '-r', base, '--', prefix).trim().split(/\r?\n/);
  if (!files.includes(prefix + 'active.json')) {
    requireThat(current.version === 1, 'First release must start at v1');
    return current;
  }
  const show = (file) => git('show', base + ':' + file).replaceAll('\r\n', '\n');
  const previous = show(prefix + 'active.json');
  const version = JSON.parse(previous).version;
  requireThat(current.version === version || current.version === version + 1,
    'Activate exactly the next version or retain the current one');
  if (current.version === version) {
    requireThat(previous === normalizedText(path.join(skill, 'active.json')), 'Active evidence cannot change in place');
  }
  for (const file of files.filter((entry) => entry.startsWith(prefix + 'versions/'))) {
    requireThat(show(file) === normalizedText(path.join(root, file)), 'Historical versions cannot change: ' + file);
  }
  return current;
}

function skillContext() {
  const catalog = readIndex(root);
  const [entry] = discover(catalog, { values: { kind: 'skill', limit: '1' }, positionals: ['fixture mesh generation'] });
  requireThat(entry?.name === 'fixture-mesh-generation', 'Mesh skill is missing from the V2 catalog');
  const [entryPoint] = entry.entryPoints;
  return { name: entry.name, entryPoint, instructionsSha256: digest(normalizedText(path.join(root, entryPoint))),
    recipe: activeRecipe() };
}

export function loadObj(file) {
  requireThat(fs.statSync(file).size <= MAX_OBJ_BYTES, 'OBJ exceeds the 8 MiB size limit');
  return fs.readFileSync(file, 'utf8');
}

function blenderTool(command) {
  if (!command) return { skip: 'Supply --blender with a Blender executable to run locally' };
  const probe = spawnSync(command, ['--version'], { encoding: 'utf8', timeout: 15_000, windowsHide: true });
  if (probe.error || probe.status !== 0) {
    return { error: 'Blender version check failed: ' + (probe.error?.message ?? probe.stderr?.trim() ?? probe.status) };
  }
  return { version: probe.stdout.split(/\r?\n/, 1)[0] };
}

function blenderMesh(command, directory, fixturePath) {
  const artifact = path.join(directory, 'mesh.obj');
  const result = spawnSync(command, ['--background', '--factory-startup', '--disable-autoexec',
    '--python-exit-code', '1', '--python', path.join(here, 'blender.py'), '--', fixturePath, artifact],
  { encoding: 'utf8', timeout: 120_000, maxBuffer: 1024 * 1024, windowsHide: true });
  fs.writeFileSync(path.join(directory, 'tool.log'), [result.stdout, result.stderr, result.error?.message].filter(Boolean).join('\n'));
  requireThat(!result.error && result.status === 0, 'Blender execution failed. See tool.log.');
  return loadObj(artifact);
}

function externalMesh(caseId, directory, destination) {
  const descriptor = readJson(path.join(directory, caseId + '.json'));
  const { modelRevision, weightsRevision, sourceImage, elapsedMs, costUsd, parameters } = descriptor;
  requireThat(typeof modelRevision === 'string' && modelRevision.trim() &&
    typeof weightsRevision === 'string' && weightsRevision.trim()
    && parameters && typeof parameters === 'object' && !Array.isArray(parameters)
    && [elapsedMs, costUsd].every((value) => value == null || (Number.isFinite(value) && value >= 0))
    && typeof sourceImage === 'string' && /^[\w.-]+\.(png|jpg|jpeg|webp|pgm)$/i.test(sourceImage),
  'External mesh metadata requires modelRevision, weightsRevision, parameters and a local sourceImage filename');
  const imagePath = path.join(directory, sourceImage);
  requireThat(fs.statSync(imagePath).size <= MAX_OBJ_BYTES, 'External source image exceeds 8 MiB');
  const image = fs.readFileSync(imagePath);
  fs.writeFileSync(path.join(destination, 'source-' + sourceImage), image);
  return { obj: loadObj(path.join(directory, caseId + '.obj')), provenance: {
    modelRevision, weightsRevision, parameters, sourceImage, imageSha256: digest(image), elapsedMs: elapsedMs ?? null,
    costUsd: costUsd ?? null, reportedBy: 'operator',
  } };
}

function gitRevision() {
  const git = (args) => spawnSync('git', args, { cwd: root, encoding: 'utf8', timeout: 5000, windowsHide: true });
  const revision = git(['rev-parse', 'HEAD']);
  const status = git(['status', '--porcelain']);
  return { commit: revision.status === 0 ? revision.stdout.trim() : null,
    dirty: status.status === 0 ? Boolean(status.stdout.trim()) : null };
}

export function run(options) {
  const { out, variant = 'all', blender, external, repeats = 1 } = options;
  requireThat(variant === 'all' || variants.includes(variant), 'Unknown benchmark variant');
  requireThat(Number.isSafeInteger(repeats) && repeats >= 1 && repeats <= 5, 'Repeats must be 1 to 5');
  requireThat(repeats === 1 || !external || !['all', 'triposg'].includes(variant),
    'External artifacts represent one measured sample. Run them with --repeats 1.');
  const selected = variant === 'all' ? variants : [variant];
  const skillInfo = selected.includes('skill') ? skillContext() : null;
  const blenderInfo = selected.includes('blender') ? blenderTool(blender) : null;
  const revision = gitRevision();
  const output = path.resolve(out);
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.mkdirSync(output);
  const sources = Object.fromEntries(['engine.mjs', 'mesh.mjs', 'blender.py'].map((file) =>
    [file, digest(normalizedText(path.join(here, file)))]));
  const manifest = { benchmark: ID, schema: 1, fixtureVersion: corpus.version, fixturesSha256: digest(fixtureSource),
    sources, revision,
    environment: { node: process.version, os: os.platform(), release: os.release(), arch: os.arch(),
      cpu: os.cpus()[0]?.model ?? null, ramBytes: os.totalmem() },
    skill: skillInfo, blender: blenderInfo, variants: selected, repeats,
    timing: 'Wall clock via performance.now around generation or import. Blender includes process startup.',
    startedAt: new Date().toISOString(), cases: [], state: 'running' };
  const manifestFile = path.join(output, 'manifest.json');
  fs.writeFileSync(path.join(output, 'run-start.json'), json(manifest));
  fs.writeFileSync(path.join(output, 'fixtures.json'), fixtureSource);
  let failures = 0;
  const failuresFile = path.join(output, 'failures.jsonl');
  fs.writeFileSync(failuresFile, '');
  for (const fixture of corpus.cases) {
    for (let repeat = 1; repeat <= repeats; repeat++) {
      const order = (repeat % 2 ? selected : [...selected].reverse());
      for (const adapter of order) {
        const relative = [fixture.id, 'r' + repeat, adapter].join('/');
        const directory = path.join(output, relative);
        const row = { id: fixture.id, split: fixture.split, repeat, variant: adapter, status: 'skipped' };
        manifest.cases.push(row);
        const unavailable = adapter === 'blender' ? blenderInfo.skip :
          adapter === 'triposg' && !external ? 'Supply externally generated TripoSG OBJ and metadata via --external' : null;
        if (unavailable) {
          row.reason = unavailable;
          continue;
        }
        fs.mkdirSync(directory, { recursive: true });
        try {
          const start = performance.now();
          let obj;
          if (adapter === 'blender') {
            requireThat(!blenderInfo.error, blenderInfo.error);
            const input = path.join(directory, 'input.json');
            fs.writeFileSync(input, json(fixture));
            obj = blenderMesh(blender, directory, input);
            row.costUsd = 0;
          } else if (adapter === 'triposg') {
            ({ obj, provenance: row.provenance } = externalMesh(fixture.id, external, directory));
            row.costUsd = row.provenance.costUsd;
          } else {
            obj = toObj(buildMesh(fixture.boxes, adapter === 'baseline' ? 'parts' : skillInfo.recipe.method));
            row.costUsd = 0;
          }
          row.elapsedMs = performance.now() - start;
          fs.writeFileSync(path.join(directory, 'mesh.obj'), obj);
          row.artifact = relative + '/mesh.obj';
          row.meshSha256 = digest(obj);
          row.metrics = evaluate(parseObj(obj), fixture.boxes);
          const outcome = compareQuality(row.metrics, row.metrics);
          row.status = outcome.violations.length ? 'quality-failed' : 'passed';
          if (outcome.violations.length) row.reason = outcome.violations.join(', ');
        } catch (error) {
          row.status = 'error';
          row.reason = error.message;
        }
        if (row.reason) {
          failures++;
          fs.appendFileSync(failuresFile, JSON.stringify(row) + '\n');
        }
      }
    }
  }
  const proposals = learningProposals(manifest.cases);
  manifest.state = 'completed';
  manifest.completedAt = new Date().toISOString();
  fs.writeFileSync(path.join(output, 'comparisons.json'), json(compareRuns(manifest.cases)));
  fs.writeFileSync(path.join(output, 'proposals.json'), json(proposals));
  fs.writeFileSync(manifestFile, json(manifest), { flag: 'wx' });
  return { output, counts: Object.fromEntries(['passed', 'quality-failed', 'skipped', 'error'].map((status) =>
    [status, manifest.cases.filter((row) => row.status === status).length])),
  failures, proposals: proposals.length };
}

function learningProposals(rows) {
  const byVariant = new Map();
  for (const row of rows.filter((item) => item.status === 'quality-failed' || item.status === 'error')) {
    const items = byVariant.get(row.variant) ?? [];
    items.push({ id: row.id, split: row.split, repeat: row.repeat, reason: row.reason, status: row.status });
    byVariant.set(row.variant, items);
  }
  return [...byVariant].map(([variant, evidence]) => ({
    state: 'proposed', variant, skill: 'fixture-mesh-generation', evidence,
    hypothesis: evidence.every((item) => item.reason === 'components')
      ? 'Fuse adjacent parts into one exterior and confirm silhouette and bounds remain within tolerance.'
      : 'Reproduce the cited failures. Check adapter setup for execution errors and isolate geometry failures before changing the recipe.',
    regression: 'Compare a new recipe version on development and holdout fixtures. Retain the original rows and require human review.',
  }));
}

function compareRuns(rows) {
  const key = (row) => row.id + '/' + row.repeat;
  const baselines = new Map(rows.filter((row) => row.variant === 'baseline').map((row) => [key(row), row]));
  return rows.filter((row) => row.variant !== 'baseline').map((row) => {
    const baseline = baselines.get(key(row));
    const pair = { id: row.id, split: row.split, repeat: row.repeat, variant: row.variant,
      baselineStatus: baseline?.status ?? null, variantStatus: row.status };
    if (!row.metrics || !baseline?.metrics) return { ...pair, delta: null };
    const delta = Object.fromEntries(Object.entries(row.metrics).filter(([, value]) => typeof value === 'number')
      .map(([metric, value]) => [metric, value - baseline.metrics[metric]]));
    delta.silhouettes = Object.fromEntries(Object.entries(row.metrics.silhouettes)
      .map(([axis, value]) => [axis, value - baseline.metrics.silhouettes[axis]]));
    delta.elapsedMs = row.variant === 'triposg' ? null : row.elapsedMs - baseline.elapsedMs;
    return { ...pair, delta };
  });
}
