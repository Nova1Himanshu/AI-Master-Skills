// A bounded expression interpreter, not a JavaScript VM or sandbox.
const prec={'||':1,'&&':2,'===':3,'!==':3,'<':4,'<=':4,'>':4,'>=':4,'+':5,'-':5,'*':6,'/':6,'%':6};
const funcs=new Map([['Math.ceil',[1,Math.ceil]],['Math.floor',[1,Math.floor]],['Math.abs',[1,Math.abs]],['Math.min',[2,Math.min]],['Math.max',[2,Math.max]]]);
function checked(v){
 if(typeof v==='boolean'||(typeof v==='number'&&Number.isFinite(v)&&Math.abs(v)<=1e12))return v;
 throw Error('Nonfinite or out-of-range value');
}
function numeric(v){if(typeof v!=='number')throw Error('Number required');return checked(v);}
function bool(v){if(typeof v!=='boolean')throw Error('Boolean required');return v;}
export function compile(source,variables){
 if(typeof source!=='string'||!source.trim()||source.length>384)throw Error('Expression length');
 const allowed=new Set(variables),tokens=[];
 const scan=/\s*(Math\.(?:ceil|floor|abs|min|max)\b|[a-zA-Z_][a-zA-Z_0-9]*|(?:0|[1-9]\d*)(?:\.\d+)?|===|!==|<=|>=|&&|\|\||[()+*/%?!:,\-<>])/y;
 source=source.trim();
 while(scan.lastIndex<source.length){
  const at=scan.lastIndex,m=scan.exec(source);
  if(!m||scan.lastIndex<=at)throw Error('Unsupported token');
  tokens.push(m[1]);
  if(tokens.length>128)throw Error('Token budget');
 }
 let i=0;
 const take=()=>tokens[i++],peek=()=>tokens[i],expect=t=>{if(take()!==t)throw Error('Expected '+t);};
 function atom(){
  const t=take();
  if(t==='('){const x=expr(0);expect(')');return x;}
  if(t==='-'||t==='+'||t==='!')return ['unary',t,atom()];
  if(t==='true'||t==='false')return ['lit',t==='true'];
  if(t&&/^\d/.test(t))return ['lit',numeric(Number(t))];
  if(funcs.has(t)){
   const [arity]=funcs.get(t),args=[];expect('(');
   for(let j=0;j<arity;j++){if(j)expect(',');args.push(expr(0));}
   expect(')');return ['call',t,args];
  }
  if(allowed.has(t))return ['var',t];
  throw Error('Unknown or missing operand');
 }
 function expr(min){
  let a=atom();
  while(Object.hasOwn(prec,peek())&&prec[peek()]>=min){
   const op=take();a=['binary',op,a,expr(prec[op]+1)];
  }
  if(min===0&&peek()==='?'){take();const yes=expr(0);expect(':');a=['if',a,yes,expr(0)];}
  return a;
 }
 const tree=expr(0);
 if(i!==tokens.length)throw Error('Trailing tokens');
 function evaluate(n,env){
  const [kind,x,y,z]=n;
  if(kind==='lit')return x;
  if(kind==='var'){if(!Object.hasOwn(env,x))throw Error('Missing variable');return checked(env[x]);}
  if(kind==='if')return bool(evaluate(x,env))?evaluate(y,env):evaluate(z,env);
  if(kind==='unary'){const a=evaluate(y,env);return x==='!'?!bool(a):checked(x==='-'?-numeric(a):numeric(a));}
  if(kind==='call')return checked(funcs.get(x)[1](...y.map(a=>numeric(evaluate(a,env)))));
  const a=evaluate(y,env);
  if(x==='&&')return bool(a)&&bool(evaluate(z,env));
  if(x==='||')return bool(a)||bool(evaluate(z,env));
  const b=evaluate(z,env);
  if(x==='===')return a===b;if(x==='!==')return a!==b;
  const u=numeric(a),v=numeric(b);
  switch(x){case '<':return u<v;case '<=':return u<=v;case '>':return u>v;case '>=':return u>=v;case '+':return checked(u+v);case '-':return checked(u-v);case '*':return checked(u*v);case '/':return checked(u/v);case '%':return checked(u%v);default:throw Error('Operator');}
 }
 return env=>evaluate(tree,env);
}
