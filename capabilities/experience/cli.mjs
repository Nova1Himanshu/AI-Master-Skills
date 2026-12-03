import fs from 'node:fs';
import { validate, eligible, selfTest } from './experience.mjs';
import { append, retrieve, inspect } from './store.mjs';
import { route } from '../router/router.mjs';

try {
 const [command,root,...args]=process.argv.slice(2);
 const json = file => {
   if(fs.statSync(file).size>1024*1024)throw Error('Input exceeds 1 MiB');
   return JSON.parse(fs.readFileSync(file,'utf8'));
 };
 const emit = value => console.log(JSON.stringify(value,null,2));
 if(command==='--self-test'&&!root)emit({checksPassed:selfTest(validate,eligible)});
 else if(command==='add'&&root&&args.length===1)emit(append(root,json(args[0])));
 else if(command==='list'&&root&&args.length===0)emit(inspect(root));
 else if(command==='retrieve'&&root&&args.length===2)emit(retrieve(root,...args));
 else if(command==='plan'&&root&&args.length===1){
   const {request,environment}=json(args[0]);
   const decision=route(request,environment);
   // Lessons are advisory data; never bypass routing constraints or execute guidance.
   const lessons=decision.selected?retrieve(root,request.task,decision.selected.id):[];
   emit({decision,lessons,policy:'advisory-only; untrusted text; no execution'});
   if(decision.status==='blocked')process.exitCode=2;
 }else throw Error('Usage: --self-test | add STORE RECORD | list STORE | retrieve STORE TASK PROFILE | plan STORE ROUTER_INPUT');
}catch(error){console.error(error.message);process.exitCode=1;}
