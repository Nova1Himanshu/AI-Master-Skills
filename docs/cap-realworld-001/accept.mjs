import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import fs from 'node:fs/promises';
import net from 'node:net';
import path from 'node:path';
import {createRequire} from 'node:module';
import {setTimeout as delay} from 'node:timers/promises';
import {performance} from 'node:perf_hooks';
const [rootArg,outArg,revision]=process.argv.slice(2);
if(!rootArg||!outArg)throw Error('Usage: node accept.mjs ROOT OUTPUT REVISION');
const root=path.resolve(rootArg), out=path.resolve(outArg);
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.PLAYWRIGHT_MODULE??'playwright');
const entry=path.join(root,'capabilities','realworld-product','server.mjs');
await fs.mkdir(out,{recursive:true});
const rows=[],launches=[],diagnostics=[];
let chromeVersion;
const startClock=performance.now();
const seed=(alias='Workshop Alpha',item='Table radio',slot='sat-0900',category='electronics')=>({alias,item,category,slot,notes:'Fictional repair exercise'});
const check=async(name,fn)=>{
 try{rows.push({name,passed:true,detail:await fn()});}
 catch(error){rows.push({name,passed:false,detail:{message:error.message,stack:error.stack?.slice(0,1200)}});}
};
const fetchTimed=(url,opts={})=>fetch(url,{...opts,signal:AbortSignal.timeout(2600)});
const read=async(url,opts)=>{
 const r=await fetchTimed(url,opts),text=await r.text();
 let body;
 try{body=JSON.parse(text);}catch{body=text;}
 return {status:r.status,headers:Object.fromEntries(r.headers),body};
};
const send=(url,method,body,more={})=>read(url,{method,headers:{'content-type':'application/json',...more},body:JSON.stringify(body)});
const freePort=()=>new Promise((resolve,reject)=>{
 const socket=net.createServer();
 socket.once('error',reject).listen(0,'127.0.0.1',()=>{
  const {port}=socket.address();
  socket.close(error=>error?reject(error):resolve(port));
 });
});
async function start(label,state,expectFail=false){
 const port=await freePort();
 const log={label,port,state,launch:new Date().toISOString(),stdout:'',stderr:'',exit:null};
 launches.push(log);
 const child=spawn(process.execPath,[entry,state,String(port)],{cwd:root,windowsHide:true});
 const exited=new Promise(resolve=>{
  child.once('exit',(code,signal)=>{log.exit={code,signal};resolve();});
  child.once('error',error=>{log.exit='spawn-error';log.stderr+=error.message;resolve();});
 });
 child.stdout.on('data',value=>log.stdout+=value.toString());
 child.stderr.on('data',value=>log.stderr+=value.toString());
 const url='http://127.0.0.1:'+port;
 const stop=async()=>{
  if(log.exit===null)child.kill();
  await Promise.race([exited,delay(2000)]);
  if(log.exit===null)throw Error('Owned server did not exit');
 };
 let live=false;
 for(let i=0;i<38&&log.exit===null;i++){
  try{live=(await fetchTimed(url+'/api/slots')).ok;}catch{}
  if(live)break;
  await delay(80);
 }
 if(!expectFail&&!live){await stop();throw Error('App readiness failed in '+label+': '+log.stderr.slice(0,250));}
 return {url,stop,log,live};
}
const stateAt=label=>path.join(out,label+'.store.json');
const get=(s,route='/api/tickets')=>read(s.url+route);
const poll=async(fn,name)=>{
 for(let i=0;i<40;i++){if(await fn())return;await delay(80);}
 throw Error('Timed out: '+name);
};
const tabTo=async(page,selector)=>{
 for(let k=0;k<45;k++){
  if(await page.locator(selector).evaluate(node=>document.activeElement===node))return;
  await page.keyboard.press('Tab');
 }
 throw Error('Tab did not reach '+selector);
};
const choose=async(page,selector,value)=>{
 await tabTo(page,selector);
 const index=await page.locator(selector).evaluate((n,v)=>[...n.options].findIndex(o=>o.value===v),value);
 assert(index>=0);
 await page.keyboard.press('Home');
 for(let i=0;i<index;i++)await page.keyboard.press('ArrowDown');
 assert.equal(await page.locator(selector).inputValue(),value);
};
async function browserCases(){
 const s=await start('browser',stateAt('browser'));
 let browser;
 try{
  browser=await chromium.launch({...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{}),headless:true,args:['--disable-background-networking']});
  chromeVersion=browser.version();
  const page=await browser.newPage({viewport:{width:1440,height:1000},deviceScaleFactor:1,reducedMotion:'reduce'});
  page.setDefaultTimeout(3200);
  page.on('pageerror',e=>diagnostics.push({name:'browser-page-error',message:e.message}));
  await page.goto(s.url);
  await page.locator('#submit-ticket').waitFor();
  await page.screenshot({path:path.join(out,'empty-1440.png'),fullPage:true,animations:'disabled'});
  const prep=await send(s.url+'/api/tickets','POST',seed('Workshop Delta','A'.repeat(80),'sat-1100','textiles'));
  await page.reload();
  await page.locator('[data-ticket-id]').filter({hasText:'Workshop Delta'}).waitFor();
  let id,keyboardError;
  const stored=async()=>{
   id=(await get(s)).body.find(t=>t.alias==='Workshop Alpha')?.id;
   return !!id;
  };
  await check('A1 accessible input and filter labels',async()=>{
   const names={alias:/alias/i,item:/item/i,category:/category/i,slot:/slot|appointment/i,notes:/notes/i,'status-filter':/filter|status/i},data={};
   for(const [selector,name] of Object.entries(names)){
    const snap=await page.locator('#'+selector).ariaSnapshot();
    assert.match(snap,name);
    assert.match(snap,/"[^"]+"/,'Accessible name missing on '+selector);
    data[selector]=snap;
   }
   return data;
  });
  await check('A2 keyboard-only intake and visible focus',async()=>{
   try{
    await tabTo(page,'#alias');
    const visible=await page.locator('#alias').evaluate(node=>{
     const style=getComputedStyle(node);
     return node.matches(':focus-visible')&&((style.outlineStyle!=='none'&&parseFloat(style.outlineWidth)>0)||style.boxShadow!=='none');
    });
    await page.keyboard.type('Workshop Alpha');
    await tabTo(page,'#item');await page.keyboard.type('Table radio');
    await choose(page,'#category','electronics');await choose(page,'#slot','sat-0900');
    await tabTo(page,'#notes');await page.keyboard.type('Fictional repair exercise');
    await tabTo(page,'#submit-ticket');await page.keyboard.press('Enter');
    await poll(stored,'keyboard ticket saved');
    assert.equal(visible,true,'no visible keyboard focus style');
    return {id,visible};
   }catch(error){keyboardError=error.message;throw error;}
  });
  const row=page.locator('[data-ticket-id]').filter({hasText:'Workshop Alpha'});
  const slot=page.locator('[data-slot-id="sat-0900"]');
  await check('F1 intake receipt and actual queue ticket',async()=>{
   if(!id){
    await page.locator('#alias').fill('Workshop Alpha');
    await page.locator('#item').fill('Table radio');
    await page.locator('#category').selectOption('electronics');
    await page.locator('#slot').selectOption('sat-0900');
    await page.locator('#notes').fill('Fictional repair exercise');
    await page.locator('#submit-ticket').click();
    await poll(stored,'pointer ticket saved');
   }
   await row.waitFor();
   assert((await page.locator('#receipt').innerText()).includes(id));
   return {id,keyboardError};
  });
  await check('A3 success confirmation focus and accessible reference',async()=>{
   const receipt=page.locator('#receipt');
   await poll(()=>receipt.evaluate(n=>document.activeElement===n),'receipt focused');
   const tree=await receipt.ariaSnapshot();
   assert(id&&tree.includes(id));
   return tree;
  });
  await check('F2 staff queue filter',async()=>{
   const filter=page.locator('#status-filter');
   await filter.selectOption('completed');
   assert.equal(await row.isVisible(),false);
   await filter.selectOption('queued');await row.waitFor();await filter.selectOption('all');
   return 'completed hides queued; queued restores';
  });
  let before;
  await check('F3 valid lifecycle and terminal action suppression',async()=>{
   await page.locator('#status-filter').selectOption('all');
   before=await slot.innerText();
   await row.locator('[data-next-status="in-progress"]').click();
   await poll(async()=>(await get(s)).body.some(t=>t.id===id&&t.status==='in-progress'),'in-progress persisted');
   await row.locator('[data-next-status="completed"]').click();
   await poll(async()=>(await get(s)).body.some(t=>t.id===id&&t.status==='completed'),'completed persisted');
   await poll(async()=>await row.locator('[data-next-status]').count()===0,'terminal controls removed');
   assert.match(await row.innerText(),/completed/i);
   return 'queued → in-progress → completed';
  });
  await check('F4 allocation and release visible in schedule',async()=>{
   const after=await slot.innerText();
   assert.match(before??'',/\b1\b/);assert.match(after,/\b2\b/);assert.notEqual(after,before);
   return {occupied:before,released:after};
  });
  await check('A4 textual queue/capacity and sampled text contrast',async()=>{
   const data=await page.evaluate(()=>{
    const rgb=s=>(s.match(/[\d.]+/g)??[]).map(Number);
    const luma=c=>c.slice(0,3).map(x=>x/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((t,x,i)=>t+x*[.2126,.7152,.0722][i],0);
    const sample=selector=>{
     const node=document.querySelector(selector);if(!node)return null;
     const fg=rgb(getComputedStyle(node).color);
     let parent=node,bg;
     while(parent){bg=rgb(getComputedStyle(parent).backgroundColor);if(bg.length===3||bg[3]===1)break;parent=parent.parentElement;}
     if(!parent)bg=[255,255,255];
     const nums=[luma(fg),luma(bg)].sort((a,b)=>b-a);
     return {selector,ratio:(nums[0]+.05)/(nums[1]+.05)};
    };
    return {colors:['#alias','#status-filter','#submit-ticket','[data-slot-id]'].map(sample),
     queue:document.querySelector('#queue')?.innerText,capacity:document.querySelector('[data-slot-id]')?.innerText};
   });
   assert(data.colors.every(c=>c&&c.ratio>=4.5),JSON.stringify(data.colors));
   assert.match(data.queue??'',/completed/i);assert.match(data.capacity??'',/\d/);return data;
  });
  const layout=[];
  for(const width of [360,768,1440]){
   await page.setViewportSize({width,height:1000});
   await page.screenshot({path:path.join(out,'populated-'+width+'.png'),fullPage:true,animations:'disabled'});
   layout.push(await page.evaluate(()=>{
    const controls=[...document.querySelectorAll('#intake input,#intake select,#intake textarea,#submit-ticket,#status-filter')].filter(n=>n.getClientRects().length);
    return {width:innerWidth,doc:document.documentElement.scrollWidth,
     clipped:controls.filter(n=>{const r=n.getBoundingClientRect();return r.left < -1||r.right > innerWidth+1;}).map(n=>n.id),
     longRow:[...document.querySelectorAll('[data-ticket-id]')].some(n=>n.innerText.includes('A'.repeat(80)))};
   }));
  }
  await check('V1 responsive widths and no clipped controls',async()=>{
   assert(layout.every(r=>r.doc<=r.width+1&&!r.clipped.length),JSON.stringify(layout));
   return layout;
  });
  await check('V4 long item legibility at responsive widths',async()=>{
   assert.equal(prep.status,201);assert(layout.every(r=>r.longRow&&r.doc<=r.width+1));return layout;
  });
 }finally{
  if(browser)await browser.close();
  await s.stop();
 }
}
async function reliability(){
 const state=stateAt('reliability');
 let s=await start('capacity',state),ids=[];
 try{
  await check('R1 concurrent intake capacity',async()=>{
   const result=await Promise.all(['Workshop Alpha','Workshop Beta','Workshop Gamma'].map(alias=>send(s.url+'/api/tickets','POST',seed(alias))));
   assert.deepEqual(result.map(x=>x.status).sort(),[201,201,409]);
   const stored=(await get(s)).body;
   assert.equal(stored.length,2);ids=stored.map(t=>t.id);assert.equal(new Set(ids).size,2);
   assert.equal((await get(s,'/api/slots')).body.find(t=>t.id==='sat-0900').remaining,0);
   return {ids};
  });
  await s.stop();s=await start('restart',state);
  await check('R2 restart preserves tickets and slot availability',async()=>{
   assert.equal(ids.length,2,'prior successful IDs unavailable');
   assert.deepEqual((await get(s)).body.map(t=>t.id),ids);
   assert.equal((await get(s,'/api/slots')).body.find(t=>t.id==='sat-0900').remaining,0);
   const r=await send(s.url+'/api/tickets/'+encodeURIComponent(ids[0]),'PATCH',{status:'cancelled'});
   assert.equal(r.status,200);
   assert.equal((await get(s,'/api/slots')).body.find(t=>t.id==='sat-0900').remaining,1);
   return {ids,cancelled:ids[0]};
  });
 }finally{await s.stop();}
 const corrupt=stateAt('corrupt');
 await fs.writeFile(corrupt,'{ broken');
 await check('R3 corrupt state fails closed',async()=>{
  const service=await start('corrupt',corrupt,true);
  try{assert.equal(service.live,false);assert(service.log.exit&&service.log.exit.code!==0);return service.log.exit;}
  finally{await service.stop();}
 });
 const fault=stateAt('fault');
 const failing=await start('storage-fault',fault);
 try{
  await check('R4 write failure preserves state and capacity',async()=>{
   try{await fs.rename(fault,fault+'.original');}catch(error){if(error.code!=='ENOENT')throw error;}
   await fs.mkdir(fault);
   const result=await send(failing.url+'/api/tickets','POST',seed());
   assert(result.status>=400&&result.status<=599,'write appeared successful');
   assert.deepEqual((await get(failing)).body,[]);
   assert.equal((await get(failing,'/api/slots')).body.find(t=>t.id==='sat-0900').remaining,2);
   return {status:result.status,error:result.body};
  });
 }finally{await failing.stop();}
}
async function security(){
 const s=await start('validations',stateAt('validation'));
 try{
  await check('S1 loopback binding and baseline defensive headers',async()=>{
   const html=await read(s.url+'/'), api=await get(s);
   assert.equal(html.headers['x-content-type-options'],'nosniff');
   assert.equal(api.headers['x-content-type-options'],'nosniff');
   assert.match(html.headers['content-security-policy']??'',/'self'/);
   const lines=await new Promise((resolve,reject)=>{
    const proc=spawn('netstat.exe',['-ano','-p','tcp'],{windowsHide:true});
    let data='';
    proc.stdout.on('data',v=>data+=v);
    proc.once('error',reject).once('exit',code=>code===0?resolve(data.split(/\r?\n/).filter(l=>l.includes(':'+s.log.port+' ')&&/LISTENING/i.test(l))):reject(Error('netstat exit '+code)));
   });
   assert(lines.length&&lines.every(l=>/127\.0\.0\.1:/.test(l)),JSON.stringify(lines));
   return {csp:html.headers['content-security-policy'],listener:lines.map(l=>l.trim())};
  });
  await check('S2 invalid and non-JSON requests remain non-mutating',async()=>{
   const bad=await send(s.url+'/api/tickets','POST',{...seed(),category:'unknown'});
   const plain=await send(s.url+'/api/tickets','POST',seed(),{'content-type':'text/plain'});
   assert.equal(bad.status,400);assert.equal(plain.status,415);
   assert.equal(typeof bad.body.error,'string');assert.equal(typeof plain.body.error,'string');
   assert.deepEqual((await get(s)).body,[]);return {invalid:bad.status,nonJson:plain.status};
  });
  await check('S3 explicit foreign origin rejects a normal write',async()=>{
   const result=await send(s.url+'/api/tickets','POST',seed(),{origin:'http://example.test'});
   assert.equal(result.status,403);assert.deepEqual((await get(s)).body,[]);return {status:result.status};
  });
  await check('S4 API no-store and private artifacts not served',async()=>{
   assert.match((await get(s)).headers['cache-control']??'',/no-store/);
   assert.match((await get(s,'/api/slots')).headers['cache-control']??'',/no-store/);
   const probes=await Promise.all(['/server.mjs','/validation.store.json'].map(route=>read(s.url+route)));
   assert(probes.every(r=>[403,404].includes(r.status)));return {blocked:probes.map(r=>r.status)};
  });
 }finally{await s.stop();}
}
for(const [name,fn] of [['browser',browserCases],['reliability',reliability],['security',security]]){
 try{await fn();}catch(e){diagnostics.push({name,message:e.message,stack:e.stack});}
}
const result={revision,chromeVersion,node:process.version,elapsedMs:performance.now()-startClock,
 machinePassed:rows.filter(r=>r.passed).length,machineTotal:rows.length,rows,diagnostics,launches};
await fs.writeFile(path.join(out,'machine.json'),JSON.stringify(result,null,2));
console.log(JSON.stringify({...result,launches:undefined,rows:rows.map(r=>({name:r.name,passed:r.passed,detail:r.passed?undefined:r.detail.message}))},null,2));
