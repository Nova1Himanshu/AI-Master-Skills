import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { scoreTrial } from '../intelligence-v2/runner.mjs';
import { seedProductLessons } from '../intelligence/product-lessons.mjs';
import { BUDGET, freezeStudy, publicProbe, startTrial, nextAction, recordAttempt, finishTrial, trialContext } from './protocol.mjs';

const defaultCases = fileURLToPath(new URL('./cases/', import.meta.url));
const arms = ['A','B','C'];
const hash = contents => createHash('sha256').update(contents).digest('hex');
const json = value => JSON.stringify(value,null,2) + '\n';
const readJson = async file => JSON.parse(await readFile(file,'utf8'));
const writeNew = (file,data) => writeFile(file,data,{flag:'wx'});
const save = (file,value) => writeNew(file,json(value));
const code = new TextDecoder();
const reviewedFixture = {reviewed:true,metadata:{toolCalls:0,elapsedMs:0}};
const frozenCases = output => join(output,'public');
const armDir = (output,id,arm) => join(output,'arms',id,arm);
const pathAt = (output,id,arm,number) => join(armDir(output,id,arm),String(number));
const lastStatus = {completed:'completed',error:'error',blocked:'blocked'};

async function optional(file) {
  try {return await readFile(file);}
  catch(error) {if(error.code==='ENOENT')return null;throw error;}
}

async function retain(file,data) {
  const previous=await optional(file);
  if(previous===null)await writeNew(file,data);
  else if(!previous.equals(Buffer.from(data)))throw Error('Evidence differs from retained checkpoint: '+file);
}

async function prepare(output,evidence,caseDir) {
  const ids = (await readdir(caseDir)).filter(file=>file.endsWith('.public.json')).sort().map(file=>file.slice(0,-12));
  await mkdir(output);
  await mkdir(frozenCases(output));
  const inputs = [];
  for(const id of ids) {
    const names = ['public.json','probe.json','starter.js','private.json'];
    const files = Object.fromEntries(await Promise.all(names.map(async name=>[name,await readFile(join(caseDir,id+'.'+name))])));
    const publicSpec = JSON.parse(files['public.json']), probe = JSON.parse(files['probe.json']);
    if(publicSpec.id!==id||probe.id!==id)throw Error('Invalid case identity');
    inputs.push({id,publicSpec,probe,hiddenSha256:hash(files['private.json']),starterSource:code.decode(files['starter.js'])});
    for(const name of names.slice(0,3))await writeNew(join(frozenCases(output),id+'.'+name),files[name]);
  }
  const manifest=freezeStudy(inputs);
  const seed=seedProductLessons({storeRoot:join(output,'store'),evidenceRoot:evidence});
  await save(join(output,'freeze.json'),{...manifest,seed,decision:{minMeanCorrectnessGain:10,maxCaseLoss:0,
    requireLowerAssistance:true,activation:false,humanReview:true}});
  for(const {id,starterPublic} of manifest.cases)
    for(const arm of arms) {
      await mkdir(armDir(output,id,arm),{recursive:true});
      await save(join(armDir(output,id,arm),'state-0.json'),startTrial(arm,starterPublic));
    }
}

async function prior(output,id,arm) {
  const folder=armDir(output,id,arm);
  const names=await readdir(folder);
  const counted=names.filter(name=>/^state-\d+\.json$/.test(name)).sort();
  const max=Number(counted.at(-1)?.match(/\d+/)?.[0]);
  if(!Number.isInteger(max))throw Error('Missing durable trial state');
  return {state:await readJson(join(folder,counted.at(-1))),number:max+1};
}

async function implementation(output,id,arm,attempt) {
  return code.decode(await readFile(attempt===0?join(frozenCases(output),id+'.starter.js'):
    join(pathAt(output,id,arm,attempt),'response.js')));
}

async function publicInputs(output,id) {
  const manifest=await readJson(join(output,'freeze.json'));
  const pinned=manifest.cases.find(item=>item.id===id);
  if(!pinned)throw Error('Unknown frozen case');
  const spec=await readJson(join(frozenCases(output),id+'.public.json'));
  const probe=await readJson(join(frozenCases(output),id+'.probe.json'));
  const starter=await implementation(output,id,'A',0);
  if(hash(JSON.stringify(spec))!==pinned.publicSha256||hash(JSON.stringify(probe))!==pinned.probeSha256||
    hash(starter)!==pinned.starterSha256)throw Error('Public fixture drift: '+id);
  return {spec,probe};
}

