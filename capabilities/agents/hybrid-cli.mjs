import fs from 'node:fs';
import path from 'node:path';
import {benchmarkDirect,HYBRID_FIXTURES} from './hybrid.mjs';
import {digest} from '../experience/store.mjs';
try{
 const [out,...extra]=process.argv.slice(2);
 if(!out||extra.length)throw Error('Usage: NEW_OUTPUT_DIR');
 fs.mkdirSync(out,{recursive:false});
 const put=(name,value)=>fs.writeFileSync(path.join(out,name),JSON.stringify(value,null,2)+'\n',{flag:'wx'});
 put('plan.json',{strategy:'deterministic-first-v4',model:null,modelCallsAllowed:0,fixtures:HYBRID_FIXTURES.map(f=>({id:f.id,prompt:f.prompt,contractType:f.contractType,referenceSha256:digest(JSON.stringify(f.reference))}))});
 const result=benchmarkDirect();
 for(const row of result.rows){
  const v=row.direct;
  if(v.obj){fs.writeFileSync(path.join(out,row.id+'.obj'),v.obj,{flag:'wx'});v.meshSha256=digest(v.obj);delete v.obj;}
 }
 put('result.json',result);
 console.log(JSON.stringify(result.summary,null,2));
 if(result.summary.passed!==result.summary.planned)process.exitCode=2;
}catch(error){console.error(error.message);process.exitCode=1;}
