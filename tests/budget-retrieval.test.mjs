import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { discover, readIndex } from '../scripts/discover.mjs';
import { readClosureResources } from '../scripts/budget-retrieval.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));

function runScript(script, args, cwd = root) {
  const result = spawnSync(process.execPath, [path.join(root, script), ...args], {
    cwd, encoding: 'utf8', windowsHide: true,
  });
  if (result.error) throw result.error;
  return result;
}

function parseJson(result) {
  return JSON.parse(result.stdout.trim());
}

function slug(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
}

test('budget-retrieval selects skills within the token budget', () => {
  const result = runScript('scripts/budget-retrieval.mjs', [
    'git worktree', '--budget-tokens', '4000', '--limit', '5',
  ]);
  assert.equal(result.status, 0, result.stderr);
  const report = parseJson(result);
  assert.ok(report.withinBudget, 'selection must be within budget');
  assert.ok(!report.abstained, 'must not abstain when budget is sufficient');
  assert.ok(report.totalBytes <= report.budgetBytes, 'total bytes must not exceed budget bytes');
  assert.ok(report.totalTokens <= report.budgetTokens, 'total tokens must not exceed budget tokens');
  assert.ok(Array.isArray(report.selected));
  assert.ok(Array.isArray(report.skipped));
  assert.ok(Array.isArray(report.loadedResources));
  assert.equal(report.query, 'git worktree');
  // Metrics block must be present and consistent.
  assert.ok(report.metrics);
  assert.ok(Number.isInteger(report.metrics.filesystemBytesRead));
  assert.ok(Number.isInteger(report.metrics.catalogProcessingBytes));
  assert.ok(Number.isInteger(report.metrics.modelFacingOutputBytes));
  assert.ok(Number.isInteger(report.metrics.estimatedModelContextTokens));
  assert.ok(typeof report.metrics.retrievalLatencyMs === 'number');
  assert.equal(report.metrics.modelFacingOutputBytes, report.totalBytes);
  assert.equal(report.metrics.estimatedModelContextTokens, report.totalTokens);
  // Selected entries must carry entry point, bytes, tokens, activation, requiredDeps.
  for (const skill of report.selected) {
    assert.ok(skill.entryPoint, 'selected skill must have an entry point');
    assert.ok(Number.isInteger(skill.bytes), 'selected skill must have byte size');
    assert.ok(Number.isInteger(skill.tokens), 'selected skill must have token estimate');
    assert.ok(['manual', 'reference'].includes(skill.activation), 'activation must be manual or reference');
    assert.ok(Array.isArray(skill.requiredDeps), 'selected skill must list required dependencies');
    assert.equal(skill.tokens, Math.ceil(skill.bytes / 4), 'tokens must equal bytes/4 heuristic');
  }
  // Sum of selected must equal totals.
  let sumBytes = 0, sumTokens = 0;
  for (const s of report.selected) { sumBytes += s.bytes; sumTokens += s.tokens; }
  assert.equal(sumBytes, report.totalBytes);
  assert.equal(sumTokens, report.totalTokens);
});

test('budget-retrieval loads required dependencies within budget (never silently omits)', () => {
  // pr-gardening declares required script dependencies. With a generous budget
  // they must all be loaded; with a tight budget the run must abstain rather
  // than silently omit the required instructions.
  const generous = runScript('scripts/budget-retrieval.mjs', [
    'pr gardening readiness', '--budget-tokens', '40000', '--limit', '5',
  ]);
  assert.equal(generous.status, 0, generous.stderr);
  const g = parseJson(generous);
  assert.ok(!g.abstained, 'must not abstain when budget covers required deps');
  assert.ok(g.selected.length > 0, 'pr-gardening must be selected');
  const gardening = g.selected.find((s) => s.name === 'pr-gardening');
  assert.ok(gardening, 'pr-gardening must be selected');
  assert.ok(Array.isArray(gardening.requiredDeps) && gardening.requiredDeps.length > 0,
    'required dependencies must be declared');
  assert.ok(gardening.requiredDeps.includes('SKILL.md'), 'entry point must be in required deps');
  // All declared required deps must appear in loadedResources.
  const loadedPaths = g.loadedResources.map((r) => r.path);
  for (const dep of gardening.requiredDeps) {
    assert.ok(loadedPaths.includes(dep), `required dep ${dep} must be loaded`);
  }

  // Tight budget: required-dependency closure (41,247 bytes ~ 10,312 tokens)
  // far exceeds a tiny budget -> must abstain, never load entry point alone.
  const tight = runScript('scripts/budget-retrieval.mjs', [
    'pr gardening readiness', '--budget-tokens', '10', '--limit', '5',
  ]);
  assert.equal(tight.status, 0, tight.stderr);
  const t = parseJson(tight);
  assert.ok(t.abstained, 'must abstain when required-dependency closure exceeds budget');
  assert.equal(t.selected.length, 0, 'no skills selected when abstaining');
  assert.ok(t.abstainReason, 'abstain reason must be provided');
  assert.equal(t.totalBytes, 0);
  assert.equal(t.totalTokens, 0);
});

