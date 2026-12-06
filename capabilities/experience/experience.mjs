// CAP-EXP-001: schema and scoped lesson retrieval; no execution or weight updates.
export function validate(record){
  const id=x=>typeof x==="string"&&/^[a-z0-9][a-z0-9._-]{0,79}$/.test(x);
  const text=x=>typeof x==="string"&&x.trim().length>0&&x.length<=2000;
  const hash=x=>typeof x==="string"&&/^[a-f0-9]{64}$/.test(x);
  const keys=(x,k)=>x&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join(",")===k.split(" ").sort().join(",");
  if(!record||record.schema!==1||!id(record.id)||!id(record.task)||!id(record.adapter))throw Error("Invalid record identity");
  if(record.kind==="experience"){
    if(!keys(record,"schema kind id task adapter objective outcome strategy observation evidence")||!text(record.objective)||!["success","failure","blocked"].includes(record.outcome)||!text(record.strategy)||!text(record.observation)||!keys(record.evidence,"reference sha256 revision")||!text(record.evidence.reference)||!hash(record.evidence.sha256)||!text(record.evidence.revision))throw Error("Invalid experience");
  }else if(record.kind==="lesson"){
    if(!keys(record,"schema kind id task adapter sourceId sourceSha256 action guidance review")||!id(record.sourceId)||!hash(record.sourceSha256)||!["prefer","avoid","check"].includes(record.action)||!text(record.guidance)||!keys(record.review,"reviewer reference")||!text(record.review.reviewer)||!text(record.review.reference))throw Error("Invalid lesson");
  }else throw Error("Unsupported record type");
  return record;
}
export function eligible(records,task,adapter){
  const ids=new Map();
  for(const e of records){
    validate(e.record);
    if(ids.has(e.record.id))throw Error("Duplicate record ID");
    ids.set(e.record.id,e);
  }
  const lessons=[];
  for(const e of records){
    const l=e.record;
    if(l.kind!=="lesson")continue;
    const source=ids.get(l.sourceId);
    if(!source||source.sha256!==l.sourceSha256||source.record.kind!=="experience"||source.record.task!==l.task||source.record.adapter!==l.adapter||source.record.outcome==="blocked")throw Error("Lesson source missing or incompatible: "+l.id);
    if(l.action==="prefer"&&source.record.outcome!=="success"||l.action==="avoid"&&source.record.outcome!=="failure")throw Error("Lesson outcome incompatible: "+l.id);
    if(l.task===task&&l.adapter===adapter)lessons.push({id:l.id,action:l.action,guidance:l.guidance,sourceId:l.sourceId,sourceSha256:l.sourceSha256,review:l.review});
  }
  return lessons.sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0);
}
export function selfTest(validate,eligible){
  const e={schema:1,kind:"experience",id:"trial-1",task:"mesh.fixture.boxes",adapter:"fixture-union",objective:"Connected mesh",outcome:"failure",strategy:"Separate boxes",observation:"Multiple components",evidence:{reference:"synthetic test",sha256:"a".repeat(64),revision:"test"}};
  const l={schema:1,kind:"lesson",id:"lesson-1",task:e.task,adapter:e.adapter,sourceId:e.id,sourceSha256:"b".repeat(64),action:"avoid",guidance:"Avoid disconnected assembly when connected geometry is required",review:{reviewer:"synthetic reviewer",reference:"test only"}};
  const wrap=(record,sha256="c".repeat(64))=>({record,sha256});
  const base=[wrap(e,"b".repeat(64)),wrap(l)];
  let n=0;
  const check=(v)=>{if(!v)throw Error("Assertion "+n);n++};
  const rejects=(fn)=>{try{fn();return false}catch{return true}};
  check(eligible([base[0]],e.task,e.adapter).length===0);
  check(eligible(base,e.task,e.adapter)[0].action==="avoid");
  check(eligible(base,"other",e.adapter).length===0);
  check(eligible(base,e.task,"other").length===0);
  check(rejects(()=>eligible([base[1]],e.task,e.adapter)));
  check(rejects(()=>eligible([wrap(e),base[1]],e.task,e.adapter)));
  check(rejects(()=>eligible([base[0],base[0]],e.task,e.adapter)));
  check(rejects(()=>eligible([base[0],wrap({...l,action:"prefer"})],e.task,e.adapter)));
  check(rejects(()=>validate({...l,review:{reviewer:"",reference:"test"}})));
  check(rejects(()=>validate({...e,unknown:"unexpected"})));
  check(rejects(()=>validate({...e,id:"../escape"})));
  check(rejects(()=>eligible([wrap({...e,outcome:"blocked"},"b".repeat(64)),base[1]],e.task,e.adapter)));
  check(JSON.stringify(eligible(base,e.task,e.adapter))===JSON.stringify(eligible([...base].reverse(),e.task,e.adapter)));
  return n;
}
