import fs from 'node:fs';
import path from 'node:path';
import {localProvider} from '../agents/provider.mjs';
import {benchmark,FIXTURES,OUTPUT_SCHEMA,TRANSFER} from './benchmark.mjs';
import {digest} from '../experience/store.mjs';
try{
 const [model,out,...extra]=process.argv.slice(2);
 if(!model||!out||extra.length)throw Error('Usage: MODEL NEW_OUTPUT_DIR');
 fs.mkdirSync(out,{recursive:false});
 const paths=['systematic-debugging','test-driven-development','automated-regression-verification'].map(n=>'skills/'+n+'/SKILL.md');
 const sources=paths.map(p=>({path:p,sha256:digest(fs.readFileSync(new URL('../../'+p,import.meta.url)))}));
 // Curated, bounded summary of the pinned skills; not an automatic skill importer.
 const skill='Systematic debugging: reproduce the failure using the example, identify the root cause, make the smallest change. Test-driven development: check a failing case before the fix and a nearby passing case after it. Regression verification: verify the observable requirement, negative control and boundary behavior. Do not change unrelated behavior.';
 const put=(name,value)=>fs.writeFileSync(path.join(out,name),JSON.stringify(value,null,2)+'\n',{flag:'wx'});
 put('plan.json',{strategy:'code-repair-v1',model,provider:'ollama-local',sources,skill,transfer:TRANSFER,maxCallsPerArmPerCase:1,maxOutputTokensPerCall:512,fixtures:FIXTURES.map(f=>({id:f.id,split:f.split,taskSha256:digest(JSON.stringify({description:f.description,variables:f.variables,bug:f.bug,examples:f.examples})),testsSha256:digest(JSON.stringify(f.cases)),testCount:f.cases.length}))});
 const result=await benchmark(localProvider(model,globalThis.fetch,OUTPUT_SCHEMA),FIXTURES,skill);
 put('result.json',result);
 console.log(JSON.stringify(result.summary,null,2));
 if(Object.values(result.summary).some(v=>v.completed!==v.planned))process.exitCode=2;
}catch(error){console.error(error.message);process.exitCode=1;}