test('budget-retrieval abstains explicitly when budget is too small', () => {
  const result = runScript('scripts/budget-retrieval.mjs', [
    'git worktree', '--budget-tokens', '1', '--limit', '5',
  ]);
  assert.equal(result.status, 0, result.stderr);
  const report = parseJson(result);
  assert.ok(report.abstained, 'must abstain when budget is too small');
  assert.equal(report.selected.length, 0, 'no skills selected when abstaining');
  assert.ok(report.abstainReason, 'abstain reason must be provided');
  assert.equal(report.totalBytes, 0);
  assert.equal(report.totalTokens, 0);
});

test('budget-retrieval deduplicates identical instruction bodies', () => {
  const index = readIndex(root);
  const results = discover(index, {
    values: { kind: undefined, type: undefined, compatibility: undefined, limit: '20', any: false },
    positionals: ['debug'],
  });
  assert.ok(results.length > 0, 'discovery should return candidates');
  const result = runScript('scripts/budget-retrieval.mjs', [
    'debug', '--budget-tokens', '200000', '--limit', '20',
  ]);
  assert.equal(result.status, 0, result.stderr);
  const report = parseJson(result);
  // No duplicate entry points in selection.
  const entryPoints = report.selected.map((s) => s.entryPoint);
  assert.equal(new Set(entryPoints).size, entryPoints.length, 'selected skills must have unique entry points');
});

test('budget-retrieval check mode exits zero when invariants hold', () => {
  const result = runScript('scripts/budget-retrieval.mjs', [
    'git worktree', '--budget-tokens', '4000', '--limit', '5', '--check',
  ]);
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /CHECK PASS/);
});

test('budget-retrieval respects the --limit filter', () => {
  const result = runScript('scripts/budget-retrieval.mjs', [
    'debug', '--budget-tokens', '200000', '--limit', '3',
  ]);
  assert.equal(result.status, 0, result.stderr);
  const report = parseJson(result);
  assert.ok(report.candidatesExamined <= 3, 'candidates examined must respect --limit');
});

test('budget-retrieval result file is written to results/', () => {
  const uniqueQuery = 'threejs-scroll-worlds';
  const prefix = `budget-retrieval-${slug(uniqueQuery)}`;
  for (const f of fs.readdirSync(path.join(root, 'results'))) {
    if (f.startsWith(prefix)) fs.rmSync(path.join(root, 'results', f), { force: true });
  }
  runScript('scripts/budget-retrieval.mjs', [uniqueQuery, '--budget-tokens', '4000', '--limit', '5']);
  const after = fs.readdirSync(path.join(root, 'results')).filter((f) => f.startsWith(prefix));
  assert.equal(after.length, 1, `exactly one result file should be written for "${uniqueQuery}"`);
});

test('budget-retrieval excludes a skill when a required resource cannot be read', () => {
  // Construct a minimal registry where a skill's entry point requires a
  // dependency file that is declared in the catalog but does not exist on
  // disk. resolveClosure includes it in the closure, then readFileSync throws
  // ENOENT. readClosureResources must report a readError rather than returning
  // the skill with missing content, so the caller excludes the skill (and
  // abstains if nothing loads).
  const skillsDir = path.join(root, 'skills');
  const missingDep = path.join(skillsDir, 'using-git-worktrees', 'scripts', 'does-not-exist.mjs');
  assert.ok(!fs.existsSync(missingDep), 'fixture: missing dep must not exist on disk');
  const registryByName = new Map([
    ['using-git-worktrees', {
      name: 'using-git-worktrees',
      resources: [
        { path: 'SKILL.md', requires: ['scripts/does-not-exist.mjs'] },
        { path: 'scripts/does-not-exist.mjs' },
      ],
    }],
  ]);
  const result = readClosureResources(registryByName, 'using-git-worktrees', 'SKILL.md', skillsDir);
  assert.ok(result.readError, 'must report a read error when a required dep cannot be read');
  assert.ok(result.readError.includes('cannot be read'), 'read error must be a read failure');
  assert.ok(result.readError.includes('does-not-exist.mjs'),
    'read error must name the unreadable required resource');
});

