import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {append,retrieve,inspect} from './store.mjs';
import {validate,eligible,selfTest} from './experience.mjs';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const e={schema:1,kind:'experience',id:'trial-1',task:'mesh.fixture.boxes',adapter:'fixture-union',objective:'Connected mesh',outcome:'failure',strategy:'Separate boxes',observation:'Multiple components',evidence:{reference:'synthetic test',sha256:'a'.repeat(64),revision:'test'}};
test('13 schema and retrieval controls',()=>assert.equal(selfTest(validate,eligible),13));
test('persist, review, reload, plan, reject duplicate and detect tampering',()=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'cap-exp-'));
 try{
  const saved=append(root,e);
  assert.equal(retrieve(root,e.task,e.adapter).length,0);
  assert.throws(()=>append(root,e));
  append(root,{schema:1,kind:'lesson',id:'lesson-1',task:e.task,adapter:e.adapter,sourceId:e.id,sourceSha256:saved.sha256,action:'avoid',guidance:'Avoid disconnected geometry',review:{reviewer:'test reviewer',reference:'synthetic test only'}});
  assert.equal(inspect(root).length,2);
  assert.equal(retrieve(root,e.task,e.adapter)[0].action,'avoid');
  const cli=fileURLToPath(new URL('./cli.mjs',import.meta.url));
  const input=fileURLToPath(new URL('../router/example.json',import.meta.url));
  const plan=JSON.parse(execFileSync(process.execPath,[cli,'plan',root,input],{encoding:'utf8'}));
  assert.equal(plan.decision.selected.id,e.adapter);
  assert.equal(plan.lessons[0].id,'lesson-1');
  assert.equal(plan.decision.executionPerformed,false);
  const target=path.join(root,e.id+'.json');
  const bad=JSON.parse(fs.readFileSync(target,'utf8'));
  bad.record.observation='tampered';
  fs.writeFileSync(target,JSON.stringify(bad));
  assert.throws(()=>retrieve(root,e.task,e.adapter),/hash/);
 }finally{fs.rmSync(root,{recursive:true,force:true});}
});
