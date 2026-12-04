import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
const root=fileURLToPath(new URL('../..',import.meta.url));
const usage='AI Brain V1: doctor | demo NEW_DIR | mesh INPUT STORE NEW_DIR | agents MODEL STORE NEW_DIR | agents-v2 MODEL STORE NEW_DIR | agents-v3 MODEL STORE NEW_DIR | agents-v4 NEW_DIR | code MODEL NEW_DIR | code-replay ORIGINAL_RUN_DIR NEW_DIR | code-v3 MODEL NEW_DIR | proposals STORE NEW_JSON | memory STORE | verify';
const run=(file,args=[],timeout=60000)=>{
 const child=spawnSync(process.execPath,[path.join(root,file),...args],{stdio:'inherit',timeout,windowsHide:true,shell:false});
 if(child.error)throw child.error;
 return child.status??1;
};
function main(args){
 const [cmd,...rest]=args;
 if(!cmd||cmd==='--help'){console.log(usage);return 0;}
 if(cmd==='doctor'&&!rest.length){
  const major=Number(process.versions.node.split('.')[0]);
  const report={node:process.version,platform:process.platform,arch:process.arch,logicalCpus:os.cpus().length,totalRamGiB:Math.round(os.totalmem()/2**30*100)/100,nodeSupported:major>=22,ollama:'not probed',gpu:'not probed',networkUsed:false};
  console.log(JSON.stringify(report,null,2));return major>=22?0:1;
 }
 if(cmd==='verify'&&!rest.length)return run('capabilities/brain/verify.mjs',[],180000);
 if(cmd==='mesh'&&rest.length===3)return run('capabilities/coordinator/cli.mjs',rest);
 if(cmd==='code-v3'&&rest.length===2)return run('capabilities/code/selective-cli.mjs',rest,55*60*1000);
 if(cmd==='code-replay'&&rest.length===2)return run('capabilities/code/replay-cli.mjs',rest);
 if(cmd==='code'&&rest.length===2)return run('capabilities/code/cli.mjs',rest,40*60*1000);
 if(cmd==='agents-v4'&&rest.length===1)return run('capabilities/agents/hybrid-cli.mjs',rest);
 if(cmd==='agents-v3'&&rest.length===3)return run('capabilities/agents/cli.mjs',[...rest,'--adaptive'],65*60*1000);
 if(cmd==='agents-v2'&&rest.length===3)return run('capabilities/agents/cli.mjs',[...rest,'--reliable'],40*60*1000);
 if(cmd==='agents'&&rest.length===3)return run('capabilities/agents/cli.mjs',rest,40*60*1000);
 if(cmd==='proposals'&&rest.length===2)return run('capabilities/learning/cli.mjs',['propose',...rest]);
 if(cmd==='memory'&&rest.length===1)return run('capabilities/experience/cli.mjs',['list',...rest]);
 if(cmd==='demo'&&rest.length===1){
  const output=path.resolve(rest[0]);
  fs.mkdirSync(output,{recursive:false});
  const memory=path.join(output,'memory');
  const stages=[];
  const stage=(name,file,argv)=>{
    const status=run(file,argv);
    stages.push({name,status});
    fs.writeFileSync(path.join(output,'status.json'),JSON.stringify({stages,liveInference:false,activation:false},null,2)+'\n');
    return status;
  };
  const sample=path.join(root,'capabilities/coordinator/example.json');
  for(const name of ['mesh-first','mesh-repeat']){
    const code=stage(name,'capabilities/coordinator/cli.mjs',[sample,memory,path.join(output,name)]);
    if(code!==0)return code;
  }
  return stage('learning-demonstration','capabilities/learning/demo.mjs',[path.join(output,'learning')]);
 }
 console.error(usage);return 1;
}
try{process.exitCode=main(process.argv.slice(2));}catch(error){console.error(error.message);process.exitCode=1;}
