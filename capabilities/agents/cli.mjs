import fs from 'node:fs';
import path from 'node:path';
import {localProvider} from './provider.mjs';
import {compare,FIXTURES,reliableTrial,BOX_SCHEMA} from './experiment.mjs';
import {compareAdaptive,ADAPTIVE_FIXTURES} from './adaptive.mjs';
import {retrieve,digest} from '../experience/store.mjs';
try{
 const [model,store,out,...extra]=process.argv.slice(2);
 const adaptive=extra.length===1&&extra[0]==='--adaptive';
 const reliable=extra.length===1&&extra[0]==='--reliable';
 const fixtures=adaptive?ADAPTIVE_FIXTURES:FIXTURES;
 if(!model||!store||!out||(extra.length&&!reliable&&!adaptive))throw Error('Usage: MODEL PRIVATE_MEMORY NEW_OUTPUT_DIR [--reliable|--adaptive]');
 fs.mkdirSync(out,{recursive:false});
 // Only explicitly reviewed task/profile lessons. Never send other stored data.
 const lessons=retrieve(store,'mesh.fixture.boxes','fixture-union').slice(0,3).map(l=>({action:l.action,guidance:l.guidance}));
 const skill=fs.readFileSync(new URL('../../skills/fixture-mesh-generation/SKILL.md',import.meta.url),'utf8');
 const context={skill,lessons};
 const config={strategy:adaptive?'adaptive-v3':reliable?'schema-feedback-v2':'baseline-v1',model,provider:'ollama-local',fixtures:fixtures.map(f=>({id:f.id,split:f.split??'development',prompt:f.prompt,referenceSha256:digest(JSON.stringify(f.reference))})),contextSha256:digest(JSON.stringify(context)),maxCallsPerPair:6,maxOutputTokensPerCall:512};
 fs.writeFileSync(path.join(out,'plan.json'),JSON.stringify(config,null,2)+'\n',{flag:'wx'});
 const provider=localProvider(model,globalThis.fetch,(reliable||adaptive)?BOX_SCHEMA:'json');
 const result=adaptive?await compareAdaptive(provider,fixtures,context):await compare(provider,fixtures,context,reliable?reliableTrial:undefined);
 for(const row of result.rows)for(const mode of (adaptive?['baseline','adaptive']:['single','multi'])){
  if(row[mode].obj){const name=row.id+'-'+mode+'.obj';fs.writeFileSync(path.join(out,name),row[mode].obj,{flag:'wx'});row[mode].meshSha256=digest(row[mode].obj);delete row[mode].obj;}
 }
 fs.writeFileSync(path.join(out,'result.json'),JSON.stringify(result,null,2)+'\n',{flag:'wx'});
 console.log(JSON.stringify(result.summary));
 if(adaptive?result.summary.completePairs!==result.summary.plannedPairs:result.summary.meanGain===null)process.exitCode=2;
}catch(error){console.error(error.message);process.exitCode=1;}
