import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import { planTask } from '../intelligence/retrieval.mjs';
import { seedProductLessons } from '../intelligence/product-lessons.mjs';

const caseRoot = process.env.CAP_INTELLIGENCE_CASE_ROOT
  ? resolve(process.env.CAP_INTELLIGENCE_CASE_ROOT)
  : fileURLToPath(new URL('./cases/', import.meta.url));
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const save = (file, text) => writeFile(file, text, {flag:'wx'});
const readJson = async file => JSON.parse(await readFile(file, 'utf8'));
const json = object => JSON.stringify(object,null,2) + '\n';
const request = {task:'engineering.advisory',budgetMicroUsd:0,allowNetwork:false,allowExperimental:true};
const environment = {ramGiB:0,vramGiB:0,readyAdapters:['native-advisory-plan']};
const prefix = 'One native response. Use no tools or files. Return raw JavaScript only, no Markdown, defining a synchronous pure function solve(input), at most 8192 UTF-8 bytes. Do not read the host, import modules, or use nondeterminism.';
const arms = ['A','B','C'];
const promotion = {minMeanLead:10,noCaseRegression:true,reviewRequired:true,activation:false};
const budget = {finals:1,toolCalls:0,maxSourceBytes:8192,maxObservedWallMs:180000,vmTimeoutMsPerCheck:60,
  model:'Same inherited native default in all arms. Hidden token budgets and actual token usage unavailable.'};
const scorerBudget = {maxSourceBytes:budget.maxSourceBytes,timeoutMs:budget.vmTimeoutMsPerCheck,
  maxToolCalls:budget.toolCalls,maxElapsedMs:budget.maxObservedWallMs};

async function readObservation(folder) {
  let raw;
  try {raw=await readFile(join(folder,'metadata.json'),'utf8');}
  catch(error){if(error.code==='ENOENT') return {metadata:null,state:'metadata-file-missing'};throw error;}
  try {
    const metadata=JSON.parse(raw);
    if(!metadata || typeof metadata!=='object' || Array.isArray(metadata)) throw Error('Expected metadata object');
    return {metadata,state:'recorded'};
  } catch {return {metadata:null,state:'metadata-file-invalid'};}
}

async function prepare(out, productEvidence) {
  const publicFiles = (await readdir(caseRoot)).filter(file => file.endsWith('.public.json') && !file.startsWith('dev-')).sort();
  if (publicFiles.length !== 3) throw Error('Expected three final case files');
  await mkdir(out);
  const storeRoot = join(out,'store');
  const seeded = seedProductLessons({storeRoot,evidenceRoot:productEvidence});
  const cases = [];
  for (const file of publicFiles) {
    const specBytes = await readFile(join(caseRoot,file));
    const {id,domain,concern,prompt,skillQueries} = JSON.parse(specBytes);
    if (file !== id + '.public.json') throw Error('Public case identity mismatch');
    const fixture = await readFile(join(caseRoot,id + '.private.json'));
    const acceptance = JSON.parse(fixture);
    if (acceptance.id!==id || !isDeepStrictEqual(acceptance.budget,scorerBudget) || acceptance.checks.length<8 ||
      new Set(acceptance.checks.map(check=>check.kind)).size!==3) throw Error('Acceptance contract mismatch for '+id);
    const task = {id,domain,concerns:[concern],skillQueries:skillQueries ?? ['automated regression verification']};
    const no = planTask({task,request,environment,experience:false});
    const yes = planTask({task,request,environment,experience:true,storeRoot});
    if (yes.route.status !== 'planned' || no.lessons.length || yes.lessons.length !== 1 ||
        !isDeepStrictEqual(no.route,yes.route) || !isDeepStrictEqual(no.skills,yes.skills)) throw Error('Unmatched plan for ' + id);
    cases.push({id,domain,concern,prompt,lesson:yes.lessons[0],skills:yes.skills.map(({name,description})=>({name,description})),route:yes.route,
      publicSha256:sha(specBytes),privateSha256:sha(fixture)});
  }
  if(new Set(cases.map(c=>c.domain)).size!==3 || new Set(cases.map(c=>c.concern)).size!==3)
    throw Error('Distinct domains and transfer mechanisms are required');
  const manifest = {schema:1,budget,promotion,seeded,cases:[]};
  for (const [index,c] of cases.entries()) {
    const irrelevant = cases[(index + 1) % cases.length].lesson;
    const shared = prefix + '\n\n' + c.prompt + '\n\nSkill context: ' +
      c.skills.map(s=>s.name + ' — ' + s.description).join(' | ');
    const common = lesson => '\n\nPrior engineering observation (advisory): ' + lesson.guidance + ' ' + lesson.applicability;
    const prompts = {A:shared,B:shared+common(c.lesson),C:shared+common(irrelevant)};
    const order = [...arms.slice(index),...arms.slice(0,index)];
    const {prompt,lesson,...record} = c;
    manifest.cases.push({...record,relevantLesson:lesson.id,irrelevantLesson:irrelevant.id,order,prompts:{}});
    for(const arm of arms){
      const folder = join(out,c.id,arm);
      await mkdir(folder,{recursive:true});
      await save(join(folder,'prompt.txt'),prompts[arm]);
      manifest.cases.at(-1).prompts[arm] = {sha256:sha(prompts[arm]),bytes:Buffer.byteLength(prompts[arm])};
    }
  }
  await save(join(out,'freeze.json'),json(manifest));
}

