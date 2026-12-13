#!/usr/bin/env node
// Task 3: Test verification — run registry tests only
// Standard: `npm test` runs ALL 8 test files (~126KB)
// Optimized: run only the affected test file (tests/registry.test.mjs)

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

  // Estimate tokens: all test files loaded + npm overhead
  for (const f of ALL_TESTS) {
    tokenEstimate += estimateTokens(fs.readFileSync(path.join(TESTS_DIR, f), 'utf8'));
  }

  let exitCode;
  try {
    exitCode = execSync('node --test tests/*.test.mjs', { cwd: ROOT, encoding: 'utf8', timeout: 120000 });
  } catch (e) {
    exitCode = e.status;
    interventions++;
  }

  const elapsed = Number(nowMs() - start);
  const stdout = exitCode === null ? '' : String(exitCode);
  const passCount = (stdout.match(/pass (\d+)/) || [0])[1];
  const failCount = (stdout.match(/fail (\d+)/) || [0])[1];
  const correctness = failCount === '0' ? 'pass' : 'fail';

  writeResult(TASK_ID, 'standard', {
    tokenEstimate,
    execTimeMs: Math.round(elapsed),
    correctness,
    humanInterventions: interventions,
    method: 'full test suite (all 8 test files)',
    testsRun: ALL_TESTS.length,
    exitCode: exitCode ?? -1,
    passCount: passCount || '0',
    failCount: failCount || '0',
  });
  return { tokenEstimate, execTimeMs: Math.round(elapsed), correctness, humanInterventions: interventions };
}

async function optimizedMode() {
  const start = nowMs();
  let interventions = 0;

  // Estimate tokens: only affected test file
  const affectedText = fs.readFileSync(path.join(ROOT, AFFECTED_TEST), 'utf8');
  const tokenEstimate = estimateTokens(affectedText);

  let exitCode;
  try {
    exitCode = execSync(`node --test ${AFFECTED_TEST}`, { cwd: ROOT, encoding: 'utf8', timeout: 120000 });
  } catch (e) {
    exitCode = e.status;
    interventions++;
  }

  const elapsed = Number(nowMs() - start);
  const stdout = exitCode === null ? '' : String(exitCode);
  const passCount = (stdout.match(/pass (\d+)/) || [0])[1];
  const failCount = (stdout.match(/fail (\d+)/) || [0])[1];
  const correctness = failCount === '0' ? 'pass' : 'fail';

  writeResult(TASK_ID, 'optimized', {
    tokenEstimate,
    execTimeMs: Math.round(elapsed),
    correctness,
    humanInterventions: interventions,
    method: 'targeted test file only (registry.test.mjs)',
    testsRun: 1,
    exitCode: exitCode ?? -1,
    passCount: passCount || '0',
    failCount: failCount || '0',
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
}

main().catch(e => { console.error(e); process.exit(1); });
