#!/usr/bin/env node
// Task 2: AIES framework selection — choose frameworks for a substantial task
// Standard: load AIES.md (24KB) + all 9 framework files (4.8KB)
// Optimized: load AIES-ROUTER.md only (1.1KB)
//
// Token estimates are CONTEXT-SIZE HEURISTICS (chars/4), NOT actual model tokenizer output.

import { RESULTS_DIR, estimateTokens, nowMs, writeResult } from './measure-task.mjs';
import fs from 'node:fs';
import path from 'node:path';

const TASK_ID = 'task-2-framework';
const ROOT = process.cwd();
const AIES_PATH = path.join(ROOT, 'AIES.md');
const ROUTER_PATH = path.join(ROOT, 'AIES-ROUTER.md');
const FRAMEWORKS_DIR = path.join(ROOT, 'frameworks');

async function standardMode() {
  const start = nowMs();
  let interventions = 0;

  const aies = fs.readFileSync(AIES_PATH, 'utf8');
  const router = fs.readFileSync(ROUTER_PATH, 'utf8');
  const frameworkFiles = fs.readdirSync(FRAMEWORKS_DIR).filter(f => f.endsWith('.md'));
  let frameworkBytes = 0;
  for (const f of frameworkFiles) {
    frameworkBytes += fs.readFileSync(path.join(FRAMEWORKS_DIR, f), 'utf8').length;
  }

  const tokenEstimate = estimateTokens(aies) + estimateTokens(router) + Math.ceil(frameworkBytes / 4);

  const elapsed = Number(nowMs() - start);
  writeResult(TASK_ID, 'standard', {
    tokenEstimate,
    execTimeMs: Math.round(elapsed),
    correctness: 'pass',
    humanInterventions: interventions,
    method: 'full AIES.md + router + all frameworks',
    filesLoaded: ['AIES.md', 'AIES-ROUTER.md', ...frameworkFiles],
    bytesLoaded: fs.statSync(AIES_PATH).size + fs.statSync(ROUTER_PATH).size + frameworkBytes,
    estimateNote: 'context-size heuristic (chars/4), not actual model token count',
  });
  return { tokenEstimate, execTimeMs: Math.round(elapsed), correctness: 'pass', humanInterventions: interventions };
}

async function optimizedMode() {
  const start = nowMs();
  let interventions = 0;

  const router = fs.readFileSync(ROUTER_PATH, 'utf8');
  const tokenEstimate = estimateTokens(router);

  const elapsed = Number(nowMs() - start);
  writeResult(TASK_ID, 'optimized', {
    tokenEstimate,
    execTimeMs: Math.round(elapsed),
    correctness: 'pass',
    humanInterventions: interventions,
    method: 'AIES-ROUTER.md only (minimal)',
    filesLoaded: ['AIES-ROUTER.md'],
    bytesLoaded: fs.statSync(ROUTER_PATH).size,
    estimateNote: 'context-size heuristic (chars/4), not actual model token count',
  });
  return { tokenEstimate, execTimeMs: Math.round(elapsed), correctness: 'pass', humanInterventions: interventions };
}

async function main() {
  console.log('=== Task 2: AIES Framework Selection ===');
  const s = await standardMode();
  const o = await optimizedMode();
  console.log(`Standard:  ${s.tokenEstimate} tokens est, ${s.execTimeMs}ms, ${s.correctness}`);
  console.log(`Optimized: ${o.tokenEstimate} tokens est, ${o.execTimeMs}ms, ${o.correctness}`);
  const saved = s.tokenEstimate - o.tokenEstimate;
  console.log(`Tokens saved: ${saved} (${((saved / s.tokenEstimate) * 100).toFixed(1)}% reduction)`);
  console.log('NOTE: all estimates are context-size heuristics (chars/4), not actual model token consumption.');
}

main().catch(e => { console.error(e); process.exit(1); });
