import {compile} from './expression.mjs';
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
function fixture(id,split,description,variables,bug,fixed,inputs,oracle,publicInputs){
 const cases=inputs.map(input=>({input,expected:oracle(input)}));
 return {id,split,description,variables,bug,fixed,cases,examples:publicInputs.map(input=>({input,expected:oracle(input)}))};
}
const pairs=(a,b,x,y)=>a.flatMap(u=>b.map(v=>({[x]:u,[y]:v})));
export const FIXTURES=[
 fixture('page-count','development','Return the number of pages needed for n items when page size s is positive. Zero items means zero pages.',['n','s'],'Math.floor(n / s)','Math.ceil(n / s)',pairs(range(0,40),range(1,7),'n','s'),({n,s})=>Math.ceil(n/s),[{n:0,s:4},{n:5,s:4}]),
 fixture('clamp','development','Clamp value x to the inclusive range from lo to hi; lo <= hi.',['x','lo','hi'],'Math.max(hi, Math.min(lo, x))','Math.min(hi, Math.max(lo, x))',range(-8,8).flatMap(x=>range(-4,3).flatMap(lo=>range(lo,5).map(hi=>({x,lo,hi})))),({x,lo,hi})=>x<lo?lo:x>hi?hi:x,[{x:-2,lo:0,hi:4},{x:6,lo:0,hi:4}]),
 fixture('leap-year','public-retest','Return a boolean: Gregorian leap years are divisible by 4, except centuries not divisible by 400.',['y'],'y % 4 === 0','y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0)',range(1600,2400).map(y=>({y})),({y})=>y%400===0||(y%4===0&&y%100!==0),[{y:1900},{y:2000}]),
 fixture('half-open-overlap','public-retest','Return whether two nonempty half-open intervals [a,b) and [c,d) overlap; touching endpoints do not overlap.',['a','b','c','d'],'a <= d && c <= b','a < d && c < b',range(-3,3).flatMap(a=>range(a+1,4).flatMap(b=>range(-3,3).flatMap(c=>range(c+1,4).map(d=>({a,b,c,d}))))),({a,b,c,d})=>Math.max(a,c)<Math.min(b,d),[{a:0,b:2,c:2,d:4},{a:-1,b:2,c:1,d:4}]),
 fixture('stock-reorder','public-retest','Return true if available stock plus inbound stock minus reserved stock is strictly below the reorder point r. All inputs nonnegative.',['stock','inbound','reserved','r'],'stock + inbound + reserved <= r','stock + inbound - reserved < r',range(0,5).flatMap(stock=>range(0,4).flatMap(inbound=>range(0,4).flatMap(reserved=>range(0,6).map(r=>({stock,inbound,reserved,r}))))),({stock,inbound,reserved,r})=>stock+inbound-reserved<r,[{stock:3,inbound:1,reserved:2,r:3},{stock:3,inbound:1,reserved:1,r:3}]),
 fixture('inclusive-count','public-retest','Return the count of integers in the inclusive interval [lo,hi], or zero if hi < lo.',['lo','hi'],'Math.max(0, hi - lo)','Math.max(0, hi - lo + 1)',pairs(range(-10,10),range(-10,10),'lo','hi'),({lo,hi})=>hi<lo?0:hi-lo+1,[{lo:2,hi:2},{lo:4,hi:2}])
];
export const TRANSFER='Cross-domain experience hypothesis from the recorded tee and offset-bench failures: preserve all explicit constraints, check signs, check boundary conditions, and do not repeat an invalid answer without rechecking the actual requirement. This guidance has not yet been validated on code repair.';
export const OUTPUT_SCHEMA={type:'object',additionalProperties:false,required:['replacement'],properties:{replacement:{type:'string',minLength:1,maxLength:384}}};
export function score(f,replacement){
 let evaluate;
 try{evaluate=compile(replacement,f.variables);}catch(error){return {status:'invalid',score:0,passed:0,total:f.cases.length,error:String(error.message),failures:[]};}
 let passed=0;const failures=[];
 for(const t of f.cases){
  let actual,error=null;
  try{actual=evaluate(t.input);}catch(e){error=String(e.message);}
  if(!error&&actual===t.expected)passed++;
  else if(failures.length<3)failures.push({input:t.input,expected:t.expected,actual:actual??null,error});
 }
 return {status:'complete',score:100*passed/f.cases.length,passed,total:f.cases.length,failures};
}
const MODES=['baseline','skill','transfer'];
export async function benchmark(complete,fixtures=FIXTURES,skill=''){
 const rows=[];
 for(const [i,f] of fixtures.entries()){
  const order=MODES.map((_,j)=>MODES[(i+j)%MODES.length]);
  const row={id:f.id,split:f.split,order,original:score(f,f.bug)};
  for(const mode of order){
   const ctx={requirement:f.description,parameters:f.variables,buggyCode:'return '+f.bug+';',examples:f.examples};
   if(mode!=='baseline')ctx.guidance=skill+(mode==='transfer'?'\n'+TRANSFER:'');
   const role='Repair the single return expression. Output only JSON with key replacement containing the expression, no return keyword or semicolon. Supported syntax: numbers, named parameters, true/false, arithmetic + - * / %, comparisons < <= > >= === !==, boolean && || !, ternary ?:, parentheses, Math.ceil/floor/abs/min/max. Use only these constructs. Preserve the function contract.';
   try{
    const reply=await complete(role,ctx);
    const value=reply.value;
    if(!value||Object.keys(value).join(',')!=='replacement'||typeof value.replacement!=='string'){
     row[mode]={status:'invalid',score:0,attempts:1,reply,error:'Expected a single replacement expression'};
    }else row[mode]={...score(f,value.replacement),attempts:1,reply};
   }catch(error){row[mode]={status:'provider-error',score:0,attempts:1,error:String(error.message).slice(0,500)};}
  }
  rows.push(row);
 }
 const stats=mode=>{
  const trials=rows.map(r=>r[mode]);
  const bySplit={};
  for(const split of new Set(rows.map(r=>r.split))){
   const ts=rows.filter(r=>r.split===split).map(r=>r[mode]);
   bySplit[split]={planned:ts.length,passed:ts.filter(t=>t.score===100&&t.status==='complete').length};
  }
  return {planned:trials.length,completed:trials.filter(t=>t.status==='complete').length,passed:trials.filter(t=>t.score===100&&t.status==='complete').length,meanTestScore:trials.length?trials.reduce((a,t)=>a+t.score,0)/trials.length:null,attempts:trials.length,inputTokens:trials.reduce((a,t)=>a+(t.reply?.usage?.input??0),0),outputTokens:trials.reduce((a,t)=>a+(t.reply?.usage?.output??0),0),bySplit};
 };
 return {schema:1,rows,summary:Object.fromEntries(MODES.map(m=>[m,stats(m)])),activation:false};
}
