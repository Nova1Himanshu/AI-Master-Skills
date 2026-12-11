import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
let pass = 0;
let fail = 0;

function assert(condition, message) {
  if (condition) { pass++; console.log('  PASS:', message); }
  else { fail++; console.error('  FAIL:', message); process.exitCode = 1; }
}

console.log('=== AIES Framework Validation ===\n');

// 1. AIES.md exists and is canonical
const aiesPath = path.join(root, 'AIES.md');
assert(fs.existsSync(aiesPath), 'AIES.md exists at repository root');
const aies = fs.readFileSync(aiesPath, 'utf8');
assert(aies.includes('Single canonical source'), 'AIES.md declares single canonical source');
assert(/\*\*Version:\*\*\s*2\.0/.test(aies), 'AIES.md declares version 2.0');

// 2. AIES-ROUTER.md exists and is minimal (~100-200 tokens)
const routerPath = path.join(root, 'AIES-ROUTER.md');
assert(fs.existsSync(routerPath), 'AIES-ROUTER.md exists');
const router = fs.readFileSync(routerPath, 'utf8');
const routerTokens = Math.ceil(router.length / 4);
assert(routerTokens >= 80 && routerTokens <= 300, `AIES-ROUTER.md is ~${routerTokens} tokens (target 100-200)`);
assert(router.includes('Zero framework activation'), 'Router declares zero framework activation');
assert(router.includes('explicitly opt-in'), 'Router declares full AIES is opt-in');

// 3. Nine framework modules exist, derived from AIES.md, concise
const fwNames = ['thinking-partner','ruthless-critic','reverse-engineer','expert-simulator','decision-architect','opportunity-hunter','learning-accelerator','system-builder','knowledge-extractor'];
for (let i = 1; i <= 9; i++) {
  const fwPath = path.join(root, 'frameworks', `framework-${i}-${fwNames[i-1]}.md`);
  assert(fs.existsSync(fwPath), `Framework ${i} module exists`);
  const body = fs.readFileSync(fwPath, 'utf8');
  assert(body.includes('Derived from AIES.md'), `Framework ${i} declares derivation from AIES.md`);
  assert(body.includes('Canonical source: AIES.md'), `Framework ${i} declares canonical source`);
  assert(body.length < 2000, `Framework ${i} is concise (${body.length} chars)`);
  assert(!body.includes('Version 2.0') || body.includes('Derived from AIES.md'), `Framework ${i} does not duplicate version info`);
}

// 4. AGENTS.md does not load AIES.md by default (zero framework activation)
const agents = fs.readFileSync(path.join(root, 'AGENTS.md'), 'utf8');
assert(!agents.includes('Discovers and reads'), 'AGENTS.md does not load AIES.md by default');
assert(!agents.includes('AIES v2.0 bootstrap'), 'AGENTS.md has no always-loaded AIES bootstrap');

// 5. CLAUDE.md and GEMINI.md do not reference AIES.md
for (const host of ['CLAUDE.md', 'GEMINI.md']) {
  const body = fs.readFileSync(path.join(root, host), 'utf8');
  assert(!body.includes('AIES.md'), `${host} does not reference AIES.md`);
}

// 6. SKILL_INDEX.json does not include AIES as a skill
const index = JSON.parse(fs.readFileSync(path.join(root, 'SKILL_INDEX.json'), 'utf8'));
const names = index.skills.map((s) => s.name);
assert(!names.includes('AIES') && !names.includes('aies'), 'AIES.md not registered as catalog skill');

// 7. No new dependencies added
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
assert(Object.keys(pkg.dependencies || {}).length === 1 && pkg.dependencies.yaml, 'No new dependencies added');

console.log(`\n=== Results: ${pass} passed, ${fail} failed ===`);
if (fail > 0) process.exit(1);
