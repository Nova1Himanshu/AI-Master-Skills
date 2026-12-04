import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { discover, readIndex } from '../../scripts/discover.mjs';
import { route, PROFILES } from '../router/router.mjs';
import { eligible } from '../experience/experience.mjs';
import { inspect } from '../experience/store.mjs';
import { propose } from '../learning/learning.mjs';
import { productConcerns, productLessons, seedProductLessons } from './product-lessons.mjs';

const root = fileURLToPath(new URL('../..', import.meta.url));
const SIZE = { skills: 3, queries: 6, lessons: 2 };
const isId = value => typeof value === 'string' && /^[a-z0-9][a-z0-9._-]{0,79}$/.test(value);
const distinct = list => new Set(list).size === list.length;
const concernQueries = {
  'commit-boundary': ['regression fixture'],
  'stale-state': ['deterministic replay', 'regression fixture'],
  'focus-continuity': ['regression fixture'],
  normalization: ['regression fixture']
};

const advisory = {
  id: 'native-advisory-plan', kind: 'local-tool', tasks: ['engineering.advisory'],
  adapter: 'native-advisory-plan', ramGiB: 0, vramGiB: 0, network: false,
  costMicroUsd: 0, evidence: 'synthetic-only',
  reference: 'Offline experimental planning only. Native trial execution is independently orchestrated.',
  priority: 10
};

function validateTask(task) {
  if (!task || !isId(task.id) || !isId(task.domain) ||
      !Array.isArray(task.skillQueries) || task.skillQueries.length < 1 || task.skillQueries.length > SIZE.queries ||
      !task.skillQueries.every(query => typeof query === 'string' && query.length <= 120 && /[\p{L}\p{N}]/u.test(query)) ||
      !distinct(task.skillQueries) ||
      !Array.isArray(task.concerns) || task.concerns.length > productConcerns.length ||
      !distinct(task.concerns) || !task.concerns.every(concern => productConcerns.includes(concern))) {
    throw new TypeError('Invalid task descriptor');
  }
}

function chooseSkills(task, repoRoot) {
  const index = readIndex(repoRoot);
  const declaredCapabilities = new Set(index.filter(skill => skill.kind === 'skill')
    .flatMap(skill => skill.capabilities.map(value => value.normalize('NFKC').toLowerCase())));
  const selected = [];
  function select(query, matchedBy) {
    const options = { values: { kind: 'skill', limit: String(SIZE.skills) }, positionals: [query] };
    const [match] = discover(index, options);
    if (!match) return false;
    if (!selected.some(skill => skill.name === match.name)) {
      selected.push({ ...match, matchedQuery: query, matchedBy });
    }
    return true;
  }
  for (const requested of task.skillQueries) {
    const words = requested.normalize('NFKC').match(/[\p{L}\p{N}]+/gu);
    const adjacent = words.slice(1).map((word, i) => words[i] + ' ' + word);
    // Require an explicit catalog capability before relaxing a phrase to one term.
    const capabilities = words.filter(word => declaredCapabilities.has(word.toLowerCase()));
    const alternatives = [...new Set([requested, ...adjacent, ...capabilities])];
    alternatives.some(query => select(query, 'task-query'));
    if (selected.length === SIZE.skills) break;
  }
  for (const concern of task.concerns) {
    if (selected.length === SIZE.skills) break;
    concernQueries[concern].some(query => select(query, concern));
  }
  return selected;
}

function trustedTransfer(rows, task) {
  const byId = new Map(rows.map(row => [row.record.id, row]));
  const results = [];
  for (const { concern, sourceDomain, applicability, negative, positive, advice } of productLessons()) {
    if (task.domain === sourceDomain || !task.concerns.includes(concern)) continue;
    // A store can contain both valid but uncurated advice and edited records with
    // re-computed envelope hashes. Only these pinned records cross domain boundaries.
    if (![negative, positive, advice].every(row => byId.get(row.record.id)?.sha256 === row.sha256)) continue;
    const verified = eligible(rows, advice.record.task, advice.record.adapter)
      .find(lesson => lesson.id === advice.record.id);
    if (!verified) continue;
    results.push({
      ...verified, scope: 'cross-domain', concern, sourceDomain, applicability,
      evidence: {
        priorFailure: { ...negative.record.evidence },
        checkedOutcome: { ...positive.record.evidence }
      }
    });
  }
  return results;
}

export function planTask({ task, request, environment, experience = true, repoRoot = root, storeRoot, profiles = PROFILES }) {
  validateTask(task);
  if (typeof experience !== 'boolean') throw new TypeError('Expected a boolean experience setting');
  const routePlan = route(request, environment, [...profiles, advisory]);
  const skills = chooseSkills(task, repoRoot);
  const result = {
    schema: 1, taskId: task.id, domain: task.domain, route: routePlan, skills, experienceEnabled: experience,
    lessons: [], hypotheses: [], activation: false, reviewRequired: true
  };
  if (!experience || routePlan.status !== 'planned') return result;
  if (typeof storeRoot !== 'string' || !storeRoot.trim()) throw new TypeError('Experience store is required');
  const rows = inspect(storeRoot);
  const exact = eligible(rows, task.id, routePlan.selected.id).map(lesson => ({
    ...lesson, scope: 'exact',
    applicability: 'Task and selected profile match. Verify the source evidence and local assumptions before use.'
  }));
  const lessons = [...exact, ...trustedTransfer(rows, task)].slice(0, SIZE.lessons);
  const sourceIds = new Set(lessons.map(lesson => lesson.sourceId));
  for (const selection of productLessons()) {
    if (lessons.some(lesson => lesson.id === selection.advice.record.id && lesson.scope === 'cross-domain')) {
      sourceIds.add(selection.negative.record.id);
    }
  }
  const hypotheses = propose(rows.filter(({ record }) => sourceIds.has(record.id)));
  return { ...result, lessons, hypotheses };
}

function main(args) {
  const [command, ...parameters] = args;
  if (command === 'seed-product' && parameters.length === 2) {
    const [storeRoot, evidenceRoot] = parameters;
    return seedProductLessons({ storeRoot, evidenceRoot });
  }
  if (command === 'plan' && parameters.length >= 1 && parameters.length <= 2) {
    const [inputPath, storeRoot] = parameters;
    if (fs.statSync(inputPath).size > 64 * 1024) throw Error('Input exceeds 64 KiB');
    const input = JSON.parse(fs.readFileSync(inputPath, 'utf8'));
    const { task, request, environment, experience } = input;
    return planTask({ task, request, environment, experience, storeRoot });
  }
  throw Error('Usage: retrieval.mjs plan INPUT.json [STORE] | seed-product STORE PRODUCT_EVIDENCE');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const output = main(process.argv.slice(2));
    console.log(JSON.stringify(output, null, 2));
    if (output.route?.status === 'blocked') process.exitCode = 2;
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
