// Ollama local chat adapter. No remote URLs, credentials, tools or automatic downloads.
export function localProvider(model,fetcher=globalThis.fetch,format='json'){
 if(typeof model!=='string'||!/^[-a-zA-Z0-9_.:/]{1,100}$/.test(model)||model.includes('://')||model.includes('..')||model.includes('@')||model.includes(':cloud')||model.endsWith('-cloud'))throw Error('Invalid or cloud model name');
 const endpoint='http://127.0.0.1:11434/api/chat';
 return async function complete(role,context){
  const messages=[{role:'system',content:role},{role:'user',content:JSON.stringify(context)}];
  if(messages[1].content.length>24000)throw Error('Prompt budget exceeded');
  const response=await fetcher(endpoint,{method:'POST',redirect:'error',headers:{'content-type':'application/json'},body:JSON.stringify({model,messages,format,stream:false,think:false,options:{temperature:0,seed:42,num_predict:512,num_ctx:4096}}),signal:AbortSignal.timeout(120000)});
  if(!response.ok)throw Error('Local provider HTTP '+response.status);
  const reader=response.body.getReader();let bytes=0;const chunks=[];
  try{for(;;){const {done,value}=await reader.read();if(done)break;bytes+=value.byteLength;if(bytes>262144)throw Error('Provider response limit');chunks.push(value);}}finally{await reader.cancel().catch(()=>{});}
  const body=JSON.parse(Buffer.concat(chunks).toString('utf8'));
  if(body.done!==true||body.done_reason==='length'||typeof body.message?.content!=='string'||body.message.tool_calls?.length||body.message.content.length>12000)throw Error('Incomplete or invalid provider response');
  if(!Number.isSafeInteger(body.eval_count)||body.eval_count<0||body.eval_count>512||!Number.isSafeInteger(body.prompt_eval_count)||body.prompt_eval_count<0)throw Error('Invalid provider token evidence');
  return {value:JSON.parse(body.message.content),usage:{input:body.prompt_eval_count,output:body.eval_count},reportedModel:body.model??null};
 };
}