function createBudgetFixture(t, extraBytes) {
  const fixtureRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'retrieval-budget-'));
  t.after(() => fs.rmSync(fixtureRoot, { recursive: true, force: true }));
  const name = 'using-git-worktrees';
  const skillDir = path.join(fixtureRoot, 'skills', name);
  fs.mkdirSync(skillDir, { recursive: true });
  for (const filename of ['UPSTREAM.md', 'LICENSE']) {
    fs.copyFileSync(path.join(root, 'skills', name, filename), path.join(skillDir, filename));
  }
  const index = JSON.parse(fs.readFileSync(path.join(root, 'SKILL_INDEX.json'), 'utf8'));
  index.skills = index.skills.filter((skill) => skill.name === name);
  assert.equal(index.skills.length, 1);
  fs.writeFileSync(path.join(fixtureRoot, 'SKILL_INDEX.json'), JSON.stringify(index));

  // Write explicit LF bytes and a multibyte character to exercise UTF-8 sizing.
  const budgetTokens = 32;
  const budgetBytes = budgetTokens * 4;
  const prefix = '---\nname: using-git-worktrees\ndescription: Budget fixture\n---\nCafé ';
  const bytes = budgetBytes + extraBytes;
  const content = prefix + 'x'.repeat(bytes - Buffer.byteLength(prefix, 'utf8'));
  const entryPoint = path.join(skillDir, 'SKILL.md');
  fs.writeFileSync(entryPoint, content, 'utf8');
  assert.equal(fs.statSync(entryPoint).size, bytes);
  return { fixtureRoot, name, budgetTokens, budgetBytes, bytes };
}

test('budget-retrieval boundary: exact-fit closure is admitted within budget', (t) => {
  const { fixtureRoot, name, budgetTokens, budgetBytes } = createBudgetFixture(t, 0);
  const result = runScript('scripts/budget-retrieval.mjs', [
    name, '--budget-tokens', String(budgetTokens), '--limit', '5',
  ], fixtureRoot);
  assert.equal(result.status, 0, result.stderr);
  const report = parseJson(result);
  assert.deepEqual(report.selected.map((skill) => skill.name), [name]);
  assert.ok(report.withinBudget, 'withinBudget must be true at exact fit');
  assert.equal(report.totalBytes, budgetBytes);
  assert.equal(report.totalBytes, report.budgetBytes);
  assert.equal(report.totalTokens, budgetTokens);
  assert.equal(report.totalTokens, report.budgetTokens);
  assert.ok(!report.abstained, 'must not abstain at exact fit');
});

test('budget-retrieval boundary: closure one byte over budget abstains', (t) => {
  const { fixtureRoot, name, budgetTokens, budgetBytes, bytes } = createBudgetFixture(t, 1);
  const result = runScript('scripts/budget-retrieval.mjs', [
    name, '--budget-tokens', String(budgetTokens), '--limit', '5',
  ], fixtureRoot);
  assert.equal(result.status, 0, result.stderr);
  const report = parseJson(result);
  assert.ok(report.abstained, 'closure one byte over budget must abstain');
  assert.equal(report.selected.length, 0, 'no skills selected when abstaining');
  assert.equal(report.totalBytes, 0);
  assert.equal(report.totalTokens, 0);
  assert.ok(report.abstainReason, 'abstain reason must be provided');
  assert.equal(report.budgetBytes, budgetBytes);
  assert.equal(report.budgetTokens, budgetTokens);
  assert.equal(report.skipped.length, 1);
  assert.equal(report.skipped[0].name, name);
  assert.equal(report.skipped[0].bytes, bytes);
  assert.equal(report.skipped[0].tokens, budgetTokens + 1);
  assert.match(report.skipped[0].reason, /closure exceeds token budget/);
});
