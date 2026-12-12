/* Display-only feature outlines. Neither the removal heightfield nor toolpaths are modified. */
(function(root){'use strict';const EPS=1e-6;
function prepare(wires,{maxSegments=60000}={}){const segments=[],seen=new Set();let truncated=false;for(const wire of wires||[]){const points=wire.points||wire;for(let i=1;i<points.length;i++){const a=points[i-1],b=points[i];if(!Array.isArray(a)||!Array.isArray(b)||a.length!==3||b.length!==3||![...a,...b].every(Number.isFinite)||Math.hypot(...a.map((v,k)=>v-b[k]))<EPS)continue;const key=[a,b].map(p=>p.map(v=>Math.round(v*100000)).join(',')).sort().join('|');if(seen.has(key))continue;seen.add(key);if(segments.length>=maxSegments){return {segments,truncated:true};}segments.push([a.slice(),b.slice()]);}}return {segments,truncated};}
// Map stock-space CAD points into lathe coordinates (axial Z, radial plane).
function prepareTurning(wires,path){
 const t=path.turning_params||{},axis={x:0,y:1,z:2}[t.axis];
 if(axis==null||![t.centerA,t.centerB].every(Number.isFinite))return null;
 const [a,b]=[0,1,2].filter(k=>k!==axis),L=path.turning_source.stock.length;
 const src=prepare(wires);
 src.segments=src.segments.map(pair=>pair.map(p=>[p[axis]-L,p[a]-t.centerA,p[b]-t.centerB]));
 // Ignore axial seam lines connecting two tessellated circular sections.
 const station=p=>p[0].toFixed(5)+'/'+Math.hypot(p[1],p[2]).toFixed(5),rings=new Map();
 for(const [a,b] of src.segments)if(station(a)===station(b))rings.set(station(a),(rings.get(station(a))||0)+1);
 src.segments=src.segments.filter(([a,b])=>!(Math.abs(a[0]-b[0])>EPS&&Math.hypot(a[1]-b[1],a[2]-b[2])<EPS&&rings.get(station(a))>=8&&rings.get(station(b))>=8));
 return src;
}
function onTurnSurface(sim,p){
 const [z,y,x]=p,r=Math.hypot(y,x),u=(z-sim.min[0])/sim.dz;
 if(u< -EPS||u>sim.n+EPS)return false;
 const a=Math.atan2(x,y),tol=Math.max(.002,sim.top*.0007);
 let inside=false,outside=false;
 for(const i of [Math.floor(u-EPS),Math.floor(u+EPS)]){
  if(i<0||i>=sim.n||sim.outer[i]<=sim.inner[i]){outside=true;continue;}
  const R=sim.threadRadius(i,sim.outer[i],z,a),b=sim.inner[i];
  if(Math.abs(r-R)<=tol||b>0&&Math.abs(r-b)<=tol)return true;
  if(r<R&&r>b-EPS)inside=true;else outside=true;
 }
 return inside&&outside;
}
function exposed(sim,p){if(sim.turning)return onTurnSurface(sim,p);if(p[2]<sim.bottom-EPS||p[2]>sim.top+EPS)return false;const {min,max,nx,ny,dx,dy,levels}=sim;if(p[0]<min[0]-EPS||p[0]>max[0]+EPS||p[1]<min[1]-EPS||p[1]>max[1]+EPS)return false;let low=Infinity,high=-Infinity;const cells=new Set();for(const ox of [-.51,0,.51])for(const oy of [-.51,0,.51]){const x=p[0]+ox*dx,y=p[1]+oy*dy;if(x<min[0]-EPS||x>max[0]+EPS||y<min[1]-EPS||y>max[1]+EPS)continue;const i=Math.max(0,Math.min(nx-1,Math.floor((x-min[0])/dx))),j=Math.max(0,Math.min(ny-1,Math.floor((y-min[1])/dy))),id=j*nx+i;if(cells.has(id))continue;cells.add(id);const z=levels[id];low=Math.min(low,z);high=Math.max(high,z);}const tolerance=Math.max(.002,(sim.top-sim.bottom)*1e-5);return low<=p[2]+tolerance&&high>=p[2]-tolerance&&high>sim.bottom+EPS;}
function visible(sim,source,{maxSamples=500000}={}){const lines=[];if(!source)return {lines,samples:0,truncated:false};let samples=0,truncated=source.truncated;const step=Math.max(.0001,(sim.turning?sim.dz:Math.min(sim.dx,sim.dy))*.4);outer:for(const [a,b]of source.segments){const n=Math.max(1,Math.ceil(Math.hypot(...b.map((v,i)=>v-a[i]))/step));let run=null,previous=null,was=false;for(let i=0;i<=n;i++){if(++samples>maxSamples){truncated=true;break outer;}const t=i/n,p=a.map((v,k)=>v+(b[k]-v)*t),show=exposed(sim,p);
 let boundary=null;
 if(sim.turning&&previous&&show!==was){
  let lo=previous,hi=p;
  for(let j=0;j<12&&samples<maxSamples;j++){
   const mid=lo.map((x,k)=>(x+hi[k])/2);samples++;
   if(exposed(sim,mid)===was)lo=mid;else hi=mid;
  }
  boundary=show?hi:lo;
 }
 if(show&&!was)run=boundary||p;
 if(!show&&was&&run&&previous)lines.push(...run,...(boundary||previous));previous=p;was=show;}if(was&&run&&previous&&Math.hypot(...previous.map((v,k)=>v-run[k]))>EPS)lines.push(...run,...previous);}return {lines,samples,truncated};}
function vertices(lines){const out=new Float32Array(lines.length*2);for(let i=0;i<lines.length;i+=3){out.set([lines[i],lines[i+1],lines[i+2],0,0,1],i*2);}return out;}
// Heightfield ray traversal for Canvas fallback; WebGL uses the real depth buffer.
function visibleFrom(sim,p,direction,occluders=[]){for(const c of occluders){const x=p[0]-c.x,y=p[1]-c.y,A=direction[0]**2+direction[1]**2,B=2*(x*direction[0]+y*direction[1]),C=x*x+y*y-c.radius*c.radius;let lo=0,hi=Infinity;if(A<EPS){if(C>0)continue;}else{const disc=B*B-4*A*C;if(disc<0)continue;lo=(-B-Math.sqrt(disc))/(2*A);hi=(-B+Math.sqrt(disc))/(2*A);}if(Math.abs(direction[2])<EPS){if(p[2]<c.z||p[2]>c.z+c.height)continue;}else{const a=(c.z-p[2])/direction[2],b=(c.z+c.height-p[2])/direction[2];lo=Math.max(lo,Math.min(a,b));hi=Math.min(hi,Math.max(a,b));}if(hi>Math.max(lo,.003))return false;}const [vx,vy,vz]=direction,{min,max,nx,ny,dx,dy,levels}=sim,tolerance=Math.max(.003,Math.min(dx,dy)*.03);let t=tolerance;const end=Math.hypot(max[0]-min[0],max[1]-min[1],sim.top-sim.bottom)*2+1;for(let k=0;k<nx+ny+8&&t<end;k++){const x=p[0]+vx*t,y=p[1]+vy*t,z=p[2]+vz*t;if(x<min[0]-EPS||x>max[0]+EPS||y<min[1]-EPS||y>max[1]+EPS||z>sim.top+tolerance)return true;if(z<sim.bottom-tolerance)return true;const i=Math.max(0,Math.min(nx-1,Math.floor((x-min[0])/dx))),j=Math.max(0,Math.min(ny-1,Math.floor((y-min[1])/dy))),tx=Math.abs(vx)>EPS?((min[0]+(vx>0?i+1:i)*dx)-p[0])/vx:Infinity,ty=Math.abs(vy)>EPS?((min[1]+(vy>0?j+1:j)*dy)-p[1])/vy:Infinity,next=Math.min(tx>t+EPS?tx:Infinity,ty>t+EPS?ty:Infinity,end),z1=p[2]+vz*Math.max(t,next-EPS),height=levels[j*nx+i];if(height>sim.bottom+EPS&&Math.min(z,z1)<height-tolerance&&Math.max(z,z1)>sim.bottom+tolerance)return false;if(!Number.isFinite(next)||next===end)return true;t=next+EPS*4;}return true;}
function fallback(ctx,sim,lines,view,occluders=[]){ctx.beginPath();let work=0;for(let i=0;i<lines.length;i+=6){const a=lines.slice(i,i+3),b=lines.slice(i+3,i+6),A=view.project(a),B=view.project(b),n=Math.max(1,Math.ceil(Math.hypot(A.x-B.x,A.y-B.y)/3));let previous=null;for(let j=0;j<=n;j++){if(++work>180000)break;const p=a.map((v,k)=>v+(b[k]-v)*j/n);if(visibleFrom(sim,p,view.forward,occluders)){const q=view.project(p);if(previous){ctx.moveTo(previous.x,previous.y);ctx.lineTo(q.x,q.y);}previous=q;}else previous=null;}}ctx.strokeStyle='#203c4a';ctx.lineWidth=1;ctx.stroke();}
const api={prepareTurning,prepare,exposed,visible,vertices,visibleFrom,fallback};root.CPFMaterialEdges=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(globalThis);
