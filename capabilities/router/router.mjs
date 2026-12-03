// CAP-ROUTER-001: deterministic planning only, no provider calls.
export const PROFILES = [
  {
    "id": "fixture-union",
    "kind": "local-tool",
    "tasks": [
      "mesh.fixture.boxes"
    ],
    "adapter": "cap-3d-001",
    "ramGiB": 2,
    "vramGiB": 0,
    "network": false,
    "costMicroUsd": 0,
    "evidence": "measured",
    "reference": "CAP-3D-001 Windows CPU; procedural box fixtures only",
    "priority": 10
  },
  {
    "id": "blender-render",
    "kind": "local-tool",
    "tasks": [
      "benchmark.blender.render"
    ],
    "adapter": "cap-3d-002",
    "ramGiB": 8,
    "vramGiB": 0,
    "network": false,
    "costMicroUsd": 0,
    "evidence": "execution-verified",
    "reference": "GitHub Actions run 47164516675; benchmark execution only, quality verdict unverified",
    "priority": 10
  },
  {
    "id": "triposg-import",
    "kind": "external-import",
    "tasks": [
      "mesh.image.evaluate"
    ],
    "adapter": "cap-3d-001-import",
    "ramGiB": 2,
    "vramGiB": 0,
    "network": false,
    "costMicroUsd": 0,
    "evidence": "synthetic-only",
    "reference": "Synthetic OBJ import tested; no inference",
    "priority": 10
  },
  {
    "id": "triposg",
    "kind": "local-model",
    "tasks": [
      "mesh.image.generate"
    ],
    "adapter": null,
    "ramGiB": 16,
    "vramGiB": 8,
    "network": false,
    "costMicroUsd": null,
    "evidence": "unverified",
    "reference": "CAP-3D-001 documentation; runtime and weights not integrated",
    "priority": 10
  }
];
export function route(request, environment, catalog=PROFILES) {
  const object=x=>x!==null&&typeof x==="object"&&!Array.isArray(x);
  const nonnegative=x=>Number.isSafeInteger(x)&&x>=0;
  const names=x=>Array.isArray(x)&&x.every(v=>typeof v==="string"&&/^[a-z0-9][a-z0-9._-]*$/.test(v))&&new Set(x).size===x.length;
  if(!object(request)||!object(environment)||typeof request.task!=="string"||!/^[a-z0-9][a-z0-9._-]*$/.test(request.task)||!nonnegative(request.budgetMicroUsd)||typeof request.allowNetwork!=="boolean"||typeof request.allowExperimental!=="boolean"||!nonnegative(environment.ramGiB)||!nonnegative(environment.vramGiB)||!names(environment.readyAdapters)) throw new TypeError("Invalid request or environment");
  if(!Array.isArray(catalog)||!names(catalog.map(p=>p?.id))) throw new TypeError("Invalid catalog IDs");
  const accepted=[], rejected=[];
  const rank={"measured":3,"execution-verified":2,"synthetic-only":1,"unverified":0};
  for(const p of catalog){
    if(!names(p.tasks)||!(p.adapter===null||names([p.adapter]))||!nonnegative(p.ramGiB)||!nonnegative(p.vramGiB)||typeof p.network!=="boolean"||!(p.costMicroUsd===null||nonnegative(p.costMicroUsd))||!Object.hasOwn(rank,p.evidence)||!nonnegative(p.priority)||typeof p.reference!=="string"||!p.reference.trim()) throw new TypeError("Invalid profile "+p.id);
    const reasons=[];
    if(!p.tasks.includes(request.task)) reasons.push("task-unsupported");
    if(p.adapter===null) reasons.push("adapter-not-implemented");
    else if(!environment.readyAdapters.includes(p.adapter)) reasons.push("adapter-not-ready");
    if(environment.ramGiB<p.ramGiB) reasons.push("insufficient-ram");
    if(environment.vramGiB<p.vramGiB) reasons.push("insufficient-vram");
    if(p.network&&!request.allowNetwork) reasons.push("network-not-authorized");
    if(p.costMicroUsd===null) reasons.push("cost-unknown");
    else if(p.costMicroUsd>request.budgetMicroUsd) reasons.push("budget-exceeded");
    if(rank[p.evidence]<2&&!request.allowExperimental) reasons.push("experimental-not-authorized");
    if(reasons.length) rejected.push({id:p.id,reasons});
    else accepted.push({id:p.id,adapter:p.adapter,evidence:p.evidence,reference:p.reference,costMicroUsd:p.costMicroUsd,priority:p.priority});
  }
  accepted.sort((a,b)=>rank[b.evidence]-rank[a.evidence]||a.costMicroUsd-b.costMicroUsd||a.priority-b.priority||(a.id<b.id?-1:a.id>b.id?1:0));
  rejected.sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0);
  return {schema:1,status:accepted.length?"planned":"blocked",task:request.task,selected:accepted[0]??null,alternatives:accepted.slice(1),rejected,executionPerformed:false};
}
export function checks(route,profiles){
 const req={task:"mesh.fixture.boxes",budgetMicroUsd:0,allowNetwork:false,allowExperimental:false};
 const env={ramGiB:16,vramGiB:4,readyAdapters:["cap-3d-001","cap-3d-002","cap-3d-001-import"]};
 const equal=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error(JSON.stringify({a,b}))};
 let n=0; const test=(name,fn)=>{fn();n++};
 test("known local route",()=>equal(route(req,env,profiles).selected.id,"fixture-union"));
 test("missing adapter",()=>equal(route(req,{...env,readyAdapters:[]},profiles).status,"blocked"));
 test("RAM limit",()=>equal(route(req,{...env,ramGiB:1},profiles).status,"blocked"));
 test("Tripo inference remains blocked",()=>{const d=route({...req,task:"mesh.image.generate",allowExperimental:true},{...env,vramGiB:24},profiles);equal(d.status,"blocked");equal(d.rejected.find(x=>x.id==="triposg").reasons,["adapter-not-implemented","cost-unknown"])});
 test("experimental opt-in",()=>{const q={...req,task:"mesh.image.evaluate"};equal(route(q,env,profiles).status,"blocked");equal(route({...q,allowExperimental:true},env,profiles).selected.id,"triposg-import")});
 test("Blender route",()=>equal(route({...req,task:"benchmark.blender.render"},env,profiles).selected.id,"blender-render"));
 test("budget and network hard constraints",()=>{const remote={...profiles[0],id:"remote",network:true,costMicroUsd:5};const d=route(req,env,[remote]);equal(d.rejected[0].reasons,["network-not-authorized","budget-exceeded"]);equal(route({...req,allowNetwork:true,budgetMicroUsd:5},env,[remote]).selected.id,"remote")});
 test("unknown cost blocked",()=>equal(route(req,env,[{...profiles[0],costMicroUsd:null}]).status,"blocked"));
 test("deterministic tie",()=>{const c=[{...profiles[0],id:"z"},{...profiles[0],id:"a"}];equal(route(req,env,c),route(req,env,c.reverse()));equal(route(req,env,c).selected.id,"a")});
 test("unknown task",()=>equal(route({...req,task:"video.edit"},env,profiles).status,"blocked"));
 test("invalid input",()=>{let threw=false;try{route({...req,budgetMicroUsd:-1},env,profiles)}catch(e){threw=e instanceof TypeError}equal(threw,true)});
 test("duplicate IDs",()=>{let threw=false;try{route(req,env,[profiles[0],profiles[0]])}catch(e){threw=e instanceof TypeError}equal(threw,true)});
 test("no execution",()=>equal(route(req,env,profiles).executionPerformed,false));
 return n;
}
