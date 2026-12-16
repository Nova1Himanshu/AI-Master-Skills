#!/usr/bin/env node
// Task 1: Skill catalog discovery — "git worktree" skills
// Three matched modes:
//   standard:      full SKILL_INDEX.json load + manual scan (inefficient baseline)
//   recommended:   existing metadata-first workflow via scripts/discover.mjs (AND semantics)
//   optimized:     same metadata-first workflow with tighter result limit
//
// Token estimates are CONTEXT-SIZE HEURISTICS (chars/4), NOT actual model tokenizer output.
// Real model consumption depends on the specific tokenizer and includes result content.

import { RESULTS_DIR, estimateTokens, nowMs, writeResult } from './measure-task.mjs';
import { discover, readIndex } from './discover.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const TASK_ID = 'task-1-discovery';
const QUERY = 'git worktree';
const INDEX_PATH = path.join(process.cwd(), 'SKILL_INDEX.json');

// Identical AND semantics for both standard and recommended/optimized modes.
// All query terms must match (no --any).
const DISCOVER_ARGS = (limit) => ({
  values: { kind: undefined, type: undefined, compatibility: undefined, limit, any: false },
  positionals: [QUERY],
});

async function standardMode() {
  const start = nowMs();
  let interventions = 0;

  // Standard: load entire index (3.9MB) into context, then manual scan
  const raw = fs.readFileSync(INDEX_PATH, 'utf8');
  const indexTokenEstimate = estimateTokens(raw);

  let skills;
  try {
    skills = JSON.parse(raw).skills;
  } catch {
    skills = [];
    interventions++;
  }

  const qTokens = QUERY.toLowerCase().split(/\s+/);
  const results = [];
  for (const skill of skills) {
    const haystack = `${skill.name} ${skill.description} ${(skill.capabilities || []).join(' ')}`.toLowerCase();
    let match = true;
    for (const q of qTokens) {
      if (!haystack.includes(q)) { match = false; break; }
    }
    if (match) results.push({ name: skill.name, description: skill.description });
  }

  // Context presented to model = full index content + results
  const tokenEstimate = indexTokenEstimate + estimateTokens(JSON.stringify(results));

  const elapsed = Number(nowMs() - start);
  const correctness = results.length > 0 ? 'pass' : 'fail';
  writeResult(TASK_ID, 'standard', {
    tokenEstimate,
    execTimeMs: Math.round(elapsed),
    correctness,
    humanInterventions: interventions,
    resultCount: results.length,
    method: 'full-index-load (3.9MB) + manual scan, AND semantics',
    indexSizeBytes: raw.length,
    skillsScanned: skills.length,
    estimateNote: 'context-size heuristic (chars/4), not actual model token count',
  });
  return { tokenEstimate, execTimeMs: Math.round(elapsed), correctness, humanInterventions: interventions };
}

async function recommendedMode() {
  const start = nowMs();
  let interventions = 0;

  // Recommended: existing metadata-first workflow via scripts/discover.mjs (AND semantics)
  const skills = readIndex(process.cwd());
  const results = discover(skills, DISCOVER_ARGS('5'));

  // Context presented to model = query + complete discover results
  const tokenEstimate = estimateTokens(QUERY) + estimateTokens(JSON.stringify(results));

  const elapsed = Number(nowMs() - start);
  const correctness = results.length > 0 ? 'pass' : 'fail';
  writeResult(TASK_ID, 'recommended', {
    tokenEstimate,
    execTimeMs: Math.round(elapsed),
    correctness,
    humanInterventions: interventions,
    resultCount: results.length,
    method: 'metadata-first via scripts/discover.mjs (existing skill:discover), AND semantics, limit=5',
    indexSizeBytes: 0, // not loaded into prompt context
    skillsScanned: skills.length,
    estimateNote: 'context-size heuristic (chars/4), not actual model token count',
  });
  return { tokenEstimate, execTimeMs: Math.round(elapsed), correctness, humanInterventions: interventions };
}

async function optimizedMode() {
  const start = nowMs();
  let interventions = 0;

  // Optimized: same metadata-first workflow with tighter result limit (limit=3)
  const skills = readIndex(process.cwd());
  const results = discover(skills, DISCOVER_ARGS('3'));

  const tokenEstimate = estimateTokens(QUERY) + estimateTokens(JSON.stringify(results));

  const elapsed = Number(nowMs() - start);
  const correctness = results.length > 0 ? 'pass' : 'fail';
  writeResult(TASK_ID, 'optimized', {
    tokenEstimate,
    execTimeMs: Math.round(elapsed),
    correctness,
    humanInterventions: interventions,
    resultCount: results.length,
    method: 'metadata-first via scripts/discover.mjs, AND semantics, limit=3',
    indexSizeBytes: 0,
    skillsScanned: skills.length,
    estimateNote: 'context-size heuristic (chars/4), not actual model token count',
  });
  return { tokenEstimate, execTimeMs: Math.round(elapsed), correctness, humanInterventions: interventions };
}

async function main() {
  console.log('=== Task 1: Skill Catalog Discovery ("git worktree") ===');
  const s = await standardMode();
  const r = await recommendedMode();
  const o = await optimizedMode();
  console.log(`Standard:  ${s.tokenEstimate} tokens est, ${s.execTimeMs}ms, ${s.correctness}`);
  console.log(`Recommended: ${r.tokenEstimate} tokens est, ${r.execTimeMs}ms, ${r.correctness}`);
  console.log(`Optimized: ${o.tokenEstimate} tokens est, ${o.execTimeMs}ms, ${o.correctness}`);
  const savedVsStd = s.tokenEstimate - o.tokenEstimate;
  const savedVsRec = r.tokenEstimate - o.tokenEstimate;
  console.log(`Tokens saved vs standard:  ${savedVsStd} (${((savedVsStd / s.tokenEstimate) * 100).toFixed(1)}% reduction)`);
  console.log(`Tokens saved vs recommended: ${savedVsRec} (${((savedVsRec / r.tokenEstimate) * 100).toFixed(1)}% reduction)`);
  console.log('NOTE: all estimates are context-size heuristics (chars/4), not actual model token consumption.');
}

main().catch(e => { console.error(e); process.exit(1); });
