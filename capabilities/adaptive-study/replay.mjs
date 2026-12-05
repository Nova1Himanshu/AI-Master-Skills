import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { scoreTrial } from '../intelligence-v2/runner.mjs';
import { publicProbe, startTrial, recordAttempt, finishTrial } from './protocol.mjs';

const sha = value=>createHash('sha256').update(value).digest('hex');
const here = name=>new URL(name,import.meta.url);
const fixture = async (id,suffix)=>readFile(here('./cases/'+id+'.'+suffix),'utf8');
const trusted = {reviewed:true,metadata:{toolCalls:0,elapsedMs:0}};
if(process.argv[2]!=='--reviewed')throw Error('Manually review every bundled source before running with --reviewed');
const data=JSON.parse(await readFile(here('./research-evidence.json'),'utf8'));
assert.equal(data.schema,1);
assert.equal(data.rows.length,12);
const seen=new Set();
const totals={A:{passed:0,calls:0,specialists:0},B:{passed:0,calls:0,specialists:0},C:{passed:0,calls:0,specialists:0}};
for(const row of data.rows) {
  assert.match(row.id,/^[a-z][a-z0-9-]+$/);
  assert(Object.hasOwn(totals,row.arm));
  const key=row.id+'/'+row.arm;
  assert(!seen.has(key));
  seen.add(key);
  const [starter,probeText,hiddenText]=await Promise.all([fixture(row.id,'starter.js'),fixture(row.id,'probe.json'),fixture(row.id,'private.json')]);
  const probe=JSON.parse(probeText),hidden=JSON.parse(hiddenText);
  assert.equal(sha(JSON.stringify(probe)),row.probeCanonicalSha256);
  assert.equal(sha(JSON.stringify(hidden)),row.hiddenCanonicalSha256);
  let state=startTrial(row.arm,publicProbe(probe,starter,trusted));
  for(const call of row.calls) {
    const {role,status,usage,source,sourceSha256}=call;
    if(role==='primary'&&source!==null)assert.equal(sha(source),sourceSha256);
    const result=role==='primary'?publicProbe(probe,source,{reviewed:status==='completed',metadata:usage}):undefined;
    state=recordAttempt(state,{role,status,usage,publicResult:result});
  }
  const decision=finishTrial(state);
  assert.equal(decision.selectedAttempt,row.selectedAttempt);
  assert.equal(decision.specialistWithoutPublicSignal,row.specialistWithoutPublicSignal);
  const source=decision.selectedAttempt===0?starter:row.calls[decision.selectedAttempt-1].source;
  const before=scoreTrial(hidden,starter,trusted);
  const after=scoreTrial(hidden,source,trusted);
  assert.deepEqual(before.checks.filter(check=>!check.pass).map(check=>check.id),row.starterFailed);
  assert.deepEqual(after.checks.map(check=>[check.id,check.pass]),row.finalChecks);
  totals[row.arm].passed+=after.passed;
  totals[row.arm].calls+=decision.nativeCalls;
  totals[row.arm].specialists+=decision.specialistCalls;
}
console.log(JSON.stringify({verifiedRows:seen.size,totals,activation:false},null,2));
