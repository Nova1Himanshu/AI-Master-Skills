import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {inspect,append} from '../experience/store.mjs';
import {validateBoxes,critique,controls} from './policy.mjs';

test('11 input and critic controls',()=>assert.equal(controls(validateBoxes,critique),11));
test('coordinated execution, blocked routing, scoped lessons, repeated failures',()=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'cap-coord-'));
 try{
  const cli=fileURLToPath(new URL('./cli.mjs',import.meta.url));
  const example=JSON.parse(fs.readFileSync(new URL('./example.json',import.meta.url),'utf8'));
  const store=path.join(root,'store');
  const read=(folder,name)=>JSON.parse(fs.readFileSync(path.join(root,folder,name),'utf8'));
  function run(name,task){
   const input=path.join(root,name+'.json');
   fs.writeFileSync(input,JSON.stringify(task));
   return spawnSync(process.execPath,[cli,input,store,path.join(root,name)],{encoding:'utf8',timeout:30000});
  }
  const success=run('first',example);
  assert.equal(success.status,0,success.stderr);
  const first=read('first','report.json');
  assert.equal(first.details.metrics.components,1);
  assert.equal(first.independentAiAgents,0);
  assert.deepEqual(first.trace.map(e=>e.role),['architect','router','researcher','executor','evaluator','critic','memory','learning']);
  const source=inspect(store)[0];
  append(store,{schema:1,kind:'lesson',id:'verified-test-lesson',task:source.record.task,adapter:source.record.adapter,sourceId:source.record.id,sourceSha256:source.sha256,action:'prefer',guidance:'Synthetic reviewer: keep exact bounds',review:{reviewer:'synthetic test',reference:'test only'}});
  assert.equal(run('second',example).status,0);
  assert.equal(read('second','report.json').trace.find(e=>e.role==='researcher').detail.lessons.length,1);
  const blocked={...example,request:{...example.request,task:'mesh.image.generate'}};
  assert.equal(run('blocked',blocked).status,2);
  assert.equal(fs.existsSync(path.join(root,'blocked','mesh.obj')),false);
  const invalid={...example,boxes:[]};
  assert.equal(run('invalid',invalid).status,1);
  const disconnected={...example,boxes:[[0,0,0,1,1,1],[3,0,0,4,1,1]]};
  assert.equal(run('failure1',disconnected).status,2);
  const different={...disconnected,boxes:[[0,0,0,1,1,1],[5,0,0,6,1,1]]};
  assert.equal(run('failure2',different).status,2);
  assert.ok(read('failure2','proposals.json').some(p=>p.recurring));
  assert.equal(inspect(store).filter(e=>e.record.kind==='experience').length,4);
  assert.equal(read('failure2','report.json').activation,false);
 }finally{fs.rmSync(root,{recursive:true,force:true});}
});
