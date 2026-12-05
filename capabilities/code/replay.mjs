import {FIXTURES,score} from './benchmark.mjs';
const MODES=['baseline','skill','transfer'];
export function normalize(raw){
 if(typeof raw!=='string'||raw.length>384)throw Error('Expression length');
 let s=raw.trim();
 s=s.replace(/^return[ \t]+/,'').trim();
 s=s.replace(/[;,]$/,'').trim();
 if(!s)throw Error('Empty expression');
 return s;
}
export function scoreEnvelope(f,value){
 if(!value||Object.keys(value).join(',')!=='replacement'||typeof value.replacement!=='string')return {status:'invalid',score:0,error:'Expected a single replacement expression',rawStatus:'invalid'};
 const raw=value.replacement;
 const strict=score(f,raw);
 if(strict.status==='complete')return {...strict,rawStatus:strict.status,normalized:raw,changed:false};
 try{
  const normalized=normalize(raw);
  return {...score(f,normalized),rawStatus:strict.status,rawError:strict.error,normalized,changed:normalized!==raw};
 }catch(error){return {...strict,rawStatus:strict.status,rawError:strict.error,normalizationError:String(error.message)};}
}
export function replay(source){
 if(source?.schema!==1||!Array.isArray(source.rows)||source.rows.length!==FIXTURES.length)throw Error('Unexpected source benchmark');
 const byId=new Map(source.rows.map(r=>[r.id,r]));
 if(byId.size!==FIXTURES.length||FIXTURES.some(f=>!byId.has(f.id)))throw Error('Unexpected fixture IDs');
 const rows=FIXTURES.map(f=>{
  const prior=byId.get(f.id),row={id:f.id,split:f.split};
  for(const mode of MODES){
   const old=prior[mode];
   if(!old||!['invalid','complete','provider-error'].includes(old.status)||typeof old.score!=='number'||!Number.isFinite(old.score)||old.score<0||old.score>100)throw Error('Unexpected prior trial '+f.id+'/'+mode);
   const result=old.status==='provider-error'?{status:'provider-error',score:0,error:old.error}:scoreEnvelope(f,old.reply?.value);
   row[mode]={...result,originalStatus:old.status,originalScore:old.score,originalReply:old.reply??null};
  }
  return row;
 });
 const sum=mode=>{
  const ts=rows.map(r=>r[mode]);
  const bySplit={};
  for(const split of new Set(rows.map(r=>r.split))){
   const subset=rows.filter(r=>r.split===split).map(r=>r[mode]);
   bySplit[split]={planned:subset.length,passed:subset.filter(t=>t.status==='complete'&&t.score===100).length};
  }
  const count=(key)=>ts.reduce((a,t)=>{const v=t.originalReply?.usage?.[key];return a+(Number.isSafeInteger(v)&&v>=0?v:0);},0);
  return {planned:ts.length,originalPassed:ts.filter(t=>t.originalStatus==='complete'&&t.originalScore===100).length,completed:ts.filter(t=>t.status==='complete').length,passed:ts.filter(t=>t.status==='complete'&&t.score===100).length,meanTestScore:ts.reduce((a,t)=>a+t.score,0)/ts.length,historicalInputTokens:count('input'),historicalOutputTokens:count('output'),bySplit};
 };
 return {schema:1,strategy:'format-only-replay',newModelCalls:0,newInputTokens:0,newOutputTokens:0,rows,summary:Object.fromEntries(MODES.map(m=>[m,sum(m)])),activation:false};
}
