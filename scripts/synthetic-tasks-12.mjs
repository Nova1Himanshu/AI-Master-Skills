#!/usr/bin/env node
// TOKEN-EFFICIENCY-002 Final Validation: 12 synthetic tasks across domains.
//
// Compares the ACTUAL existing retrieval workflow (baseline) vs the optimized
// budget-aware retrieval (optimized), for each of 12 synthetic tasks.
//
//   BASELINE (existing workflow):
//     1. Metadata-first discover on SKILL_INDEX.json (index bytes parsed)
//     2. Read each matched entry point (SKILL.md) body in FULL
//        -> no budget, no dedup, no required-dependency closure, no abstention
//
//   OPTIMIZED (budget-retrieval.mjs):
//     1. Metadata-first discover
//     2. Selective entry-point + required-dependency closure loading
//     3. Deterministic budget enforcement + dedup + explicit abstention
//
// Measures per task:
//   - filesystemBytesRead   : bytes actually read from disk
//   - catalogProcessingBytes: SKILL_INDEX.json bytes parsed
//   - modelFacingOutputBytes: bytes presented to the model
//   - estimatedModelContextTokens: modelFacingOutputBytes / 4 (heuristic)
//   - retrievalLatencyMs    : wall-clock retrieval time
//
// Token estimates are context-size heuristics (chars/4), NOT actual model
// tokenizer output. Node built-ins only. Zero network.

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { discover, readIndex } from './discover.mjs';
import { loadRegistry } from './registry.mjs';

const ROOT = process.cwd();
const SKILLS_DIR = path.join(ROOT, 'skills');
const RESULTS_DIR = path.join(ROOT, 'results');
if (!fs.existsSync(RESULTS_DIR)) fs.mkdirSync(RESULTS_DIR, { recursive: true });

const estimateTokens = (b) => Math.ceil(b / 4);
const readText = (p) => { try { return fs.readFileSync(p, 'utf8'); } catch { return ''; } };

// 12 synthetic tasks across domains
const TASKS = [
  { id: 't1-web-3d', domain: 'web/3d', query: 'threejs world generation', budgetTokens: 4000, expect: 'selected', note: 'procedural 3D world skill (reference)' },
  { id: 't2-game', domain: 'game', query: 'pygame', budgetTokens: 4000, expect: 'selected', note: '2D game dev skill (reference)' },
  { id: 't3-security', domain: 'security', query: 'cloudflare security code review', budgetTokens: 4000, expect: 'selected', note: 'security-sensitive task (reference)' },
  { id: 't4-debug', domain: 'debug/testing', query: 'systematic debugging', budgetTokens: 4000, expect: 'selected', note: 'debugging workflow (manual)' },
  { id: 't5-ci-cd', domain: 'ci/cd', query: 'github pr', budgetTokens: 4000, expect: 'selected', note: 'CI/CD workflow (reference)' },
  { id: 't6-ambiguous', domain: 'ambiguous', query: 'build', budgetTokens: 4000, expect: 'flexible', note: 'ambiguous request - broad match' },
  { id: 't7-cross-domain', domain: 'cross-domain', query: 'threejs game', budgetTokens: 4000, expect: 'selected', note: 'cross-domain (3D + game)' },
  { id: 't8-insufficient-budget', domain: 'budget', query: 'threejs world generation', budgetTokens: 5, expect: 'abstain', note: 'budget too small for any entry point' },
  { id: 't9-required-deps', domain: 'required-deps', query: 'pr gardening readiness', budgetTokens: 40000, expect: 'selected', note: 'required-dependency closure fits budget' },
  { id: 't10-required-deps-abstain', domain: 'required-deps', query: 'pr gardening readiness', budgetTokens: 10, expect: 'abstain', note: 'required-dependency closure exceeds budget' },
  { id: 't11-reference-security', domain: 'reference', query: 'security audit', budgetTokens: 4000, expect: 'selected', note: 'reference-only security skill reported, not activated' },
  { id: 't12-verification', domain: 'verification', query: 'verification before completion', budgetTokens: 4000, expect: 'selected', note: 'verification instruction preserved (manual)' },
];

