#!/usr/bin/env node
// Deterministic catalog audit for TOKEN-EFFICIENCY-002.
// Audits all catalog entries for: instruction size, redundant content,
// overlapping skills, unnecessary context loading, progressive disclosure
// opportunities. Node built-ins only. Zero network.
//
// Outputs:
//   - console summary
//   - results/catalog-audit.json  (machine-readable report)
//
// Estimates are context-size heuristics (chars / 4), NOT actual model
// token consumption.

import fs from 'node:fs';
import path from 'node:path';
import { readIndex } from './discover.mjs';
import { loadRegistry } from './registry.mjs';

const ROOT = process.cwd();
const RESULTS_DIR = path.join(ROOT, 'results');
if (!fs.existsSync(RESULTS_DIR)) fs.mkdirSync(RESULTS_DIR, { recursive: true });

const estimateTokens = (text) => Math.ceil(text.length / 4);
const readText = (p) => { try { return fs.readFileSync(p, 'utf8'); } catch { return ''; } };
const dirSize = (dir) => {
  let total = 0;
  const walk = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const fp = path.join(d, e.name);
      if (e.isDirectory()) walk(fp);
      else { try { total += fs.statSync(fp).size; } catch {} }
    }
  };
  walk(dir);
  return total;
};
const countFiles = (dir) => {
  let n = 0;
  const walk = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const fp = path.join(d, e.name);
      if (e.isDirectory()) walk(fp);
      else n++;
    }
  };
  walk(dir);
  return n;
};

const skills = loadRegistry(ROOT);
const skillsDir = path.join(ROOT, 'skills');

const entries = [];
const bodyHashes = new Map(); // bodyHash -> [names]
const capabilityIndex = new Map(); // capability -> [names]

for (const skill of skills) {
  const folder = path.join(skillsDir, skill.name);
  const skillMd = path.join(folder, 'SKILL.md');
  const skillMdExists = fs.existsSync(skillMd);
  const skillMdSize = skillMdExists ? fs.statSync(skillMd).size : 0;
  const skillMdText = skillMdExists ? readText(skillMd) : '';
  const dirBytes = fs.existsSync(folder) ? dirSize(folder) : 0;
  const fileCount = fs.existsSync(folder) ? countFiles(folder) : 0;
  const entryPoint = skill.path; // skills/<name>/<entry>

  entries.push({
    name: skill.name,
    kind: skill.kind,
    activation: skill.activation,
    activationReason: skill.activationReason,
    description: skill.description,
    capabilities: skill.capabilities,
    compatibility: skill.compatibility,
    entryPoints: skill.entryPoints,
    resourceCount: skill.resources.length,
    instructionBytes: skillMdSize,
    instructionTokens: estimateTokens(skillMdText),
    dirBytes,
    fileCount,
    dirOverInstructionRatio: skillMdSize ? (dirBytes / skillMdSize) : null,
    bodyHash: skill.bodyHash,
    upstream: skill.upstream,
  });

  if (skill.bodyHash) {
    if (!bodyHashes.has(skill.bodyHash)) bodyHashes.set(skill.bodyHash, []);
    bodyHashes.get(skill.bodyHash).push(skill.name);
  }
  for (const cap of skill.capabilities) {
    if (!capabilityIndex.has(cap)) capabilityIndex.set(cap, []);
    capabilityIndex.get(cap).push(skill.name);
  }
}

// ---- Aggregate stats ----
const instructionSizes = entries.map((e) => e.instructionBytes).filter((n) => n > 0);
const dirSizes = entries.map((e) => e.dirBytes);
const totalInstructionBytes = instructionSizes.reduce((a, b) => a + b, 0);
const totalDirBytes = dirSizes.reduce((a, b) => a + b, 0);
const sortedByInstruction = [...entries].sort((a, b) => b.instructionBytes - a.instructionBytes);
const sortedByDir = [...entries].sort((a, b) => b.dirBytes - a.dirBytes);

const duplicates = [...bodyHashes.entries()]
  .filter(([, names]) => names.length > 1)
  .map(([hash, names]) => ({ hash: hash.slice(0, 16), names, count: names.length }));

