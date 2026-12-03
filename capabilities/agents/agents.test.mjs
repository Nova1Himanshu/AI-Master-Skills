import {test} from 'node:test';
import assert from 'node:assert/strict';
import {localProvider} from './provider.mjs';
import {trial,compare,FIXTURES,reliableTrial,BOX_SCHEMA} from './experiment.mjs';
const box=FIXTURES[0].reference;
const response=(patch={})=>new Response(JSON.stringify({done:true,model:'test',message:{content:JSON.stringify({boxes:box})},eval_count:10,prompt_eval_count:20,...patch}));
test('local provider request and bounded response',async()=>{
 const p=localProvider('test:local',async(url,opts)=>{
  assert.equal(url,'http://127.0.0.1:11434/api/chat');
  assert.equal(opts.redirect,'error');
  const body=JSON.parse(opts.body);
  assert.equal(body.stream,false);
  assert.equal(body.options.num_predict,512);
  assert.equal(body.options.num_ctx,4096);
  assert.equal(body.tools,undefined);
  return response();
 });
 const result=await p('test role',{task:'test'});
 assert.deepEqual(result.value.boxes,box);
 assert.deepEqual(result.usage,{input:20,output:10});
});
test('invalid, remote or excessive replies fail closed',async()=>{
 assert.throws(()=>localProvider('https://example.com'));
 assert.throws(()=>localProvider('model:cloud'));
 await assert.rejects(localProvider('test',async()=>response({done:false}))('role',{}));
 await assert.rejects(localProvider('test',async()=>response({eval_count:513}))('role',{}));
 await assert.rejects(localProvider('test',async()=>response({done_reason:'length'}))('role',{}));
 await assert.rejects(localProvider('test',async()=>response({message:{content:'{}',tool_calls:[{}]}}))('role',{}));
 await assert.rejects(localProvider('test',async()=>new Response('x'.repeat(262145)))('role',{}));
});
test('paired comparison uses same call limits and never passes reference separately',async()=>{
 const roles=[];
 const result=await compare(async(role,ctx)=>{
  roles.push(role);assert.equal(ctx.reference,undefined);
  return {value:{boxes:box},usage:{input:20,output:10}};
 },[FIXTURES[0]]);
 assert.equal(roles.length,6);
 assert.equal(result.summary.pairs,1);
 assert.equal(result.summary.meanGain,0);
 assert.equal(result.rows[0].single.score,100);
 assert.equal(result.rows[0].multi.score,100);
 assert.deepEqual(result.summary.tokenUsage.single,result.summary.tokenUsage.multi);
 assert.equal(result.activation,false);
});
test('invalid output and actual wrong geometry cannot pass',async()=>{
 const malformed=await trial(async()=>({value:{boxes:[],cmd:'anything'}}),'single',FIXTURES[0]);
 assert.equal(malformed.status,'error');
 const wrong=await trial(async()=>({value:{boxes:[[0,0,0,1,1,1]]}}),'multi',FIXTURES[0]);
 assert.equal(wrong.score,0);
 const incomplete=await compare(async()=>{throw Error('offline');},[FIXTURES[0]]);
 assert.equal(incomplete.summary.meanGain,null);
 assert.equal(incomplete.summary.pairs,0);
});

test('schema is transmitted to local server without changing baseline default',async()=>{
 const p=localProvider('test',async(url,opts)=>{
  const format=JSON.parse(opts.body).format;
  assert.deepEqual(format,BOX_SCHEMA);
  assert.equal(format.properties.boxes.items.minItems,6);
  assert.equal(format.properties.boxes.items.maxItems,6);
  return response();
 },BOX_SCHEMA);
 await p('role',{});
});
test('observed failure class: invalid coordinate array can be corrected in remaining calls',async()=>{
 const invalid={boxes:[[0,0,0],[1,2,3]]};
 let baselineCalls=0;
 const old=await trial(async()=>{baselineCalls++;return {value:invalid};},'single',FIXTURES[0]);
 assert.equal(old.status,'error');
 assert.equal(baselineCalls,1);
 for(const mode of ['single','multi']){
  let calls=0;
  const candidate=await reliableTrial(async(role,ctx)=>{
   calls++;
   assert.equal(ctx.reference,undefined);
   if(calls===1)return {value:invalid};
   if(calls===2)assert.match(ctx.feedback[0],/six bounded integer/);
   return {value:{boxes:box}};
  },mode,FIXTURES[0]);
  assert.equal(calls,3);
  assert.equal(candidate.status,'complete');
  assert.equal(candidate.score,100);
  assert.equal(candidate.trace[0].validation.valid,false);
 }
});
test('valid shape is not enough; geometry feedback and final validation stay bounded',async()=>{
 let calls=0;
 const disconnected={boxes:[[0,0,0,1,1,1],[3,0,0,4,1,1]]};
 const corrected=await reliableTrial(async(role,ctx)=>{
  calls++;
  if(calls===2)assert.ok(ctx.feedback.includes('Expected one edge-connected component'));
  return {value:calls===1?disconnected:{boxes:box}};
 },'multi',FIXTURES[0]);
 assert.equal(corrected.score,100);
 const allInvalid=await reliableTrial(async()=>({value:{boxes:[[0,0,0,0,1,1]]}}),'multi',FIXTURES[0]);
 assert.equal(allInvalid.status,'error');
 assert.equal(allInvalid.trace.length,3);
 const wrong=await reliableTrial(async()=>({value:{boxes:[[0,0,0,1,1,1]]}}),'single',FIXTURES[1]);
 assert.equal(wrong.score,0);
});

