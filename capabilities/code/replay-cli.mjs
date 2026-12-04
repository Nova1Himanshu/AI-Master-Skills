import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {FIXTURES} from './benchmark.mjs';
import {replay} from './replay.mjs';
const hash=x=>createHash('sha256').update(x).digest('hex');
function read(file){
 const stat=fs.statSync(file);
 if(!stat.isFile()||stat.size>8*1024*1024)throw Error('Input file limit');
 return fs.readFileSync(file);
}
try{
 const [sourceDir,out,...extra]=process.argv.slice(2);
 if(!sourceDir||!out||extra.length)throw Error('Usage: ORIGINAL_RUN_DIR NEW_OUTPUT_DIR');
 const planBytes=read(path.join(sourceDir,'plan.json')),raw=read(path.join(sourceDir,'result.json'));
 const plan=JSON.parse(planBytes.toString('utf8'));
 if(plan.strategy!=='code-repair-v1'||!Array.isArray(plan.fixtures)||plan.fixtures.length!==FIXTURES.length)throw Error('Unsupported source plan');
 for(const f of FIXTURES){
  const p=plan.fixtures.find(x=>x.id===f.id);
  if(!p||p.testsSha256!==hash(JSON.stringify(f.cases))||p.taskSha256!==hash(JSON.stringify({description:f.description,variables:f.variables,bug:f.bug,examples:f.examples})))throw Error('Source fixture mismatch: '+f.id);
 }
 const result=replay(JSON.parse(raw.toString('utf8')));
 result.source={planSha256:hash(planBytes),resultSha256:hash(raw),model:plan.model};
 fs.mkdirSync(out,{recursive:false});
 fs.writeFileSync(path.join(out,'result.json'),JSON.stringify(result,null,2)+'\n',{flag:'wx'});
 console.log(JSON.stringify({newModelCalls:result.newModelCalls,summary:result.summary},null,2));
}catch(error){console.error(error.message);process.exitCode=1;}