// Capability overlap: skills sharing >= 2 capabilities with another skill
const capabilityOverlaps = [];
const seenPairs = new Set();
for (const skill of entries) {
  for (let i = 0; i < skill.capabilities.length; i++) {
    for (let j = i + 1; j < skill.capabilities.length; j++) {
      const pair = [skill.capabilities[i], skill.capabilities[j]].sort().join('|');
      if (seenPairs.has(pair)) continue;
      seenPairs.add(pair);
      const co = capabilityIndex.get(skill.capabilities[i]).filter((n) =>
        capabilityIndex.get(skill.capabilities[j]).includes(n));
      if (co.length > 1) {
        capabilityOverlaps.push({ capability: skill.capabilities[i], with: skill.capabilities[j], skills: co });
      }
    }
  }
}

// Progressive disclosure: entry point (SKILL.md) is small relative to dir,
// i.e. most of the dir is not the instruction itself.
const progressiveDisclosure = entries
  .filter((e) => e.dirOverInstructionRatio && e.dirOverInstructionRatio > 5 && e.dirBytes > 50 * 1024)
  .sort((a, b) => b.dirOverInstructionRatio - a.dirOverInstructionRatio)
  .slice(0, 20);

const report = {
  generatedAt: new Date().toISOString(),
  skillCount: entries.length,
  totalInstructionBytes,
  totalInstructionTokens: Math.ceil(totalInstructionBytes / 4),
  totalDirBytes,
  avgInstructionBytes: Math.round(totalInstructionBytes / instructionSizes.length),
  medianInstructionBytes: instructionSizes.slice().sort((a, b) => a - b)[Math.floor(instructionSizes.length / 2)],
  largestInstruction: sortedByInstruction.slice(0, 10).map(({ name, instructionBytes, dirBytes, activation }) =>
    ({ name, instructionBytes, dirBytes, activation })),
  largestDirs: sortedByDir.slice(0, 10).map(({ name, instructionBytes, dirBytes, fileCount, activation }) =>
    ({ name, instructionBytes, dirBytes, fileCount, activation })),
  duplicates,
  duplicateSkillsCount: duplicates.reduce((sum, d) => sum + d.count, 0),
  capabilityOverlaps: capabilityOverlaps.slice(0, 20),
  progressiveDisclosure,
  entries,
};

fs.writeFileSync(path.join(RESULTS_DIR, 'catalog-audit.json'), JSON.stringify(report, null, 2) + '\n');

console.log('=== CATALOG AUDIT (TOKEN-EFFICIENCY-002) ===');
console.log(`Skills audited: ${entries.length}`);
console.log(`Total instruction bytes (SKILL.md): ${totalInstructionBytes.toLocaleString()} (~${Math.ceil(totalInstructionBytes / 4).toLocaleString()} est tokens)`);
console.log(`Total skills/ dir bytes: ${(totalDirBytes / 1024 / 1024).toFixed(2)} MB`);
console.log(`Avg instruction bytes: ${report.avgInstructionBytes.toLocaleString()}`);
console.log(`Median instruction bytes: ${report.medianInstructionBytes.toLocaleString()}`);
console.log(`\nTop 10 largest instructions:`);
for (const e of report.largestInstruction) {
  console.log(`  ${e.name.padEnd(38)} ${e.instructionBytes.toLocaleString().padStart(8)} B  ${e.activation}`);
}
console.log(`\nTop 10 largest dirs:`);
for (const e of report.largestDirs) {
  console.log(`  ${e.name.padEnd(38)} inst=${e.instructionBytes.toLocaleString().padStart(7)} B  dir=${(e.dirBytes / 1024).toFixed(1).padStart(8)} KB  files=${e.fileCount}  ${e.activation}`);
}
console.log(`\nDuplicate bodies (same instruction text): ${duplicates.length} groups, ${report.duplicateSkillsCount} skills`);
for (const d of duplicates.slice(0, 10)) {
  console.log(`  ${d.hash}... x${d.count}: ${d.names.join(', ')}`);
}
console.log(`\nProgressive disclosure candidates (dir > 5x instruction, dir > 50KB): ${progressiveDisclosure.length}`);
for (const e of progressiveDisclosure) {
  console.log(`  ${e.name.padEnd(38)} inst=${e.instructionBytes.toLocaleString().padStart(7)} B  dir=${(e.dirBytes / 1024).toFixed(1).padStart(8)} KB  ratio=${e.dirOverInstructionRatio.toFixed(1)}x`);
}
console.log(`\nReport written: results/catalog-audit.json`);
