// CAP-COORD-001: bounded inputs and deterministic critic, not independent AI agents.
export function validateBoxes(boxes){
 if(!Array.isArray(boxes)||boxes.length<1||boxes.length>12)throw Error("Expected 1–12 boxes");
 for(const b of boxes){
  if(!Array.isArray(b)||b.length!==6||!b.every(x=>Number.isSafeInteger(x)&&Math.abs(x)<=100))throw Error("Box must contain six bounded integer coordinates");
  if(![0,1,2].every(i=>b[i]<b[i+3]))throw Error("Box dimensions must be positive");
 }
 return boxes;
}
export function critique(metrics){
 const issues=[];
 if(metrics.components!==1)issues.push("Expected one edge-connected component");
 if(metrics.boundsError!==0)issues.push("Expected exact bounds");
 if(!["xy","xz","yz"].every(k=>Number.isFinite(metrics.silhouettes?.[k])&&metrics.silhouettes[k]>=0.95))issues.push("Silhouette overlap below floor");
 if(!["boundaryEdges","nonManifoldEdges","windingConflicts","degenerate","duplicateFaces"].every(k=>metrics[k]===0))issues.push("Topology defects");
 if(!Number.isSafeInteger(metrics.triangles)||metrics.triangles<1||metrics.triangles>2000)issues.push("Triangle budget");
 return {passed:issues.length===0,issues};
}
export function controls(validateBoxes,critique){
 let n=0;const check=v=>{if(!v)throw Error("Control "+n);n++};const reject=fn=>{try{fn();return false}catch{return true}};
 const b=[[0,0,0,1,1,1]];
 const good={components:1,boundsError:0,silhouettes:{xy:1,xz:1,yz:1},boundaryEdges:0,nonManifoldEdges:0,windingConflicts:0,degenerate:0,duplicateFaces:0,triangles:12};
 check(validateBoxes(b)===b);check(reject(()=>validateBoxes([])));check(reject(()=>validateBoxes([[0,0,0,0,1,1]])));check(reject(()=>validateBoxes([[0,0,0,101,1,1]])));check(reject(()=>validateBoxes([[0,0,0,1.1,1,1]])));check(reject(()=>validateBoxes(Array(13).fill(b[0]))));
 check(critique(good).passed);check(!critique({...good,components:2}).passed);check(!critique({...good,triangles:2001}).passed);check(!critique({...good,silhouettes:{xy:1,xz:1,yz:NaN}}).passed);check(!critique({...good,boundaryEdges:1}).passed);
 return n;
}
