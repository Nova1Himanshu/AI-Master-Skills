import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const cli=fileURLToPath(new URL('./cli.mjs',import.meta.url));
const call=(...args)=>spawnSync(process.execPath,[cli,...args],{encoding:'utf8',timeout:60000});
test('doctor is offline and invalid command is rejected',()=>{
 const doctor=call('doctor');
 assert.equal(doctor.status,0,doctor.stderr);
 assert.equal(JSON.parse(doctor.stdout).networkUsed,false);
 assert.equal(call('unrecognized').status,1);
});
test('unified offline demo persists outcomes and gate evidence',()=>{
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'brain-v1-'));
 try{
  const out=path.join(tmp,'demo');
  const result=call('demo',out);
  assert.equal(result.status,0,result.stderr);
  const status=JSON.parse(fs.readFileSync(path.join(out,'status.json'),'utf8'));
  assert.equal(status.stages.length,3);
  assert.ok(status.stages.every(s=>s.status===0));
  assert.equal(status.liveInference,false);
  const memory=call('memory',path.join(out,'memory'));
  assert.equal(memory.status,0,memory.stderr);
  assert.equal(JSON.parse(memory.stdout).filter(e=>e.record.kind==='experience').length,2);
  const gate=JSON.parse(fs.readFileSync(path.join(out,'learning','decision.json'),'utf8'));
  assert.equal(gate.report.passed,true);
  assert.equal(gate.report.activation,false);
  assert.notEqual(call('demo',out).status,0);
 }finally{fs.rmSync(tmp,{recursive:true,force:true});}
});
