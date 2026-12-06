// CAP-LEARN-001: hypothesis generation and paired evaluation, no automatic activation.
export function propose(records){
  if(!Array.isArray(records))throw Error("Expected validated experience records");
  const groups=new Map();
  for(const {record:e,sha256} of records){
    if(e.kind!=="experience"||e.outcome!=="failure")continue;
    const key=JSON.stringify([e.task,e.adapter,e.strategy,e.observation]);
    const g=groups.get(key)??{task:e.task,adapter:e.adapter,strategy:e.strategy,observation:e.observation,sources:[]};
    if(!g.sources.some(s=>s.evidenceSha256===e.evidence.sha256))g.sources.push({id:e.id,recordSha256:sha256,evidenceSha256:e.evidence.sha256});
    groups.set(key,g);
  }
  return [...groups.entries()].sort(([a],[b])=>a<b?-1:a>b?1:0).map(([,g])=>({...g,sources:g.sources.sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0),recurring:g.sources.length>=2,status:"hypothesis",hypothesis:"A revised strategy may address the recorded failure; test against the unchanged baseline.",activation:false}));
}
export function evaluate(plan,results){
  const id=v=>typeof v==="string"&&/^[a-z0-9][a-z0-9._-]{0,79}$/.test(v);
  const hash=v=>typeof v==="string"&&/^[a-f0-9]{64}$/.test(v);
  const int=(v,min,max)=>Number.isSafeInteger(v)&&v>=min&&v<=max;
  const cost=v=>int(v,0,Number.MAX_SAFE_INTEGER);
  if(!plan||plan.schema!==1||!id(plan.task)||!id(plan.adapter)||!hash(plan.baselineRevision)||!hash(plan.candidateRevision)||plan.baselineRevision===plan.candidateRevision||!hash(plan.rubricSha256)||!int(plan.minGain,1,100)||!int(plan.maxLoss,0,100)||!cost(plan.maxCostMicroUsd)||!Array.isArray(plan.cases)||plan.cases.length<4||plan.cases.length>1000)throw Error("Invalid experiment plan");
  const cases=new Map(),fixtureHashes=new Set();
  for(const c of plan.cases){
    if(!id(c.id)||!["development","holdout"].includes(c.split)||!hash(c.inputSha256)||cases.has(c.id)||fixtureHashes.has(c.inputSha256))throw Error("Invalid or duplicate case");
    cases.set(c.id,c);fixtureHashes.add(c.inputSha256);
  }
  for(const split of ["development","holdout"])if(plan.cases.filter(c=>c.split===split).length<2)throw Error("Need two distinct cases in each split");
  if(!Array.isArray(results)||results.length!==cases.size)throw Error("Incomplete result set");
  const seen=new Set(),rows=[];
  for(const row of results){
    const c=cases.get(row.id);
    if(!c||seen.has(row.id)||row.inputSha256!==c.inputSha256||!hash(row.environmentSha256))throw Error("Unmatched result");
    seen.add(row.id);
    for(const [variant,revision] of [["baseline",plan.baselineRevision],["candidate",plan.candidateRevision]]){
      const v=row[variant];
      if(!v||v.revision!==revision||v.rubricSha256!==plan.rubricSha256||v.environmentSha256!==row.environmentSha256||v.inputSha256!==c.inputSha256||!hash(v.evidenceSha256)||!["success","failure","blocked"].includes(v.status)||!int(v.score,0,100)||!cost(v.costMicroUsd))throw Error("Invalid paired observation");
    }
    const b=row.baseline,a=row.candidate,violations=[];
    if(b.status==="blocked"||a.status!=="success")violations.push("incomplete-or-failed-execution");
    if(b.costMicroUsd>plan.maxCostMicroUsd||a.costMicroUsd>plan.maxCostMicroUsd)violations.push("budget");
    const gain=a.score-b.score;
    if(gain< -plan.maxLoss)violations.push("regression");
    if(b.evidenceSha256===a.evidenceSha256)violations.push("duplicate-pair-evidence");
    rows.push({id:c.id,split:c.split,gain,baseline:b,candidate:a,violations});
  }
  rows.sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0);
  const splits=["development","holdout"].map(split=>{
    const group=rows.filter(r=>r.split===split),total=group.reduce((s,r)=>s+r.gain,0);
    return {split,count:group.length,meanGain:total/group.length,minGain:Math.min(...group.map(r=>r.gain)),maxGain:Math.max(...group.map(r=>r.gain)),passed:total>=plan.minGain*group.length&&group.every(r=>r.violations.length===0)};
  });
  return {schema:1,passed:splits.every(s=>s.passed),rows,splits,activation:false,reviewRequired:true};
}
export function sample(){
  const hash=n=>n.toString(16).padStart(64,"0");
  const plan={schema:1,task:"mesh.fixture.boxes",adapter:"fixture-union",baselineRevision:hash(1),candidateRevision:hash(2),rubricSha256:hash(3),minGain:5,maxLoss:0,maxCostMicroUsd:0,cases:[0,1,2,3].map(i=>({id:"case-"+i,split:i<2?"development":"holdout",inputSha256:hash(10+i)}))};
  const results=plan.cases.map((c,i)=>{
    const common={rubricSha256:plan.rubricSha256,environmentSha256:hash(4),inputSha256:c.inputSha256,status:"success",costMicroUsd:0};
    return {id:c.id,inputSha256:c.inputSha256,environmentSha256:hash(4),baseline:{...common,revision:plan.baselineRevision,score:60,evidenceSha256:hash(20+i)},candidate:{...common,revision:plan.candidateRevision,score:70,evidenceSha256:hash(30+i)}};
  });
  return {plan,results};
}
export function controls(propose,evaluate,sample){
  const {plan,results}=sample();let n=0;const check=v=>{if(!v)throw Error("Control failed "+n);n++};
  const reject=fn=>{try{fn();return false}catch{return true}};
  const changed=(i,patch)=>results.map((r,j)=>j===i?{...r,candidate:{...r.candidate,...patch}}:r);
  check(evaluate(plan,results).passed);
  check(!evaluate(plan,changed(3,{score:59})).passed);
  check(!evaluate(plan,changed(3,{score:60})).passed===false);
  check(!evaluate(plan,changed(3,{status:"blocked"})).passed);
  check(!evaluate(plan,changed(0,{costMicroUsd:1})).passed);
  check(!evaluate(plan,changed(0,{evidenceSha256:results[0].baseline.evidenceSha256})).passed);
  check(reject(()=>evaluate(plan,results.slice(1))));
  check(reject(()=>evaluate(plan,[results[0],results[0],...results.slice(2)])));
  check(reject(()=>evaluate(plan,changed(0,{revision:plan.baselineRevision}))));
  check(reject(()=>evaluate(plan,changed(0,{environmentSha256:"f".repeat(64)}))));
  check(reject(()=>evaluate({...plan,cases:plan.cases.map(c=>({...c,inputSha256:plan.cases[0].inputSha256}))},results)));
  check(JSON.stringify(evaluate(plan,results))===JSON.stringify(evaluate(plan,[...results].reverse())));
  check(!evaluate(plan,results).activation);
  const e={kind:"experience",outcome:"failure",task:"mesh.fixture.boxes",adapter:"fixture-union",strategy:"parts",observation:"disconnected",id:"a",evidence:{sha256:"a".repeat(64)}};
  const a={record:e,sha256:"b".repeat(64)},b={record:{...e,id:"b",evidence:{sha256:"c".repeat(64)}},sha256:"d".repeat(64)};
  check(propose([a,b])[0].recurring);
  check(!propose([a,{...b,record:{...b.record,evidence:e.evidence}}])[0].recurring);
  check(propose([{...a,record:{...e,outcome:"success"}}]).length===0);
  return n;
}
