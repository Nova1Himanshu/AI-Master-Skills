import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { readIndex, discover } from '../scripts/discover.mjs';
import { createPlan, preview, install, rollback } from '../scripts/portability.mjs';
import { digest } from '../scripts/registry.mjs';
import { verifyOutput, evaluateEfficiencyGate } from '../portability/verifier.mjs';
import { runVerifiedTool } from '../portability/tool-runner.mjs';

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

test('permission-controlled tool runner requires confirmation, tested status, and exact SHA-256', (t) => {
  const workDir = stage(t);
  const rev = 'a'.repeat(40);
  const toolRel = 'examples/oracle.test.mjs';
  const toolBytes = fs.readFileSync(path.join(root, 'skills/automated-regression-verification', toolRel));
  const toolSha = digest(toolBytes);

  const request = { event: 'tool.requested', role: 'operator', action: 'scene.update', candidate: rev, target: rev };
  const grant = { role: 'operator', action: 'scene.update', candidate: rev, target: rev, confirmed: true, scriptSha256: toolSha };

  assert.throws(() => runVerifiedTool({
    root, index, entryName: 'automated-regression-verification', resourcePath: toolRel,
    cwd: workDir, request, grant: { ...grant, confirmed: false },
  }), /Explicit human confirmation/);

  assert.throws(() => runVerifiedTool({
    root, index, entryName: 'automated-regression-verification', resourcePath: toolRel,
    cwd: workDir, request, grant: { ...grant, scriptSha256: '0'.repeat(64) },
  }), /SHA-256/);

  const res = runVerifiedTool({
    root, index, entryName: 'automated-regression-verification', resourcePath: toolRel,
    cwd: workDir, request, grant, args: ['--test'],
  });
  assert.equal(res.status, 'executed');
  assert.equal(res.sha256, toolSha);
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
  execFileSync(process.execPath, ['--test', demoTest], { cwd: projectDir, windowsHide: true });

  const rolledBack = rollback(projectDir, 'antigravity', 'demo-regression', plan.sha256);
  assert.equal(fs.existsSync(installed.destination), false);
  assert.ok(fs.existsSync(path.join(rolledBack.archived, 'INSTALL.json')));
});
