import {validateBoxes,critique} from '../coordinator/policy.mjs';
import {buildMesh,toObj,parseObj,evaluate} from '../cap-3d-001/mesh.mjs';
import {BOX_SCHEMA,reliableTrial,FIXTURES} from './experiment.mjs';

// Only explicitly paired triples in this benchmark grammar are supported.
// These are public task constraints, not hidden evaluator data.
export function contractFromPrompt(prompt){
 if(typeof prompt!=='string'||prompt.length>2000)throw Error('Invalid task description');
 const triple=String.raw`\(\s*(-?\d+)\s*,\s*(-?\d+)\s*,\s*(-?\d+)\s*\)`;
 const pairs=[...prompt.matchAll(new RegExp(triple+'\\s+to\\s+'+triple,'gi'))];
 const all=[...prompt.matchAll(new RegExp(triple,'g'))];
 if(!pairs.length||all.length!==2*pairs.length)throw Error('Unsupported explicit-coordinate contract');
 const required=validateBoxes(pairs.map(m=>m.slice(1).map(Number)));
 return required;
}
function counts(boxes){
 const m=new Map();
 for(const b of boxes){const k=b.join(',');m.set(k,(m.get(k)??0)+1);}
 return m;
}
export function checkContract(boxes,required){
 const got=counts(boxes),want=counts(required);
 let missing=0,extra=0;
 for(const [k,v] of want)missing+=Math.max(0,v-(got.get(k)??0));
 for(const [k,v] of got)extra+=Math.max(0,v-(want.get(k)??0));
 return {missing,extra,passed:missing===0&&extra===0};
}
export async function adaptiveTrial(complete,fixture,context={}){
 const trace=[];let best=null,feedback=null,attempts=0,providerError=null;
 try{
  const required=contractFromPrompt(fixture.prompt);
  for(let i=0;i<3;i++){
   attempts++;
   let reply;
   try{reply=await complete((i===0?'Design the requested fixture.':'Act as a specialist repair agent. Fix the reported issues, re-read every requested coordinate pair, and preserve correct dimensions.')+' Return only {"boxes":[[xmin,ymin,zmin,xmax,ymax,zmax],...]} with flat six-integer arrays. Schema: '+JSON.stringify(BOX_SCHEMA),{task:fixture.prompt,previous:best?.boxes??null,feedback,context});}
   catch(error){providerError=String(error.message).slice(0,500);trace.push({call:i+1,error:providerError});break;}
   const entry={call:i+1,reply};trace.push(entry);
   try{
    const value=reply.value;
    if(!value||Object.keys(value).join(',')!=='boxes')throw Error('Unexpected model output keys');
    const boxes=validateBoxes(value.boxes);
    const obj=toObj(buildMesh(boxes,'union'));
    const contract=checkContract(boxes,required);
    const intrinsic=critique(evaluate(parseObj(obj),boxes));
    const accepted=contract.passed&&intrinsic.passed;
    const rank=[contract.missing+contract.extra,intrinsic.issues.length];
    entry.validation={valid:true,contract,intrinsic,accepted};
    if(!best||rank[0]<best.rank[0]||(rank[0]===best.rank[0]&&rank[1]<best.rank[1]))best={boxes,obj,rank,accepted,call:i+1,validation:entry.validation};
    if(accepted)break;
    feedback={contract:best.validation.contract,intrinsicIssues:best.validation.intrinsic.issues,instruction:'Match each explicit coordinate pair exactly; do not shorten or omit parts.'};
   }catch(error){
    entry.validation={valid:false,error:String(error.message).slice(0,500)};
    feedback={error:entry.validation.error,instruction:'Return corrected six-integer coordinate arrays with positive extents.'};
   }
  }
  if(!best)return {status:'error',score:null,error:providerError??'No valid candidate',attempts,trace,accepted:false};
  // Hidden reference is used only once, after the selection is frozen.
  const metrics=evaluate(parseObj(best.obj),fixture.reference),verdict=critique(metrics);
  return {status:'complete',score:verdict.passed?100:0,accepted:best.accepted,selectedCall:best.call,attempts,providerError,boxes:best.boxes,obj:best.obj,metrics,verdict,trace};
 }catch(error){return {status:'error',score:null,error:String(error.message).slice(0,500),attempts,trace,accepted:false};}
}
export const ADAPTIVE_FIXTURES=[
 ...FIXTURES.map(f=>({...f,split:'development'})),
 {id:'offset-bench',split:'public-retest',prompt:'Make an offset bench: seat from (-2,0,2) to (4,3,3), left support from (-2,0,0) to (-1,3,2), right support from (3,0,0) to (4,3,2).',reference:[[-2,0,2,4,3,3],[-2,0,0,-1,3,2],[3,0,0,4,3,2]]},
 {id:'corner-step',split:'public-retest',prompt:'Make a stepped block: base from (0,0,0) to (5,4,1), middle from (1,1,1) to (5,4,2), upper from (3,2,2) to (5,4,3).',reference:[[0,0,0,5,4,1],[1,1,1,5,4,2],[3,2,2,5,4,3]]}
];
export async function compareAdaptive(complete,fixtures,context={}){
 const rows=[];
 for(const [i,f] of fixtures.entries()){
  const row={id:f.id,split:f.split,order:i%2?['adaptive','baseline']:['baseline','adaptive']};
  for(const mode of row.order){
   let attempts=0;
   const counted=(...args)=>{attempts++;return complete(...args);};
   row[mode]=mode==='baseline'?await reliableTrial(counted,'single',f,context):await adaptiveTrial(counted,f,context);
   row[mode].attempts=attempts;
  }
  rows.push(row);
 }
 const modes=['baseline','adaptive'];
 const stats=mode=>{
  const trials=rows.map(r=>r[mode]);
  return {completed:trials.filter(t=>t.status==='complete').length,passed:trials.filter(t=>t.score===100).length,accepted:mode==='adaptive'?trials.filter(t=>t.accepted).length:null,attempts:trials.reduce((a,t)=>a+(t.attempts??t.trace.length),0),inputTokens:trials.flatMap(t=>t.trace).reduce((a,v)=>a+(v.reply?.usage?.input??0),0),outputTokens:trials.flatMap(t=>t.trace).reduce((a,v)=>a+(v.reply?.usage?.output??0),0)};
 };
 return {schema:1,rows,summary:{plannedPairs:rows.length,completePairs:rows.filter(r=>r.baseline.status==='complete'&&r.adaptive.status==='complete').length,baseline:stats('baseline'),adaptive:stats('adaptive'),passDelta:stats('adaptive').passed-stats('baseline').passed},activation:false};
}
