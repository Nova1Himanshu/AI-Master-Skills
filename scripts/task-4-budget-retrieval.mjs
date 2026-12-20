#!/usr/bin/env node
// Task 4: Budget-aware skill retrieval — baseline vs optimized.
//
// Compares two matched modes for the identical synthetic task:
//   "Discover skills matching <query> and load their entry-point instructions."
//
//   standard (baseline):   load full SKILL_INDEX.json into context, manual scan,
//                          then read every matched SKILL.md in full (no budget,
//                          no dedup, no selective loading).
//   optimized:             metadata-first discover via scripts/discover.mjs,
//                          selective entry-point loading under a token budget
//                          (scripts/budget-retrieval.mjs), with deduplication
//                          and explicit abstention when context exceeds budget.
//
// Token estimates are CONTEXT-SIZE HEURISTICS (chars / 4), NOT actual model
// tokenizer output. Real consumption depends on the model tokenizer.
//
// Usage: node scripts/task-4-budget-retrieval.mjs

import { RESULTS_DIR, estimateTokens, nowMs, writeResult } from './measure-task.mjs';
import { discover, readIndex } from './discover.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const TASK_ID = 'task-4-budget-retrieval';
const QUERY = 'git worktree';
const BUDGET_TOKENS = 4000;
const LIMIT = 5;
const ROOT = process.cwd();
const INDEX_PATH = path.join(ROOT, 'SKILL_INDEX.json');

const DISCOVER_ARGS = (limit) => ({
  values: { kind: undefined, type: undefined, compatibility: undefined, limit: String(limit), any: false },
  positionals: [QUERY],
});

async function standardMode() {
  const start = nowMs();
  let interventions = 0;

  // Baseline: load entire index (3.9MB) into context, then manual scan.
  let raw = '';
  try {
    raw = fs.readFileSync(INDEX_PATH, 'utf8');
  } catch {
    interventions++;
  }
  const indexTokenEstimate = estimateTokens(raw);

  let skills;
  try {
    skills = JSON.parse(raw).skills;
  } catch {
    skills = [];
    interventions++;
  }

  const qTokens = QUERY.toLowerCase().split(/\s+/);
  const matched = [];
  for (const skill of skills) {
    const haystack = `${skill.name} ${skill.description} ${(skill.capabilities || []).join(' ')}`.toLowerCase();
    let match = true;
    for (const q of qTokens) {
      if (!haystack.includes(q)) { match = false; break; }
    }
    if (match) matched.push(skill);
  }

  // Read every matched SKILL.md in full (no budget, no selective loading).
  const loaded = [];
  let skillsReadBytes = 0;
  for (const skill of matched.slice(0, LIMIT)) {
    const entryPoint = skill.path; // skills/<name>/<entry>
    const entryPath = path.join(ROOT, entryPoint);
    let body = '';
    try { body = fs.readFileSync(entryPath, 'utf8'); } catch { interventions++; }
    skillsReadBytes += body.length;
    loaded.push({ name: skill.name, entryPoint, bytes: Buffer.byteLength(body, 'utf8') });
  }

  const tokenEstimate = indexTokenEstimate + estimateTokens(JSON.stringify(loaded)) + Math.ceil(skillsReadBytes / 4);
  const elapsed = Number(nowMs() - start);
  const correctness = matched.length > 0 ? 'pass' : 'fail';
  writeResult(TASK_ID, 'standard', {
    tokenEstimate,
    execTimeMs: Math.round(elapsed),
    correctness,
    humanInterventions: interventions,
    resultCount: matched.length,
    method: 'full index load + manual scan + read all matched SKILL.md in full, no budget/dedup',
    indexSizeBytes: raw.length,
    skillsScanned: skills.length,
    skillsRead: loaded.length,
    skillsReadBytes,
    estimateNote: 'context-size heuristic (chars/4), not actual model token count',
  });
  return { tokenEstimate, execTimeMs: Math.round(elapsed), correctness, humanInterventions: interventions };
}

async function optimizedMode() {
  const start = nowMs();
  let interventions = 0;

  // Optimized: metadata-first budget-aware retrieval (selective entry-point
  // loading, deduplication, abstention). One deterministic script, no full
  // index load into prompt context.
  let stdout = '';
  try {
    stdout = execSync(
      `node scripts/budget-retrieval.mjs "${QUERY}" --budget-tokens ${BUDGET_TOKENS} --limit ${LIMIT}`,
      { cwd: ROOT, encoding: 'utf8', windowsHide: true },
    );
  } catch (error) {
    interventions++;
    stdout = error.stdout ? error.stdout.toString() : '';
  }

  let report;
  try { report = JSON.parse(stdout); } catch { report = {}; interventions++; }

  const tokenEstimate = estimateTokens(QUERY) + (report.totalTokens ?? 0) + estimateTokens(JSON.stringify({ selected: report.selected, skipped: report.skipped }));
  const elapsed = Number(nowMs() - start);
  const correctness = report.abstained ? 'abstained' : ((report.selected?.length ?? 0) > 0 ? 'pass' : 'fail');
  writeResult(TASK_ID, 'optimized', {
    tokenEstimate,
    execTimeMs: Math.round(elapsed),
    correctness,
    humanInterventions: interventions,
    resultCount: report.selected?.length ?? 0,
    method: 'metadata-first budget-aware retrieval (selective entry-point load, dedup, abstention)',
    indexSizeBytes: 0, // not loaded into prompt context
    skillsScanned: report.candidatesExamined ?? 0,
    skillsRead: report.selected?.length ?? 0,
    skillsReadBytes: report.totalBytes ?? 0,
    abstained: report.abstained ?? false,
    abstainReason: report.abstainReason ?? null,
    withinBudget: report.withinBudget ?? false,
    estimateNote: 'context-size heuristic (chars/4), not actual model token count',
  });
  return { tokenEstimate, execTimeMs: Math.round(elapsed), correctness, humanInterventions: interventions, abstained: report.abstained };
}

async function main() {
  console.log('=== Task 4: Budget-Aware Skill Retrieval ("git worktree") ===');
  const s = await standardMode();
  const o = await optimizedMode();
  console.log(`Standard:  ${s.tokenEstimate.toLocaleString()} tokens est, ${s.execTimeMs}ms, ${s.correctness}`);
  console.log(`Optimized: ${o.tokenEstimate.toLocaleString()} tokens est, ${o.execTimeMs}ms, ${o.correctness}${o.abstained ? ' (ABSTAINED)' : ''}`);
  const saved = s.tokenEstimate - o.tokenEstimate;
  console.log(`Tokens saved: ${saved.toLocaleString()} (${((saved / s.tokenEstimate) * 100).toFixed(1)}% reduction)`);
  console.log('NOTE: all estimates are context-size heuristics (chars/4), not actual model token consumption.');
}

main().catch(e => { console.error(e); process.exit(1); });
