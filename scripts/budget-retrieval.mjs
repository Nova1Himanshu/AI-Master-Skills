#!/usr/bin/env node
// Budget-aware skill retrieval for TOKEN-EFFICIENCY-002.
//
// Metadata-first, selective instruction loading with a deterministic token
// budget, context deduplication, and explicit abstention when required context
// exceeds the budget. Node built-ins only. Zero network.
//
// Usage:
//   node scripts/budget-retrieval.mjs --query <terms> [--budget-tokens <n>]
//       [--limit <1-20>] [--kind <skill|tool|knowledge|workflow|example|project>]
//       [--type <resource-type>] [--compatibility <tag>] [--check]
//
// Output: a JSON report written to stdout (and to results/budget-retrieval-<slug>.json).
//   - selected: skills whose entry points fit within the budget (name, entry point,
//     bytes, estTokens, bodyHash)
//   - skipped: candidates examined but excluded (budget exhausted or duplicate body)
//   - abstained: true when even the single best candidate's entry point exceeds budget
//   - abstainReason: human-readable reason when abstaining
//   - totalBytes / totalTokens: cumulative context presented for selected skills
//   - budgetTokens / budgetBytes: configured limits
//   - withinBudget: whether the selection fits the budget
//
// Token estimate is a context-size heuristic (1 token ≈ 4 chars for English/code),
// NOT actual model tokenizer output. Real consumption depends on the model tokenizer.

import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { discover, readIndex } from './discover.mjs';
import { digest } from './registry.mjs';

const ROOT = process.cwd();
const RESULTS_DIR = path.join(ROOT, 'results');
if (!fs.existsSync(RESULTS_DIR)) fs.mkdirSync(RESULTS_DIR, { recursive: true });

const estimateTokens = (text) => Math.ceil(text.length / 4);
const readText = (p) => { try { return fs.readFileSync(p, 'utf8'); } catch { return ''; } };
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '') || 'query';

const usage = `Usage:
  node scripts/budget-retrieval.mjs <terms...> [--budget-tokens <n>] [--limit <1-20>]
      [--kind <skill|tool|knowledge|workflow|example|project>] [--type <resource-type>]
      [--compatibility <tag>] [--check]`;

const options = {
  'budget-tokens': { type: 'string' },
  limit: { type: 'string' },
  kind: { type: 'string' },
  type: { type: 'string' },
  compatibility: { type: 'string' },
  check: { type: 'boolean' },
};

