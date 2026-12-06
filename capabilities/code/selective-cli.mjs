import fs from 'node:fs';
import path from 'node:path';
import {localProvider} from '../agents/provider.mjs';
import {OUTPUT_SCHEMA} from './benchmark.mjs';
import {TASKS,GUIDANCE,compareSelective} from './selective.mjs';
import {digest} from '../experience/store.mjs';
try{
 const [model,out,...extra]=process.argv.slice(2);
 if(!model||!out||extra.length)throw Error('Usage: MODEL NEW_OUTPUT_DIR');
 fs.mkdirSync(out,{recursive:false});
 const sources=['systematic-debugging','automated-regression-verification','engineering-benchmark-design'].map(n=>'skills/'+n+'/SKILL.md').map(p=>({path:p,sha256:digest(fs.readFileSync(new URL('../../'+p,import.meta.url)))}));
 const put=(name,value)=>fs.writeFileSync(path.join(out,name),JSON.stringify(value,null,2)+'\n',{flag:'wx'});
 put('plan.json',{strategy:'selective-code-v3',model,provider:'ollama-local',sources,guidance:GUIDANCE,maxCallsPerArmPerTask:2,maxOutputTokensPerCall:512,selection:'public-examples-only, earliest candidate wins ties, stop on public pass',tasks:TASKS.map(f=>({id:f.id,category:f.category,taskSha256:digest(JSON.stringify({description:f.description,variables:f.variables,bug:f.bug,examples:f.examples})),evaluationSha256:digest(JSON.stringify(f.cases)),evaluationCount:f.cases.length}))});
 const result=await compareSelective(localProvider(model,globalThis.fetch,OUTPUT_SCHEMA));
 put('result.json',result);
 console.log(JSON.stringify(result.summary,null,2));
 if(Object.values(result.summary).some(x=>x.providerErrors))process.exitCode=2;
}catch(error){console.error(error.message);process.exitCode=1;}