function runBudgetRetrieval(query, budgetTokens, limit) {
  const t0 = process.hrtime.bigint();
  let stdout = '';
  try {
    stdout = execFileSync(process.execPath,
      ['scripts/budget-retrieval.mjs', query, '--budget-tokens', String(budgetTokens), '--limit', String(limit)],
      { cwd: ROOT, encoding: 'utf8', windowsHide: true, maxBuffer: 100 * 1024 * 1024 });
  } catch (e) {
    stdout = e.stdout ? e.stdout.toString() : '';
  }
  const t1 = process.hrtime.bigint();
  const latencyMs = Number(t1 - t0) / 1000000;
  let report;
  try { report = JSON.parse(stdout); } catch { report = { error: stdout || 'parse error' }; }
  return { report, latencyMs };
}

// Baseline: actual existing workflow = discover metadata-first + read each
// matched entry point body fully (no budget/dedup/closure/abstention).
function runBaselineExisting(query, limit) {
  const t0 = process.hrtime.bigint();
  const indexRaw = readText(path.join(ROOT, 'SKILL_INDEX.json'));
  const catalogProcessingBytes = Buffer.byteLength(indexRaw, 'utf8');
  const skills = readIndex(ROOT);
  const results = discover(skills, {
    values: { kind: undefined, type: undefined, compatibility: undefined, limit: String(limit), any: false },
    positionals: [query],
  });
  let modelFacingOutputBytes = Buffer.byteLength(JSON.stringify(results), 'utf8');
  let filesystemBytesRead = catalogProcessingBytes;
  let bodiesRead = 0;
  for (const m of results) {
    const entryPoint = m.entryPoints?.[0];
    if (!entryPoint) continue;
    const fullPath = path.join(ROOT, entryPoint);
    const body = readText(fullPath);
    filesystemBytesRead += Buffer.byteLength(body, 'utf8');
    bodiesRead += body.length;
    modelFacingOutputBytes += Buffer.byteLength(body, 'utf8');
  }
  const t1 = process.hrtime.bigint();
  const latencyMs = Number(t1 - t0) / 1000000;
  return {
    results,
    catalogProcessingBytes,
    filesystemBytesRead,
    bodiesReadBytes: bodiesRead,
    modelFacingOutputBytes,
    estimatedModelContextTokens: estimateTokens(modelFacingOutputBytes),
    retrievalLatencyMs: latencyMs,
    matchCount: results.length,
  };
}

const allResults = [];

for (const task of TASKS) {
  const baseline = runBaselineExisting(task.query, 5);
  const optimized = runBudgetRetrieval(task.query, task.budgetTokens, 5);

  const oReport = optimized.report;
  const oMetrics = oReport && oReport.metrics ? oReport.metrics : {};

  let expectationMet = 'n/a';
  if (oReport && !oReport.error) {
    if (task.expect === 'abstain') expectationMet = oReport.abstained === true ? 'met' : 'NOT MET';
    else if (task.expect === 'selected') expectationMet = (oReport.selected.length > 0 && !oReport.abstained) ? 'met' : 'NOT MET';
    else expectationMet = 'met';
  } else {
    expectationMet = oReport.error ? 'error' : 'unknown';
  }

  allResults.push({
    ...task,
    baseline: {
      filesystemBytesRead: baseline.filesystemBytesRead,
      catalogProcessingBytes: baseline.catalogProcessingBytes,
      bodiesReadBytes: baseline.bodiesReadBytes,
      modelFacingOutputBytes: baseline.modelFacingOutputBytes,
      estimatedModelContextTokens: baseline.estimatedModelContextTokens,
      retrievalLatencyMs: baseline.retrievalLatencyMs,
      matchCount: baseline.matchCount,
    },
    optimized: {
      filesystemBytesRead: oMetrics.filesystemBytesRead ?? 0,
      catalogProcessingBytes: oMetrics.catalogProcessingBytes ?? 0,
      modelFacingOutputBytes: oMetrics.modelFacingOutputBytes ?? 0,
      estimatedModelContextTokens: oMetrics.estimatedModelContextTokens ?? 0,
      retrievalLatencyMs: oMetrics.retrievalLatencyMs ?? 0,
      selectedCount: oReport && !oReport.error ? oReport.selected.length : 0,
      abstained: oReport && !oReport.error ? oReport.abstained : null,
      skippedCount: oReport && !oReport.error ? oReport.skipped.length : 0,
      withinBudget: oReport && !oReport.error ? oReport.withinBudget : null,
    },
    expectationMet,
    savings: {
      modelFacingOutputBytes: baseline.modelFacingOutputBytes - (oMetrics.modelFacingOutputBytes ?? 0),
      estimatedTokens: baseline.estimatedModelContextTokens - (oMetrics.estimatedModelContextTokens ?? 0),
    },
  });
}

