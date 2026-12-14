import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { readIndex, discover } from '../scripts/discover.mjs';
import { createPlan, preview, install, rollback } from '../scripts/portability.mjs';
import { verifyOutput, evaluateEfficiencyGate } from '../portability/verifier.mjs';
import { linkDirectory } from './support/directory-link.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const index = readIndex(root);
const profiles = JSON.parse(fs.readFileSync(path.join(root, 'portability/profiles.json'), 'utf8'));

const stage = (t) => {
  const dir = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), 'phase008-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
};

test('antigravity profile is distinct from gemini and supports preview, install, and rollback', (t) => {
  assert.ok(profiles.antigravity);
  assert.equal(profiles.antigravity.documentedNativeSkillPath, '.agents/skills/<id>/SKILL.md');
  assert.notEqual(profiles.antigravity.documentedNativeSkillPath, profiles.gemini.documentedNativeSkillPath);

  const target = stage(t);
  const plan = createPlan(root, index, { profile: 'antigravity', id: 'ag-pack', selections: ['portable-agent-contract'] });
  assert.equal(preview(plan, target).conflict, false);
  const installed = install(plan, target, plan.sha256);
  assert.ok(fs.existsSync(path.join(installed.destination, 'INSTALL.json')));
  const rolledBack = rollback(target, 'antigravity', 'ag-pack', plan.sha256);
  assert.equal(fs.existsSync(installed.destination), false);
  assert.ok(fs.existsSync(path.join(rolledBack.archived, 'INSTALL.json')));
});

test('hardened verifier rejects duplicate keys, separates strict vs diagnostic, and preserves truncation evidence', () => {
  const expected = { answer: '5', evidence: '6' };

  const duplicate = '{"answer":"wrong","answer":"5","evidence":"6"}';
  const dupRes = verifyOutput(duplicate, expected);
  assert.equal(dupRes.style, 'duplicate-keys');
  assert.equal(dupRes.strict.correct, false);
  assert.equal(dupRes.diagnostic.correct, false);

  const escapedDup = '{"answer":"5","evi\\u0064ence":"x","evidence":"6"}';
  assert.equal(verifyOutput(escapedDup, expected).style, 'duplicate-keys');

  const fenced = '```json\n{"answer":5,"evidence":"8-2=6"}\n```';
  const fencedRes = verifyOutput(fenced, expected);
  assert.equal(fencedRes.style, 'fenced-json');
  assert.equal(fencedRes.strict.completed, false);
  assert.equal(fencedRes.strict.correct, false);
  assert.equal(fencedRes.diagnostic.readable, true);
  assert.equal(fencedRes.diagnostic.correct, true);

  const capped = verifyOutput('{"answer":"5","evidence":"6"}', expected, {
    finishReason: 'length',
    outputTokens: 256,
    maxOutputTokens: 256,
  });
  assert.equal(capped.evidence.truncated, true);
  assert.equal(capped.evidence.finishReason, 'length');
  assert.equal(capped.evidence.retainedText, '{"answer":"5","evidence":"6"}');
  assert.ok(capped.evidence.retainedSha256);
  assert.equal(capped.strict.completed, false);
  assert.equal(capped.strict.correct, false);
  assert.equal(capped.diagnostic.correct, true);
});

test('efficiency gate requires correctness floor and non-regression before accepting token savings', () => {
  const zeroTie = evaluateEfficiencyGate(
    { trials: 35, strictCorrect: 0, totalTokens: 10000 },
    { trials: 35, strictCorrect: 0, totalTokens: 5000 },
  );
  assert.equal(zeroTie.accepted, false);
  assert.equal(zeroTie.reason, 'below-correctness-floor');

  const regression = evaluateEfficiencyGate(
    { trials: 35, strictCorrect: 7, totalTokens: 10000 },
    { trials: 35, strictCorrect: 6, totalTokens: 5000 },
  );
  assert.equal(regression.accepted, false);
  assert.equal(regression.reason, 'correctness-regression');

  const passing = evaluateEfficiencyGate(
    { trials: 35, strictCorrect: 7, totalTokens: 10000 },
    { trials: 35, strictCorrect: 9, totalTokens: 6000 },
  );
  assert.equal(passing.accepted, true);
  assert.equal(passing.reason, 'passed');
});

test('isolated Antigravity demo discovers and applies automated-regression-verification skill', (t) => {
  const matches = discover(index, { positionals: ['regression', 'oracle'], values: { kind: 'skill' } });
  const chosen = matches.find((item) => item.name === 'automated-regression-verification');
  assert.ok(chosen);
  assert.equal(chosen.activation, 'manual');

  const projectDir = stage(t);
  const plan = createPlan(root, index, {
    profile: 'antigravity',
    id: 'demo-regression',
    selections: ['automated-regression-verification'],
  });
  assert.equal(plan.manifest.blocked.length, 0);
  const installed = install(plan, projectDir, plan.sha256);

  const instructionsPath = path.join(installed.destination, 'resources/automated-regression-verification/skill-instructions.md');
  assert.ok(fs.existsSync(instructionsPath));

  // Apply the skill's negative-control + boundary-oracle pattern in the isolated project.
  const demoTest = path.join(projectDir, 'deadline.test.mjs');
  fs.writeFileSync(demoTest, `
import test from 'node:test';
import assert from 'node:assert/strict';
const isExpired = (nowMs, deadlineMs) => nowMs >= deadlineMs;
test('boundary and negative control', () => {
  assert.equal(isExpired(999, 1000), false);
  assert.equal(isExpired(1000, 1000), true);
  assert.notEqual(isExpired(999, 1000), true);
});
`);
  const output = execFileSync(process.execPath, ['--test', '--test-reporter=tap', demoTest], {
    cwd: projectDir,
    env: { ...process.env, NODE_TEST_CONTEXT: undefined },
    encoding: 'utf8',
    windowsHide: true,
  });
  assert.match(output, /^ok 1 - boundary and negative control$/m);

  const rolledBack = rollback(projectDir, 'antigravity', 'demo-regression', plan.sha256);
  assert.equal(fs.existsSync(installed.destination), false);
  assert.ok(fs.existsSync(path.join(rolledBack.archived, 'INSTALL.json')));
});