async function next(output,id,arm) {
  const {state,number}=await prior(output,id,arm);
  const action=nextAction(state);
  if(!action) {
    const result=finishTrial(state);
    const target=join(armDir(output,id,arm),'decision.json');
    if(!await optional(target))await save(target,result);
    return {id,arm,done:true,result};
  }
  const folder=pathAt(output,id,arm,number);
  const existing=await optional(join(folder,'action.json'));
  if(existing)return {...JSON.parse(existing),checkpoint:true,dispatched:!!await optional(join(folder,'dispatch.json'))};
  await mkdir(folder,{recursive:true});
  const {spec,probe}=await publicInputs(output,id);
  const source=await implementation(output,id,arm,state.selected.attempt);
  const ctx=await trialContext(spec,action,{storeRoot:join(output,'store')});
  let assistance='';
  for(let i=1;i<number;i++){
    const previous=pathAt(output,id,arm,i);
    const descriptor=await readJson(join(previous,'action.json'));
    const entry=await readJson(join(previous,'observation.json'));
    if(descriptor.role==='specialist'&&entry.status==='completed'){
      const note=await readFile(join(previous,'advice.txt'),'utf8');
      const before=await readJson(join(previous,'context.json'));
      assistance=json({retrieval:before,advice:note});
    }
  }
  const exercise = action.role==='specialist'
    ? 'Diagnose the most likely root cause and propose focused repair reasoning. Return plain-text advice, not a replacement implementation.'
    : 'Repair or retain the function as appropriate. Reply with the complete synchronous pure JavaScript solve(input) function only. No imports, host APIs, I/O, or nondeterminism.';
  const note=exercise+'\n\n'+spec.prompt+'\n\nObserved public signal:\n'+json({signal:action.signal,failedChecks:action.failedChecks})+
    '\nPublic probes (no hidden data):\n'+json(probe.checks)+'\nShared skills and reviewed context:\n'+json(ctx)+
    '\nCurrent function:\n'+source+(assistance&&action.role==='primary'?'\n\nReviewed specialist context:\n'+assistance:'');
  const descriptor={id,arm,number,folder,...action,requestSha256:hash(note),requestBytes:Buffer.byteLength(note)};
  await retain(join(folder,'request.md'),note);
  await retain(join(folder,'context.json'),json(ctx));
  await save(join(folder,'action.json'),descriptor);
  return descriptor;
}

async function dispatch(output,id,arm,n,agent) {
  const folder=pathAt(output,id,arm,n);
  const d=await readJson(join(folder,'action.json'));
  await save(join(folder,'dispatch.json'),{id,arm,n,role:d.role,agent,dispatchUtc:new Date().toISOString()});
}

async function collect(output,id,arm,n,outcome,toolCalls) {
  const {state,number}=await prior(output,id,arm);
  if(n!==number)throw Error('Attempt number is not current');
  const folder=pathAt(output,id,arm,n);
  const d=await readJson(join(folder,'action.json')), stamp=await readJson(join(folder,'dispatch.json'));
  if(hash(await readFile(join(folder,'request.md')))!==d.requestSha256)throw Error('Dispatch prompt drift');
  const response=await optional(join(folder,d.role==='specialist'?'advice.txt':'response.js'));
  const elapsedMs=Date.now()-Date.parse(stamp.dispatchUtc);
  const bytes=response?.length??0;
  const status=outcome==='reviewed'&&response&&bytes>0&&bytes<=BUDGET.maxResponseBytes&&
    elapsedMs<=BUDGET.maxElapsedMsPerCall&&toolCalls<=BUDGET.maxToolCallsPerCall?'completed':lastStatus[outcome]??'error';
  const usage={toolCalls,elapsedMs,responseBytes:bytes,promptBytes:d.requestBytes,inputTokens:null,outputTokens:null};
  const {probe}=await publicInputs(output,id);
  const publicResult=d.role==='primary' ? publicProbe(probe,response?code.decode(response):null,{reviewed:status==='completed',metadata:usage}):undefined;
  const observation={role:d.role,status,usage,publicResult,agent:stamp.agent,sourceSha256:response?hash(response):null,
    observedUtc:new Date().toISOString(),timing:'dispatch marker to saved observation; includes scheduler and observation delay'};
  const recorded=await optional(join(folder,'observation.json'));
  const event=recorded===null?observation:JSON.parse(recorded);
  if(event.sourceSha256!==observation.sourceSha256||event.agent!==stamp.agent)throw Error('Observation drift');
  const after=recordAttempt(state,event);
  if(recorded===null)await save(join(folder,'observation.json'),observation);
  await save(join(armDir(output,id,arm),'state-'+n+'.json'),after);
  const action=nextAction(after);
  const result=action?null:finishTrial(after);
  if(result)await save(join(armDir(output,id,arm),'decision.json'),result);
  return {observation:event,next:action,result};
}

