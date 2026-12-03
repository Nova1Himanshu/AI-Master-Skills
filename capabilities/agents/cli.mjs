import fs from 'node:fs';
import path from 'node:path';
import {localProvider} from './provider.mjs';
import {compare,FIXTURES,reliableTrial,BOX_SCHEMA} from './experiment.mjs';
import {retrieve,digest} from '../experience/store.mjs';
try{
 const [model,store,out,...extra]=process.argv.slice(2);
 const reliable=extra.length===1&&extra[0]==='--reliable';
 if(!model||!store||!out||(extra.length&&!reliable))throw Error('Usage: MODEL PRIVATE_MEMORY NEW_OUTPUT_DIR [--reliable]');
 fs.mkdirSync(out,{recursive:false});
 // Only explicitly reviewed task/profile lessons. Never send other stored data.
 const lessons=retrieve(store,'mesh.fixture.boxes','fixture-union').slice(0,3).map(l=>({action:l.action,guidance:l.guidance}));
 const skill=fs.readFileSync(new URL('../../skills/fixture-mesh-generation/SKILL.md',import.meta.url),'utf8');
 const context={skill,lessons};
 const config={strategy:reliable?'schema-feedback-v2':'baseline-v1',model,provider:'ollama-local',fixtures:FIXTURES.map(f=>({id:f.id,prompt:f.prompt,referenceSha256:digest(JSON.stringify(f.reference))})),contextSha256:digest(JSON.stringify(context)),maxCallsPerPair:6,maxOutputTokensPerCall:512};
 fs.writeFileSync(path.join(out,'plan.json'),JSON.stringify(config,null,2)+'\n',{flag:'wx'});
 const result=await compare(localProvider(model,globalThis.fetch,reliable?BOX_SCHEMA:'json'),FIXTURES,context,reliable?reliableTrial:undefined);
 for(const row of result.rows)for(const mode of ['single','multi']){
  if(row[mode].obj){const name=row.id+'-'+mode+'.obj';fs.writeFileSync(path.join(out,name),row[mode].obj,{flag:'wx'});row[mode].meshSha256=digest(row[mode].obj);delete row[mode].obj;}
 }
 fs.writeFileSync(path.join(out,'result.json'),JSON.stringify(result,null,2)+'\n',{flag:'wx'});
 console.log(JSON.stringify(result.summary));
 if(result.summary.meanGain===null)process.exitCode=2;
}catch(error){console.error(error.message);process.exitCode=1;}
