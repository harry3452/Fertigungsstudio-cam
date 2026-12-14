/* Shared orthographic material camera; display coordinates only. */
(function(root){'use strict';
function create(){let yaw=3*Math.PI/4,pitch=Math.asin(1/Math.sqrt(3)),zoom=1,panX=0,panY=0;
 function preset(name){const views={iso:[3*Math.PI/4,Math.asin(1/Math.sqrt(3))],top:[Math.PI,Math.PI/2],bottom:[Math.PI,-Math.PI/2],left:[-Math.PI/2,0],right:[Math.PI/2,0],front:[Math.PI,0],back:[0,0]};const v=views[name];if(!v)return false;yaw=v[0];pitch=v[1];return true;}
 function reset(name='iso'){preset(name);zoom=1;panX=panY=0;}
 function orbit(dx,dy){yaw+=dx*.008;pitch=Math.max(-Math.PI/2+.001,Math.min(Math.PI/2,pitch+dy*.008));}
 function pan(dx,dy){panX+=dx;panY+=dy;}
 function wheel(delta,x=0,y=0){const next=Math.max(.15,Math.min(15,zoom*Math.exp(-Math.max(-300,Math.min(300,delta))*.0015))),ratio=next/zoom;panX=panX*ratio+x*(1-ratio);panY=panY*ratio+y*(1-ratio);zoom=next;}
 function fit(){zoom=1;panX=panY=0;}
 function state(){return {yaw,pitch,zoom,panX,panY};}
 function frame(sim,w,h,upper){const s=Math.sin(yaw),c=Math.cos(yaw),sp=Math.sin(pitch),cp=Math.cos(pitch),right=[-c,s,0],down=[s*sp,c*sp,-cp],forward=[s*cp,c*cp,sp],dot=(p,v)=>p.reduce((sum,n,i)=>sum+n*v[i],0),raw=p=>{const q=[p[0],p[1],p[2]-sim.bottom];return [dot(q,right),dot(q,down),dot(q,forward)];},corners=[];
  for(const x of [sim.min[0],sim.max[0]])for(const y of [sim.min[1],sim.max[1]])for(const z of [sim.bottom,upper])corners.push(raw([x,y,z]));
  const lo=[0,1,2].map(i=>Math.min(...corners.map(p=>p[i]))),hi=[0,1,2].map(i=>Math.max(...corners.map(p=>p[i]))),scale=Math.max(.000001,Math.min(Math.max(10,w-85)/Math.max(1,hi[0]-lo[0]),Math.max(10,h-95)/Math.max(1,hi[1]-lo[1])))*zoom,cx=(lo[0]+hi[0])/2,cy=(lo[1]+hi[1])/2,bounds=[cx-w/scale/2-panX/scale,cx+w/scale/2-panX/scale,cy-h/scale/2-panY/scale,cy+h/scale/2-panY/scale];
  return {right,down,forward,bounds,depth:[lo[2]-1,Math.max(lo[2]+.001,hi[2])+1],project:p=>{const q=raw(p);return {x:(q[0]-bounds[0])*scale,y:(q[1]-bounds[2])*scale,depth:q[2]};}};
 }
 return {reset,preset,orbit,pan,wheel,fit,state,frame};}
// The model, toolpath and material view share one pose. A turning path stores
// [axial Z, radial A, radial B] rather than the imported model's XYZ order.
function order(path){
 if(path.operation!=='turning'||!root.FertigungsstudioSTLPicker?.hasModel())return [0,1,2];
 const axis=({x:0,y:1,z:2})[path.turning_params?.axis]??2;
 return [axis,...[0,1,2].filter(i=>i!==axis)];
}
// Positive radial travel should face the viewer in the default isometric view.
// Complete a right-handed frame with the insert facing up on a horizontal spindle.
function radialSign(axes){return axes[1]===0?-1:1;}
function insertSign(axes){return axes[0]===2?-1:1;}
function shared(nav,stage){
 function state(){const s=nav.state();return {...s,pitch:Math.PI/2-s.pitch};}
 function fit(){nav.fit(stage);}
 function frame(sim,w,h,upper){
  const {yaw,pitch,roll,panX,panY,zoom}=nav.state(),v=nav.viewport(stage);
  const c=Math.cos(yaw),s=Math.sin(yaw),p=Math.cos(pitch),q=Math.sin(pitch),r=Math.cos(roll),t=Math.sin(roll);
  const axes=order(sim.path),sign=radialSign(axes),permute=a=>[a[axes[0]],sign*a[axes[1]],insertSign(axes)*a[axes[2]]];
  const right=permute([-r*c-t*p*s,r*s-t*p*c,t*q]),down=permute([-t*c+r*p*s,t*s+r*p*c,-r*q]),forward=permute([q*s,q*c,p]);
  const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const dims=sim.max.map((x,i)=>x-sim.min[i]),center=dims.map((d,i)=>sim.min[i]+d/2);
  center[2]-=sim.bottom;
  const scale=100/Math.max(...dims,1)*Math.min(w/170,h/145)*zoom*v.k;
  const left=dot(center,right)-(w/2+panX+v.x)/scale,top=dot(center,down)-(h*.56+panY+v.y)/scale;
  const bounds=[left,left+w/scale,top,top+h/scale];
  const range=Math.hypot(...dims)+Math.abs(upper-sim.bottom)+1,mid=dot(center,forward);
  return {right,down,forward,bounds,depth:[mid-range,mid+range],project(a){
   const b=[a[0],a[1],a[2]-sim.bottom];
   return {x:(dot(b,right)-left)*scale,y:(dot(b,down)-top)*scale,depth:dot(b,forward)};
  }};
 }
 const preset=name=>nav.setView(name);
 return {state,frame,fit,preset,reset:preset,orbit:nav.orbit,pan:nav.pan,wheel:(delta,x,y)=>{
  const v=nav.viewport(stage);nav.wheel(delta,x-v.x,y-v.y-stage.clientHeight*.06);
 }};
}
const api={create,shared,order,radialSign,insertSign};root.FertigungsstudioMaterialCamera=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(globalThis);
