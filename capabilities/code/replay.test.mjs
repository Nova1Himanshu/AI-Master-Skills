import {test} from 'node:test';
import assert from 'node:assert/strict';
import {FIXTURES,score} from './benchmark.mjs';
import {normalize,scoreEnvelope,replay} from './replay.mjs';
const f=id=>FIXTURES.find(x=>x.id===id);
test('recorded correct repairs recover without changing strict baseline',()=>{
 for(const [id,raw] of [
 ['page-count','return Math.ceil(n / s);'],
 ['page-count','return Math.ceil(n / s)'],
 ['leap-year','return y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);'],
 ['half-open-overlap','return a < d && c < b;'],
 ['stock-reorder','stock + inbound - reserved < r,']
 ]){
  assert.equal(score(f(id),raw).status,'invalid');
  const result=scoreEnvelope(f(id),{replacement:raw});
  assert.equal(result.status,'complete',raw);
  assert.equal(result.score,100,raw);
  assert.equal(result.rawStatus,'invalid');
 }
});
test('format correction does not repair logical errors or unsafe syntax',()=>{
 for(const [id,raw] of [['stock-reorder','stock + inbound + reserved < r;'],['inclusive-count','return hi - lo + 1,']]){
  const x=scoreEnvelope(f(id),{replacement:raw});
  assert.equal(x.status,'complete');
  assert.ok(x.score<100);
 }
 for(const raw of ['x = Math.max(Math.min(lo, x), hi);','x = lo if x < lo else hi if x > hi else x;','return process.exit(0);','return x; process.exit(0);','return x;;','return x,,','return x == lo;','return x/*comment*/;','return x.constructor;','return\nx;','return return x;','x,lo','x;lo','x'.repeat(385)]){
  assert.equal(scoreEnvelope(f('clamp'),{replacement:raw}).status,'invalid',raw);
 }
 assert.equal(normalize('  return Math.ceil(n / s);  '),'Math.ceil(n / s)');
 assert.equal(scoreEnvelope(f('clamp'),{replacement:'x',extra:true}).status,'invalid');
});
test('replay keeps original records and counts zero new model calls',()=>{
 const source={schema:1,rows:FIXTURES.map(f=>({id:f.id,...Object.fromEntries(['baseline','skill','transfer'].map(m=>[m,{status:'invalid',score:0,reply:{value:{replacement:'return '+f.fixed+';'},usage:{input:20,output:10}}}]))}))};
 const before=JSON.stringify(source);
 const result=replay(source);
 assert.equal(JSON.stringify(source),before);
 assert.equal(result.newModelCalls,0);
 assert.equal(result.summary.baseline.originalPassed,0);
 assert.equal(result.summary.baseline.passed,6);
 assert.equal(result.summary.transfer.completed,6);
 assert.equal(result.summary.skill.historicalInputTokens,120);
 assert.throws(()=>replay({...source,rows:source.rows.slice(1)}));
 assert.throws(()=>replay({...source,rows:[source.rows[0],...source.rows.slice(0,5)]}));
 const failed=structuredClone(source);
 failed.rows[0].baseline={status:'provider-error',score:0,error:'offline'};
 assert.equal(replay(failed).rows[0].baseline.status,'provider-error');
});