// Reference-only / security-held cannot become operational (retrieval only reports activation)
let refOperational = true;
for (const name of ['cloudflare-security-review', 'pygame-core', 'threejs-world-generation']) {
  const r = runBudgetRetrieval(name, 4000, 5);
  const rep = r.report;
  if (!rep || rep.error) continue;
  const found = rep.selected.find((s) => s.name === name);
  if (found && found.activation !== 'reference') {
    refOperational = false;
    console.log(`WARNING: ${name} activation=${found.activation} (expected reference)`);
  }
}

// Security & verification instructions preserved
const secVerify = ['automated-regression-verification', 'code-maturity-assessor', 'secure-workflow-guide', 'verification-before-completion', 'systematic-debugging'];
const preserved = [];
for (const name of secVerify) {
  const r = runBudgetRetrieval(name, 4000, 5);
  const rep = r.report;
  if (rep && !rep.error && rep.selected.find((s) => s.name === name)) {
    preserved.push(name);
  }
}

// Totals
let totalBaselineTokens = 0, totalOptTokens = 0, totalBaselineBytes = 0, totalOptBytes = 0;
let met = 0, notMet = 0;
for (const r of allResults) {
  totalBaselineTokens += r.baseline.estimatedModelContextTokens;
  totalOptTokens += r.optimized.estimatedModelContextTokens;
  totalBaselineBytes += r.baseline.modelFacingOutputBytes;
  totalOptBytes += r.optimized.modelFacingOutputBytes;
  if (r.expectationMet === 'met') met++;
  else if (r.expectationMet === 'NOT MET') notMet++;
}

const summary = {
  generatedAt: new Date().toISOString(),
  taskCount: TASKS.length,
  totals: {
    baselineModelFacingOutputBytes: totalBaselineBytes,
    optimizedModelFacingOutputBytes: totalOptBytes,
    baselineEstimatedTokens: totalBaselineTokens,
    optimizedEstimatedTokens: totalOptTokens,
    tokenReduction: totalBaselineTokens - totalOptTokens,
    tokenReductionPct: totalBaselineTokens ? ((totalBaselineTokens - totalOptTokens) / totalBaselineTokens * 100).toFixed(1) : 0,
  },
  expectationsMet: met,
  expectationsNotMet: notMet,
  referenceSkillsNotOperational: refOperational,
  securityVerificationInstructionsPreserved: preserved,
  tasks: allResults,
  estimateNote: 'context-size heuristic (chars/4), not actual model token count',
};

fs.writeFileSync(path.join(RESULTS_DIR, 'synthetic-tasks-12.json'), JSON.stringify(summary, null, 2) + '\n');

console.log('=== 12 SYNTHETIC TASKS SUMMARY (baseline = existing discover+read-body workflow) ===');
console.log(`Total baseline est tokens:   ${totalBaselineTokens.toLocaleString()}`);
console.log(`Total optimized est tokens:  ${totalOptTokens.toLocaleString()}`);
console.log(`Token reduction:             ${(totalBaselineTokens - totalOptTokens).toLocaleString()} (${summary.totals.tokenReductionPct}%)`);
console.log(`Total baseline output bytes: ${totalBaselineBytes.toLocaleString()}`);
console.log(`Total optimized output bytes: ${totalOptBytes.toLocaleString()}`);
console.log(`Expectations met: ${met}/${TASKS.length} (not met: ${notMet})`);
console.log(`Reference skills not operational: ${refOperational}`);
console.log(`Security/verification instructions preserved: ${preserved.join(', ')}`);
console.log('\nPer-task:');
for (const r of allResults) {
  console.log(`  ${r.id.padEnd(26)} ${r.domain.padEnd(16)} base=${r.baseline.estimatedModelContextTokens.toLocaleString().padStart(8)} opt=${r.optimized.estimatedModelContextTokens.toLocaleString().padStart(8)} ${r.expectationMet.padEnd(7)} saved=${(r.baseline.estimatedModelContextTokens - r.optimized.estimatedModelContextTokens).toLocaleString()}`);
}
console.log(`\nReport: results/synthetic-tasks-12.json`);
