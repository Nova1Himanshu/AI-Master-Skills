import {score} from './benchmark.mjs';
import {scoreEnvelope} from './replay.mjs';

const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
function grid(names,domains){
 return domains.reduce((rows,values,i)=>rows.flatMap(row=>values.map(value=>({...row,[names[i]]:value}))),[{}]);
}
function task(id,category,description,variables,bug,fixed,domains,oracle,examples){
 const publicKeys=new Set(examples.map(x=>JSON.stringify(x)));
 const make=input=>({input,expected:oracle(input)});
 return {id,category,description,variables,bug,fixed,examples:examples.map(make),cases:grid(variables,domains).filter(x=>!publicKeys.has(JSON.stringify(x))).map(make)};
}
export const TASKS=[
 task('free-shipping','boundary','Return true when a cart subtotal reaches or exceeds the free-shipping threshold and the destination is eligible. subtotal and threshold are nonnegative integer cents; eligible is boolean.',['subtotal','threshold','eligible'],'subtotal > threshold && eligible','subtotal >= threshold && eligible',[range(0,20),range(0,20),[false,true]],({subtotal,threshold,eligible})=>eligible&&subtotal>=threshold,[{subtotal:10,threshold:10,eligible:true},{subtotal:15,threshold:10,eligible:false},{subtotal:9,threshold:10,eligible:true}]),
 task('overnight-minutes','wraparound','Return elapsed minutes from start to end on a 24-hour clock, wrapping at midnight when necessary. Both are integer minutes from 0 to 1439. Equal times mean zero elapsed minutes.',['start','end'],'Math.abs(end - start)','(end - start + 1440) % 1440',[[0,1,30,60,720,1380,1439],[0,1,30,60,720,1380,1439]],({start,end})=>end>=start?end-start:1440-start+end,[{start:1380,end:60},{start:60,end:120},{start:720,end:720}]),
 task('tiered-fee','piecewise','Return an integer fee: charge 2 units for each of the first 10 units of usage and 3 units for each additional unit. Usage is a nonnegative integer.',['usage'],'usage <= 10 ? usage * 2 : usage * 3','usage <= 10 ? usage * 2 : 20 + (usage - 10) * 3',[range(0,100)],({usage})=>2*Math.min(usage,10)+3*Math.max(0,usage-10),[{usage:0},{usage:10},{usage:11}]),
 task('tolerance-band','signed','Return true if the absolute difference between measurement and target is at most tolerance. Measurement and target may be signed integers; tolerance is a nonnegative integer.',['measurement','target','tolerance'],'measurement - target <= tolerance','Math.abs(measurement - target) <= tolerance',[range(-8,8),range(-8,8),range(0,5)],({measurement,target,tolerance})=>measurement>=target-tolerance&&measurement<=target+tolerance,[{measurement:-5,target:1,tolerance:2},{measurement:3,target:1,tolerance:2},{measurement:1,target:1,tolerance:0}])
];
export const GUIDANCE=Object.freeze({
 boundary:'Check behavior exactly at the threshold and when the independent condition is false.',
 wraparound:'Check both clock orderings and equality; trace signed differences across the boundary.',
 piecewise:'Trace the contribution of each tier independently, including the transition point.',
 signed:'Check both signs of the difference and the exact equality boundary.',
 syntax:'Use one short expression in the allowed grammar; avoid assignments, statements and foreign-language syntax.'
});
export const MODES=['selfReview','feedback','selective'];
const ROLE='Repair one return expression. Output JSON with one key replacement containing a short expression. Allowed: parameters, numeric/boolean literals, + - * / %, < <= > >= === !==, && || !, ternary ?:, parentheses, Math.ceil/floor/abs/min/max. No assignments or statements.';
export async function trial(complete,f,mode){
 if(!MODES.includes(mode))throw Error('Unsupported mode');
 const publicFixture={variables:f.variables,cases:f.examples};
 const trace=[];let best=null,attempts=0,providerError=null;
 for(let i=0;i<2;i++){
  const ctx={requirement:f.description,parameters:f.variables,buggyExpression:f.bug,examples:f.examples};
  if(i){
   const last=trace.at(-1);
   ctx.previous=last?.reply?.value??null;
   if(mode!=='selfReview'){
    const p=last.publicResult;
    ctx.feedback=p.status==='complete'?{passed:p.passed,total:p.total,failures:p.failures}:{error:p.error??p.rawError??'Invalid expression'};
    if(mode==='selective'){
     const key=p.status==='complete'?f.category:'syntax';
     ctx.guidance=GUIDANCE[key];
    }
   }
  }
  attempts++;
  let reply;
  try{reply=await complete(ROLE+(i?' Review your previous answer and correct any defects.':''),ctx);}
  catch(error){providerError=String(error.message).slice(0,500);trace.push({call:i+1,error:providerError});break;}
  const publicResult=scoreEnvelope(publicFixture,reply.value);
  trace.push({call:i+1,reply,publicResult,guidance:ctx.guidance??null});
  if(publicResult.status==='complete'){
   if(!best||publicResult.score>best.publicResult.score)best={call:i+1,publicResult};
   if(publicResult.score===100)break;
  }
 }
 if(!best)return {status:providerError?'provider-error':'invalid',score:0,attempts,publicPassed:false,selectedCall:null,providerError,trace};
 // Freeze the selection before inspecting any private evaluation case.
 const final=score(f,best.publicResult.normalized);
 return {...final,attempts,publicPassed:best.publicResult.score===100,selectedCall:best.call,selectedExpression:best.publicResult.normalized,providerError,trace};
}
export async function compareSelective(complete,fixtures=TASKS){
 const rows=[];
 for(const [i,f] of fixtures.entries()){
  const order=MODES.map((_,j)=>MODES[(i+j)%MODES.length]);
  const row={id:f.id,category:f.category,order};
  for(const mode of order)row[mode]=await trial(complete,f,mode);
  rows.push(row);
 }
 const summary=Object.fromEntries(MODES.map(mode=>{
  const ts=rows.map(r=>r[mode]);
  const usage=key=>ts.flatMap(t=>t.trace).reduce((a,x)=>a+(x.reply?.usage?.[key]??0),0);
  return [mode,{planned:ts.length,completed:ts.filter(t=>t.status==='complete').length,passed:ts.filter(t=>t.status==='complete'&&t.score===100).length,publicPassed:ts.filter(t=>t.publicPassed).length,meanTestScore:ts.length?ts.reduce((a,t)=>a+t.score,0)/ts.length:null,attempts:ts.reduce((a,t)=>a+t.attempts,0),inputTokens:usage('input'),outputTokens:usage('output'),guidanceCalls:ts.flatMap(t=>t.trace).filter(x=>x.guidance).length,providerErrors:ts.filter(t=>t.providerError).length}];
 }));
 return {schema:1,strategy:'selective-code-v3',rows,summary,activation:false};
}