test('adaptive contract rejects truncated beam and verifies all explicit coordinate pairs',async()=>{
 const {contractFromPrompt,checkContract,adaptiveTrial,ADAPTIVE_FIXTURES}=await import('./adaptive.mjs');
 for(const f of ADAPTIVE_FIXTURES)assert.deepEqual(contractFromPrompt(f.prompt),f.reference);
 assert.throws(()=>contractFromPrompt('Make a nice chair'));
 const tee=FIXTURES[2];
 const invalid=[[-100,-100,-100,2,0,0],[3,2,3,5,2,4]];
 const truncated=[[0,0,3,2,2,4],[2,0,0,3,2,3]];
 assert.deepEqual(checkContract(truncated,tee.reference),{missing:1,extra:1,passed:false});
 let calls=0;
 const replay=await adaptiveTrial(async()=>({value:{boxes:[invalid,truncated,truncated][calls++]}}),tee);
 assert.equal(replay.score,0);
 assert.equal(replay.accepted,false);
 assert.equal(replay.selectedCall,2);
 assert.equal(calls,3);
 calls=0;
 const repaired=await adaptiveTrial(async(role,ctx)=>{
  calls++;
  if(calls===2)assert.ok(ctx.feedback.error.includes('positive'));
  if(calls===3)assert.equal(ctx.feedback.contract.missing,1);
  return {value:{boxes:[invalid,truncated,tee.reference][calls-1]}};
 },tee);
 assert.equal(repaired.score,100);
 assert.equal(repaired.accepted,true);
 assert.equal(repaired.selectedCall,3);
});
test('adaptive early stop, no hidden-reference selection and best candidate retention',async()=>{
 const {adaptiveTrial}=await import('./adaptive.mjs');
 const tee=FIXTURES[2];
 let calls=0;
 const first=await adaptiveTrial(async(role,ctx)=>{
  calls++;assert.equal(ctx.reference,undefined);return {value:{boxes:tee.reference}};
 },tee);
 assert.equal(calls,1);
 assert.equal(first.accepted,true);
 assert.equal(first.score,100);
 const wrongReference={...tee,reference:[[0,0,0,1,1,1]]};
 const blind=await adaptiveTrial(async()=>({value:{boxes:tee.reference}}),wrongReference);
 assert.equal(blind.accepted,true);
 assert.equal(blind.score,0);
 const near=[[0,0,3,2,2,4],[2,0,0,3,2,3]];
 const worse=[[0,0,0,1,1,1],[4,4,4,5,5,5]];
 calls=0;
 const retained=await adaptiveTrial(async()=>({value:{boxes:[near,worse,[]][calls++]}}),tee);
 assert.equal(retained.selectedCall,1);
 assert.equal(retained.accepted,false);
 assert.equal(retained.score,0);
});

test('V4 direct route executes all five fixtures without a model',async()=>{
 const {benchmarkDirect,HYBRID_FIXTURES,directTrial}=await import('./hybrid.mjs');
 const result=benchmarkDirect();
 assert.deepEqual(result.summary,{planned:5,completed:5,passed:5,accepted:5,attempts:0,inputTokens:0,outputTokens:0});
 const offset=result.rows.find(r=>r.id==='offset-bench').direct;
 assert.deepEqual(offset.boxes,[[-2,0,2,4,3,3],[-2,0,0,-1,3,2],[3,0,0,4,3,2]]);
 assert.equal(offset.metrics.boundsError,0);
 assert.equal(offset.metrics.triangles,44);
 assert.equal(directTrial({...HYBRID_FIXTURES[0],contractType:undefined}).accepted,false);
 assert.equal(directTrial({...HYBRID_FIXTURES[0],prompt:'Make a chair'}).accepted,false);
 const disconnected={contractType:'explicit-box-pairs-v1',prompt:'(0,0,0) to (1,1,1), (3,0,0) to (4,1,1)',reference:[[0,0,0,1,1,1],[3,0,0,4,1,1]]};
 assert.equal(directTrial(disconnected).accepted,false);
 const inconsistent={...HYBRID_FIXTURES[0],reference:[[0,0,0,1,1,1]]};
 const blind=directTrial(inconsistent);
 assert.equal(blind.accepted,true);
 assert.equal(blind.score,0);
});
test('exact offset-bench failure replay and deterministic recovery',async()=>{
 const {repairWithFallback,HYBRID_FIXTURES}=await import('./hybrid.mjs');
 const {adaptiveTrial}=await import('./adaptive.mjs');
 const f=HYBRID_FIXTURES.find(f=>f.id==='offset-bench');
 const first=[[0,0,0,2,3,2],[1,3,0,3,3,2],[2,0,0,4,3,2],[3,0,0,4,3,2],[4,3,0,4,3,2],[0,0,2,4,3,3]];
 const repeated=[[0,0,0,2,3,3],[1,3,0,4,3,2]];
 let calls=0;
 const provider=async()=>({value:{boxes:[first,repeated,repeated][calls++]}});
 const old=await adaptiveTrial(provider,f);
 assert.equal(old.status,'error');
 assert.equal(old.attempts,3);
 calls=0;
 const repaired=await repairWithFallback(provider,f);
 assert.equal(calls,3);
 assert.equal(repaired.initial.status,'error');
 assert.equal(repaired.route,'deterministic-fallback');
 assert.equal(repaired.accepted,true);
 assert.equal(repaired.score,100);
 const offline=await repairWithFallback(async()=>{throw Error('offline');},f);
 assert.equal(offline.attempts,1);
 assert.equal(offline.score,100);
});
