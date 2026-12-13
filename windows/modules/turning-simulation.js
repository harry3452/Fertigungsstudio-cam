/* Axisymmetric turning display and removal; X diameter is converted to radius once. */
(function(root){'use strict';
const turn=root.CPFTurningStrategies||(typeof require==='function'?require('./turning-strategies.js'):null);
function display(source,tool={},params={}){turn.validate(source);const R=source.stock.diameter/2,L=source.stock.length,safe=source.clearance,map=p=>[p[1],p[0]/2,0];return {format:'cpf-turning-simulation-v1',operation:'turning',units:'mm',preview_only:true,turning_source:source,stock:{min:[-L,-R,-R],max:[0,R,R]},start:map(source.start),moves:source.moves.map(m=>({...m,to:map(m.to),sim_cutting_feed:m.feed,sim_plunge_feed:m.feed,sim_rapid_feed:1800,sim_tool_number:source.toolId,sim_turn_strategy:source.strategy,...(source.strategy==='turn-thread'?{threadPitch:source.meta.pitch,threadSign:source.meta.threadHand==='left'?-1:1}:{}),sim_insert_width:Math.max(.01,Number(params.insertWidth)||2)})),clearance_z:R+safe,bottom_z:-R,tool_number:source.toolId,tool_diameter:Math.max(.1,Number(tool.shankSize)||Number(tool.shaftDiameter)||12),cutting_length:1,cutting_feed:source.meta.feedPerRevolution*source.meta.rpm,plunge_feed:source.meta.feedPerRevolution*source.meta.rpm,rapid_feed:1800,turning_params:{axis:params.axis,centerA:params.centerA,centerB:params.centerB,insertWidth:Math.max(.01,Number(params.insertWidth)||2)},strategy_lab:{id:source.strategy,label:source.label}};}
function create(path,{resolution=360}={}){const d=turn.validate(path.turning_source),R=d.stock.diameter/2,L=d.stock.length,n=Math.max(32,Math.min(720,Math.round(Number(resolution)||360))),dz=L/n,outer=new Float64Array(n),inner=new Float64Array(n);let position=0,partial=null;const threaded=path.moves.some(m=>m.sim_turn_strategy==='turn-thread')||d.strategy==='turn-thread';
// Each synchronized pass deepens a single-start V groove. Store only
// the deepest cut per axial sample so repeated passes do not add volume.
const roots=new Float64Array(n),leads=new Float64Array(n);
function threadRadius(i,r,z,a){
 const lead=leads[i];if(!lead)return r;
 const phase=z/lead-a/(2*Math.PI);
 const flank=Math.abs(phase-Math.round(phase))*Math.abs(lead)*Math.sqrt(3);
 return Math.max(Math.min(inner[i],r),Math.min(r,roots[i]+flank));
}
const reset=()=>{roots.fill(R);leads.fill(0);outer.fill(R);inner.fill((d.stock.bore||0)/2);position=0;partial=null;};reset();
function cut(a,b,move){const strategy=move.sim_turn_strategy||d.strategy;if(strategy==='turn-thread'){
 if(move.event!=='spindle-synchronous-thread'||Math.abs(a[0]-b[0])<1e-10)return;
 const pitch=Number(move.threadPitch??d.meta.pitch);
 if(!(pitch>0&&Number.isFinite(pitch)))throw Error('Gewindesteigung prüfen.');
 for(let k=Math.max(0,Math.floor((L+b[0])/dz));k<n;k++){
  const z=-L+(k+.5)*dz;if(z>a[0])break;
  if(z>=b[0]&&b[1]<roots[k]){roots[k]=b[1];leads[k]=pitch*(move.threadSign||1);}
 }
 return;
}const groove=['turn-groove','turn-part'].includes(strategy),half=groove?(move.sim_insert_width||path.turning_params.insertWidth)/2:0,zlo=Math.min(a[0],b[0])-half,zhi=strategy==='turn-face'?0:Math.max(a[0],b[0])+half;if(zlo>0||zhi<-L)return;let lo=Math.max(0,Math.floor((zlo+L)/dz)),hi=Math.min(n-1,Math.floor((zhi+L)/dz));for(let k=lo;k<=hi;k++){const left=-L+k*dz,right=left+dz;let r;if(Math.abs(b[0]-a[0])<1e-10)r=Math.min(a[1],b[1]);else{const zs=[Math.max(left,zlo),Math.min(right,zhi)],rs=zs.map(z=>{const f=Math.max(0,Math.min(1,(z-a[0])/(b[0]-a[0])));return a[1]+(b[1]-a[1])*f;});r=strategy==='turn-bore'?Math.max(...rs):Math.min(...rs);}r=Math.max(0,Math.min(R,r));if(strategy==='turn-bore')inner[k]=Math.max(inner[k],r);else outer[k]=Math.min(outer[k],r);}}
function seek(target){target=Math.max(0,Math.min(path.moves.length,Number(target)||0));if(target<position)reset();else if(position%1&&partial){outer.set(partial.outer);inner.set(partial.inner);roots.set(partial.roots);leads.set(partial.leads);position=Math.floor(position);partial=null;}for(let i=Math.floor(position);i<Math.ceil(target);i++){const m=path.moves[i],a=i?path.moves[i-1].to:path.start,f=Math.min(1,target-i),b=a.map((v,k)=>v+(m.to[k]-v)*f);if(f<1)partial={outer:outer.slice(),inner:inner.slice(),roots:roots.slice(),leads:leads.slice()};if(m.motion==='feed')cut(a,b,m);}position=target;let remaining=0;for(let i=0;i<n;i++){
 let area=outer[i]**2;
 if(leads[i]&&roots[i]<outer[i]){
  // Integrate squared radius over one triangular thread period.
  const a=roots[i],h=Math.abs(leads[i])*Math.sqrt(3)/2;
  const integral=r=>{const t=Math.min(h,Math.max(0,r-a));return ((a+t)**3-a**3)/3+(h-t)*r*r;};
  area=(integral(outer[i])-integral(Math.min(outer[i],inner[i])))/h+Math.min(outer[i],inner[i])**2;
 }
 remaining+=Math.PI*Math.max(0,area-inner[i]**2)*dz;
}const initial=Math.PI*(R**2-((d.stock.bore||0)/2)**2)*L;let removed=Math.max(0,Math.min(initial,initial-remaining));if(removed<initial*1e-12)removed=0;remaining=initial-removed;return {progress:path.moves.length?position/path.moves.length:0,remainingMm3:remaining,removedMm3:removed,removedPercent:initial?removed/initial*100:0,cellSizeX:dz,cellSizeY:0,threaded};}
return {turning:true,path,n,outer,inner,roots,leads,threadRadius,dz,min:[-L,-R,-R],max:[0,R,R],bottom:-R,top:R,seek,position:()=>position};}
function mesh(sim,detail=true,edges=null){const {n,outer,inner,dz,min}=sim,segments=detail?144:72,out=[],push=(p,N)=>out.push(...p,...N),tri=(a,b,c,na,nb=na,nc=na)=>{push(a,na);push(b,nb);push(c,nc);},ring=(z,r,a)=>[z,r*Math.cos(a),r*Math.sin(a)];
// Match the tessellation of the stock. Only boundaries between surfaces get outlines.
const drawn=new Set();
function rim(z,i,r,external){
 if(!edges||r<=1e-8)return;
 const key=z.toFixed(7)+'/'+r.toFixed(7)+'/'+(external?sim.leads[i]:0);
 if(drawn.has(key))return;
 drawn.add(key);
 const point=t=>ring(z,external?sim.threadRadius(i,r,z,t):r,t);
 let a=point(0);
 for(let j=1;j<=segments;j++){const b=point(j*2*Math.PI/segments);edges.push(...a,...b);a=b;}
}
function boundary(z,i,j){
 const end=j==null;
 if(end||Math.abs(outer[i]-outer[j])>1e-7||sim.leads[i]!==sim.leads[j]){
  rim(z,i,outer[i],true);if(!end)rim(z,j,outer[j],true);
 }
 if(end||Math.abs(inner[i]-inner[j])>1e-7){
  rim(z,i,inner[i],false);if(!end)rim(z,j,inner[j],false);
 }
}
function wall(z,a,b,sign){if(Math.abs(a-b)<1e-10)return;const N=[sign,0,0];for(let j=0;j<segments;j++){const u=j*2*Math.PI/segments,v=(j+1)*2*Math.PI/segments,A=ring(z,a,u),B=ring(z,a,v),C=ring(z,b,v),D=ring(z,b,u);tri(A,B,C,N);tri(A,C,D,N);}}
// Join consecutive samples along a linear taper. A single jump stays a shoulder.
function cap(z,i,j,sign){
 if(edges)boundary(z,i,j);
 const a=outer[i],b=j===null?inner[i]:outer[j];
 if(!sim.leads[i]&&(j===null||!sim.leads[j]))return wall(z,a,b,sign);
 const point=(k,r,t)=>ring(z,k===null?r:sim.threadRadius(k,r,z,t),t);
 for(let m=0;m<segments;m++){
  const t=m*2*Math.PI/segments,u=(m+1)*2*Math.PI/segments;
  const A=point(i,a,t),B=point(i,a,u),C=point(j,b,u),D=point(j,b,t);
  const N=[j===null?sign:Math.hypot(A[1],A[2])>Math.hypot(D[1],D[2])?1:-1,0,0];
  tri(A,B,C,N);tri(A,C,D,N);
 }
}
function threadSkin(k,end,z,Z,r,R){
 const pitch=Math.abs(sim.leads[k]);
 const steps=Math.max(1,Math.min(Math.ceil((Z-z)*12/pitch),Math.ceil((end-k)*1.5)));
 const sides=segments;
 const surface=(x,a)=>ring(x,sim.threadRadius(k,r+(R-r)*(x-z)/(Z-z),x,a),a);
 function facet(A,B,C){
  const u=B.map((v,i)=>v-A[i]),v=C.map((v,i)=>v-A[i]);
  const N=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
  const scale=(N[1]*A[1]+N[2]*A[2]<0?-1:1)/(Math.hypot(...N)||1);
  tri(A,B,C,N.map(x=>x*scale));
 }
 for(let i=0;i<steps;i++){
  const x=z+(Z-z)*i/steps,X=z+(Z-z)*(i+1)/steps;
  let A=surface(x,0),D=surface(X,0);
  for(let j=1;j<=sides;j++){
   const a=j*2*Math.PI/sides,B=surface(x,a),C=surface(X,a);
   facet(A,B,C);facet(A,C,D);A=B;D=C;
  }
 }
}
function skin(z,Z,r,R,sign){
 if(Math.max(r,R)<=1e-9)return;
 const slope=(R-r)/(Z-z),scale=sign/Math.hypot(1,slope);
 for(let j=0;j<segments;j++){
  const a=j*2*Math.PI/segments,b=(j+1)*2*Math.PI/segments;
  const A=ring(z,r,a),B=ring(z,r,b),C=ring(Z,R,b),D=ring(Z,R,a);
  const N=[-slope*scale,scale*Math.cos(a),scale*Math.sin(a)];
  const M=[N[0],scale*Math.cos(b),scale*Math.sin(b)];
  tri(A,B,C,N,M,M);tri(A,C,D,N,M,N);
 }
}
for(let k=0;k<n;){
 const ro=outer[k],ri=Math.min(ro,inner[k]),z=min[0]+k*dz;
 let end=k+1;
 const dr=outer[end]-ro,di=inner[end]-inner[k];
 if(ro>ri+1e-9){
  while(end<n&&sim.leads[end]===sim.leads[k]&&sim.roots[end]===sim.roots[k]&&outer[end]>inner[end]+1e-9&&
    Math.abs(outer[end]-ro-dr*(end-k))<1e-8&&
    Math.abs(inner[end]-ri-di*(end-k))<1e-8)end++;
  if(end===k+2&&(Math.abs(dr)>1e-9||Math.abs(di)>1e-9))end=k+1;
  const Z=min[0]+end*dz;
  if(edges&&end>k+1){
   if(Math.abs(dr)>1e-8){rim(z,k,ro,true);rim(Z,end-1,outer[end-1],true);}
   if(Math.abs(di)>1e-8){rim(z,k,ri,false);rim(Z,end-1,inner[end-1],false);}
  }
  if(sim.leads[k]&&sim.roots[k]<ro)threadSkin(k,end,z,Z,ro,outer[end-1]);else skin(z,Z,ro,outer[end-1],1);skin(z,Z,ri,inner[end-1],-1);
  if(!k||outer[k-1]<=inner[k-1])cap(z,k,null,-1);
  else{
   cap(z,k-1,k,outer[k-1]>ro?1:-1);
   wall(z,Math.min(inner[k-1],ri),Math.max(inner[k-1],ri),inner[k-1]>ri?-1:1);
  }
  if(end===n)cap(Z,end-1,null,1);
 }else if(k>0&&outer[k-1]>inner[k-1])cap(z,k-1,null,1);
 k=end;
}
return new Float32Array(out);}
function toolMesh(path,position,tools=[]){
 const i=Math.min(path.moves.length-1,Math.floor(position)),m=path.moves[i],a=i?path.moves[i-1].to:path.start,f=Math.min(1,position-i),tip=a.map((v,k)=>v+(m.to[k]-v)*f);
 const tool=tools.find(t=>t.id===(m.sim_tool_number??path.tool_number))||{},geometry=root.CPFAssemblyGeometry||(typeof require==='function'?require('./assembly-geometry.js'):null);
 const profile=geometry.turnView(tool,m.sim_turn_strategy||path.strategy_lab?.id,m.sim_insert_width??path.turning_params?.insertWidth);
 const base={tip,length:profile.L,holderLength:0,cutLength:0,diameter:profile.w,shaft:profile.w,...geometry.viewMesh(profile,tip)};
 try{return {...base,geometry:geometry.turning(tool),geometryKnown:true};}catch(error){return {...base,geometryKnown:false,geometryWarning:error.message};}
}
function drawTurnTool(ctx,tool,map,mode,holder){
 const faces=[];
 for(const [data,gold,show] of [[tool.holderVertices,false,mode==='full'&&holder],[tool.cuttingVertices,true,mode!=='off']]){
  if(!show)continue;
  for(let i=0;i<data.length;i+=18){
   const points=[0,6,12].map(k=>map(Array.from(data.slice(i+k,i+k+3)))),light=Math.max(0,data[i+5]*.8-data[i+3]*.28-data[i+4]*.32);
   const v=Math.round(light*70),color=gold?'rgb('+(197+v)+','+(151+v)+','+(14+v*.45)+')':'rgb('+(68+v)+','+(76+v)+','+(82+v)+')';
   faces.push({points,color,depth:points.reduce((sum,p)=>sum+p.depth,0)});
  }
 }
 faces.sort((a,b)=>a.depth-b.depth);
 for(const face of faces){
  ctx.beginPath();face.points.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.closePath();ctx.fillStyle=ctx.strokeStyle=face.color;ctx.lineWidth=.6;ctx.fill();ctx.stroke();
 }
 const v=tool.profile,at=tool.tip;
 const front=map([at[0],at[1],1]).depth-map(at).depth;
 if(Math.abs(front)<1e-6)return;
 function outline(P,z,color){
  ctx.beginPath();P.forEach(([u,d],i)=>{const p=map([at[0]+(v.bar?d:u),at[1]+(v.bar?-u:d),at[2]+z]);if(i)ctx.lineTo(p.x,p.y);else ctx.moveTo(p.x,p.y);});ctx.closePath();if(P===v.plate||(!v.roundShank&&Math.hypot(map([at[0],at[1],1]).x-map(at).x,map([at[0],at[1],1]).y-map(at).y)<.001)){ctx.fillStyle=P===v.plate?'#ffda47':'#85939c';ctx.fill();}ctx.strokeStyle=color;ctx.lineWidth=1.2;ctx.stroke();
 }
 if(mode==='full'&&holder)outline([...v.head.slice(0,-1),v.shaft[1],v.shaft[2],v.shaft[3],v.shaft[0],v.head.at(-1)],-v.th,'#293948');
 if(mode!=='off'&&front>0)outline(v.plate,0,'#614a13');
}
// Canvas fallback: test line samples against nearby projected triangles, including the tool.
function paintOutlines(ctx,lines,project,faces){
 if(!lines.length)return;
 let entries=0;
 const tile=32,bins=new Map(),W=ctx.canvas.width,H=ctx.canvas.height,cols=1+Math.ceil(W/tile);
 for(const {points:[a,b,c]} of faces){
  const u=b.x-a.x,v=b.y-a.y,s=c.x-a.x,t=c.y-a.y,det=u*t-v*s;
  if(Math.abs(det)<1e-8)continue;
  const x0=Math.max(0,Math.floor(Math.min(a.x,b.x,c.x)/tile)),x1=Math.floor(Math.min(W,Math.max(a.x,b.x,c.x))/tile);
  const y0=Math.max(0,Math.floor(Math.min(a.y,b.y,c.y)/tile)),y1=Math.floor(Math.min(H,Math.max(a.y,b.y,c.y))/tile);
  if(x0>x1||y0>y1)continue;
  entries+=(x1-x0+1)*(y1-y0+1);if(entries>600000)return;
  const tri={a,u,v,s,t,det,d:b.depth-a.depth,e:c.depth-a.depth};
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const k=y*cols+x;if(!bins.has(k))bins.set(k,[]);bins.get(k).push(tri);}
 }
 function seen(x,y,z){
  if(x<0||x>W||y<0||y>H)return false;
  const bin=bins.get(Math.floor(y/tile)*cols+Math.floor(x/tile));
  if(bin)for(const {a,u,v,s,t,det,d,e} of bin){
   const dx=x-a.x,dy=y-a.y,i=(dx*t-dy*s)/det,j=(dy*u-dx*v)/det;
   if(i>=0&&j>=0&&i+j<=1&&a.depth+i*d+j*e>z+.002)return false;
  }
  return true;
 }
 ctx.save();ctx.strokeStyle='#203c4a';ctx.lineWidth=1.1;ctx.beginPath();
 for(let i=0;i<lines.length;i+=6){
  const a=project(lines.slice(i,i+3)),b=project(lines.slice(i+3,i+6)),n=Math.min(512,Math.max(1,Math.ceil(Math.hypot(a.x-b.x,a.y-b.y)/3)));
  for(let j=0;j<n;j++){
   const k=(j+.5)/n,dx=b.x-a.x,dy=b.y-a.y;
   if(seen(a.x+dx*k,a.y+dy*k,a.depth+(b.depth-a.depth)*k)){
    ctx.moveTo(a.x+dx*j/n,a.y+dy*j/n);ctx.lineTo(a.x+dx*(j+1)/n,a.y+dy*(j+1)/n);
   }
  }
 }
 ctx.stroke();ctx.restore();
}
function fallback(ctx,sim,view,tool,showTool,showHolder,showEdges=false,source=null){
 const lines=[],faces=[];
 for(const [data,color]of [[mesh(sim,true,showEdges?lines:null),null],...(showTool?[[tool.cuttingVertices,'#d7bb54']]:[]),...(showHolder?[[tool.holderVertices,'#647c8d']]:[])])for(let i=0;i<data.length;i+=18){const points=[0,6,12].map(k=>view.project(Array.from(data.slice(i+k,i+k+3)))),light=Math.abs(data[i+4]*.4+data[i+5]*.8),shade=Math.round(115+60*light);faces.push({points,depth:points.reduce((s,p)=>s+p.depth,0),color:color||'rgb('+shade+','+(shade+15)+','+(shade+24)+')'});}faces.sort((a,b)=>a.depth-b.depth);for(const face of faces){ctx.beginPath();face.points.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.closePath();ctx.fillStyle=face.color;ctx.fill();ctx.strokeStyle=face.color;ctx.lineWidth=.6;ctx.stroke();}
 const exposed=showEdges&&source?root.CPFMaterialEdges.visible(sim,source):{lines:[],truncated:false};
 if(showEdges)paintOutlines(ctx,lines.concat(exposed.lines),view.project,faces);
 return {materialSegments:lines.length/6,exposedModelSegments:exposed.lines.length/6,truncated:exposed.truncated};
}
const api={display,create,mesh,toolMesh,fallback};root.CPFTurningSimulation=api;if(typeof module==='object'&&module.exports)module.exports=api;
if(!root.document)return;
const studio=root.FertigungsstudioStudio,$=id=>document.getElementById(id);let active=null,drawModel=null;
const style=document.createElement('style');style.textContent='#studioScene[data-cpf-turning-simulation] #studioSolidMesh{display:none!important}';document.head.appendChild(style);
const showTurning=value=>{const scene=$('studioScene');if(value)scene.setAttribute('data-cpf-turning-simulation','');else scene.removeAttribute('data-cpf-turning-simulation');const legend=document.querySelector('.legend')?.firstElementChild?.lastChild;if(legend)legend.textContent=root.FertigungsstudioI18n?.translate(value?'Berechnete Bahn':'Beispielbahn')||(value?'Berechnete Bahn':'Beispielbahn');};
const baseGet=root.FertigungsstudioToolpath.get,baseClear=root.FertigungsstudioToolpath.clear;
root.FertigungsstudioToolpath.get=()=>active?.path||baseGet();
function close(){if(!active)return;active=null;drawModel=null;showTurning(false);root.FertigungsstudioPlayback.stop();root.FertigungsstudioPathView.onPathCleared();}
root.FertigungsstudioToolpath.clear=()=>{close();baseClear();};
// Keep space below the free end for the insert. Orient the view in spindle
// coordinates so the same starting pose works for X, Y and Z model axes.
let framed=null;
api.frameSetup=function(project,axisName){
 framed=null;
 const axis=['x','y','z'].indexOf(axisName);
 if(axis<0)return false;
 const axes=[axis,...[0,1,2].filter(i=>i!==axis)],s=project.stock,dims=[s.x,s.y,s.z];
 return frameStock(project,axes,Math.max(dims[axes[1]],dims[axes[2]]),dims[axis],$('scene'),true,true);
};
api.frameTurning=function(force=false,stage=null){
 if(!active)return false;
 const {path,project}=active,axes=root.FertigungsstudioMaterialCamera.order(path);
 return frameStock(project,axes,2*path.stock.max[1],-path.stock.min[0],stage||$('scene'),force,false);
};
function frameStock(project,axes,D,L,canvas,force,setup){
 const cam=root.FertigungsstudioMaterialCamera,axis=axes[0],model=project.stlInfo;
 if(!force&&framed?.project===project&&framed.model===model&&framed.axis===axis)return true;
 if(!canvas.clientWidth||!canvas.clientHeight)return false;
 const angle=setup?0:17*Math.PI/180,c=Math.cos(angle),s=Math.sin(angle),a=.48,b=Math.sqrt(1-a*a);
 const u=Math.cos(.40),v=Math.sin(.40);
 const axial=[b*c,b*s,a],normal=[-s,c,0],side=[-a*c,-a*s,b];
 const basis=[];
 basis[axis]=axial;
 basis[axes[1]]=normal.map((n,i)=>(n*u+side[i]*v)*cam.radialSign(axes));
 basis[axes[2]]=normal.map((n,i)=>(side[i]*u-n*v)*cam.insertSign(axes));
 const extent=Math.max(D,L,1);
 const height=(L*Math.abs(axial[1])+D*Math.hypot(axial[0],a))/extent;
 const width=(L*axial[0]+D*Math.hypot(axial[1],a))/extent;
 const w=canvas.clientWidth,h=canvas.clientHeight,k=100*Math.min(w/170,h/145);
 root.FertigungsstudioNavigation.frameTurning(basis,Math.min(.9,.56*h/(height*k),.81*w/(width*k)),canvas);
 framed={project,model,axis};
 return true;
};
api.open=function(op){const saved=op?.turningPreview,tool=studio.project().tools.find(t=>t.id===saved?.path.toolId);if(!saved||!tool)throw Error('Drehbahn zuerst berechnen.');const path=display(saved.path,tool,op.strategy.params);close();baseClear();active={path,opId:op.id,project:studio.project()};drawModel=create(path,{resolution:100});showTurning(true);root.FertigungsstudioPathView.onPathLoaded(path);root.FertigungsstudioPlayback.onPathLoaded();studio.enterSimulation();$('opTitle').textContent=op.name+' · berechnete Bahn';$('studioSimulationScope').textContent=op.name;studio.closeDialog();api.frameTurning();return true;};api.close=close;api.active=()=>active;const simAPI=root.FertigungsstudioOperationSimulation,previousCurrent=simAPI.isCurrent;simAPI.isCurrent=function(id){const op=studio.project().operations.find(o=>o.id===id);return op?.kind==='turning'?root.CPFStrategyLabUI.isTurningCurrent(op):previousCurrent.call(this,id);};
api.openSetup=function(){const ops=studio.project().operations;if(!ops.length||ops.some(o=>o.kind!=='turning'))throw Error('Dreh- und Fräsbearbeitungen getrennt simulieren.');const paths=ops.map(op=>{if(!root.CPFStrategyLabUI.isTurningCurrent(op))throw Error('Drehbahn zuerst berechnen.');return display(op.turningPreview.path,studio.project().tools.find(t=>t.id===op.turningPreview.path.toolId),op.strategy.params);});const first=paths[0],stock=first.turning_source.stock;
for(let i=1;i<paths.length;i++){
 const other=paths[i].turning_source.stock,key=turn.stockDifference(stock,other);
 if(!key)continue;
 const en=root.FertigungsstudioI18n?.getLanguage?.()==='en',label={diameter:en?'Stock Ø':'Rohteil-Ø',length:en?'Stock length':'Rohteillänge',bore:en?'Initial bore Ø':'Vorbohrung Ø'}[key];
 const item=(index,s)=>'#'+(index+1)+' '+ops[index].name+' ('+Number((s[key]??0).toFixed(6))+' mm)';
 throw Error(label+' · '+item(0,stock)+' / '+item(i,other)+(en?'. Check Geometry and recalculate.':'. Unter Geometrie prüfen und neu berechnen.'));
}
const framePath=paths.find(p=>p.turning_params?.axis&&p.turning_source.profile)||first;
const {axis,centerA,centerB}=framePath.turning_params;
const combined={...first,turning_params:{...first.turning_params,axis,centerA,centerB},moves:[]};let here=first.start;for(let i=0;i<paths.length;i++){const p=paths[i],op=ops[i];if(i){const safe=Math.max(here[0],p.start[0]);for(const to of [[safe,here[1],0],[safe,p.start[1],0],p.start]){if(to.some((v,k)=>v!==here[k]))combined.moves.push({to:to.slice(),motion:'rapid',sim_rapid_feed:1800,sim_operation:op.id,sim_tool_number:p.tool_number});here=to;}}combined.moves.push(...p.moves.map(m=>({...m,sim_operation:op.id})));here=p.moves.at(-1).to;}if(combined.moves.length>100000)throw Error('Zu viele Drehbewegungen.');close();baseClear();active={path:combined,opId:null,project:studio.project()};drawModel=create(combined,{resolution:100});showTurning(true);root.FertigungsstudioPathView.onPathLoaded(combined);root.FertigungsstudioPlayback.onPathLoaded();studio.enterSimulation();studio.closeDialog();api.frameTurning();$('opTitle').textContent='Drehen · Gesamtes Setup';$('studioSimulationScope').textContent='Setup · '+ops.map(o=>o.name).join(' → ');return true;};
const leaveSimulation=studio.leaveSimulation;studio.leaveSimulation=function(){close();return leaveSimulation.apply(this,arguments);};$('studioReturnEdit').addEventListener('click',close,true);
const baseLoad=root.loadCore;root.loadCore=function(d){close();return baseLoad(d);};
const baseDraw=root.draw;root.draw=function(){if(!active)return baseDraw();if(studio.project()!==active.project||active.opId!=null&&!studio.project().operations.some(o=>o.id===active.opId)){root.FertigungsstudioToolpath.clear();return baseDraw();}const path=active.path,canvas=$('scene'),ctx=canvas.getContext('2d'),w=canvas.clientWidth,h=canvas.clientHeight,R=path.stock.max[1],L=-path.stock.min[0],scale=100/Math.max(L,2*R,1),axes=root.FertigungsstudioMaterialCamera.order(path),radialScale=scale*root.FertigungsstudioMaterialCamera.radialSign(axes),insertScale=scale*root.FertigungsstudioMaterialCamera.insertSign(axes),map=p=>{const v=[];v[axes[0]]=(p[0]+L/2)*scale;v[axes[1]]=p[1]*radialScale;v[axes[2]]=p[2]*insertScale;return root.FertigungsstudioNavigation.project(v);};ctx.clearRect(0,0,w,h);const rims=[],surface=mesh(drawModel,true,rims),faces=[];for(let i=0;i<surface.length;i+=18){const points=[0,6,12].map(k=>map(Array.from(surface.slice(i+k,i+k+3)))),light=Math.abs(surface[i+4]*.4+surface[i+5]*.8);faces.push({points,depth:points.reduce((s,p)=>s+p.depth,0),shade:Math.round(115+60*light)});}faces.sort((a,b)=>a.depth-b.depth);for(const face of faces){ctx.beginPath();face.points.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.closePath();ctx.fillStyle='rgb('+face.shade+','+(face.shade+15)+','+(face.shade+24)+')';ctx.fill();ctx.strokeStyle=ctx.fillStyle;ctx.lineWidth=.6;ctx.stroke();}if($('studioMaterialEdges')?.checked)paintOutlines(ctx,rims,map,faces);const pb=root.FertigungsstudioPlayback.getState();if($('paths').checked&&studio.currentOperation()?.visible!==false)root.FertigungsstudioPathRendering.render(ctx,path,map,{progress:pb.progress,viewKey:JSON.stringify([root.FertigungsstudioNavigation.state(),w,h,axes]),visibilityKey:JSON.stringify([studio.allowMove('rapid'),studio.allowMove('lead'),studio.allowMove('cut')]),visible:(_,category)=>studio.allowMove(category)});
const tool=toolMesh(path,pb.progress*path.moves.length,studio.project().tools),mode=studio.toolVisibility();drawTurnTool(ctx,tool,map,mode,studio.showHolder());const at=tool.tip;$('studioWcsReadout').textContent='X '+(at[1]*2).toFixed(3)+' · Z '+at[0].toFixed(3)+' mm';if($('axes').checked){const origin=map([0,0,0]);for(const [end,label,color]of [[[0,R*.8,0],'X','#ef8585'],[[Math.max(5,L*.2),0,0],'Z','#74b9ff']]){const p=map(end);ctx.beginPath();ctx.moveTo(origin.x,origin.y);ctx.lineTo(p.x,p.y);ctx.strokeStyle=color;ctx.lineWidth=2;ctx.stroke();ctx.fillStyle=color;ctx.fillText(label,p.x+4,p.y);}}};
})(globalThis);
