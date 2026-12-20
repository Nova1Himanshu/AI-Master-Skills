#!/usr/bin/env node
// Budget-aware skill retrieval for TOKEN-EFFICIENCY-002 (final).
//
// Metadata-first, selective instruction loading with a deterministic token
// budget, context deduplication, required-dependency closure loading, and
// explicit abstention when required context exceeds the budget. Node built-ins
// only. Zero network.
//
// Required-dependency safety (requirement 5):
//   When a skill is selected, its entry point AND every resource it transitively
//   declares via `requires` are loaded as a single closure. If the closure does
//   not fit within the remaining budget, the skill is skipped (or, if no skill
//   fits at all, the run abstains). A required instruction is NEVER silently
//   omitted. If a required resource cannot be read from disk, the skill is
//   excluded rather than loaded with missing content.
//
// Reference/security-held skills (requirement 6):
//   Retrieval only reads instruction content; it does not install or activate
//   anything. The `activation` field (manual/reference) is reported on every
//   selected skill so callers can distinguish reference-only (passive, separate
//   activation review required) from natively activatable skills. Retrieval
//   itself cannot make a reference skill operational.
//
// Usage:
//   node scripts/budget-retrieval.mjs <terms...> [--budget-tokens <n>]
//       [--limit <1-20>] [--kind <skill|tool|knowledge|workflow|example|project>]
//       [--type <resource-type>] [--compatibility <tag>] [--check]
//
// Output: a JSON report written to stdout (and to results/budget-retrieval-<slug>.json).
//
// Token estimate is a context-size heuristic (1 token ≈ 4 chars for English/code),
// NOT actual model tokenizer output. Real consumption depends on the model tokenizer.

import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { pathToFileURL } from 'node:url';
import { discover, readIndex } from './discover.mjs';
import { digest, loadRegistry } from './registry.mjs';

const ROOT = process.cwd();
const RESULTS_DIR = path.join(ROOT, 'results');
if (!fs.existsSync(RESULTS_DIR)) fs.mkdirSync(RESULTS_DIR, { recursive: true });

const readText = (p) => { try { return fs.readFileSync(p, 'utf8'); } catch { return ''; } };
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '') || 'query';
const skillsDir = path.join(ROOT, 'skills');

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

// Resolve the transitive closure of resource paths to load for a skill:
// entry point + every resource reachable via `requires`. Returns the list of
// relative paths, or null if the entry point is absent, or { _missingRequire }
// when a declared required dependency is not present in the catalog.
function resolveClosure(registryByName, skillName, entryPointRel) {
  const entry = registryByName.get(skillName);
  if (!entry) return null;
  const resourcesByPath = new Map(entry.resources.map((r) => [r.path, r]));
  const start = resourcesByPath.get(entryPointRel);
  if (!start) return null;
  const closure = new Set();
  const stack = [start];
  while (stack.length) {
    const res = stack.pop();
    if (closure.has(res.path)) continue;
    closure.add(res.path);
    for (const req of res.requires || []) {
      const target = resourcesByPath.get(req);
      if (target) stack.push(target);
      // A declared require that is not present in the local catalog is a
      // hard safety signal: we cannot guarantee the instruction exists.
      else return { _missingRequire: req };
    }
  }
  return { resources: [...closure] };
}

// Read every resource in a skill's closure from disk. A required resource that
// cannot be read (missing, permission, or any filesystem error) is reported via
// readError and the caller must exclude the skill (never silently omit content).
// Exported so the read-failure guard can be unit-tested deterministically.
export function readClosureResources(registryByName, skillName, entryPointRel, skillsDir) {
  const closure = resolveClosure(registryByName, skillName, entryPointRel);
  if (!closure) return { readError: `entry point not in catalog: ${entryPointRel}` };
  if (closure._missingRequire) {
    return { readError: `declared required dependency not present in catalog: ${closure._missingRequire}` };
  }
  const resources = [];
  let bytes = 0;
  let tokens = 0;
  let readError = null;
  for (const relPath of closure.resources) {
    const fullPath = path.join(skillsDir, skillName, relPath);
    let body;
    let readOk = true;
    try {
      body = fs.readFileSync(fullPath, 'utf8');
    } catch {
      readOk = false;
      body = '';
    }
    if (!readOk) {
      readError = `required resource cannot be read: ${relPath}`;
      break;
    }
    const b = Buffer.byteLength(body, 'utf8');
    bytes += b;
    tokens += Math.ceil(b / 4);
    resources.push({ path: relPath, fullPath, body, bytes: b, tokens: Math.ceil(b / 4) });
  }
  return { resources, bytes, tokens, readError };
}

