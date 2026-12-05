/* Shared orthographic material camera; display coordinates only. */
(function(root){'use strict';
function create(){let yaw=Math.PI/4,pitch=Math.asin(1/Math.sqrt(3)),zoom=1,panX=0,panY=0;
 function preset(name){const views={iso:[Math.PI/4,Math.asin(1/Math.sqrt(3))],top:[0,Math.PI/2],bottom:[0,-Math.PI/2],left:[-Math.PI/2,0],right:[Math.PI/2,0],front:[Math.PI,0],back:[0,0]};const v=views[name];if(!v)return false;yaw=v[0];pitch=v[1];return true;}
 function reset(name='iso'){preset(name);zoom=1;panX=panY=0;}
 function orbit(dx,dy){yaw+=dx*.008;pitch=Math.max(-Math.PI/2+.001,Math.min(Math.PI/2,pitch+dy*.008));}
 function pan(dx,dy){panX+=dx;panY+=dy;}
 function wheel(delta,x=0,y=0){const next=Math.max(.15,Math.min(15,zoom*Math.exp(-Math.max(-300,Math.min(300,delta))*.0015))),ratio=next/zoom;panX=panX*ratio+x*(1-ratio);panY=panY*ratio+y*(1-ratio);zoom=next;}
 function fit(){zoom=1;panX=panY=0;}
 function state(){return {yaw,pitch,zoom,panX,panY};}
 function frame(sim,w,h,upper){const s=Math.sin(yaw),c=Math.cos(yaw),sp=Math.sin(pitch),cp=Math.cos(pitch),right=[c,-s,0],down=[s*sp,c*sp,-cp],forward=[s*cp,c*cp,sp],dot=(p,v)=>p.reduce((sum,n,i)=>sum+n*v[i],0),raw=p=>{const q=[p[0],p[1],p[2]-sim.bottom];return [dot(q,right),dot(q,down),dot(q,forward)];},corners=[];
  for(const x of [sim.min[0],sim.max[0]])for(const y of [sim.min[1],sim.max[1]])for(const z of [sim.bottom,upper])corners.push(raw([x,y,z]));
  const lo=[0,1,2].map(i=>Math.min(...corners.map(p=>p[i]))),hi=[0,1,2].map(i=>Math.max(...corners.map(p=>p[i]))),scale=Math.max(.000001,Math.min(Math.max(10,w-85)/Math.max(1,hi[0]-lo[0]),Math.max(10,h-95)/Math.max(1,hi[1]-lo[1])))*zoom,cx=(lo[0]+hi[0])/2,cy=(lo[1]+hi[1])/2,bounds=[cx-w/scale/2-panX/scale,cx+w/scale/2-panX/scale,cy-h/scale/2-panY/scale,cy+h/scale/2-panY/scale];
  return {right,down,forward,bounds,depth:[lo[2]-1,Math.max(lo[2]+.001,hi[2])+1],project:p=>{const q=raw(p);return {x:(q[0]-bounds[0])*scale,y:(q[1]-bounds[2])*scale,depth:q[2]};}};
 }
 return {reset,preset,orbit,pan,wheel,fit,state,frame};}
const api={create};root.FertigungsstudioMaterialCamera=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(globalThis);
