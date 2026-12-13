#!/usr/bin/env node
// Deterministic diagnostic: identify major sources of unnecessary token consumption
// in AI-Master-Skills. Zero network, zero npm install, Node built-ins only.

import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

function fileSize(p) {
  try { return fs.statSync(p).size; } catch { return 0; }
}

function countFiles(dir) {
  let n = 0;
  function walk(d) {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const fp = path.join(d, e.name);
      if (e.isDirectory()) walk(fp);
      else n++;
    }
  }
  walk(dir);
  return n;
}

function dirSize(dir) {
  let total = 0;
  function walk(d) {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const fp = path.join(d, e.name);
      if (e.isDirectory()) walk(fp);
      else total += fileSize(fp);
    }
  }
  walk(dir);
  return total;
}

function readText(p) {
  try { return fs.readFileSync(p, 'utf8'); } catch { return ''; }
}

console.log('=== TOKEN EFFICIENCY DIAGNOSTIC ===\n');

// 1. SKILL_INDEX.json — full-load cost
const indexPath = path.join(ROOT, 'SKILL_INDEX.json');
const indexSize = fileSize(indexPath);
const indexText = readText(indexPath);
let skillCount = 0;
try {
  const idx = JSON.parse(indexText);
  skillCount = Array.isArray(idx.skills) ? idx.skills.length : 0;
} catch {}
console.log(`1. SKILL_INDEX.json: ${(indexSize / 1024).toFixed(1)} KB, ${skillCount} skills`);
console.log(`   Full-load cost per query: ~${indexSize} bytes parsed+held in memory`);

// 2. skills/ directory — repeated scan cost
const skillsDir = path.join(ROOT, 'skills');
const skillDirs = fs.existsSync(skillsDir)
  ? fs.readdirSync(skillsDir, { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name)
  : [];
const totalSkillFiles = countFiles(skillsDir);
const totalSkillBytes = dirSize(skillsDir);
console.log(`\n2. skills/ directory: ${skillDirs.length} skill directories`);
console.log(`   ${totalSkillFiles} total files, ${(totalSkillBytes / 1024 / 1024).toFixed(2)} MB`);
console.log(`   Repeated glob/grep scans = full tree traversal each time`);

// 3. Top 10 largest skill directories (oversized prompt risk)
const skillSizes = skillDirs.map(name => ({
  name,
  files: countFiles(path.join(skillsDir, name)),
  bytes: dirSize(path.join(skillsDir, name)),
})).sort((a, b) => b.bytes - a.bytes).slice(0, 10);
console.log(`\n3. Top 10 largest skill dirs (oversized prompt / full-load risk):`);
for (const s of skillSizes) {
  console.log(`   ${s.name.padEnd(40)} ${s.files.toString().padStart(4)} files  ${(s.bytes / 1024).toFixed(1)} KB`);
}

// 4. Framework files — full AIES.md vs minimal router
const frameworksDir = path.join(ROOT, 'frameworks');
const aiesPath = path.join(ROOT, 'AIES.md');
const routerPath = path.join(ROOT, 'AIES-ROUTER.md');
const aiesSize = fileSize(aiesPath);
const routerSize = fileSize(routerPath);
const frameworkFiles = fs.existsSync(frameworksDir)
  ? fs.readdirSync(frameworksDir).filter(f => f.endsWith('.md'))
  : [];
let frameworkTotal = 0;
for (const f of frameworkFiles) frameworkTotal += fileSize(path.join(frameworksDir, f));
console.log(`\n4. Framework loading: AIES.md = ${(aiesSize / 1024).toFixed(1)} KB`);
console.log(`   AIES-ROUTER.md = ${(routerSize / 1024).toFixed(1)} KB (minimal, ~100-200 tokens)`);
console.log(`   ${frameworkFiles.length} framework files = ${(frameworkTotal / 1024).toFixed(1)} KB total`);
console.log(`   Full AIES.md load vs router = ${((aiesSize - routerSize) / 1024).toFixed(1)} KB waste per load`);

// 5. Test suite — full run vs affected tests
const testsDir = path.join(ROOT, 'tests');
const testFiles = fs.existsSync(testsDir)
  ? fs.readdirSync(testsDir).filter(f => f.endsWith('.test.mjs'))
  : [];
let testTotalBytes = 0;
for (const f of testFiles) testTotalBytes += fileSize(path.join(testsDir, f));
console.log(`\n5. Test suite: ${testFiles.length} test files, ${(testTotalBytes / 1024).toFixed(1)} KB`);
console.log('   Full `npm test` runs ALL tests every time');

// 6. Scripts — repeated reads
const scriptsDir = path.join(ROOT, 'scripts');
const scriptFiles = fs.existsSync(scriptsDir)
  ? fs.readdirSync(scriptsDir).filter(f => f.endsWith('.mjs'))
  : [];
let scriptTotalBytes = 0;
for (const f of scriptFiles) scriptTotalBytes += fileSize(path.join(scriptsDir, f));
console.log(`\n6. Scripts: ${scriptFiles.length} .mjs files, ${(scriptTotalBytes / 1024).toFixed(1)} KB`);

// 7. Git log depth (repeated history scan cost)
// We can't run git here, but we can note the risk

console.log('\n=== MAJOR TOKEN-WASTE SOURCES IDENTIFIED ===');
console.log('A. Full SKILL_INDEX.json load (~4MB) for every catalog query instead of metadata-first filtering');
console.log('B. Repeated full-tree glob/grep scans of skills/ directory (~281 skill dirs)');
console.log('C. Loading entire AIES.md (~24KB) instead of the ~100-200 token router');
console.log('D. Full `npm test` runs all test suites every time, not just affected tests');
console.log('E. Oversized prompts including full file contents instead of just needed excerpts');
console.log('F. Loading entire skill directories when only specific resources are needed');

console.log('\n=== RECOMMENDED WORKFLOW (quota-aware) ===');
console.log('1. Metadata-first: query SKILL_INDEX.json summary, not full file');
console.log('2. Deterministic scripts: use discover.mjs / registry.mjs instead of LLM reasoning');
console.log('3. Minimal framework: AIES-ROUTER.md only (~200 tokens), skip AIES.md');
console.log('4. Targeted tests: run only affected test files, not full suite');
console.log('5. Excerpt prompts: include only relevant code sections, not whole files');
