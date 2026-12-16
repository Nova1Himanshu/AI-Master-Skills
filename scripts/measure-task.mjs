#!/usr/bin/env node
// Measure standard vs optimized execution of matched tasks.
// Records: token estimate, correctness, execution time, human interventions.
// Node built-ins only. Zero network.

import fs from 'node:fs';
import path from 'node:path';

const RESULTS_DIR = path.join(process.cwd(), 'results');
if (!fs.existsSync(RESULTS_DIR)) fs.mkdirSync(RESULTS_DIR, { recursive: true });

const SESSION_ID = Date.now().toString(36);

function estimateTokens(text) {
  // CONTEXT-SIZE HEURISTIC: 1 token ≈ 4 chars for English/code.
  // This is NOT actual model token consumption. Real token counts depend on the
  // specific model tokenizer (BPE/tiktoken/sentencepiece) and will differ.
  return Math.ceil(text.length / 4);
}

function nowMs() { return process.hrtime.bigint() / 1000000n; }

function writeResult(taskId, mode, record) {
  const file = path.join(RESULTS_DIR, `${taskId}-${mode}.json`);
  fs.writeFileSync(file, JSON.stringify({ sessionId: SESSION_ID, taskId, mode, ...record }, null, 2));
  return file;
}

function summary() {
  const files = fs.readdirSync(RESULTS_DIR).filter(f => f.endsWith('.json'));
  const records = files.map(f => JSON.parse(fs.readFileSync(path.join(RESULTS_DIR, f), 'utf8')));
  console.log(`\n=== SESSION SUMMARY (${records.length} measurements) ===`);
  console.log(`Session ID: ${SESSION_ID}`);
  const byTask = {};
  for (const r of records) {
    if (!byTask[r.taskId]) byTask[r.taskId] = {};
    byTask[r.taskId][r.mode] = r;
  }
  for (const [taskId, modes] of Object.entries(byTask)) {
    const s = modes.standard; const o = modes.optimized;
    if (!s || !o) continue;
    const tokenRatio = ((o.tokenEstimate / s.tokenEstimate) * 100).toFixed(1);
    const timeRatio = ((o.execTimeMs / s.execTimeMs) * 100).toFixed(1);
    console.log(`\n${taskId}:`);
    console.log(`  Token estimate:  standard=${s.tokenEstimate}  optimized=${o.tokenEstimate}  (${tokenRatio}% of standard)`);
    console.log(`  Exec time:       standard=${s.execTimeMs}ms  optimized=${o.execTimeMs}ms  (${timeRatio}% of standard)`);
    console.log(`  Correctness:     standard=${s.correctness}  optimized=${o.correctness}`);
    console.log(`  Human interventions: standard=${s.humanInterventions}  optimized=${o.humanInterventions}`);
    const saved = s.tokenEstimate - o.tokenEstimate;
    console.log(`  Tokens saved:    ${saved} (${((saved / s.tokenEstimate) * 100).toFixed(1)}% reduction)`);
  }
}

export { RESULTS_DIR, estimateTokens, nowMs, writeResult, summary, SESSION_ID };
