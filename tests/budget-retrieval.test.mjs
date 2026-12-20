import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { readIndex } from '../scripts/discover.mjs';
import { discover } from '../scripts/discover.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));

function runScript(script, args) {
  const result = spawnSync(process.execPath, [path.join(root, script), ...args], {
    cwd: root, encoding: 'utf8', windowsHide: true,
  });
  if (result.error) throw result.error;
  return result;
}

function parseJson(result) {
  return JSON.parse(result.stdout.trim());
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
  assert.equal(report.query, 'git worktree');
  // Selected entries must carry entry point, bytes, tokens, bodyHash.
  for (const skill of report.selected) {
    assert.ok(skill.entryPoint, 'selected skill must have an entry point');
    assert.ok(Number.isInteger(skill.bytes), 'selected skill must have byte size');
    assert.ok(Number.isInteger(skill.tokens), 'selected skill must have token estimate');
    assert.ok(skill.bodyHash, 'selected skill must have a body hash');
    assert.ok(skill.tokens === Math.ceil(skill.bytes / 4), 'tokens must equal bytes/4 heuristic');
  }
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
  // Build an index in memory and confirm discover returns candidates; then
  // verify the selection contains no duplicate body hashes.
  const index = readIndex(root);
  const results = discover(index, {
    values: { kind: undefined, type: undefined, compatibility: undefined, limit: '20', any: false },
    positionals: ['debug'],
  });
  assert.ok(results.length > 0, 'discovery should return candidates');
  // Run retrieval with a generous budget and assert selected body hashes are unique.
  const result = runScript('scripts/budget-retrieval.mjs', [
    'debug', '--budget-tokens', '200000', '--limit', '20',
  ]);
  assert.equal(result.status, 0, result.stderr);
  const report = parseJson(result);
  const hashes = report.selected.map((s) => s.bodyHash);
  assert.equal(new Set(hashes).size, hashes.length, 'selected skills must have unique body hashes');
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
  // candidatesExamined should not exceed the limit.
  assert.ok(report.candidatesExamined <= 3, 'candidates examined must respect --limit');
});

test('budget-retrieval result file is written to results/', () => {
  // Use a query not previously materialized so a new result file is created.
  const uniqueQuery = 'threejs-scroll-worlds';
  const prefix = `budget-retrieval-${slug(uniqueQuery)}`;
  // Start clean: remove any stale result file for this query so the test is repeatable.
  for (const f of fs.readdirSync(path.join(root, 'results'))) {
    if (f.startsWith(prefix)) fs.rmSync(path.join(root, 'results', f), { force: true });
  }
  runScript('scripts/budget-retrieval.mjs', [uniqueQuery, '--budget-tokens', '4000', '--limit', '5']);
  const after = fs.readdirSync(path.join(root, 'results')).filter((f) => f.startsWith(prefix));
  assert.equal(after.length, 1, `exactly one result file should be written for "${uniqueQuery}"`);
});

function slug(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
}
