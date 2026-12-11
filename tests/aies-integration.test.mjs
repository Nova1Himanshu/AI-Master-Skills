import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const project = fileURLToPath(new URL('../', import.meta.url));
function read(relative) {
  return fs.readFileSync(path.join(project, relative), 'utf8');
}
function exists(relative) {
  return fs.existsSync(path.join(project, relative));
}

test('AIES.md canonical master instruction exists at repository root', (t) => {
  assert.ok(exists('AIES.md'), 'AIES.md must exist at repository root');
  const body = read('AIES.md');
  assert.match(body, /# AIES v2\.0 — Adaptive Intelligence & Execution System/);
  assert.match(body, /AIES Canonical Source Information/);
  assert.match(body, /\*\*Version:\*\*\s*2\.0/);
  assert.match(body, /Single canonical source/);
  assert.match(body, /Not duplicated across multiple files/);
});

test('AGENTS.md bootstrap directs agents to AIES.md before substantial work', (t) => {
  const body = read('AGENTS.md');
  assert.match(body, /AIES v2\.0 bootstrap/);
  assert.match(body, /AIES\.md/);
  assert.match(body, /smallest sufficient set of thinking frameworks/);
  assert.match(body, /metadata-first discovery/);
  assert.match(body, /measurable acceptance criteria/);
  assert.match(body, /Simple tasks: use the bootstrap only/);
});

test('AGENTS.md preserves all existing repository-specific instructions', (t) => {
  const body = read('AGENTS.md');
  assert.match(body, /First-time user setup and collective learning/);
  assert.match(body, /optional collective-learning beta/);
  assert.match(body, /START-HERE\.md/);
  assert.match(body, /Coordinated project work/);
  assert.match(body, /CAP-ORCHESTRATION-001/);
});

test('CLAUDE.md reuses existing instructions and references AIES bootstrap', (t) => {
  const body = read('CLAUDE.md');
  assert.match(body, /Claude project instructions/);
  assert.match(body, /AIES\.md/);
  assert.match(body, /AGENTS\.md/);
  assert.match(body, /existing repository rules/);
});

test('GEMINI.md reuses existing instructions and references AIES bootstrap', (t) => {
  const body = read('GEMINI.md');
  assert.match(body, /Gemini project instructions/);
  assert.match(body, /AIES\.md/);
  assert.match(body, /AGENTS\.md/);
  assert.match(body, /existing repository rules/);
});

test('START-HERE.md references AIES.md and preserves onboarding content', (t) => {
  const body = read('START-HERE.md');
  assert.match(body, /AIES v2\.0 master instruction/);
  assert.match(body, /AIES\.md/);
  assert.match(body, /single canonical source/);
  assert.match(body, /optional learning beta/);
  assert.match(body, /Experience Engine controlled beta/);
});

test('README.md references AIES.md and preserves skill index / portability', (t) => {
  const body = read('README.md');
  assert.match(body, /AIES v2\.0 master instruction/);
  assert.match(body, /AIES\.md/);
  assert.match(body, /skill index/i);
  assert.match(body, /Agent portability/);
});

test('docs/operating-guide.md references AIES.md bootstrap and preserves discovery/portability', (t) => {
  const body = read('docs/operating-guide.md');
  assert.match(body, /AIES v2\.0 bootstrap/);
  assert.match(body, /AIES\.md/);
  assert.match(body, /single canonical source/);
  assert.match(body, /Metadata-First/);
  assert.match(body, /Passive Portability vs/);
});

test('AIES.md does not enable collection, publish feedback, install hooks, or alter global settings (consent boundary)', (t) => {
  const body = read('AIES.md');
  assert.match(body, /does not enable collection/);
  assert.match(body, /publish feedback/);
  assert.match(body, /install hooks/);
  assert.match(body, /alter global settings/);
  assert.match(body, /kept separate from optional collective learning/);
});

test('AIES.md integrates with existing capability discovery and metacognition architecture', (t) => {
  const body = read('AIES.md');
  assert.match(body, /SKILL_INDEX\.json/);
  assert.match(body, /skill:discover/);
  assert.match(body, /skill:inspect/);
  assert.match(body, /scripts\/skills\.mjs/);
  assert.match(body, /experience-engine-beta\.md/);
  assert.match(body, /collective-learning\/SKILL\.md/);
  assert.match(body, /cap-orchestration-001\.md/);
  assert.match(body, /npm run validate/);
  assert.match(body, /npm run index:check/);
  assert.match(body, /npm test/);
});

test('No circular instruction loading: AIES.md is canonical source, AGENTS.md bootstraps to it only', (t) => {
  const aies = read('AIES.md');
  const agents = read('AGENTS.md');
  // AIES.md must not require reading AGENTS.md as a prerequisite (that would be circular).
  assert.ok(!aies.includes('read AGENTS.md before'), 'AIES.md must not require AGENTS.md first (circular)');
  // AGENTS.md bootstrap must point to AIES.md as the canonical source.
  assert.ok(agents.includes('AIES.md'), 'AGENTS.md must reference AIES.md');
  assert.ok(agents.includes('canonical'), 'AGENTS.md must call AIES.md canonical');
});

test('Catalog index remains valid and AIES.md is not added as a catalog skill', (t) => {
  const index = JSON.parse(read('SKILL_INDEX.json'));
  assert.equal(index.version, 2);
  assert.ok(Array.isArray(index.skills));
  const names = index.skills.map((s) => s.name);
  assert.ok(!names.includes('AIES'), 'AIES.md must not be registered as a catalog skill');
  assert.ok(!names.includes('aies'), 'AIES.md must not be registered as a catalog skill');
});