test('discover --any ranks by matched-term count, preserves strict default, and excludes irrelevant entries', () => {
  const synthetic = [
    {
      name: 'two-strong-hits',
      kind: 'skill',
      description: 'alpha beta',
      capabilities: ['alpha', 'beta'],
      dependencies: [],
      compatibility: [],
      entryPoints: ['SKILL.md'],
      verification: { status: 'tested' },
      resources: [{ path: 'SKILL.md', type: 'instructions', description: 'alpha beta', capabilities: ['alpha', 'beta'] }],
    },
    {
      name: 'three-detail-hits',
      kind: 'skill',
      description: 'alpha beta gamma',
      capabilities: [],
      dependencies: [],
      compatibility: [],
      entryPoints: ['SKILL.md'],
      verification: { status: 'tested' },
      resources: [{ path: 'SKILL.md', type: 'instructions', description: '', capabilities: [] }],
    },
    {
      name: 'unrelated-entry',
      kind: 'skill',
      description: 'delta epsilon',
      capabilities: ['delta'],
      dependencies: [],
      compatibility: [],
      entryPoints: ['SKILL.md'],
      verification: { status: 'tested' },
      resources: [{ path: 'SKILL.md', type: 'instructions', description: '', capabilities: [] }],
    },
  ];

  // Strict default excludes partial matches (only three-detail-hits has all 3 terms)
  const strict = discover(synthetic, { positionals: ['alpha', 'beta', 'gamma'], values: { limit: '5' } });
  assert.deepEqual(strict.map((r) => r.name), ['three-detail-hits']);

  // --any returns partial matches, ranks 3-hit entry above 2-hit entry, and excludes 0-hit irrelevant entry
  const partial = discover(synthetic, { positionals: ['alpha', 'beta', 'gamma'], values: { limit: '5', any: true } });
  assert.deepEqual(partial.map((r) => r.name), ['three-detail-hits', 'two-strong-hits']);
});

test('portability accepts legitimate Windows 8.3 short-path aliases and rejects linked ancestors', (t) => {
  const realBase = stage(t);
  const longDir = path.join(realBase, 'runneradmin-style-long-name');
  fs.mkdirSync(longDir);

  if (process.platform === 'win32') {
    if (fs.existsSync('C:\\PROGRA~1')) {
      const progPlan = createPlan(root, index, { profile: 'antigravity', id: 'short-preview', selections: ['portable-agent-contract'] });
      assert.equal(preview(progPlan, 'C:\\PROGRA~1').conflict, false);
    }
    const shortPath = execFileSync('cmd.exe', ['/d', '/c', `for %I in ("${longDir}") do @echo %~sI`], {
      encoding: 'utf8',
      windowsHide: true,
      windowsVerbatimArguments: true,
    }).trim().replace(/^"|"$/g, '');
    const shortPlan = createPlan(root, index, { profile: 'antigravity', id: 'short-alias', selections: ['portable-agent-contract'] });
    assert.equal(preview(shortPlan, shortPath).conflict, false);
    const installed = install(shortPlan, shortPath, shortPlan.sha256);
    assert.ok(fs.existsSync(path.join(installed.destination, 'INSTALL.json')));
    const rolledBack = rollback(shortPath, 'antigravity', 'short-alias', shortPlan.sha256);
    assert.equal(fs.existsSync(installed.destination), false);
    assert.ok(fs.existsSync(path.join(rolledBack.archived, 'INSTALL.json')));
  }

  const linkTarget = stage(t);
  const linkedParent = path.join(realBase, 'linked-parent');
  linkDirectory(linkTarget, linkedParent);
  const nestedTarget = path.join(linkedParent, 'nested');
  fs.mkdirSync(path.join(linkTarget, 'nested'));
  const blockedPlan = createPlan(root, index, { profile: 'antigravity', id: 'blocked-link', selections: ['portable-agent-contract'] });
  assert.throws(() => preview(blockedPlan, nestedTarget), /linked ancestors/);
  assert.throws(() => install(blockedPlan, nestedTarget, blockedPlan.sha256), /linked ancestors/);
});

test('node-sqlite-web-app passive pack excludes .mjs and transfer fixtures pass explicitly', (t) => {
  const target = stage(t);
  const pack = createPlan(root, index, { profile: 'antigravity', id: 'sqlite-skill', selections: ['node-sqlite-web-app'] });
  assert.deepEqual(pack.manifest.blocked, []);
  assert.deepEqual(pack.manifest.files.map((f) => f.sourceFile), ['node-sqlite-web-app/SKILL.md']);
  const installed = install(pack, target, pack.sha256);
  assert.ok(fs.existsSync(path.join(installed.destination, 'resources/node-sqlite-web-app/skill-instructions.md')));
  assert.ok(rollback(target, 'antigravity', 'sqlite-skill', pack.sha256));

  execFileSync(process.execPath, ['--test', path.join(root, 'skills/node-sqlite-web-app/examples/transfer.test.mjs')], {
    cwd: root,
    env: { ...process.env, NODE_TEST_CONTEXT: undefined },
    windowsHide: true,
  });
});
