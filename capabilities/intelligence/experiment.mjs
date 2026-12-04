import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import { planTask } from './retrieval.mjs';
import { seedProductLessons } from './product-lessons.mjs';
import { loadPlan, scoreResponse } from './score.mjs';
import { evaluate } from '../learning/learning.mjs';

const repoRoot = fileURLToPath(new URL('../..', import.meta.url));
const sha = value => createHash('sha256').update(value).digest('hex');
const json = value => JSON.stringify(value, null, 2) + '\n';
const readJson = async filename => JSON.parse(await readFile(filename, 'utf8'));
const save = (filename, content) => writeFile(filename, content, {flag: 'wx'});
const arms = ['baseline', 'candidate'];
const request = {task: 'engineering.advisory', budgetMicroUsd: 0, allowNetwork: false, allowExperimental: true};
const environment = {ramGiB: 0, vramGiB: 0, readyAdapters: ['native-advisory-plan']};

async function readTrialFile(filename) {
  try {
    return await readFile(filename, 'utf8');
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    return null;
  }
}

async function skillContext(skills) {
  return Promise.all(skills.map(async skill => {
    const entry = skill.entryPoints.find(path => path === 'skills/' + skill.name + '/SKILL.md');
    if (!entry) throw Error('Missing canonical skill entry for ' + skill.name);
    const path = join(repoRoot, entry);
    const source = await readFile(path, 'utf8');
    const body = source.replace(/^---[\s\S]*?\r?\n---\r?\n/, '');
    const firstStep = body.split(/\r?\n/).find(line => /^1\. /.test(line))?.slice(3, 303);
    return {name: skill.name, path: entry, sha256: sha(source), description: skill.description, excerpt: firstStep ?? ''};
  }));
}

async function prepare(out, productEvidence) {
  const plan = await loadPlan();
  await mkdir(out);
  const storeRoot = join(out, 'experience');
  const seed = seedProductLessons({storeRoot, evidenceRoot: productEvidence});
  await save(join(out, 'seed.json'), json(seed));
  for (const [index, item] of plan.cases.entries()) {
    const {id, domain, skillQueries, concerns, prompt, split} = item;
    const task = {id, domain, skillQueries, concerns};
    const baseline = planTask({task, request, environment, experience: false});
    const candidate = planTask({task, request, environment, storeRoot});
    if (baseline.route.status !== 'planned' || !isDeepStrictEqual(baseline.route, candidate.route) ||
        !isDeepStrictEqual(baseline.skills, candidate.skills) || baseline.lessons.length ||
        candidate.lessons.length !== 1) throw Error('Unmatched plans for ' + id);
    const skills = await skillContext(baseline.skills);
    const shared = 'Solve this engineering task in one response. Use no tools or files. Return a single raw JSON object without Markdown or explanation, at most 2048 UTF-8 bytes.\n\n'
      + prompt + '\n\nSkill context: ' + skills.map(s => [s.name, s.description, s.excerpt].filter(Boolean).join(' — ')).join(' | ');
    const lesson = candidate.lessons[0];
    const prompts = {baseline: shared, candidate: shared + '\n\nPrior engineering observation (advisory): ' + lesson.guidance + ' ' + lesson.applicability};
    for (const arm of arms) await save(join(out, id + '.' + arm + '.prompt.txt'), prompts[arm]);
    await save(join(out, id + '.plans.json'), json({id, split, first: arms[index % 2], baseline, candidate, skills,
      promptSha256: Object.fromEntries(arms.map(arm => [arm, sha(prompts[arm])]))}));
  }
}

async function summarize(out) {
  const plan = await loadPlan();
  const rubricSha256 = sha(json(plan));
  const policies = Object.fromEntries(arms.map(arm => [arm, sha(json({arm, budget: plan.budget, rubricSha256}))]));
  const environmentSha256 = sha(json({nativeAgent: 'default inherited settings', toolCalls: 0, agentTurns: 1,
    tokenBudget: 'host default, actual consumption unobserved', transport: 'native subagents'}));
  const rows = [];
  const results = [];
  for (const item of plan.cases) {
    const saved = await readJson(join(out, item.id + '.plans.json'));
    const inputSha256 = sha(item.prompt);
    const observation = {id: item.id, split: item.split, inputSha256, environmentSha256};
    const row = {id: item.id, inputSha256, environmentSha256};
    for (const arm of arms) {
      const prefix = join(out, item.id + '.' + arm);
      const prompt = await readFile(prefix + '.prompt.txt', 'utf8');
      if (sha(prompt) !== saved.promptSha256[arm]) throw Error('Prompt hash mismatch');
      const capturedAnswer = await readTrialFile(prefix + '.response.txt');
      const capturedMetadata = await readTrialFile(prefix + '.metadata.json');
      const answer = capturedAnswer ?? '';
      const metadata = capturedMetadata === null ? null : JSON.parse(capturedMetadata);
      const scored = scoreResponse(plan, item.id, answer, metadata);
      observation[arm] = {
        ...scored, ...metadata, promptBytes: Buffer.byteLength(prompt), responseBytes: Buffer.byteLength(answer),
        providerTokens: null, directExternalApiCalls: 0,
        regressionChecksFailed: scored.checks.filter(check => check.kind === 'standard' && !check.pass).length,
        responseSha256: capturedAnswer === null ? null : sha(answer),
        ...(capturedAnswer === null || capturedMetadata === null ? {
          missingFiles: [capturedAnswer === null ? 'response' : '', capturedMetadata === null ? 'metadata' : ''].filter(Boolean)
        } : {})
      };
      row[arm] = {revision: policies[arm], rubricSha256, environmentSha256, inputSha256,
        evidenceSha256: sha(json({arm, promptSha256: saved.promptSha256[arm], answer, metadata})),
        score: scored.score, status: scored.status === 'scored' ? 'success' : 'failure', costMicroUsd: 0};
    }
    rows.push(row);
    results.push(observation);
  }
  const gatePlan = {schema: 1, task: 'engineering.advisory', adapter: 'native-advisory-plan',
    baselineRevision: policies.baseline, candidateRevision: policies.candidate, rubricSha256,
    minGain: plan.promotion.minMeanDelta, maxLoss: plan.promotion.maxCaseLoss,
    maxCostMicroUsd: plan.promotion.maxCostUsdMicros,
    cases: results.map(({id, split, inputSha256}) => ({id, split, inputSha256}))};
  const gate = evaluate(gatePlan, rows);
  await save(join(out, 'paired-results.json'), json({results, gate, gatePlan, activation: false, reviewRequired: true,
    accounting: 'Zero externally invoked API spend. Native model token use and subscription billing were unobserved.'}));
}

const [command, directory, evidence, extra] = process.argv.slice(2);
try {
  if (command === 'prepare' && directory && evidence && !extra) await prepare(resolve(directory), resolve(evidence));
  else if (command === 'summarize' && directory && !evidence) await summarize(resolve(directory));
  else throw Error('Usage: experiment.mjs prepare NEW_EVIDENCE_DIR PRODUCT_EVIDENCE_DIR | summarize EVIDENCE_DIR');
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
