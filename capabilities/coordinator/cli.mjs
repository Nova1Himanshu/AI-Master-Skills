import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { route } from '../router/router.mjs';
import { append,inspect,retrieve,digest } from '../experience/store.mjs';
import { propose } from '../learning/learning.mjs';
import { buildMesh,toObj,parseObj,evaluate } from '../cap-3d-001/mesh.mjs';
import { validateBoxes,critique,controls } from './policy.mjs';

function run(input,store,out){
  if(fs.statSync(input).size>65536)throw Error('Input exceeds 64 KiB');
  const raw=fs.readFileSync(input), task=JSON.parse(raw.toString('utf8'));
  if(typeof task.objective!=='string'||!task.objective.trim()||task.objective.length>2000)throw Error('Invalid objective');
  const decision=route(task.request,task.environment);
  fs.mkdirSync(out,{recursive:false});
  const put=(name,value)=>{
    const raw=JSON.stringify(value,null,2)+'\n';
    fs.writeFileSync(path.join(out,name),raw,{flag:'wx'});
    return digest(raw);
  };
  const trace=[];
  const event=(role,status,detail)=>{
    const entry={sequence:trace.length+1,role,status,detail};
    trace.push(entry);
    fs.appendFileSync(path.join(out,'trace.jsonl'),JSON.stringify(entry)+'\n');
  };
  const finish=(status,details)=>{
    put('report.json',{schema:1,status,trace,details,activation:false,independentAiAgents:0});
    console.log(JSON.stringify({status,details,activation:false}));
    return status==='passed'?0:2;
  };
  const revision=digest(fs.readFileSync(new URL('../cap-3d-001/mesh.mjs',import.meta.url)));
  put('input.json',task);
  event('architect','complete',{task:task.request.task,objective:task.objective,inputSha256:digest(raw)});
  event('router',decision.status,decision);
  if(decision.status==='blocked')return finish('blocked',{reason:'Router rejected task'});
  if(decision.selected.id!=='fixture-union'||decision.selected.adapter!=='cap-3d-001'||task.request.task!=='mesh.fixture.boxes'){
    event('executor','blocked',{reason:'No implemented coordinator executor for selected profile'});
    return finish('blocked',{reason:'Coordinator executor unavailable'});
  }
  try{
    const boxes=validateBoxes(task.boxes);
    const lessons=retrieve(store,task.request.task,decision.selected.id);
    event('researcher','complete',{lessons,policy:'Advisory only, never executable',skill:'skills/fixture-mesh-generation/SKILL.md',skillSha256:digest(fs.readFileSync(new URL('../../skills/fixture-mesh-generation/SKILL.md',import.meta.url)))});
    // Fixed, allowlisted strategy. No lesson text can change it.
    const obj=toObj(buildMesh(boxes,'union'));
    fs.writeFileSync(path.join(out,'mesh.obj'),obj,{flag:'wx'});
    const meshSha256=digest(obj);
    event('executor','complete',{method:'union',meshSha256,revision});
    // Evaluator reads persisted output, not the executor's in-memory mesh.
    const metrics=evaluate(parseObj(fs.readFileSync(path.join(out,'mesh.obj'),'utf8')),boxes);
    event('evaluator','complete',metrics);
    const verdict=critique(metrics);
    event('critic',verdict.passed?'passed':'failed',verdict);
    const evidence={meshSha256,metrics,verdict,revision,inputSha256:digest(raw)};
    const evidenceSha256=put('evidence.json',evidence);
    const experience=append(store,{schema:1,kind:'experience',id:'run-'+randomUUID(),task:task.request.task,adapter:decision.selected.id,objective:task.objective,outcome:verdict.passed?'success':'failure',strategy:'union',observation:verdict.passed?'All declared geometry checks passed':verdict.issues.join('; '),evidence:{reference:path.resolve(out,'evidence.json'),sha256:evidenceSha256,revision}});
    event('memory','complete',{id:experience.record.id,sha256:experience.sha256});
    const proposals=propose(inspect(store)).filter(p=>p.task===task.request.task&&p.adapter===decision.selected.id);
    put('proposals.json',proposals);
    event('learning','complete',{hypotheses:proposals.length,activation:false});
    return finish(verdict.passed?'passed':'quality-failed',{metrics,verdict,experienceId:experience.record.id});
  }catch(error){
    event('coordinator','error',{message:error.message});
    finish('error',{reason:error.message});
    return 1;
  }
}
try {
 const args=process.argv.slice(2);
 if(args.length===1&&args[0]==='--self-test')console.log(JSON.stringify({checksPassed:controls(validateBoxes,critique)}));
 else if(args.length===3)process.exitCode=run(...args);
 else throw Error('Usage: --self-test OR INPUT_JSON EXPERIENCE_STORE NEW_OUTPUT_DIR');
}catch(error){console.error(error.message);process.exitCode=1;}
