/* Bounded swept nominal assembly checks. Conservative mesh envelopes and stock heightfield; no machine certification. */
(function(root){'use strict';const geo=root.CPFAssemblyGeometry||(typeof require==='function'?require('./assembly-geometry.js'):null),E=1e-7;
const point=p=>Array.isArray(p)&&p.length===3&&p.every(Number.isFinite),overlap=(a,b)=>a.min.every((v,i)=>v<=b.max[i]+E&&a.max[i]>=b.min[i]-E);
function tree(triangles){if(!Array.isArray(triangles)||triangles.length>200000)throw Error('Invalid model triangles');const entries=triangles.map(t=>{if(!Array.isArray(t)||t.length!==3||!t.every(point))throw Error('Invalid model triangle');return {tri:t,min:[0,1,2].map(i=>Math.min(...t.map(p=>p[i]))),max:[0,1,2].map(i=>Math.max(...t.map(p=>p[i])))};});function build(items){if(!items.length)return null;const min=[0,1,2].map(i=>items.reduce((v,e)=>Math.min(v,e.min[i]),Infinity)),max=[0,1,2].map(i=>items.reduce((v,e)=>Math.max(v,e.max[i]),-Infinity));if(items.length<=12)return {min,max,items};const axis=[0,1,2].sort((a,b)=>(max[b]-min[b])-(max[a]-min[a]))[0];items.sort((a,b)=>(a.min[axis]+a.max[axis])-(b.min[axis]+b.max[axis]));const mid=items.length>>1;return {min,max,left:build(items.slice(0,mid)),right:build(items.slice(mid))};}return build(entries);}
function triangleHit(tri,tip,z0,z1,radius){let poly=tri;for(const [limit,sign]of [[z0,1],[z1,-1]]){const next=[];for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],A=(a[2]-limit)*sign>=0,B=(b[2]-limit)*sign>=0;if(A)next.push(a);if(A!==B){const f=(limit-a[2])/(b[2]-a[2]);next.push(a.map((v,k)=>v+f*(b[k]-v)));}}poly=next;if(!poly.length)return false;}let inside=false,minimum=Infinity;const x=tip[0],y=tip[1];for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[j],b=poly[i],dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy,f=l?Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/l)):0;minimum=Math.min(minimum,Math.hypot(a[0]+f*dx-x,a[1]+f*dy-y));if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])inside=!inside;}return inside||minimum<radius-E;}
function boxesFor(fixtures=[]){
 if(!Array.isArray(fixtures)||fixtures.length>64)throw Error('Invalid fixture list');
 return fixtures.map((f,i)=>{
  if(!point(f?.min)||!point(f.max)||!f.max.every((v,k)=>v>f.min[k]))throw Error('Invalid fixture box '+(i+1));
  return {min:f.min,max:f.max,name:String(f.name||'fixture '+(i+1)).slice(0,100)};
 });
}
// Linear tip travel against limits already converted to the display frame.
function travel(input,scope,warnings){
 if(!input.travel){warnings.push('No travel limits');return ()=>false}
 const [box]=boxesFor([input.travel]);scope.push('tip travel');
 return p=>p.some((v,i)=>v<box.min[i]-E||v>box.max[i]+E);
}
function limits(options){
 for(const k of ['maxSamples','maxTests','resolution'])if(options[k]!=null&&(!Number.isSafeInteger(options[k])||options[k]<1))throw Error('Invalid check limit');
}
function bands(p){
 const R=p.r0;
 let rise=p.shape==='ball'?R:p.shape==='torus'?p.radius:
  ['cone','drill'].includes(p.shape)?(R-p.tip)/Math.tan(p.angle*Math.PI/(p.halfAngle?180:360)):0;
 if(rise<0||!Number.isFinite(rise))throw Error('Invalid cutter profile');
 rise=Math.min(rise,p.z1);
 const result=[];
 if(rise>E)for(let i=0;i<12;i++){
  const z=rise*(i+1)/12;
  result.push({...p,z0:rise*i/12,z1:z,r0:geo.radiusAt(p,z),r1:geo.radiusAt(p,z)});
 }
 if(rise<p.z1)result.push({...p,z0:rise});
 return result;
}
// Sweep a vertical cylindrical band along a straight move. Clip Z first.
// In XY the expanded box is two strips plus four corner disks.
function fixtureEntry(from,to,part,box){
 const r=Math.max(part.r0,part.r1),lo=box.min,hi=box.max;
 const dx=to[0]-from[0],dy=to[1]-from[1],dz=to[2]-from[2];
 if(Math.max(from[0],to[0])+r<lo[0]-E||Math.min(from[0],to[0])-r>hi[0]+E||
    Math.max(from[1],to[1])+r<lo[1]-E||Math.min(from[1],to[1])-r>hi[1]+E)return Infinity;
 let a=0,b=1;
 function clip(x,d,min,max){
  if(!d)return x>=min-E&&x<=max+E;
  const u=(min-x)/d,v=(max-x)/d;
  a=Math.max(a,Math.min(u,v));b=Math.min(b,Math.max(u,v));
  return a<=b;
 }
 if(!clip(from[2],dz,lo[2]-part.z1-E,hi[2]-part.z0+E))return Infinity;
 const start=a,end=b;
 let best=Infinity;
 for(const [rx,ry] of [[r,0],[0,r]]){
  a=start;b=end;
  if(clip(from[0],dx,lo[0]-rx,hi[0]+rx)&&clip(from[1],dy,lo[1]-ry,hi[1]+ry))best=Math.min(best,a);
 }
 const length=Math.hypot(dx,dy);
 for(const x of [lo[0],hi[0]])for(const y of [lo[1],hi[1]]){
  const u=x-from[0],v=y-from[1];
  if(!length){if(Math.hypot(u,v)<=r+E)return start;continue;}
  const distance=Math.abs(u*dy-v*dx)/length;
  if(distance>r+E)continue;
  const center=(u*dx+v*dy)/length,half=Math.sqrt(Math.max(0,(r-distance)*(r+distance)));
  const entry=Math.max(start,(center-half)/length);
  if(entry<=Math.min(end,(center+half)/length))best=Math.min(best,entry);
 }
 return best;
}
function check(input,options={}){limits(options);const path=input.path,tools=input.tools||(input.tool?[input.tool]:[]),getHolder=id=>input.holders?.[id]||input.holder||null,triangles=input.triangles||[],step=Number(options.step??.5),maxSamples=options.maxSamples??200000,maxTests=options.maxTests??60000000,findings=[],warnings=[],scope=['nominal assembly','remaining stock heightfield'],assemblies=new Map();if(!path||path.operation==='turning'||!point(path.start)||!Array.isArray(path.moves)||!path.moves.length||!point(path.stock?.min)||!point(path.stock?.max)||!path.stock.max.every((v,i)=>v>path.stock.min[i])||!Number.isFinite(step)||step<.05||step>5)throw Error('Invalid milling collision input');if(path.moves.length>500000)throw Error('Too many collision moves');

const outside=travel(input,scope,warnings),warned=new Set();
function assemblyFor(move){
 const id=move.sim_tool_number??path.tool_number,op=move.sim_operation;
 const key=[id,op,move.sim_tool_diameter,move.sim_cutting_length].join('/');
 if(assemblies.has(key))return assemblies.get(key);
 const tool=tools.find(t=>t.id===id);
 if(!tool)throw Error('Collision tool is missing T'+id);
 const saved=path.surface_tools?.[op]??(id===path.tool_number?path.tool_geometry:null);
 const t={...tool,...saved};
 t.diameter=move.sim_tool_diameter??saved?.diameter??(id===path.tool_number?path.tool_diameter:null)??tool.diameter;
 t.cutLength=move.sim_cutting_length??saved?.cutLength??(id===path.tool_number?path.cutting_length:null)??tool.cutLength;
 if(t.type==='Kugelfräser')t.radius=t.diameter/2;
 if(!(t.stickout>0))throw Error('T'+id+' · Auskraglänge fehlt / Stickout missing');
 const a=geo.milling(t,getHolder(id));
 a.slices=a.parts.flatMap(p=>p.kind==='cutting'?bands(p):[p]);
 if(!a.holderKnown&&!warned.has(id)){warnings.push('Holder geometry missing for T'+id);warned.add(id)}
 assemblies.set(key,a);return a;
}
if(path.stock.shape==='cylinder'&&(!Number.isFinite(path.stock.diameter)||path.stock.diameter<=0||path.stock.axis&&path.stock.axis!=='z'||[0,1].some(k=>Math.abs(path.stock.max[k]-path.stock.min[k]-path.stock.diameter)>1e-5)))throw Error('Invalid cylinder');
const model=tree(triangles),fixtures=boxesFor(input.fixtures);if(model)scope.push('imported part triangles');else warnings.push('No imported part mesh: model check not performed');if(!fixtures.length)warnings.push('Fixtures not provided: fixture check not performed');if(fixtures.length>64)throw Error('Too many fixtures');if(fixtures.length)scope.push('fixture boxes');
const min=path.stock.min,max=path.stock.max,res=Math.max(30,Math.min(240,options.resolution??120)),cell=Math.max(max[0]-min[0],max[1]-min[1])/res,nx=Math.ceil((max[0]-min[0])/cell),ny=Math.ceil((max[1]-min[1])/cell),dx=(max[0]-min[0])/nx,dy=(max[1]-min[1])/ny,half=Math.hypot(dx,dy)/2,levels=new Float64Array(nx*ny);levels.fill(max[2]);if(path.stock.shape==='cylinder'){const cx=(min[0]+max[0])/2,cy=(min[1]+max[1])/2,R=Number(path.stock.diameter)/2;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=min[0]+(i+.5)*dx,y=min[1]+(j+.5)*dy;if(Math.hypot(Math.max(0,Math.abs(x-cx)-dx/2),Math.max(0,Math.abs(y-cy)-dy/2))>R)levels[j*nx+i]=min[2];}}
let fraction=0,samples=0,tests=0,complete=true,from=path.start;const recorded=new Set();function add(move,tip,part,against){const key=[move,part.kind,against].join(':');if(recorded.has(key))return;recorded.add(key);findings.push({fraction,tool:path.moves[move].sim_tool_number??path.tool_number,motion:path.moves[move].motion,move:move+1,part:part.kind,against,position:tip.slice(),operationId:path.moves[move].sim_operation??input.operationId??null});}
function meshHits(node,box,tip,z0,z1,r){if(!complete||!node||!overlap(node,box))return false;if(node.items){for(const item of node.items){if(++tests>maxTests){complete=false;return false;}if(overlap(item,box)&&triangleHit(item.tri,tip,z0,z1,r))return true;}return false;}return meshHits(node.left,box,tip,z0,z1,r)||meshHits(node.right,box,tip,z0,z1,r);}
function insideModel(p){const hits=[];function visit(node){if(!complete||!node||p[0]>node.max[0]||p[1]<node.min[1]||p[1]>node.max[1]||p[2]<node.min[2]||p[2]>node.max[2])return;if(!node.items){visit(node.left);visit(node.right);return;}for(const item of node.items){if(++tests>maxTests){complete=false;return;}const [a,b,c]=item.tri,den=(b[1]-a[1])*(c[2]-a[2])-(c[1]-a[1])*(b[2]-a[2]);if(Math.abs(den)<1e-12)continue;const u=((p[1]-a[1])*(c[2]-a[2])-(p[2]-a[2])*(c[1]-a[1]))/den,v=((b[1]-a[1])*(p[2]-a[2])-(b[2]-a[2])*(p[1]-a[1]))/den;if(u>=-E&&v>=-E&&u+v<=1+E){const x=a[0]+u*(b[0]-a[0])+v*(c[0]-a[0]);if(x>p[0]+E&&!hits.some(h=>Math.abs(h-x)<E))hits.push(x);}}}visit(model);return hits.length%2===1;}
function cells(tip,r,fn){const i0=Math.max(0,Math.floor((tip[0]-r-min[0])/dx)),i1=Math.min(nx-1,Math.floor((tip[0]+r-min[0])/dx)),j0=Math.max(0,Math.floor((tip[1]-r-min[1])/dy)),j1=Math.min(ny-1,Math.floor((tip[1]+r-min[1])/dy));for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){if(++tests>maxTests){complete=false;return;}if(fn(i,j,Math.hypot(min[0]+(i+.5)*dx-tip[0],min[1]+(j+.5)*dy-tip[1]))===true)return;}}
function remove(tip,part){if(tip[2]>=max[2])return;const R=part.r0;cells(tip,R,(i,j,distance)=>{const rho=distance+half;if(rho>=R-E)return;let z=0;if(part.shape==='ball')z=R-Math.sqrt(Math.max(0,R*R-rho*rho));else if(part.shape==='torus'){const r=part.radius,zr=Math.max(0,rho-(R-r));z=r-Math.sqrt(Math.max(0,r*r-zr*zr));}else if(['cone','drill'].includes(part.shape))z=Math.max(0,(rho-(part.tip||0))/Math.tan(part.angle*Math.PI/(part.halfAngle?180:360)));const k=j*nx+i,target=tip[2]+z;if(levels[k]<=tip[2]+part.z1+E)levels[k]=Math.max(min[2],Math.min(levels[k],target));});}
outer:for(let index=0;index<path.moves.length;index++){const move=path.moves[index];if(!point(move.to)||!['feed','rapid'].includes(move.motion))throw Error('Invalid collision movement');const assembly=assemblyFor(move),length=Math.hypot(...move.to.map((v,i)=>v-from[i])),count=Math.max(1,Math.ceil(length/step)),margin=Math.hypot(move.to[0]-from[0],move.to[1]-from[1])/count/2,
 vertical=Math.abs(move.to[2]-from[2])/count/2;
if(fixtures.length){
 const contacts=[];
 for(const fixture of fixtures){
  const first=new Map();
  for(const part of assembly.slices){
   if(++tests>maxTests){complete=false;break outer;}
   const f=fixtureEntry(from,move.to,part,fixture);
   if(f<(first.get(part.kind)?.f??Infinity))first.set(part.kind,{f,part,fixture});
  }
  contacts.push(...first.values());
 }
 for(const hit of contacts.sort((a,b)=>a.f-b.f)){
  fraction=hit.f;
  add(index,from.map((v,k)=>v+(move.to[k]-v)*fraction),hit.part,'fixture:'+hit.fixture.name);
  if(findings.length>=512){complete=false;break outer;}
 }
}
for(let sample=0;sample<=count;sample++){if(++samples>maxSamples||tests>maxTests){complete=false;break outer;}const f=sample/count,tip=from.map((v,k)=>v+(move.to[k]-v)*f);
fraction=f;
if(outside(tip))add(index,tip,{kind:'tip'},'travel');
for(const part of assembly.slices){
 if(!complete)break outer;
 const z0=tip[2]+part.z0-vertical+E,z1=tip[2]+part.z1+vertical-E,r=Math.max(part.r0,part.r1)+margin,box={min:[tip[0]-r,tip[1]-r,z0],max:[tip[0]+r,tip[1]+r,z1]};
if(model&&overlap(model,box)&&(meshHits(model,box,tip,z0,z1,r)||insideModel([tip[0],tip[1],(z0+z1)/2])) )add(index,tip,part,'model');
if((part.kind!=='cutting'||move.motion==='rapid')&&z0<max[2]&&z1>min[2]){
 const clearRetraction=part.kind==='cutting'&&move.motion==='rapid'&&index>0&&path.moves[index-1].motion==='feed'&&(path.moves[index-1].sim_tool_number??path.tool_number)===(move.sim_tool_number??path.tool_number)&&Math.abs(move.to[0]-from[0])<E&&Math.abs(move.to[1]-from[1])<E&&move.to[2]>=from[2]&&from[2]+assembly.parts[0].z1>=max[2]-E;let hit=false;if(!clearRetraction&&!recorded.has([index,part.kind,'remaining-stock'].join(':')))cells(tip,r+half,(i,j,distance)=>{if(distance<r+half&&levels[j*nx+i]>Math.max(min[2],z0)+E&&z1>min[2]+E){hit=true;return true;}});if(hit)add(index,tip,part,'remaining-stock');}if(findings.length>=512){complete=false;break outer;}}if(move.motion==='feed')remove(tip,assembly.parts[0]);}from=move.to;}
