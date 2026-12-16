import fs from 'node:fs';
import path from 'node:path';
import { catalogKinds, compare, requireThat, resourceTypes } from './registry.mjs';

const tokens = (value) => value.normalize('NFKC').toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];

export const catalogVersion = 2;

export function readIndex(root) {
  const filename = path.join(root, 'SKILL_INDEX.json');
  let index;
  try {
    index = JSON.parse(fs.readFileSync(filename, 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT') throw new Error('SKILL_INDEX.json is missing. Run npm run index:generate.');
    if (error instanceof SyntaxError) throw new Error('SKILL_INDEX.json contains invalid JSON. Run npm run index:generate.');
    throw error;
  }
  requireThat(index?.version === catalogVersion && Array.isArray(index.skills),
    `SKILL_INDEX.json requires schema version ${catalogVersion} with a skills array. Run npm run index:generate.`);
  return index.skills;
}

export function discover(skills, args) {
  const { values, positionals } = args;
  const { kind, type, compatibility, limit = '5', any = false } = values;
  requireThat(!kind || catalogKinds.includes(kind), `Unknown catalog kind: ${kind}`);
  requireThat(!type || resourceTypes.includes(type), `Unknown resource type: ${type}`);
  requireThat(/^(?:[1-9]|1[0-9]|20)$/.test(limit), '--limit must be an integer between 1 and 20');
  const query = [...new Set(tokens(positionals.join(' ')))];
  requireThat(query.length || kind || type || compatibility, 'Supply search terms or a catalog filter');
  const hasQuery = query.length > 0;
  const compatibilityFilter = compatibility?.toLowerCase();
  const results = [];
  for (const skill of skills) {
    if (kind && skill.kind !== kind) continue;
    if (compatibilityFilter && !skill.compatibility.some((item) => item.toLowerCase() === compatibilityFilter)) continue;
    const resources = type ? skill.resources.filter((file) => file.type === type) : skill.resources;
    if (!resources.length) continue;
    const main = hasQuery ? new Set(tokens([skill.name, ...skill.capabilities].join(' '))) : null;
    const detail = hasQuery ? new Set(tokens([skill.description, ...skill.dependencies, ...skill.compatibility].join(' '))) : null;
    const ranked = [];
    for (const resource of resources) {
      const keywords = hasQuery ? new Set(tokens([resource.path, resource.type, resource.description, ...resource.capabilities].join(' '))) : null;
      let hits = 0;
      let score = 0;
      let keywordMatch = false;
      // A strict match needs every term in this entry/resource pair.
      for (const term of query) {
        const resourceMatch = keywords.has(term);
        const weight = (main.has(term) ? 5 : 0) + (detail.has(term) ? 2 : 0) + (resourceMatch ? 3 : 0);
        if (!weight && !any) break;
        hits += Number(weight > 0);
        score += weight;
        keywordMatch ||= resourceMatch;
      }
      if (any ? hasQuery && hits === 0 : hits < query.length) continue;
      const priority = keywordMatch ? 2 : Number(skill.entryPoints.includes(resource.path));
      ranked.push({ resource, hits, score, priority });
    }
    ranked.sort((a, b) => b.hits - a.hits || b.priority - a.priority || b.score - a.score || compare(a.resource.path, b.resource.path));
    if (ranked.length) results.push({
      hits: Math.max(...ranked.map(({ hits }) => hits)),
      score: Math.max(...ranked.map(({ score }) => score)),
      name: skill.name, kind: skill.kind, description: skill.description,
      entryPoints: skill.entryPoints.map((point) => `skills/${skill.name}/${point}`),
      verification: skill.verification.status,
      activation: skill.activation ?? (skill.kind === 'skill' ? 'manual' : 'reference'),
      resources: ranked.slice(0, 3).map(({ resource }) => ({
        path: `skills/${skill.name}/${resource.path}`, type: resource.type, description: resource.description,
      })),
    });
  }
  return results.sort((a, b) => b.hits - a.hits || b.score - a.score || compare(a.name, b.name)).slice(0, Number(limit))
    .map(({ hits, score, ...result }) => result);
}
