/* Conical recess recognition from actual STEP face circles. */
(function(root){'use strict';function recognize(loop,source){const drilling=root.CamDrillingModel||(typeof require==='function'?require('./drilling-model.js'):null),h=drilling.fromLoop(loop);const out={x:h.center[0],y:h.center[1],z:h.z,diameter:h.diameter,ref:{...h.ref,z:h.z},detected:false};const faces=new Map();for(const w of source?.wires||[]){if(!['cone','other'].includes(w.faceSurface))continue;if(w.faceSurface==='other'&&(!source.faces?.find(f=>f.id===w.faceId)?.triangles?.length))continue;if(!faces.has(w.faceId))faces.set(w.faceId,[]);for(const s of w.segments||[])if(s.kind==='circle'&&Array.isArray(s.center)&&s.center.length===3&&s.center.every(Number.isFinite)&&Number.isFinite(s.radius)&&s.radius>0)faces.get(w.faceId).push(s);if(w.faceSurface==='other'&&w.points?.length){const zs=w.points.map(p=>p[2]);for(const z of [Math.min(...zs),Math.max(...zs)]){const ps=w.points.filter(p=>Math.abs(p[2]-z)<.001).map(p=>p.slice(0,2));try{const circle=drilling.sampleCircle(ps);faces.get(w.faceId).push({kind:'circle',center:[...circle.center,z],radius:circle.radius});}catch{}}}}for(const [faceId,circles] of faces){if(!circles.some(c=>Math.hypot(c.center[0]-out.x,c.center[1]-out.y)<.01&&Math.abs(c.center[2]-h.z)<.001&&Math.abs(2*c.radius-h.diameter)<.01))continue;const lower=circles.filter(c=>Math.hypot(c.center[0]-out.x,c.center[1]-out.y)<.01&&c.center[2]<h.z-.001&&2*c.radius<h.diameter-.001).sort((a,b)=>b.center[2]-a.center[2])[0];if(!lower)continue;const depth=h.z-lower.center[2],angle=2*Math.atan((h.diameter/2-lower.radius)/depth)*180/Math.PI;const face=source.faces?.find(f=>f.id===faceId);if(face&&face.surface!=='cone'){const slope=(h.diameter/2-lower.radius)/depth;if(face.triangles.some(t=>t.some(p=>Math.abs(Math.hypot(p[0]-out.x,p[1]-out.y)-(h.diameter/2-(h.z-p[2])*slope))>Math.max(.03,h.diameter*.004))))continue;}if(angle>1&&angle<179)return {...out,detected:true,sinkDiameter:h.diameter,boreDiameter:2*lower.radius,sinkAngle:angle,sinkDepth:depth};}return out;}
// A cone-to-bore seam has no horizontal planar face. Recover the lower
// ring only for verified recesses with a matching inner planar mouth.
function boreRims(cad){
 const drill=root.CamDrillingModel||(typeof require==='function'?require('./drilling-model.js'):null);
 const mouths=new Map(),groups=new Map(),result=[];
 for(const loop of cad.wires){
  if(loop.side!=='inside')continue;
  let bore;try{bore=drill.fromLoop(loop);}catch{continue;}
  const key=Math.round(bore.z*1000);
  if(!mouths.has(key))mouths.set(key,[]);
  mouths.get(key).push({loop,bore});
 }
 for(const w of cad.displayWires){
  if(!groups.has(w.faceId))groups.set(w.faceId,[]);
  groups.get(w.faceId).push(w);
 }
 for(const face of cad.faces){
  if(!['other','cone'].includes(face.surface)||!face.triangles?.length)continue;
  const wires=groups.get(face.id)||[],points=wires.flatMap(w=>w.points);
  if(points.length<16)continue;
  let lo=Infinity,hi=-Infinity;
  for(const p of points){lo=Math.min(lo,p[2]);hi=Math.max(hi,p[2]);}
  if(hi-lo<.001)continue;
  const at=z=>points.filter(p=>Math.abs(p[2]-z)<.001).map(p=>p.slice(0,2));
  let upper,lower;
  try{upper=drill.sampleCircle(at(hi));lower=drill.sampleCircle(at(lo));}catch{continue;}
  if(upper.radius<=lower.radius+.0005)continue;
  const key=Math.round(hi*1000);
  const mouth=[key-1,key,key+1].flatMap(k=>mouths.get(k)||[]).find(({bore})=>
   Math.abs(bore.z-hi)<.001&&Math.abs(bore.diameter-2*upper.radius)<.01&&
   Math.hypot(bore.center[0]-upper.center[0],bore.center[1]-upper.center[1])<.01);
  if(!mouth)continue;
  const cone=recognize(mouth.loop,{faces:[face],wires:wires.map(w=>({...w,faceSurface:'other'}))});
  if(!cone.detected||Math.abs(cone.z-cone.sinkDepth-lo)>.001)continue;
  const radius=cone.boreDiameter/2;
  const ring=Array.from({length:96},(_,i)=>[cone.x+radius*Math.cos(i*Math.PI/48),cone.y+radius*Math.sin(i*Math.PI/48)]);
  result.push({id:'step-bore-rim-'+face.id,cadFaceId:face.id,side:'inside',z:lo,points:ring});
 }
 return result;
}
const api={recognize,boreRims};root.CPFCountersinkModel=api;if(typeof module==='object'&&module.exports)module.exports=api;})(globalThis);
