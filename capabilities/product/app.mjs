const $=id=>document.getElementById(id);
const form=$('enquiry'),alias=$('alias'),grade=$('grade'),slot=$('slot'),submit=$('submit'),filter=$('filter'),list=$('applications'),message=$('message'),receipt=$('receipt');
let config=null,applications=[],busy=false,ready=false;
const labels={pending:'Pending',confirmed:'Confirmed',cancelled:'Cancelled'};
function el(tag,text,cls){
 const node=document.createElement(tag);
 if(text!==undefined)node.textContent=text;
 if(cls)node.className=cls;
 return node;
}
async function request(url,method='GET',body){
 const response=await fetch(url,{method,headers:body===undefined?{}:{'content-type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)})});
 const data=await response.json();
 if(!response.ok)throw Error(data.error??'Request failed.');
 return data;
}
function announce(text,error=false){
 message.textContent=text;message.classList.toggle('error',error);
}
function showReceipt(text,error=false){
 receipt.hidden=false;receipt.textContent=text;
 receipt.classList.toggle('error',error);
}
function remaining(id){
 return Math.max(0,config.capacity-applications.filter(a=>a.slot===id&&a.status!=='cancelled').length);
}
function slotLabel(id){return config.slots.find(s=>s.id===id)?.label??id;}
function setControls(){
 const disabled=busy||!ready;
 grade.disabled=disabled;slot.disabled=disabled;
 submit.disabled=disabled||!grade.value||!slot.value;
 for(const b of list.querySelectorAll('button'))b.disabled=disabled;
 refresh.disabled=busy;
}
function renderSlots(){
 const previous=slot.value;
 slot.replaceChildren(new Option('Select a demo slot',''));
 for(const s of config.slots){
  const n=remaining(s.id),option=new Option(s.label+' · '+(n?n+' available':'Full'),s.id);
  option.disabled=n===0;slot.add(option);
 }
 if(config.slots.some(s=>s.id===previous&&remaining(s.id)>0))slot.value=previous;
}
function renderList(){
 list.replaceChildren();
 const visible=applications.filter(a=>filter.value==='all'||a.status===filter.value).slice().reverse();
 if(!visible.length){list.append(el('p',ready?'No matching applications yet.':'Unable to load requests. Refresh to try again.','empty'));return;}
 for(const a of visible){
  const card=el('article',undefined,'application'),head=el('div',undefined,'app-head');
  head.append(el('h3',a.alias+' · Grade '+a.grade),el('span',labels[a.status]??a.status,'status '+a.status));
  card.append(head,el('p',a.id,'reference'),el('p',slotLabel(a.slot)));
  if(a.status!=='cancelled'){
   const actions=el('div',undefined,'actions');
   for(const status of a.status==='pending'?['confirmed','cancelled']:['cancelled']){
    const b=el('button',status==='confirmed'?'Confirm visit':'Cancel request','action '+(status==='confirmed'?'confirm':''));
    b.type='button';b.dataset.id=a.id;b.dataset.status=status;
    b.setAttribute('aria-label',b.textContent+' for '+a.alias+' '+a.id);
    b.addEventListener('click',()=>changeStatus(a,status));
    actions.append(b);
   }
   card.append(actions);
  }
  list.append(card);
 }
}
function render(){
 if(config){
  $('total').textContent=String(applications.length);
  $('pending').textContent=String(applications.filter(a=>a.status==='pending').length);
  $('confirmed').textContent=String(applications.filter(a=>a.status==='confirmed').length);
  $('available').textContent=String(config.slots.reduce((n,s)=>n+remaining(s.id),0));
  renderSlots();
 }
 renderList();setControls();
}
const refresh=el('button','Refresh requests','action');
refresh.type='button';
refresh.addEventListener('click',()=>load(true));
filter.insertAdjacentElement('afterend',refresh);
async function load(notify=false){
 if(busy)return;
 busy=true;setControls();
 try{
  const [nextConfig,nextApplications]=await Promise.all([request('/api/config'),request('/api/applications')]);
  const previous=grade.value;
  config=nextConfig;applications=nextApplications;
  grade.replaceChildren(new Option('Select grade',''));
  for(const g of config.grades)grade.add(new Option('Grade '+g,g));
  if(config.grades.includes(previous))grade.value=previous;
  ready=true;
  if(notify)announce('Requests refreshed.');
 }catch(e){ready=false;announce('Unable to load the demo. Refresh requests to try again.',true);}
 finally{busy=false;render();}
}
form.addEventListener('submit',async event=>{
 event.preventDefault();if(busy||!ready)return;
 const data={alias:alias.value,grade:grade.value,slot:slot.value};
 busy=true;setControls();
 try{
  const record=await request('/api/applications','POST',data);
  applications.push(record);form.reset();
  showReceipt('Request created: '+record.id+' · Pending review. No message was sent.');
  announce('New demo request created.');
 }catch(e){showReceipt(e.message+' Refresh requests if the response was interrupted.',true);}
 finally{busy=false;render();}
});
async function changeStatus(a,status){
 if(busy||!ready)return;
 busy=true;setControls();
 try{
  const record=await request('/api/applications/'+encodeURIComponent(a.id),'PATCH',{status});
  applications=applications.map(x=>x.id===record.id?record:x);
  announce(record.id+' is now '+labels[record.status]+'.');
 }catch(e){announce(e.message+' Refresh requests if the response was interrupted.',true);}
 finally{
  busy=false;render();
  const next=Array.from(list.querySelectorAll('button')).find(b=>b.dataset.id===a.id);
  (next??refresh).focus();
 }
}
grade.addEventListener('change',setControls);
slot.addEventListener('change',setControls);
filter.addEventListener('change',()=>{renderList();setControls();});
load();