async function score(out) {
  const { scoreTrial } = await import('./runner.mjs');
  const frozen=await readJson(join(out,'freeze.json'));
  for (const c of frozen.cases) {
    const fixture=await readFile(join(caseRoot,c.id+'.private.json'));
    if(sha(fixture)!==c.privateSha256) throw Error('Acceptance fixture drift: '+c.id);
    for (const arm of arms) {
      const folder=join(out,c.id,arm);
      const {metadata,state}=await readObservation(folder);
      let source=null;
      try {source=await readFile(join(folder,'response.js'),'utf8');}
      catch(error){if(error.code!=='ENOENT') throw error;}
      // Retain source bytes when metadata is missing, but keep execution disabled.
      const reviewed=source!==null&&sha(source)===metadata?.reviewedSourceSha256;
      const scored=scoreTrial(JSON.parse(fixture),source,{reviewed,metadata});
      if(state!=='recorded') scored.metadataState=state;
      await save(join(folder,'score.json'),json(scored));
    }
  }
}

async function report(out) {
  const frozen = await readJson(join(out,'freeze.json'));
  const rows = [];
  for (const c of frozen.cases) {
    if(sha(await readFile(join(caseRoot,c.id+'.public.json')))!==c.publicSha256 ||
      sha(await readFile(join(caseRoot,c.id+'.private.json')))!==c.privateSha256) throw Error('Case drift: '+c.id);
    for (const arm of arms) {
      const folder=join(out,c.id,arm);
      const prompt=await readFile(join(folder,'prompt.txt'));
      if(sha(prompt)!==c.prompts[arm].sha256) throw Error('Prompt drift: '+c.id+'/'+arm);
      const scored=await readJson(join(folder,'score.json'));
      const {metadata}=await readObservation(folder);
      const {agent=null,elapsedMs=null,toolCalls=null,nativeStatus='metadata-unavailable'}=metadata??{};
      rows.push({case:c.id,domain:c.domain,arm,agent,elapsedMs,toolCalls,nativeStatus,promptBytes:prompt.length,
        nativeTokens:null, lesson:arm==='A'?null:arm==='B'?c.relevantLesson:c.irrelevantLesson,scored});
    }
  }
  const mean = list => list.reduce((a,b)=>a+b,0)/list.length;
  const summaries = arms.map(arm=>{
    const entries=rows.filter(r=>r.arm===arm);
    const sum=(fn)=>entries.reduce((n,r)=>n+fn(r),0);
    const kind = Object.fromEntries(['core','regression','generalization'].map(key=>[key,{
      passed:sum(({scored})=>scored.byKind[key].passed),total:sum(({scored})=>scored.byKind[key].total)}]));
    return {arm,meanScore:mean(entries.map(({scored})=>scored.score)),passed:sum(r=>r.scored.passed),total:sum(r=>r.scored.total),
      promptBytes:sum(r=>r.promptBytes),responseBytes:sum(r=>r.scored.responseBytes??0),
      measuredEvaluatorCpuMicros:sum(r=>(r.scored.cpuMicros?.user??0)+(r.scored.cpuMicros?.system??0)),kind};
  });
  const [a,b,c]=summaries;
  const noCaseLoss=frozen.cases.every(({id})=>{
    const [sa,sb,sc]=rows.filter(r=>r.case===id).map(r=>r.scored.score);
    return sb>=sa&&sb>=sc;
  });
  const leads={A:b.meanScore-a.meanScore,C:b.meanScore-c.meanScore};
  const enough=leads.A>=promotion.minMeanLead&&leads.C>=promotion.minMeanLead&&noCaseLoss&&
    ['regression','generalization'].every(key=>b.kind[key].passed>=Math.max(a.kind[key].passed,c.kind[key].passed));
  await save(join(out,'comparison.json'),json({schema:1,frozenPlanSha256:sha(await readFile(join(out,'freeze.json'))),
    rows,summaries,gate:{leads,noCaseLoss,passed:enough,activation:false,reviewRequired:true}}));
}
const [command,output,evidence,extra] = process.argv.slice(2);
try {
  if(command==='prepare'&&output&&evidence&&!extra) await prepare(resolve(output),resolve(evidence));
  else if(command==='score'&&output&&!evidence) await score(resolve(output));
  else if(command==='report'&&output&&!evidence) await report(resolve(output));
  else throw Error('Usage: study.mjs prepare NEW_OUTPUT PRODUCT_EVIDENCE | score OUTPUT | report OUTPUT');
} catch(error) {
  console.error(error.message);
  process.exitCode=1;
}