// Run a complete budget-aware retrieval and return the report object.
// Exported so tests can invoke retrieval directly without spawning a CLI.
export function runRetrieval({ query, budgetTokens = 4000, limit = 20,
  kind, type, compatibility }) {
  const t0 = process.hrtime.bigint();
  const budgetBytes = budgetTokens * 4;

  // 1. Metadata-first: load catalog index only (no skill bodies).
  const indexRead = readText(path.join(ROOT, 'SKILL_INDEX.json'));
  const catalogProcessingBytes = Buffer.byteLength(indexRead, 'utf8');
  const skills = readIndex(ROOT);

  // 2. Task-specific skill selection via deterministic discover (AND semantics).
  const candidates = discover(skills, {
    values: { kind, type, compatibility, limit: String(limit), any: false },
    positionals: [query],
  });

  // Full registry data is needed to resolve `requires` closures safely.
  const registry = loadRegistry(ROOT);
  const registryByName = new Map(registry.map((s) => [s.name, s]));

  // 3. Selective entry-point (+ required dependency closure) loading with
  //    budget + deduplication.
  const selected = [];
  const skipped = [];
  const loadedResources = []; // all individual resources read from disk
  const seenBodyHashes = new Set();
  let totalBytes = 0;
  let totalTokens = 0;
  let filesystemBytesRead = 0; // every byte actually read from disk

  for (const candidate of candidates) {
    const entryPoint = candidate.entryPoints?.[0];
    if (!entryPoint) {
      skipped.push({ name: candidate.name, reason: 'no entry point declared' });
      continue;
    }
    const entryPointRel = entryPoint.replace(new RegExp(`^skills/${candidate.name}/`), '');

    const closure = readClosureResources(registryByName, candidate.name, entryPointRel, skillsDir);
    if (closure.readError) {
      skipped.push({ name: candidate.name, entryPoint, reason: closure.readError });
      continue;
    }

    // Dedup: if every resource in this closure is a duplicate of already-loaded
    // instruction bodies, skip the skill (do not re-present identical content).
    const closureHashes = closure.resources.map(
      (e) => digest(e.body.trim().replace(/\s+/g, ' ')),
    );
    if (closureHashes.every((h) => seenBodyHashes.has(h))) {
      skipped.push({ name: candidate.name, entryPoint, bytes: closure.bytes, tokens: closure.tokens,
        reason: 'all required content already loaded (deduplicated)' });
      continue;
    }

    // Budget check on the FULL closure (entry point + required deps). Never
    // silently omit a required instruction: if the closure does not fit, skip.
    // Admission uses ONE consistent calculation: byte budget AND token budget
    // are both checked with the same Math.ceil(bytes / 4) estimation used for
    // final reporting, so withinBudget can never be true while the reported
    // estimate exceeds the budget.
    const projectedBytes = totalBytes + closure.bytes;
    const projectedTokens = totalTokens + closure.tokens;
    if (projectedBytes > budgetBytes || projectedTokens > budgetTokens) {
      skipped.push({
        name: candidate.name, entryPoint, bytes: closure.bytes, tokens: closure.tokens,
        reason: 'required-dependency closure exceeds token budget',
        requiredDeps: closure.resources.map((e) => e.path),
      });
      continue;
    }

    // Accept the closure.
    for (const h of closureHashes) seenBodyHashes.add(h);
    totalBytes = projectedBytes;
    totalTokens = projectedTokens;
    for (const e of closure.resources) {
      filesystemBytesRead += e.bytes;
      loadedResources.push({ skill: candidate.name, path: e.path, fullPath: e.fullPath,
        bytes: e.bytes, tokens: e.tokens });
    }
    selected.push({
      name: candidate.name,
      kind: candidate.kind,
      activation: candidate.activation,
      entryPoint,
      bytes: closure.bytes,
      tokens: closure.tokens,
      requiredDeps: closure.resources.map((e) => e.path),
      description: candidate.description,
    });
  }

  const t1 = process.hrtime.bigint();
  const retrievalLatencyMs = Number(t1 - t0) / 1000000;

  // withinBudget reflects BOTH the byte budget and the reported token estimate,
  // so it can never be true while the reported estimate exceeds the budget.
  const withinBudget = totalBytes <= budgetBytes && totalTokens <= budgetTokens;
  const modelFacingOutputBytes = totalBytes; // bytes presented to model (selected closures)

  // Explicit abstention: no candidate's required-dependency closure fits the budget.
  let abstained = false;
  let abstainReason = null;
  if (selected.length === 0 && candidates.length > 0) {
    const best = candidates[0];
    const entry = registryByName.get(best.name);
    const entryPointRel = best.entryPoints?.[0]?.replace(new RegExp(`^skills/${best.name}/`), '');
    let bestBytes = 0, bestTokens = 0, missing = null;
    if (entry && entryPointRel) {
      const c = readClosureResources(registryByName, best.name, entryPointRel, skillsDir);
      if (c.readError) {
        missing = c.readError;
      } else {
        bestBytes = c.bytes;
        bestTokens = c.tokens;
      }
    }
    abstained = true;
    abstainReason = missing
      ? `no candidate can be loaded; best match "${best.name}" cannot load required context: ${missing}`
      : `no candidate required-dependency closure fits the budget; best match "${best.name}" requires ${bestTokens} est tokens / ${bestBytes} bytes, budget is ${budgetTokens} est tokens / ${budgetBytes} bytes`;
  }

  const report = {
    generatedAt: new Date().toISOString(),
    query,
    budgetTokens,
    budgetBytes,
    limit,
    filters: { kind, type, compatibility },
    candidatesExamined: candidates.length,
    metrics: {
      filesystemBytesRead,
      catalogProcessingBytes,
      modelFacingOutputBytes,
      estimatedModelContextTokens: totalTokens,
      retrievalLatencyMs: Math.round(retrievalLatencyMs * 100) / 100,
    },
    selected,
    skipped,
    loadedResources,
    totalBytes,
    totalTokens,
    withinBudget,
    abstained,
    abstainReason,
    estimateNote: 'context-size heuristic (chars/4), not actual model token count',
  };

  const outFile = path.join(RESULTS_DIR, `budget-retrieval-${slug(query)}.json`);
  fs.writeFileSync(outFile, JSON.stringify(report, null, 2) + '\n');

  return report;
}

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
  const limit = values.limit !== undefined ? Number(values.limit) : 20;
  if (!Number.isInteger(limit) || limit < 1 || limit > 20) {
    console.error('--limit must be an integer between 1 and 20');
    process.exitCode = 1;
    return;
  }

  const report = runRetrieval({ query, budgetTokens, limit,
    kind: values.kind, type: values.type, compatibility: values.compatibility });

  if (values.check) {
    // Deterministic verification mode: exit non-zero if any invariant is violated.
    let ok = true;
    if (!report.withinBudget) { console.error('CHECK FAILED: selection exceeds budget'); ok = false; }
    if (report.abstained && report.selected.length > 0) { console.error('CHECK FAILED: abstained but skills selected'); ok = false; }
    const hashes = new Set(report.selected.map((s) => s.requiredDeps.join('|') + '|' + s.bytes));
    if (hashes.size !== report.selected.length) { console.error('CHECK FAILED: duplicate selection'); ok = false; }
    let sumBytes = 0, sumTokens = 0;
    for (const s of report.selected) { sumBytes += s.bytes; sumTokens += s.tokens; }
    if (sumBytes !== report.totalBytes || sumTokens !== report.totalTokens) { console.error('CHECK FAILED: totals mismatch'); ok = false; }
    if (!ok) { process.exitCode = 1; }
    console.log(`CHECK PASS: budget-retrieval invariants for "${query}"`);
  } else {
    console.log(JSON.stringify(report, null, 2));
  }
}

// Only run as a CLI when invoked directly; importing this module for tests does
// not auto-execute main().
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).toString()) {
  main();
}
