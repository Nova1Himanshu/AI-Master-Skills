import {test} from 'node:test';
import assert from 'node:assert/strict';
import {compile} from './expression.mjs';
import {FIXTURES,score,benchmark,TRANSFER} from './benchmark.mjs';
test('expression interpreter implements precedence and short circuit',()=>{
 assert.equal(compile('a + b * 2',['a','b'])({a:3,b:4}),11);
 assert.equal(compile('a === 0 ? 7 : 10 / a',['a'])({a:0}),7);
 assert.equal(compile('a !== 0 && 10 / a > 2',['a'])({a:0}),false);
 assert.equal(compile('Math.ceil(a / b)',['a','b'])({a:5,b:2}),3);
});
test('untrusted expressions cannot access host or execute statements',()=>{
 for(const s of ['process.exit(0)','a.constructor','globalThis','a = 2','while(true){}','Math.random()','a;1','a[0]','a ** 2','a/*x*/+2','a + unknown','a + 1 trailing','Infinity','1e100','a+'.repeat(200)+'1']){
  assert.throws(()=>compile(s,['a']),undefined,s);
 }
 assert.throws(()=>compile('1/0',[])({}));
});
test('each original defect fails and trusted corrected expression passes all cases',()=>{
 for(const f of FIXTURES){
  assert.ok(score(f,f.bug).score<100,f.id);
  assert.equal(score(f,f.fixed).score,100,f.id);
  assert.ok(f.cases.length>10);
 }
});
test('three arms get equal calls and never get full tests or reference fix',async()=>{
 const seen=[];
 const fixture=FIXTURES[0];
 const result=await benchmark(async(role,ctx)=>{
  seen.push(ctx);
  assert.equal(ctx.fixed,undefined);
  assert.equal(ctx.cases,undefined);
  assert.equal(ctx.examples.length,2);
  return {value:{replacement:fixture.fixed},usage:{input:50,output:12}};
 },[fixture],'generic debugging guidance');
 assert.equal(seen.length,3);
 assert.equal(result.summary.baseline.passed,1);
 assert.equal(result.summary.skill.passed,1);
 assert.equal(result.summary.transfer.passed,1);
 assert.equal(result.summary.transfer.attempts,1);
 assert.equal(result.activation,false);
 assert.equal(seen.filter(x=>x.guidance?.includes(TRANSFER)).length,1);
});
test('invalid and failed outputs count against every arm',async()=>{
 const r=await benchmark(async()=>({value:{replacement:'process.exit(0)'}}),[FIXTURES[0]],'skill');
 assert.equal(r.summary.baseline.passed,0);
 assert.equal(r.summary.baseline.attempts,1);
 assert.equal(r.rows[0].baseline.status,'invalid');
 const offline=await benchmark(async()=>{throw Error('offline');},[FIXTURES[0]],'skill');
 assert.equal(offline.summary.transfer.passed,0);
 assert.equal(offline.rows[0].transfer.status,'provider-error');
});
