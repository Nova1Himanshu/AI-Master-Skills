// An intentionally narrow, deterministic learning-loop demonstration.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { buildMesh,evaluate as meshMetrics,toObj,parseObj } from '../cap-3d-001/mesh.mjs';
import { append,inspect,digest } from '../experience/store.mjs';
import { propose,evaluate } from './learning.mjs';

const root=process.argv[2];
if(!root)throw Error('Supply a new output directory');
fs.mkdirSync(root,{recursive:false});
const put=(name,value)=>{
 const raw=JSON.stringify(value,null,2)+'\n';
 fs.writeFileSync(path.join(root,name),raw,{flag:'wx'});
 return digest(raw);
};
const sha=v=>digest(JSON.stringify(v));
const fixtures=[
 {id:'bridge',split:'development',boxes:[[0,0,0,1,2,3],[4,0,0,5,2,3],[0,0,3,5,2,4]]},
 {id:'tee',split:'development',boxes:[[2,0,0,3,2,3],[0,0,3,5,2,4]]},
 {id:'frame',split:'holdout',boxes:[[0,0,0,1,2,5],[4,0,0,5,2,5],[1,0,0,4,2,1],[1,0,4,4,2,5]]},
 {id:'pedestal',split:'holdout',boxes:[[0,0,0,4,4,1],[1,1,1,3,3,3],[0,0,3,4,4,4]]}
];
const sources=digest(fs.readFileSync(new URL('../cap-3d-001/mesh.mjs',import.meta.url)));
const rubric={score:'100 for one component, exact bounds, all silhouettes >= 0.95, no listed topology defects and <=2000 triangles; otherwise 0',maxCostMicroUsd:0};
const rubricSha256=put('rubric.json',rubric);
const environmentSha256=put('environment.json',{node:process.version,platform:process.platform,arch:process.arch,cpu:os.cpus()[0]?.model,meshSourceSha256:sources});
const revisions=Object.fromEntries(['parts','union'].map(m=>[m,sha({source:sources,method:m})]));
const plan={schema:1,task:'mesh.fixture.boxes',adapter:'fixture-union',baselineRevision:revisions.parts,candidateRevision:revisions.union,rubricSha256,minGain:5,maxLoss:0,maxCostMicroUsd:0,cases:fixtures.map(f=>({id:f.id,split:f.split,inputSha256:sha(f.boxes)}))};
const planSha256=put('plan.json',plan);
put('fixtures.json',fixtures);
const store=path.join(root,'experience');
function run(f,method){
 const obj=toObj(buildMesh(f.boxes,method));
 const metrics=meshMetrics(parseObj(obj),f.boxes);
 const passed=metrics.components===1&&metrics.boundsError===0&&Object.values(metrics.silhouettes).every(x=>x>=0.95)&&['boundaryEdges','nonManifoldEdges','windingConflicts','degenerate','duplicateFaces'].every(k=>metrics[k]===0)&&metrics.triangles<=2000;
 const meshFile=f.id+'-'+method+'.obj';
 fs.writeFileSync(path.join(root,meshFile),obj,{flag:'wx'});
 const evidence={fixture:f.id,method,meshFile,meshSha256:digest(obj),metrics};
 const evidenceSha256=put(f.id+'-'+method+'.json',evidence);
 return {revision:revisions[method],rubricSha256,environmentSha256,inputSha256:sha(f.boxes),status:'success',score:passed?100:0,costMicroUsd:0,evidenceSha256};
}
const results=[];
for(const f of fixtures.filter(f=>f.split==='development')){
 const baseline=run(f,'parts');
 if(baseline.score===0)append(store,{schema:1,kind:'experience',id:f.id+'-failure',task:plan.task,adapter:plan.adapter,objective:'Connected fixture exterior',outcome:'failure',strategy:'parts',observation:'Disconnected or otherwise invalid exterior',evidence:{reference:f.id+'-parts.json',sha256:baseline.evidenceSha256,revision:baseline.revision}});
 results.push({id:f.id,inputSha256:sha(f.boxes),environmentSha256,baseline});
}
const proposals=propose(inspect(store));
put('proposals.json',proposals);
const recurring=proposals.some(p=>p.recurring&&p.strategy==='parts');
if(!recurring){put('decision.json',{status:'blocked',reason:'No repeated development failure',activation:false});process.exit(2);}
for(const row of results){
 const f=fixtures.find(f=>f.id===row.id);
 row.candidate=run(f,'union');
}
for(const f of fixtures.filter(f=>f.split==='holdout')){
 const candidate=run(f,'union'),baseline=run(f,'parts');
 results.push({id:f.id,inputSha256:sha(f.boxes),environmentSha256,baseline,candidate});
}
const resultsSha256=put('results.json',results);
const report=evaluate(plan,results);
put('decision.json',{planSha256,resultsSha256,report,scope:'Public original synthetic fixtures; known allowlisted alternative; not improvement over the currently active union recipe.'});
console.log(JSON.stringify({passed:report.passed,splits:report.splits,activation:false}));
if(!report.passed)process.exitCode=2;
