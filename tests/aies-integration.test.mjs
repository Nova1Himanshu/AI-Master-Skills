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

test('AGENTS.md preserves pre-AIES operating behavior as default (no AIES bootstrap)', (t) => {
  const body = read('AGENTS.md');
  // Pre-AIES default: no always-loaded bootstrap directing to AIES.md
  assert.ok(!body.includes('AIES v2.0 bootstrap'), 'AGENTS.md must not have always-loaded AIES bootstrap');
  assert.ok(!body.includes('Discovers and reads'), 'AGENTS.md must not direct agents to AIES.md before substantial work');
  // Existing instructions preserved
  assert.match(body, /First-time user setup and collective learning/);
  assert.match(body, /optional collective-learning beta/);
  assert.match(body, /START-HERE\.md/);
  assert.match(body, /Coordinated project work/);
  assert.match(body, /CAP-ORCHESTRATION-001/);
});

test('AIES-ROUTER.md minimal optional router exists', (t) => {
  assert.ok(exists('AIES-ROUTER.md'), 'AIES-ROUTER.md must exist');
  const body = read('AIES-ROUTER.md');
  assert.match(body, /Minimal Optional Intelligence Router/);
  assert.match(body, /100–200 tokens/);
  assert.match(body, /Zero framework activation/);
  assert.match(body, /explicitly opt-in/);
});

test('Nine independently retrievable framework modules exist', (t) => {
  const fwDir = 'frameworks';
  assert.ok(exists(fwDir), 'frameworks/ directory must exist');
  const expected = [
    'framework-1-thinking-partner.md',
    'framework-2-ruthless-critic.md',
    'framework-3-reverse-engineer.md',
    'framework-4-expert-simulator.md',
    'framework-5-decision-architect.md',
    'framework-6-opportunity-hunter.md',
    'framework-7-learning-accelerator.md',
    'framework-8-system-builder.md',
    'framework-9-knowledge-extractor.md',
  ];
  for (const name of expected) {
    assert.ok(exists(path.join(fwDir, name)), `Framework module ${name} must exist`);
    const body = read(path.join(fwDir, name));
    assert.match(body, /Derived from AIES\.md/, `${name} must be derived from AIES.md`);
    assert.match(body, /Canonical source: AIES\.md/, `${name} must declare canonical source`);
  }
});

test('CLAUDE.md preserves existing instructions (no AIES bootstrap)', (t) => {
  const body = read('CLAUDE.md');
  assert.match(body, /Claude project instructions/);
  assert.match(body, /AGENTS\.md/);
  assert.match(body, /existing repository rules/);
  assert.ok(!body.includes('AIES\.md'), 'CLAUDE.md must not reference AIES.md');
});

test('GEMINI.md preserves existing instructions (no AIES bootstrap)', (t) => {
  const body = read('GEMINI.md');
  assert.match(body, /Gemini project instructions/);
  assert.match(body, /AGENTS\.md/);
  assert.match(body, /existing repository rules/);
  assert.ok(!body.includes('AIES\.md'), 'GEMINI.md must not reference AIES.md');
});

test('START-HERE.md preserves onboarding content (no AIES reference)', (t) => {
  const body = read('START-HERE.md');
  assert.match(body, /Start here/);
  assert.match(body, /optional learning beta/);
  assert.match(body, /Experience Engine controlled beta/);
  assert.ok(!body.includes('AIES v2.0 master instruction'), 'START-HERE.md must not reference AIES master instruction');
});

test('README.md documents quick start, supported agents and passive portability (no AIES reference)', (t) => {
  const body = read('README.md');
  assert.match(body, /Quick start/);
  assert.match(body, /Supported agents/);
  assert.match(body, /passive portability/i);
  assert.ok(!body.includes('AIES v2.0 master instruction'), 'README.md must not reference AIES master instruction');
});

test('docs/operating-guide.md preserves discovery and portability (no AIES bootstrap)', (t) => {
  const body = read('docs/operating-guide.md');
  assert.match(body, /Metadata-First/);
  assert.match(body, /Passive Portability vs/);
  assert.ok(!body.includes('AIES v2.0 bootstrap'), 'docs/operating-guide.md must not reference AIES bootstrap');
});

test('AIES.md consent boundary preserved', (t) => {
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

test('No circular instruction loading: AIES.md is canonical source, AGENTS.md does not require it first', (t) => {
  const aies = read('AIES.md');
  const agents = read('AGENTS.md');
  assert.ok(!aies.includes('read AGENTS.md before'), 'AIES.md must not require AGENTS.md first (circular)');
  assert.ok(!agents.includes('Discovers and reads'), 'AGENTS.md must not require AIES.md first (circular)');
});

test('Catalog index remains valid and AIES.md is not added as a catalog skill', (t) => {
  const index = JSON.parse(read('SKILL_INDEX.json'));
  assert.equal(index.version, 2);
  assert.ok(Array.isArray(index.skills));
  const names = index.skills.map((s) => s.name);
  assert.ok(!names.includes('AIES'), 'AIES.md must not be registered as a catalog skill');
  assert.ok(!names.includes('aies'), 'AIES.md must not be registered as a catalog skill');
});

test('Framework modules do not create independently maintained conflicting instructions', (t) => {
  for (let i = 1; i <= 9; i++) {
    const body = read(`frameworks/framework-${i}-${['thinking-partner','ruthless-critic','reverse-engineer','expert-simulator','decision-architect','opportunity-hunter','learning-accelerator','system-builder','knowledge-extractor'][i-1]}.md`);
    // Each module must point back to AIES.md as canonical source, not be self-contained
    assert.match(body, /Canonical source: AIES\.md/);
    // Each module must be concise (under 500 tokens approx = 2000 chars)
    assert.ok(body.length < 2000, `Framework module ${i} must be concise`);
  }
});
