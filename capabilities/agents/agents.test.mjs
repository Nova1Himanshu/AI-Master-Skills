import {test} from 'node:test';
import assert from 'node:assert/strict';
import {localProvider} from './provider.mjs';
import {trial,compare,FIXTURES} from './experiment.mjs';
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