if(fixtures.length)findings.sort((a,b)=>a.move-b.move||a.fraction-b.fraction);
if(!complete)warnings.push('Bounded check stopped: sample/query/finding budget reached');return {version:1,status:findings.length?'potential-collision':complete?'no-hit':'incomplete',complete,findings,warnings,scope,samples,tests,step,stockResolution:[dx,dy],conservative:true,certified:false};}

function turningCheck(input,options={}){
 limits(options);
 const sim=root.CPFTurningSimulation||(typeof require==='function'?require('./turning-simulation.js'):null);
 const path=input.path;
 if(path?.operation!=='turning'||!path.turning_source||!point(path.start)||!Array.isArray(path.moves)||!path.moves.length||path.moves.length>500000)throw Error('Turning display path required');
 const state=sim.create(path,{resolution:options.resolution??360}),tools=input.tools||(input.tool?[input.tool]:[]),geometry=new Map();
 const fixtures=boxesFor(input.fixtures),scope=['nominal turning assembly','axisymmetric remaining stock'],findings=[],warnings=['Turning stock only, no target model'],step=options.step??.5,max=options.maxSamples??200000;
 if(fixtures.length)scope.push('fixture boxes');else warnings.push('Fixtures not provided: fixture check not performed');
 if(!Number.isFinite(step)||step<.05||step>5)throw Error('Invalid turning collision step');
 const outside=travel(input,scope,warnings);function parts(m){
  const id=m.sim_tool_number??path.tool_number,strategy=m.sim_turn_strategy??path.turning_source.strategy,key=[id,strategy,m.sim_insert_width].join('/');
  if(geometry.has(key))return geometry.get(key);
  const t=tools.find(t=>t.id===id);
  if(!t||t.category!=='turn')throw Error('Turning collision tool missing T'+id);
  const p=geo.turnView(t,strategy,m.sim_insert_width);
  try{geo.turning(t)}catch{warnings.push('Nominal turning dimensions T'+id)}
  // Same local axes as the renderer. The axial and cross-section bounds
  // include the full transverse thickness of the plate and boring bar.
  const shapes=[['cutting',p.plate,0,p.th],['head',p.head,p.th,p.H],['shank',p.shaft,p.roundShank?0:.2,p.roundShank?p.w:p.H]];
  const result=shapes.map(([kind,poly,z0,z1])=>{
   const points=poly.map(([x,y])=>p.bar?[y,-x]:[x,y]);
   const min=[0,1].map(k=>Math.min(...points.map(v=>v[k]))),max=[0,1].map(k=>Math.max(...points.map(v=>v[k])));
   min.push(Math.min(z0,z1));max.push(Math.max(z0,z1));
   if(!point(min)||!point(max))throw Error('Invalid turning geometry');
   return {kind,min,max};
  });
  geometry.set(key,result);return result;
 }
 let from=path.start,samples=0,tests=0,complete=true;
 outer:for(let i=0;i<path.moves.length;i++){
  const m=path.moves[i];
  if(!point(m.to)||!['feed','rapid'].includes(m.motion))throw Error('Invalid collision movement');
  const g=parts(m),delta=m.to.map((v,k)=>v-from[k]),n=Math.max(1,Math.ceil(Math.hypot(...delta)/step)),pad=delta.map(v=>Math.abs(v)/n/2),seen=new Set();
  for(let j=0;j<=n;j++){
   if(++samples>max){complete=false;break outer}
   const fraction=j/n,tip=from.map((v,k)=>v+delta[k]*fraction);
   if(outside(tip)&&!seen.has('travel')){
    seen.add('travel');findings.push({move:i+1,fraction,motion:m.motion,tool:m.sim_tool_number??path.tool_number,part:'tip',against:'travel',position:tip.slice(),operationId:m.sim_operation??input.operationId??null});
   }
   state.seek(i+fraction);
   for(const b of g){
    const box={min:b.min.map((v,k)=>v+tip[k]-pad[k]),max:b.max.map((v,k)=>v+tip[k]+pad[k])};
    function hit(against){
     const key=b.kind+'/'+against;if(seen.has(key))return;seen.add(key);
     findings.push({move:i+1,fraction,motion:m.motion,tool:m.sim_tool_number??path.tool_number,part:b.kind,against,position:tip.slice(),operationId:m.sim_operation??input.operationId??null});
    }
    for(const f of fixtures)if(overlap(f,box))hit('fixture:'+f.name);
    if(findings.length>=512){complete=false;break outer}
    if(b.kind==='cutting'&&m.motion==='feed')continue;
    const low=Math.hypot(...[1,2].map(k=>Math.max(0,box.min[k],-box.max[k]))),high=Math.hypot(...[1,2].map(k=>Math.max(Math.abs(box.min[k]),Math.abs(box.max[k]))));
    const last=Math.min(state.n-1,Math.floor((box.max[0]-state.min[0])/state.dz));
    for(let k=Math.max(0,Math.floor((box.min[0]-state.min[0])/state.dz));k<=last;k++){
     if(++tests>(options.maxTests??60000000)){complete=false;break outer}
     if(state.outer[k]>state.inner[k]+E&&high>state.inner[k]+E&&low<state.outer[k]-E){hit('turning-stock');break}
    }
   }
  }
  from=m.to;
 }
 if(!complete)warnings.push('Bounded check stopped');
 return {version:1,status:findings.length?'potential-collision':complete?'no-hit':'incomplete',complete,findings,warnings,scope,samples,tests,step,conservative:true,certified:false};
}
const api={check,turningCheck,tree,triangleHit};root.CPFAssemblyCollision=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(globalThis);
