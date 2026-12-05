import fs from 'node:fs';
import { propose,evaluate,sample,controls } from './learning.mjs';
import { inspect,digest } from '../experience/store.mjs';
const json=file=>{
 if(fs.statSync(file).size>8*1024*1024)throw Error('Input exceeds 8 MiB');
 const raw=fs.readFileSync(file);
 return {data:JSON.parse(raw.toString('utf8')),sha256:digest(raw)};
};
try {
 const [command,...args]=process.argv.slice(2);
 if(command==='--self-test'&&!args.length)console.log(JSON.stringify({checksPassed:controls(propose,evaluate,sample)}));
 else if(command==='propose'&&args.length===2){
   const [root,out]=args;
   const record={schema:1,proposals:propose(inspect(root))};
   fs.writeFileSync(out,JSON.stringify(record,null,2)+'\n',{flag:'wx'});
 }else if(command==='gate'&&args.length===4){
   const [planFile,expectedHash,resultsFile,out]=args;
   const plan=json(planFile),results=json(resultsFile);
   if(plan.sha256!==expectedHash)throw Error('Plan does not match predeclared hash');
   const report=evaluate(plan.data,results.data);
   fs.writeFileSync(out,JSON.stringify({planSha256:plan.sha256,resultsSha256:results.sha256,report},null,2)+'\n',{flag:'wx'});
   if(!report.passed)process.exitCode=2;
 }else throw Error('Usage: --self-test | propose STORE NEW_OUTPUT | gate PLAN EXPECTED_PLAN_SHA256 RESULTS NEW_OUTPUT');
}catch(error){console.error(error.message);process.exitCode=1;}
