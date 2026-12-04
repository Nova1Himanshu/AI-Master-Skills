import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {mkdtemp,rm,writeFile,mkdir,readdir,rmdir} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {createApp} from './server.mjs';
async function harness(t){
 const dir=await mkdtemp(path.join(os.tmpdir(),'admissions-demo-'));
 const file=path.join(dir,'state.json');
 const servers=[];
 t.after(async()=>{for(const s of servers)if(s.listening)await new Promise(r=>s.close(r));await rm(dir,{recursive:true,force:true});});
 async function start(){
  const server=createApp(file);servers.push(server);
  await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});
  const base='http://127.0.0.1:'+server.address().port;
  return {server,base,req:async(url,method='GET',body,headers={})=>{
   const response=await fetch(base+url,{method,headers:{...(body===undefined?{}:{'content-type':'application/json'}),...headers},...(body===undefined?{}:{body:JSON.stringify(body)})});
   return {status:response.status,data:response.headers.get('content-type')?.includes('json')?await response.json():await response.text(),headers:response.headers};
  }};
 }
 return {start,file};
}
const input=(alias='Demo A',slot='mon-1000')=>({alias,grade:'6',slot});
test('application lifecycle, duplicates, capacity and persistent restart',async t=>{
 const h=await harness(t);let {server,req}=await h.start();
 const created=await req('/api/applications','POST',input());
 assert.equal(created.status,201);
 assert.match(created.data.id,/^ADM-[0-9A-F]{12}$/);
 assert.equal(created.data.status,'pending');
 assert.equal((await req('/api/applications','POST',input(' demo a '))).status,409);
 assert.equal((await req('/api/applications','POST',input('Demo B'))).status,201);
 assert.equal((await req('/api/applications','POST',input('Demo C'))).status,201);
 assert.equal((await req('/api/applications','POST',input('Demo D'))).status,409);
 assert.equal((await req('/api/applications/'+created.data.id,'PATCH',{status:'confirmed'})).status,200);
 await new Promise(r=>server.close(r));
 ({req}=await h.start());
 const list=await req('/api/applications');
 assert.equal(list.data.length,3);
 assert.equal(list.data.find(x=>x.id===created.data.id).status,'confirmed');
 assert.equal((await req('/api/applications/'+created.data.id,'PATCH',{status:'pending'})).status,409);
 assert.equal((await req('/api/applications/'+created.data.id,'PATCH',{status:'cancelled'})).status,200);
 assert.equal((await req('/api/applications','POST',input('Demo D'))).status,201);
 assert.equal((await req('/api/applications/'+created.data.id,'PATCH',{status:'confirmed'})).status,409);
});
test('validation, origin and static route protections',async t=>{
 const {req}=await (await harness(t)).start();
 for(const bad of [{...input(),alias:'<script>'},{...input(),grade:'99'},{...input(),slot:'bad'},{...input(),extra:'x'},null]){
  assert.equal((await req('/api/applications','POST',bad)).status,400);
 }
 assert.equal((await req('/api/applications','POST',input(),{origin:'https://example.com'})).status,403);
 assert.equal((await req('/api/applications','POST',input(),{'sec-fetch-site':'cross-site'})).status,403);
 assert.equal((await req('/api/applications','POST',input(),{'content-type':'text/plain'})).status,415);
 assert.equal((await req('/api/applications')).data.length,0);
 const home=await req('/');
 assert.equal(home.status,200);
 assert.match(home.headers.get('content-security-policy'),/default-src 'self'/);
 assert.equal((await req('/state.json')).status,404);
 assert.equal((await req('/server.mjs')).status,404);
 assert.equal((await req('/app.mjs')).status,200);
});
test('corrupt state is not silently discarded',async t=>{
 const h=await harness(t);await writeFile(h.file,'{bad');
 await assert.rejects(h.start());
});

test('storage failure never reports or exposes a successful request',async t=>{
 const h=await harness(t);const {req}=await h.start();
 await mkdir(h.file);
 assert.equal((await req('/api/applications','POST',input())).status,500);
 assert.equal((await req('/api/applications')).data.length,0);
 assert.deepEqual(await readdir(path.dirname(h.file)),['state.json']);
 await rmdir(h.file);
 const retried=await req('/api/applications','POST',input());
 assert.equal(retried.status,201);
 assert.deepEqual((await req('/api/applications')).data,[retried.data]);
});
test('simultaneous duplicate submissions cannot create two active requests',async t=>{
 const {req}=await (await harness(t)).start();
 const responses=await Promise.all([req('/api/applications','POST',input()),req('/api/applications','POST',input())]);
 assert.deepEqual(responses.map(r=>r.status).sort(),[201,409]);
 assert.equal((await req('/api/applications')).data.length,1);
});

test('the JSON size limit returns a readable response and preserves service',async t=>{
 const {base,req}=await (await harness(t)).start();
 const json=JSON.stringify(input('Demo Bound'));
 const atLimit=json.padEnd(4096);
 const endpoint=base+'/api/applications';
 const options={method:'POST',headers:{'content-type':'application/json'}};
 const oversized=await fetch(endpoint,{...options,body:atLimit+' '});
 assert.equal(oversized.status,413);
 assert.equal(typeof (await oversized.json()).error,'string');
 assert.deepEqual((await req('/api/applications')).data,[]);
 const accepted=await fetch(endpoint,{...options,body:atLimit});
 assert.equal(accepted.status,201);
 assert.equal((await accepted.json()).alias,'Demo Bound');
});

test('a documented hyphenated alias can start with a hyphen',async t=>{
 const {req}=await (await harness(t)).start();
 const created=await req('/api/applications','POST',input(' -Demo 7 '));
 assert.equal(created.status,201);
 assert.equal(created.data.alias,'-Demo 7');
 assert.equal((await req('/api/applications','POST',input('-demo  7'))).status,409);
 assert.equal((await req('/api/applications','POST',input('--'))).status,400);
 assert.deepEqual((await req('/api/applications')).data,[created.data]);
});

test('a successful atomic save does not depend on deleting the moved temp file',async t=>{
 const h=await harness(t);
 const {server,req}=await h.start();
 const unlink=fs.unlinkSync;
 const cleanup=t.mock.method(fs,'unlinkSync',filename=>{
  if(typeof filename==='string'&&filename.startsWith(h.file+'.')&&!fs.existsSync(filename)){
   throw Object.assign(new Error('Simulated filesystem cleanup failure'),{code:'EACCES'});
  }
  return unlink(filename);
 });
 const created=await req('/api/applications','POST',input('Demo Durable'));
 const persisted=JSON.parse(fs.readFileSync(h.file,'utf8')).applications;
 assert.equal(persisted.length,1);
 assert.equal(persisted[0].alias,'Demo Durable');
 assert.equal(created.status,201);
 assert.equal(cleanup.mock.callCount(),0);
 assert.deepEqual((await req('/api/applications')).data,[created.data]);
 await new Promise(resolve=>server.close(resolve));
 const reopened=await h.start();
 assert.deepEqual((await reopened.req('/api/applications')).data,[created.data]);
});
