import {contractFromPrompt,checkContract,adaptiveTrial,ADAPTIVE_FIXTURES} from './adaptive.mjs';
import {validateBoxes,critique} from '../coordinator/policy.mjs';
import {buildMesh,toObj,parseObj,evaluate} from '../cap-3d-001/mesh.mjs';

// Only a trusted benchmark declaration enables the direct route. This is not
// a classifier for arbitrary natural-language requests or extra constraints.
export function directTrial(fixture){
 const trace=[];
 try{
  if(fixture.contractType!=='explicit-box-pairs-v1')throw Error('Explicit complete contract not declared');
  const boxes=validateBoxes(contractFromPrompt(fixture.prompt));
  if(new Set(boxes.map(b=>b.join(','))).size!==boxes.length)throw Error('Duplicate box');
  const obj=toObj(buildMesh(boxes,'union'));
  const intrinsic=critique(evaluate(parseObj(obj),boxes));
  const contract=checkContract(boxes,contractFromPrompt(fixture.prompt));
  const accepted=contract.passed&&intrinsic.passed;
  trace.push({role:'deterministic-executor',contract,intrinsic,accepted});
  // Final benchmark scoring only; does not affect selection.
  const metrics=evaluate(parseObj(obj),fixture.reference),verdict=critique(metrics);
  return {status:'complete',score:verdict.passed?100:0,accepted,route:'deterministic',attempts:0,boxes,obj,metrics,verdict,trace};
 }catch(error){return {status:'error',score:null,accepted:false,attempts:0,route:'blocked',error:String(error.message).slice(0,500),trace};}
}
export async function repairWithFallback(complete,fixture,context={}){
 // Explicit opt-in diagnostic route; direct execution is preferred in practice.
 if(fixture.contractType!=='explicit-box-pairs-v1')return directTrial(fixture);
 const initial=await adaptiveTrial(complete,fixture,context);
 if(initial.status==='complete'&&initial.accepted)return {...initial,route:'adaptive'};
 const fallback=directTrial(fixture);
 return {...fallback,route:'deterministic-fallback',attempts:initial.attempts,initial,trace:[...initial.trace,...fallback.trace]};
}
export const HYBRID_FIXTURES=ADAPTIVE_FIXTURES.map(f=>({...f,contractType:'explicit-box-pairs-v1'}));
export function benchmarkDirect(fixtures=HYBRID_FIXTURES){
 const rows=fixtures.map(f=>({id:f.id,split:f.split,direct:directTrial(f)}));
 const summary={planned:rows.length,completed:rows.filter(r=>r.direct.status==='complete').length,passed:rows.filter(r=>r.direct.score===100&&r.direct.accepted).length,accepted:rows.filter(r=>r.direct.accepted).length,attempts:0,inputTokens:0,outputTokens:0};
 return {schema:1,rows,summary,activation:false};
}
