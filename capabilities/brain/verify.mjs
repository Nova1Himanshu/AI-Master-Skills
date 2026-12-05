import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../..',import.meta.url));
const checks=[
 ['--test','tests/registry.test.mjs','tests/capability-3d.test.mjs','capabilities/experience/store.test.mjs','capabilities/coordinator/coordinator.test.mjs','capabilities/agents/agents.test.mjs','capabilities/brain/brain.test.mjs','capabilities/code/code.test.mjs','capabilities/code/replay.test.mjs','capabilities/code/selective.test.mjs','capabilities/product/admissions.test.mjs'],
 ['capabilities/router/cli.mjs','--self-test'],
 ['capabilities/learning/cli.mjs','--self-test']
];
for(const args of checks){
 const child=spawnSync(process.execPath,args,{cwd:root,stdio:'inherit',shell:false,timeout:120000});
 if(child.error||child.status!==0){console.error(child.error?.message??'Verification failed');process.exit(1);}
}
