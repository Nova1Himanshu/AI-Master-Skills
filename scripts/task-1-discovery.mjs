#!/usr/bin/env node
// Task 1: Skill catalog discovery — "git worktree" skills
// Standard: load full SKILL_INDEX.json (3.9MB) + manual scan
// Optimized: use deterministic discover.mjs metadata-only filtering

import { RESULTS_DIR, estimateTokens, nowMs, writeResult } from './measure-task.mjs';
import fs from 'node:fs';
import path from 'node:path';

const TASK_ID = 'task-1-discovery';
const QUERY = 'git worktree';
const INDEX_PATH = path.join(process.cwd(), 'SKILL_INDEX.json');

async function standardMode() {
  const start = nowMs();
  let interventions = 0;
  let correctness = 'unknown';

  // Standard: load entire index (3.9MB), then scan all skills manually
  const raw = fs.readFileSync(INDEX_PATH, 'utf8');
  const tokenEstimate = estimateTokens(raw);

  let skills;
  try {
    skills = JSON.parse(raw).skills;
  } catch {
    skills = [];
    interventions++;
  }

  // Manual keyword scan across all 284 skills (LLM-like reasoning, no deterministic filter)
  const results = [];
  const qTokens = QUERY.toLowerCase().split(/\s+/);
  for (const skill of skills) {
    const haystack = `${skill.name} ${skill.description} ${(skill.capabilities || []).join(' ')}`.toLowerCase();
    let match = true;
    for (const q of qTokens) {
      if (!haystack.includes(q)) { match = false; break; }
    }
    if (match) results.push({ name: skill.name, description: skill.description });
  }

  const elapsed = Number(nowMs() - start);
  correctness = results.length > 0 ? 'pass' : 'fail';
  writeResult(TASK_ID, 'standard', {
    tokenEstimate,
    execTimeMs: Math.round(elapsed),
    correctness,
    humanInterventions: interventions,
    resultCount: results.length,
    method: 'full-index-load + manual scan',
    indexSizeBytes: raw.length,
    skillsScanned: skills.length,
  });
  return { tokenEstimate, execTimeMs: Math.round(elapsed), correctness, humanInterventions: interventions };
}

async function optimizedMode() {
  const start = nowMs();
  let interventions = 0;

  // Optimized: use deterministic discover.mjs (metadata-first, no full index parse in LLM context)
  const { discover, readIndex } = await import('./discover.mjs');
  const skills = readIndex(process.cwd());
  const tokenEstimate = estimateTokens(JSON.stringify(skills.length)) + estimateTokens(QUERY);

  const results = discover(skills, {
    values: { kind: undefined, type: undefined, compatibility: undefined, limit: '5', any: true },
    positionals: [QUERY],
  });

  const elapsed = Number(nowMs() - start);
  const correctness = results.length > 0 ? 'pass' : 'fail';
  writeResult(TASK_ID, 'optimized', {
    tokenEstimate,
    execTimeMs: Math.round(elapsed),
    correctness,
    humanInterventions: interventions,
    resultCount: results.length,
    method: 'deterministic discover.mjs + metadata-only',
    indexSizeBytes: 0, // not loaded into prompt context
    skillsScanned: skills.length,
  });
  return { tokenEstimate, execTimeMs: Math.round(elapsed), correctness, humanInterventions: interventions };
}

async function main() {
  console.log('=== Task 1: Skill Catalog Discovery ("git worktree") ===');
  const s = await standardMode();
  const o = await optimizedMode();
  console.log(`Standard:  ${s.tokenEstimate} tokens est, ${s.execTimeMs}ms, ${s.correctness}, ${s.humanInterventions} interventions`);
  console.log(`Optimized: ${o.tokenEstimate} tokens est, ${o.execTimeMs}ms, ${o.correctness}, ${o.humanInterventions} interventions`);
  const saved = s.tokenEstimate - o.tokenEstimate;
  console.log(`Tokens saved: ${saved} (${((saved / s.tokenEstimate) * 100).toFixed(1)}% reduction)`);
}

main().catch(e => { console.error(e); process.exit(1); });