async function finish(output,caseDir) {
  const frozen=await readJson(join(output,'freeze.json'));
  // Hidden fixture access is gated on every arm having a persisted final selection.
  const decisions=[];
  for(const {id,hiddenSha256} of frozen.cases)
    for(const arm of arms) {
      await publicInputs(output,id);
      const d=await readJson(join(armDir(output,id,arm),'decision.json'));
      decisions.push({id,arm,d,hiddenSha256});
    }
  const rows=[];
  await mkdir(join(output,'hidden'),{recursive:true});
  for(const {id,arm,d,hiddenSha256} of decisions) {
    const bytes=await readFile(join(caseDir,id+'.private.json'));
    if(hash(bytes)!==hiddenSha256)throw Error('Hidden fixture drift: '+id);
    const fixture=JSON.parse(bytes);
    if(arm==='A')await retain(join(output,'hidden',id+'.private.json'),bytes);
    const starter=scoreTrial(fixture,await implementation(output,id,arm,0),reviewedFixture);
    const selected=await implementation(output,id,arm,d.selectedAttempt);
    if(d.selectedAttempt>0){
      const observed=await readJson(join(pathAt(output,id,arm,d.selectedAttempt),'observation.json'));
      if(observed.sourceSha256!==hash(selected))throw Error('Selected source drift');
    }
    const final=scoreTrial(fixture,selected,reviewedFixture);
    const recovered=final.checks.filter((item,index)=>item.pass&&!starter.checks[index].pass).map(item=>item.id);
    const regressions=final.checks.filter((item,index)=>!item.pass&&starter.checks[index].pass).map(item=>item.id);
    rows.push({id,arm,decision:d,starter,final,recovered,regressions});
  }
  const summaries=arms.map(arm=>{
    const group=rows.filter(row=>row.arm===arm);
    const total=select=>group.reduce((n,row)=>n+select(row),0);
    return {arm,passed:total(row=>row.final.passed),total:total(row=>row.final.total),
      meanScore:total(row=>row.final.score)/group.length,
      recovered:total(row=>row.recovered.length),regressions:total(row=>row.regressions.length),
      calls:total(row=>row.decision.nativeCalls),specialists:total(row=>row.decision.specialistCalls),
      specialistsWithoutSignal:total(row=>row.decision.specialistWithoutPublicSignal),
      specialistsOnCleanStarter:total(row=>row.starter.passed===row.starter.total?row.decision.specialistCalls:0),
      promptBytes:total(row=>row.decision.usage.promptBytes??0),responseBytes:total(row=>row.decision.usage.responseBytes??0),
      inputTokens:null,outputTokens:null};
  });
  const [a,b,c]=summaries;
  const leadA=c.meanScore-a.meanScore,leadB=c.meanScore-b.meanScore;
  const noCaseLoss=frozen.cases.every(({id})=>{
    const group=rows.filter(row=>row.id===id);
    return group[2].final.score>=Math.max(group[0].final.score,group[1].final.score);
  });
  const gate={leadA,leadB,noCaseLoss,passed:leadA>=frozen.decision.minMeanCorrectnessGain&&
    leadB>=frozen.decision.minMeanCorrectnessGain&&noCaseLoss&&c.specialists<b.specialists&&c.regressions===0,
    activation:false,humanReview:true};
  await save(join(output,'results.json'),{rows,summaries,gate,freezeSha256:hash(await readFile(join(output,'freeze.json'))),activation:false});
  return rows.map(r=>({case:r.id,arm:r.arm,passed:r.final.passed,total:r.final.total,selected:r.decision.selectedAttempt,
    recovered:r.recovered.length,regressions:r.regressions.length,nativeCalls:r.decision.nativeCalls}));
}

const [command,out,...args]=process.argv.slice(2);
try {
  const output=resolve(out??'.');
  let result;
  if(command==='prepare'&&args[0])result=await prepare(output,resolve(args[0]),resolve(args[1]??defaultCases));
  else if(command==='next'&&args.length===2&&arms.includes(args[1]))result=await next(output,...args);
  else if(command==='dispatch'&&args.length===4&&arms.includes(args[1]))result=await dispatch(output,args[0],args[1],Number(args[2]),args[3]);
  else if(command==='collect'&&args.length===5&&arms.includes(args[1]))result=await collect(output,args[0],args[1],Number(args[2]),args[3],Number(args[4]));
  else if(command==='finish')result=await finish(output,resolve(args[0]??defaultCases));
  else throw Error('Use prepare, next, dispatch, collect, or finish. See docs/cap-adaptive-001.md');
  if(result!==undefined)process.stdout.write(json(result));
} catch(error) {
  process.stderr.write(error.message+'\n');
  process.exitCode=1;
}
