import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { compare, digest, requireThat } from './registry.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const json = (file) => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
const words = (value) => [...new Set(value.toLowerCase().match(/[a-z0-9]{3,}/g) ?? [])].sort(compare);
const omittedWords = new Set('review skill skills agent agents workflow local using within candidate tools reusable capability private instructions kept and for from the this that with terms'.split(' '));
const preference = (row) => (row.pin ? 4 : 0) + (row.content.length ? 2 : 0) + (row.dependencies.length ? 1 : 0);

function catalogueWitnesses(audit, index) {
  const byName = new Map(index.map((row) => [row.name, row]));
  const byHash = new Map();
  for (const row of audit) for (const match of row.evidence.matches.mappedResources ?? []) {
    if (!match.repository || !match.revision || !match.sourcePath) continue;
    const source = byName.get(match.catalog)?.resources.find((item) => item.path === match.path)?.source;
    if (!source || source.sourcePath !== match.sourcePath || !row.evidence.witnesses.some((file) => file.raw === source.sha256)) continue;
    if (!byHash.has(source.sha256)) byHash.set(source.sha256, new Map());
    byHash.get(source.sha256).set(JSON.stringify(match), match);
  }
  return byHash;
}

export function cluster(unresolved, metadata, witnesses = new Map()) {
  const groups = new Map();
  const known = new Map(metadata.map((row) => [row.id, row]));
  const records = [...unresolved].sort((a, b) => compare(a.id, b.id)).map((row) => {
    const local = known.get(row.id);
    requireThat(local, `Unmatched audit ID ${row.id}`);
    const source = row.evidence.provenance.find((claim) => claim.repository && claim.version);
    const repository = source?.repository ?? row.evidence.provenance.find((claim) => claim.repository)?.repository ?? null;
    const content = [...new Set(row.evidence.witnesses.flatMap((item) => item.normalized ? [item.normalized] : []))].sort(compare);
    const capability = words(`${local.name} ${local.purpose}`).filter((word) => !omittedWords.has(word) && !/^[a-f0-9]{12}$/.test(word));
    const dependencies = [...new Set(local.dependencies)].sort(compare);
    // Hash-set bands are lexical review leads. Exact content remains its own axis.
    const bands = Array.from({ length: 8 }, (_, seed) => capability.map((word) => digest(`${seed}:${word}`).slice(0, 12)).sort(compare)[0]);
    const lexicalBands = capability.length < 3 || !content.length ? [] : [0, 2, 4, 6].map((start) => bands.slice(start, start + 2).join(':'));
    const license = row.evidence.witnesses.filter((item) => item.license).map((item) => item.license.recognized);
    const matches = [...(row.evidence.matches.mappedResources ?? []), ...row.evidence.witnesses.flatMap(({ raw }) => [...(witnesses.get(raw)?.values() ?? [])])];
    const retained = [...new Map(matches.map((item) => [JSON.stringify(item), item])).values()];
    return { id: row.id, type: row.type, repository, pin: source?.version ?? null, content, lexicalBands, capability, dependencies, license, retained };
  });
  for (const row of records) {
    const dimensions = { repository: [row.repository], content: row.content, similarity: row.lexicalBands, capability: row.capability, dependency: row.dependencies };
    for (const [dimension, keys] of Object.entries(dimensions)) for (const key of keys.filter(Boolean)) {
      const pair = `${dimension}:${key}`;
      if (!groups.has(pair)) groups.set(pair, { dimension, key, rows: [] });
      groups.get(pair).rows.push(row);
    }
  }
  const clusters = [...groups.values()].map(({ dimension, key, rows }) => {
    const ranked = [...rows].sort((a, b) => preference(b) - preference(a) || compare(a.id, b.id));
    const representatives = [ranked[0], ranked.find((row) => row.type !== ranked[0].type) ?? ranked.at(-1)].filter(Boolean);
    return { dimension, key, members: rows.map(({ id }) => id), representatives: [...new Set(representatives.map(({ id }) => id))] };
  }).sort((a, b) => compare(a.dimension, b.dimension) || b.members.length - a.members.length || compare(a.key, b.key));
  return { records, clusters };
}

function main() {
  const prior = json('.skill-tests-phase-004-recovery/recovery-manifest.json');
  const source = json('.skill-tests-phase-003-audit/inventory.json');
  const retained = prior.records.filter(({ status }) => status === 'unresolved');
  requireThat(retained.length === 3956 && new Set(retained.map(({ id }) => id)).size === 3956, 'Unexpected Phase 004 unresolved set');
  const knownWitnesses = catalogueWitnesses(prior.records, json('SKILL_INDEX.json').skills);
  const { records, clusters } = cluster(retained, source.inventory, knownWitnesses);
  const samples = [];
  for (const dimension of ['repository', 'content', 'similarity', 'capability', 'dependency']) {
    for (const item of clusters.filter((group) => group.dimension === dimension && group.members.length > 1).slice(0, 3)) {
      const witnesses = item.representatives.map((id) => records.find((row) => row.id === id));
      samples.push({ dimension, memberCount: item.members.length, representatives: item.representatives,
        evidence: witnesses.map(({ id, pin, content, license, retained }) => ({ id, pin: Boolean(pin), content: content.length, notice: license.length, exactCatalogMappings: retained.length })),
        decision: dimension === 'content' ? 'retain-dependency-and-license-variants' : 'sampled-for-review-no-merge' });
    }
  }
  const folder = path.join(root, '.skill-tests-phase-005-recovery');
  fs.mkdirSync(folder, { recursive: true });
  requireThat(!fs.lstatSync(folder).isSymbolicLink(), 'Audit output folder cannot be a link');
  const target = path.join(folder, 'unresolved.json');
  try { requireThat(fs.lstatSync(target).isFile(), 'Audit output must be a regular file'); }
  catch (error) { if (error.code !== 'ENOENT') throw error; }
  const summary = {
    count: retained.length, dimensions: Object.fromEntries(['repository', 'content', 'similarity', 'capability', 'dependency'].map((key) => [key, clusters.filter((item) => item.dimension === key && item.members.length > 1).length])),
    declaredRepository: records.filter((row) => row.repository).length, declaredRevision: records.filter((row) => row.repository && row.pin).length,
    withContent: records.filter((row) => row.content.length).length, exactMapped: records.filter((row) => row.retained.length).length,
    withLocalNotice: records.filter((row) => row.license.length).length, sampledClusters: samples.length,
  };
  const staging = fs.mkdtempSync(path.join(folder, '.cluster-'));
  const staged = path.join(staging, 'unresolved.json');
  try {
    fs.writeFileSync(staged, JSON.stringify({ schemaVersion: 1, summary, samples, clusters, records, preserved: retained }, null, 2) + '\n', { mode: 0o600, flag: 'wx' });
    fs.renameSync(staged, target);
  } finally {
    if (fs.existsSync(staged)) fs.unlinkSync(staged);
    fs.rmdirSync(staging);
  }
  console.log(JSON.stringify(summary));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
