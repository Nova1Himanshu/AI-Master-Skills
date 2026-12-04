import {test} from 'node:test';
import assert from 'node:assert/strict';
import {score} from './benchmark.mjs';
import {TASKS,trial,compareSelective} from './selective.mjs';
test('new fixtures have failing bugs and passing reference repairs, with disjoint public and private cases',()=>{
 for(const f of TASKS){
  assert.ok(score(f,f.bug).score<100,f.id);
  assert.equal(score(f,f.fixed).score,100,f.id);
  assert.ok(f.cases.length>20);
  const keys=new Set(f.examples.map(x=>JSON.stringify(x.input)));
  assert.ok(f.cases.every(c=>!keys.has(JSON.stringify(c.input))));
 }
});
test('public feedback and selected guidance are only used after failure',async()=>{
 const f=TASKS[0];
 for(const mode of ['selfReview','feedback','selective']){
  let calls=0;
  const result=await trial(async(role,ctx)=>{
   calls++;
   assert.equal(ctx.cases,undefined);
   assert.equal(ctx.fixed,undefined);
   if(calls===1){
    assert.equal(ctx.feedback,undefined);
    assert.equal(ctx.guidance,undefined);
    return {value:{replacement:f.bug}};
   }
   assert.equal(Boolean(ctx.feedback),mode!=='selfReview');
   assert.equal(Boolean(ctx.guidance),mode==='selective');
   if(ctx.feedback?.failures)for(const failure of ctx.feedback.failures)assert.ok(f.examples.some(e=>JSON.stringify(e.input)===JSON.stringify(failure.input)));
   return {value:{replacement:'return '+f.fixed+';'}};
  },f,mode);
  assert.equal(result.attempts,2);
  assert.equal(result.score,100);
  assert.equal(result.selectedCall,2);
 }
});
test('early exit and private reference isolation',async()=>{
 const f=TASKS[0];
 let calls=0;
 const result=await trial(async()=>{calls++;return {value:{replacement:f.fixed}};},{...f,cases:f.cases.map(t=>({...t,expected:null}))},'selective');
 assert.equal(calls,1);
 assert.equal(result.publicPassed,true);
 assert.equal(result.score,0);
 assert.equal(result.selectedCall,1);
});
test('a worse second response cannot replace a better public candidate',async()=>{
 const f=TASKS[0];
 let calls=0;
 const result=await trial(async()=>({value:{replacement:calls++===0?f.bug:'process.exit(0)'}}),f,'feedback');
 assert.equal(result.selectedCall,1);
 assert.equal(result.attempts,2);
 assert.ok(result.score<100);
});
test('invalid syntax and provider failures remain failures; comparison is bounded',async()=>{
 const r=await compareSelective(async()=>({value:{replacement:'process.exit(0)'}}),[TASKS[0]]);
 for(const mode of ['selfReview','feedback','selective']){
  assert.equal(r.summary[mode].passed,0);
  assert.equal(r.summary[mode].attempts,2);
 }
 const offline=await trial(async()=>{throw Error('offline');},TASKS[0],'selective');
 assert.equal(offline.attempts,1);
 assert.equal(offline.status,'provider-error');
 assert.equal(r.activation,false);
});