function main() {
  const { values, positionals } = parseArgs({ args: process.argv.slice(2), options, allowPositionals: true });
  const query = positionals.join(' ');
  if (!query) {
    console.error(usage);
    process.exitCode = 1;
    return;
  }

  const budgetTokens = values['budget-tokens'] !== undefined
    ? Number(values['budget-tokens'])
    : 4000;
  if (!Number.isFinite(budgetTokens) || budgetTokens < 1) {
    console.error('--budget-tokens must be a positive integer');
    process.exitCode = 1;
    return;
  }
  const budgetBytes = budgetTokens * 4;

  const limit = values.limit !== undefined ? Number(values.limit) : 20;
  if (!Number.isInteger(limit) || limit < 1 || limit > 20) {
    console.error('--limit must be an integer between 1 and 20');
    process.exitCode = 1;
    return;
  }

  // 1. Metadata-first: load catalog index only (no skill bodies).
  const skills = readIndex(ROOT);

  // 2. Task-specific skill selection via deterministic discover (AND semantics).
  const candidates = discover(skills, {
    values: { kind: values.kind, type: values.type, compatibility: values.compatibility, limit: String(limit), any: false },
    positionals: [query],
  });

  // 3. Selective entry-point loading with budget + deduplication.
  const selected = [];
  const skipped = [];
  const seenBodyHashes = new Set();
  let totalBytes = 0;
  let totalTokens = 0;

  for (const candidate of candidates) {
    const entryPoint = candidate.entryPoints?.[0];
    if (!entryPoint) {
      skipped.push({ name: candidate.name, reason: 'no entry point declared' });
      continue;
    }

    const entryPath = path.join(ROOT, entryPoint);
    let body = '';
    let exists = false;
    try {
      exists = fs.existsSync(entryPath);
    } catch { exists = false; }
    if (!exists) {
      skipped.push({ name: candidate.name, entryPoint, reason: 'entry point not on disk' });
      continue;
    }
    body = readText(entryPath);
    const bytes = Buffer.byteLength(body, 'utf8');
    const tokens = Math.ceil(bytes / 4);

    // Dedup: skip skills whose instruction text is identical to one already loaded.
    const bodyHash = digest(body.trim().replace(/\s+/g, ' '));
    if (seenBodyHashes.has(bodyHash)) {
      skipped.push({ name: candidate.name, entryPoint, bytes, tokens, reason: 'duplicate instruction body (deduplicated)' });
      continue;
    }

    // Budget check: would adding this entry point exceed the budget?
    const projectedBytes = totalBytes + bytes;
    if (projectedBytes > budgetBytes) {
      skipped.push({ name: candidate.name, entryPoint, bytes, tokens, reason: 'would exceed token budget' });
      continue;
    }

    seenBodyHashes.add(bodyHash);
    totalBytes = projectedBytes;
    totalTokens += tokens;
    selected.push({ name: candidate.name, kind: candidate.kind, activation: candidate.activation,
      entryPoint, bytes, tokens, bodyHash, description: candidate.description });
  }

  const withinBudget = totalBytes <= budgetBytes;

  // Explicit abstention: no candidate's entry point fits within the budget.
  let abstained = false;
  let abstainReason = null;
  if (selected.length === 0 && candidates.length > 0) {
    const best = candidates[0];
    const bestPath = path.join(ROOT, best.entryPoints?.[0] || '');
    let bestBytes = 0, bestTokens = 0;
    if (best.entryPoints?.[0] && fs.existsSync(bestPath)) {
      const b = readText(bestPath);
      bestBytes = Buffer.byteLength(b, 'utf8');
      bestTokens = estimateTokens(b);
    }
    abstained = true;
    abstainReason = `no candidate entry point fits the budget; best match "${best.name}" is ${bestTokens} est tokens / ${bestBytes} bytes, budget is ${budgetTokens} est tokens / ${budgetBytes} bytes`;
  }

  const report = {
    generatedAt: new Date().toISOString(),
    query,
    budgetTokens,
    budgetBytes,
    limit,
    filters: { kind: values.kind, type: values.type, compatibility: values.compatibility },
    candidatesExamined: candidates.length,
    selected,
    skipped,
    totalBytes,
    totalTokens,
    withinBudget,
    abstained,
    abstainReason,
    estimateNote: 'context-size heuristic (chars/4), not actual model token count',
  };

  const outFile = path.join(RESULTS_DIR, `budget-retrieval-${slug(query)}.json`);
  fs.writeFileSync(outFile, JSON.stringify(report, null, 2) + '\n');

  if (values.check) {
    // Deterministic verification mode: exit non-zero if any invariant is violated.
    let ok = true;
    if (!withinBudget) { console.error('CHECK FAILED: selection exceeds budget'); ok = false; }
    if (abstained && selected.length > 0) { console.error('CHECK FAILED: abstained but skills selected'); ok = false; }
    const hashes = new Set(selected.map((s) => s.bodyHash));
    if (hashes.size !== selected.length) { console.error('CHECK FAILED: duplicate body hashes in selection'); ok = false; }
    let sumBytes = 0, sumTokens = 0;
    for (const s of selected) { sumBytes += s.bytes; sumTokens += s.tokens; }
    if (sumBytes !== totalBytes || sumTokens !== totalTokens) { console.error('CHECK FAILED: totals mismatch'); ok = false; }
    if (!ok) { process.exitCode = 1; }
    console.log(`CHECK ${ok ? 'PASS' : 'FAIL'}: budget-retrieval invariants for "${query}"`);
  } else {
    console.log(JSON.stringify(report, null, 2));
  }
}

main();
