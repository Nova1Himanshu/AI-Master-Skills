#!/usr/bin/env node
// Task 3: Test verification — targeted vs full suite
// Standard: `npm test` runs ALL 8 test files (~126KB)
// Optimized: run only the affected test file (tests/registry.test.mjs)
//
// RULE: Targeted tests are permitted during development.
//       Full-suite verification (`npm test`) is MANDATORY before integration.
//
// WHY TARGETED TESTS TOOK NEARLY AS LONG AS FULL SUITE:
//   registry.test.mjs alone contains slow git import/export sub-tests
//   (~15-20s each: "imports reviewed Git blobs", "imports literal cross-directory
//   Git resources", "supports non-native catalog entries"). Those dominate the
//   ~71s runtime. The other 7 test files add minimal time, so running registry
//   alone takes almost as long as the full suite. Targeted tests save context
//   tokens, not necessarily wall-clock time.

import { RESULTS_DIR, estimateTokens, nowMs, writeResult } from './measure-task.mjs';
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const TASK_ID = 'task-3-tests';
const ROOT = process.cwd();
const TESTS_DIR = path.join(ROOT, 'tests');
const ALL_TESTS = fs.readdirSync(TESTS_DIR).filter(f => f.endsWith('.test.mjs')).sort();
const AFFECTED_TEST = 'tests/registry.test.mjs';

async function standardMode() {
  const start = nowMs();
  let interventions = 0;
  let tokenEstimate = 0;

  for (const f of ALL_TESTS) {
    tokenEstimate += estimateTokens(fs.readFileSync(path.join(TESTS_DIR, f), 'utf8'));
  }

  let exitCode;
  try {
    const stdout = execSync('node --test tests/*.test.mjs', { cwd: ROOT, encoding: 'utf8', timeout: 180000 });
    exitCode = 0;
  } catch (e) {
    exitCode = e.status;
    interventions++;
  }

  const elapsed = Number(nowMs() - start);
  const correctness = exitCode === 0 ? 'pass' : 'fail';

  writeResult(TASK_ID, 'standard', {
    tokenEstimate,
    execTimeMs: Math.round(elapsed),
    correctness,
    humanInterventions: interventions,
    method: 'full test suite (all 8 test files) — MANDATORY before integration',
    testsRun: ALL_TESTS.length,
    exitCode: exitCode ?? -1,
    estimateNote: 'context-size heuristic (chars/4), not actual model token count',
  });
  return { tokenEstimate, execTimeMs: Math.round(elapsed), correctness, humanInterventions: interventions };
}

async function optimizedMode() {
  const start = nowMs();
  let interventions = 0;

  const affectedText = fs.readFileSync(path.join(ROOT, AFFECTED_TEST), 'utf8');
  const tokenEstimate = estimateTokens(affectedText);

  let exitCode;
  try {
    const stdout = execSync(`node --test ${AFFECTED_TEST}`, { cwd: ROOT, encoding: 'utf8', timeout: 120000 });
    exitCode = 0;
  } catch (e) {
    exitCode = e.status;
    interventions++;
  }

  const elapsed = Number(nowMs() - start);
  const correctness = exitCode === 0 ? 'pass' : 'fail';

  writeResult(TASK_ID, 'optimized', {
    tokenEstimate,
    execTimeMs: Math.round(elapsed),
    correctness,
    humanInterventions: interventions,
    method: 'targeted test file only (registry.test.mjs) — development use; full suite required before integration',
    testsRun: 1,
    exitCode: exitCode ?? -1,
    estimateNote: 'context-size heuristic (chars/4), not actual model token count',
    targetedTimeNote: 'registry.test.mjs contains slow git import/export sub-tests (~15-20s each), so targeted run takes ~71s; full suite adds minimal extra time',
  });
  return { tokenEstimate, execTimeMs: Math.round(elapsed), correctness, humanInterventions: interventions };
}

async function main() {
  console.log('=== Task 3: Test Verification (registry tests) ===');
  const s = await standardMode();
  const o = await optimizedMode();
  console.log(`Standard:  ${s.tokenEstimate} tokens est, ${s.execTimeMs}ms, ${s.correctness}, ${s.humanInterventions} interventions`);
  console.log(`Optimized: ${o.tokenEstimate} tokens est, ${o.execTimeMs}ms, ${o.correctness}, ${o.humanInterventions} interventions`);
  const saved = s.tokenEstimate - o.tokenEstimate;
  console.log(`Tokens saved: ${saved} (${((saved / s.tokenEstimate) * 100).toFixed(1)}% reduction)`);
  console.log('NOTE: all estimates are context-size heuristics (chars/4), not actual model token consumption.');
  console.log('Targeted test time note: registry.test.mjs contains slow git import/export sub-tests (~15-20s each);');
  console.log('  targeted run (~71s) nearly equals full suite (~72s) because those sub-tests dominate runtime.');
}

main().catch(e => { console.error(e); process.exit(1); });
