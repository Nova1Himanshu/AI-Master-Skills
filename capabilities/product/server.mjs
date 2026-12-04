import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {randomBytes} from 'node:crypto';
import {fileURLToPath} from 'node:url';
const ROOT=path.dirname(fileURLToPath(import.meta.url));
const CAPACITY=3;
const GRADES=['1','2','3','4','5','6','7','8','9','10','11','12'];
const SLOTS=[{id:'mon-1000',label:'Monday · 10:00 AM'},{id:'mon-1130',label:'Monday · 11:30 AM'},{id:'wed-1000',label:'Wednesday · 10:00 AM'},{id:'fri-1430',label:'Friday · 2:30 PM'}];
const STATUS=['pending','confirmed','cancelled'];
const files=new Map([['/',['index.html','text/html; charset=utf-8']],['/styles.css',['styles.css','text/css; charset=utf-8']],['/app.mjs',['app.mjs','text/javascript; charset=utf-8']]]);
const csp="default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'";
const exact=(o,keys)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).length===keys.length&&keys.every(k=>Object.hasOwn(o,k));
const aliasKey=s=>s.trim().replace(/\s+/g,' ').toLowerCase();
const active=a=>a.status!=='cancelled';
function validateInput(o){
 if(!exact(o,['alias','grade','slot'])||typeof o.alias!=='string'||o.alias.length>80)return null;
 const alias=o.alias.trim().replace(/ +/g,' ');
 if(!/^[A-Za-z0-9 -]{2,40}$/.test(alias)||!/[A-Za-z0-9]/.test(alias)||
    !GRADES.includes(o.grade)||!SLOTS.some(s=>s.id===o.slot))return null;
 return {alias,grade:o.grade,slot:o.slot};
}
function validateState(v){
 if(!exact(v,['schema','applications'])||v.schema!==1||!Array.isArray(v.applications)||v.applications.length>2000)throw Error('Invalid demo state');
 const ids=new Set(),keys=new Set(),counts=new Map();
 for(const a of v.applications){
  if(!exact(a,['id','alias','grade','slot','status','createdAt'])||typeof a.id!=='string'||!/^ADM-[0-9A-F]{12}$/.test(a.id)||ids.has(a.id)||!STATUS.includes(a.status)||!validateInput({alias:a.alias,grade:a.grade,slot:a.slot})||typeof a.createdAt!=='string'||!Number.isFinite(Date.parse(a.createdAt)))throw Error('Invalid demo record');
  ids.add(a.id);
  if(active(a)){
   const key=aliasKey(a.alias)+'|'+a.grade;
   if(keys.has(key))throw Error('Duplicate saved request');
   keys.add(key);
   counts.set(a.slot,(counts.get(a.slot)??0)+1);
   if(counts.get(a.slot)>CAPACITY)throw Error('Saved slot exceeds capacity');
  }
 }
 return v;
}
function readState(file){
 try{
  if(fs.statSync(file).size>1024*1024)throw Error('Saved state exceeds demo limit');
  return validateState(JSON.parse(fs.readFileSync(file,'utf8')));
 }catch(e){if(e.code==='ENOENT')return {schema:1,applications:[]};throw e;}
}
function saveState(file,state){
 validateState(state);
 fs.mkdirSync(path.dirname(file),{recursive:true});
 const temp=file+'.'+randomBytes(8).toString('hex')+'.tmp';
 try{
  fs.writeFileSync(temp,JSON.stringify(state,null,2)+'\n',{flag:'wx',mode:0o600,flush:true});
  fs.renameSync(temp,file);
 }catch(error){
  try{fs.unlinkSync(temp);}
  catch(cleanupError){
   if(cleanupError.code!=='ENOENT'){
    throw new AggregateError([error,cleanupError],'Could not save demo state or clean up its temporary file.');
   }
  }
  throw error;
 }
}
function json(res,status,data){
 res.writeHead(status,{'content-type':'application/json; charset=utf-8','cache-control':'no-store'});res.end(JSON.stringify(data));
}
const fail=(res,status,error)=>json(res,status,{error});
async function body(req){
 let size=0;const parts=[];
 for await(const part of req){
  size+=part.length;if(size>4096){const e=Error('Request too large');e.status=413;throw e;}
  parts.push(part);
 }
 try{return JSON.parse(Buffer.concat(parts).toString('utf8'));}catch{const e=Error('Invalid JSON');e.status=400;throw e;}
}
export function createApp(file){
 let state=readState(file);
 const commit=applications=>{
  const next={schema:1,applications};
  saveState(file,next);state=next;
 };
 return http.createServer(async(req,res)=>{
  res.setHeader('content-security-policy',csp);
  res.setHeader('x-content-type-options','nosniff');
  res.setHeader('referrer-policy','no-referrer');
  res.setHeader('cache-control','no-store');
  try{
   const host=req.headers.host;
   const port=req.socket.localPort;
   if(host!=='127.0.0.1:'+port&&host!=='localhost:'+port)return fail(res,403,'Loopback host required.');
   const url=new URL(req.url,'http://'+host);
   if(req.method==='GET'&&files.has(url.pathname)){
    const [name,type]=files.get(url.pathname);
    const bytes=fs.readFileSync(path.join(ROOT,name));
    res.writeHead(200,{'content-type':type});return res.end(bytes);
   }
   if(req.method==='GET'&&url.pathname==='/api/config')return json(res,200,{grades:GRADES,slots:SLOTS,capacity:CAPACITY});
   if(req.method==='GET'&&url.pathname==='/api/applications')return json(res,200,state.applications);
   const isPost=req.method==='POST'&&url.pathname==='/api/applications';
   const idMatch=/^\/api\/applications\/(ADM-[0-9A-F]{12})$/.exec(url.pathname);
   const isPatch=req.method==='PATCH'&&idMatch;
   if(!isPost&&!isPatch)return fail(res,404,'Not found.');
   if((req.headers.origin&&req.headers.origin!=='http://'+host)||['cross-site','same-site'].includes(req.headers['sec-fetch-site']))return fail(res,403,'Cross-origin requests are not allowed.');
   if(!/^application\/json(?:\s*;|$)/i.test(req.headers['content-type']??''))return fail(res,415,'JSON required.');
   const data=await body(req);
   if(isPost){
    const input=validateInput(data);
    if(!input)return fail(res,400,'Enter a valid demo alias, grade and appointment.');
    if(state.applications.some(a=>active(a)&&aliasKey(a.alias)===aliasKey(input.alias)&&a.grade===input.grade))return fail(res,409,'An active request already exists for this alias and grade.');
    if(state.applications.filter(a=>active(a)&&a.slot===input.slot).length>=CAPACITY)return fail(res,409,'This appointment is full. Choose another slot.');
    if(state.applications.length>=2000)return fail(res,409,'Demo record limit reached.');
    let id;do{id='ADM-'+randomBytes(6).toString('hex').toUpperCase();}while(state.applications.some(a=>a.id===id));
    const record={id,...input,status:'pending',createdAt:new Date().toISOString()};
    commit([...state.applications,record]);return json(res,201,record);
   }
   if(!exact(data,['status'])||!['pending','confirmed','cancelled'].includes(data.status))return fail(res,400,'Invalid status.');
   const record=state.applications.find(a=>a.id===idMatch[1]);
   if(!record)return fail(res,404,'Application not found.');
   if(!(record.status==='pending'&&['confirmed','cancelled'].includes(data.status)||record.status==='confirmed'&&data.status==='cancelled'))return fail(res,409,'This status change is not allowed.');
   const updated={...record,status:data.status};
   commit(state.applications.map(a=>a.id===record.id?updated:a));return json(res,200,updated);
  }catch(e){
   if(!res.headersSent)fail(res,e.status??500,e.status?e.message:'The demo could not save or load this request.');
   else res.end();
  }
 });
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const file=path.resolve(process.argv[2]??'capability-runs/admissions-demo/state.json');
 const port=Number(process.argv[3]??3070);
 if(!Number.isInteger(port)||port<1024||port>65535)throw Error('Invalid port');
 const server=createApp(file);
 server.listen(port,'127.0.0.1',()=>console.log('Admissions demo: http://127.0.0.1:'+port+' (fictional data only)'));
}
