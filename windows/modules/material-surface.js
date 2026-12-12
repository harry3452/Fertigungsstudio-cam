/* Display-only contour reconstruction. The numerical removal heightfield is never changed. */
(function(root){'use strict';
function mesh(sim,featureEdges=null){
 if(sim.turning)return root.CPFTurningSimulation.mesh(sim);
 const {nx,ny,levels,dx,dy,min,max,bottom}=sim,out=[];
 const zAt=(i,j)=>levels[Math.max(0,Math.min(ny-1,j))*nx+Math.max(0,Math.min(nx-1,i))];
 const node=(i,j)=>{const a=Math.max(0,Math.min(nx-1,i-1)),b=Math.max(0,Math.min(ny-1,j-1));return {x:i===0?min[0]:i===nx+1?max[0]:min[0]+(i-.5)*dx,y:j===0?min[1]:j===ny+1?max[1]:min[1]+(j-.5)*dy,z:zAt(a,b),i:a,j:b};};
 // Smooth only lighting normals, without moving the sampled wall.
 const weights=[1,4,6,4,1];
 const gradient=p=>{
  if(p.gx!==undefined)return p;
  let gx=0,gy=0;
  for(let t=-2;t<=2;t++){
   const w=weights[t+2],x=p.i+t,y=p.j+t;
   gx+=w*(zAt(p.i+2,y)-zAt(p.i-2,y)+2*(zAt(p.i+1,y)-zAt(p.i-1,y)));
   gy+=w*(zAt(x,p.j+2)-zAt(x,p.j-2)+2*(zAt(x,p.j+1)-zAt(x,p.j-1)));
  }
  p.gx=gx/(128*dx);p.gy=gy/(128*dy);return p;
 };
 // Intersect a changing triangle edge with the swept tool rim. Compute
 // from the low side in both adjoining triangles so they share a vertex.
 function mid(aa,bb){
  const a=gradient(aa.z<bb.z?aa:bb),b=gradient(a===aa?bb:aa);
  const x=b.x-a.x,y=b.y-a.y,k=4*(a.j*nx+a.i),rim=sim.rim;
  let t=.5,onRim=false;
  if(rim&&rim[k+2]>0&&b.z>a.z+1e-6){
   const u=a.x-rim[k],v=a.y-rim[k+1],r=rim[k+2];
   const l=x*x+y*y,d=u*x+v*y,c=r*r-u*u-v*v;
   if(l>0&&c>=-1e-6&&l+2*d>c){
    onRim=true;t=Math.min(.9999,Math.max(.0001,(Math.sqrt(Math.max(0,d*d+l*c))-d)/l));
   }
  }
  const px=a.x+x*t,py=a.y+y*t;
  // Radial normals on cylindrical bores. For moving cutters, estimate
  // the tangent from the cutter radius and neighbouring heights.
  if(onRim){
   if(sim.finishMap?.[k]===255)return {x:px,y:py,gx:px-rim[k],gy:py-rim[k+1]};
   // Blend derivatives on both sides to avoid discontinuities between cells.
   const ax=a.gx+(b.gx-a.gx)*t,ay=a.gy+(b.gy-a.gy)*t;
   const length=Math.hypot(ax,ay),r=rim[k+2];
   if(length>0)return {x:px,y:py,gx:.45*ax/length+.55*(px-rim[k])/r,gy:.45*ay/length+.55*(py-rim[k+1])/r};
  }
  return {x:px,y:py,gx:a.gx+(b.gx-a.gx)*t,gy:a.gy+(b.gy-a.gy)*t};
 }
 function vertex(p,z,n){out.push(p.x,p.y,z,...n);}
 function top(poly,z){if(z<=bottom+1e-6)return;for(let k=1;k<poly.length-1;k++)for(const p of [poly[0],poly[k],poly[k+1]])vertex(p,z,[0,0,1]);for(let k=1;k<poly.length-1;k++)for(const p of [poly[0],poly[k+1],poly[k]])vertex(p,bottom,[0,0,-1]);}
 function isTipStep(a,b,low,high){
  if(!sim.finishMap||low<=bottom||high>=sim.top||high-low>2*Math.max(dx,dy))return false;
  const i=Math.floor(((a.x+b.x)*.5-min[0])/dx),j=Math.floor(((a.y+b.y)*.5-min[1])/dy);
  const k=4*(j*nx+i),m=sim.finishMap;
  return m[k]===255&&(m[k+2]!==128||m[k+3]!==128);
 }
 function wall(a,b,low,high,toward){if(high-low<1e-6)return;if(featureEdges&&!isTipStep(a,b,low,high)){featureEdges.push(a.x,a.y,high,b.x,b.y,high,a.x,a.y,low,b.x,b.y,low);}let n=[b.y-a.y,a.x-b.x,0],len=Math.hypot(n[0],n[1]);if(len<1e-12)return;n=n.map(v=>v/len);if(n[0]*toward[0]+n[1]*toward[1]<0)n=n.map(v=>-v);
  const normal=p=>{gradient(p);const len=Math.hypot(p.gx,p.gy);if(len<1e-9)return n;const smooth=[-p.gx/len,-p.gy/len,0];return smooth[0]*n[0]+smooth[1]*n[1]>-.05?smooth:n;};
  const na=normal(a),nb=normal(b);vertex(a,low,na);vertex(b,low,nb);vertex(b,high,nb);vertex(a,low,na);vertex(b,high,nb);vertex(a,high,na);
 }
 function outer(a,b,direction){if(Math.abs(a.z-b.z)<1e-6)wall(a,b,bottom,a.z,direction);else{const m=mid(a,b);wall(a,m,bottom,a.z,direction);wall(m,b,bottom,b.z,direction);}}
 function triangle(a,b,c){if(Math.abs(a.z-b.z)<1e-6&&Math.abs(a.z-c.z)<1e-6){top([a,b,c],a.z);return;}
  // Binary marching triangle: one straight contour replaces square cell steps.
  for(const [p,q,r]of [[a,b,c],[b,c,a],[c,a,b]])if(Math.abs(q.z-r.z)<1e-6){const u=mid(p,q),v=mid(p,r);top([p,u,v],p.z);top([u,q,r,v],q.z);const direction=p.z>q.z?[q.x-p.x,q.y-p.y]:[p.x-q.x,p.y-q.y];wall(u,v,Math.min(p.z,q.z),Math.max(p.z,q.z),direction);return;}
  // Three heights meet at a shared junction; edge midpoints match neighbours.
  gradient(a);gradient(b);gradient(c);const centre={x:(a.x+b.x+c.x)/3,y:(a.y+b.y+c.y)/3,gx:(a.gx+b.gx+c.gx)/3,gy:(a.gy+b.gy+c.gy)/3};
  for(const [p,q,r]of [[a,b,c],[b,c,a],[c,a,b]]){const u=mid(p,q),v=mid(p,r);top([p,u,centre,v],p.z);wall(u,centre,Math.min(p.z,q.z),Math.max(p.z,q.z),p.z>q.z?[q.x-p.x,q.y-p.y]:[p.x-q.x,p.y-q.y]);}
 }
 const flat=new Float64Array((nx+1)*(ny+1));flat.fill(NaN);
 for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
  const z=zAt(i-1,j-1),B=zAt(i,j-1),C=zAt(i,j),D=zAt(i-1,j),same=Math.abs(z-B)<1e-6&&Math.abs(z-C)<1e-6&&Math.abs(z-D)<1e-6;
  if(same)flat[j*(nx+1)+i]=z;
  if(!same||i===0||i===nx||j===0||j===ny){const a=node(i,j),b=node(i+1,j),c=node(i+1,j+1),d=node(i,j+1);if(!same){triangle(a,b,c);triangle(a,c,d);}if(j===0)outer(a,b,[0,-1]);if(j===ny)outer(d,c,[0,1]);if(i===0)outer(a,d,[-1,0]);if(i===nx)outer(b,c,[1,0]);}
 }
 // Merge flat interiors; only changing contours need fine triangles.
 const stride=nx+1,visited=new Uint8Array(flat.length);
 for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const k=j*stride+i,z=flat[k];if(visited[k]||!Number.isFinite(z))continue;let right=i+1;while(right<=nx&&!visited[j*stride+right]&&flat[j*stride+right]===z)right++;let bottomRow=j+1;scan:while(bottomRow<=ny){for(let x=i;x<right;x++)if(visited[bottomRow*stride+x]||flat[bottomRow*stride+x]!==z)break scan;bottomRow++;}for(let y=j;y<bottomRow;y++)visited.fill(1,y*stride+i,y*stride+right);top([node(i,j),node(right,j),node(right,bottomRow),node(i,bottomRow)],z);}
 return new Float32Array(out);
}
function isTab(sim,point){return (sim.path?.holding_tab_regions||[sim.path?.holding_tabs]).filter(Boolean).some(s=>Math.abs(point[2]-s.topZ)<.0001&&s.centers.some(c=>Math.hypot(point[0]-c[0],point[1]-c[1])<s.radius));}
function assembly(path,position,tools=[],holderForTool=()=>null){
 if(path.operation==='turning')return root.CPFTurningSimulation.toolMesh(path,position,tools,holderForTool);
 const end=Math.max(0,Math.min(path.moves.length,position)),index=Math.min(path.moves.length-1,Math.floor(end)),move=path.moves[index]||{},from=index?path.moves[index-1].to:path.start,to=move.to||from,f=end>=path.moves.length?1:end-index;
 const tip=from.map((v,i)=>v+(to[i]-v)*f),id=move.sim_tool_number??path.tool_number,tool=tools.find(t=>Number(t.id)===Number(id)),positive=(n,f)=>Number.isFinite(Number(n))&&Number(n)>0?Number(n):f;
 const diameter=positive(move.sim_tool_diameter??path.tool_diameter,1),cutLength=positive(move.sim_cutting_length??path.cutting_length,positive(tool?.cutLength,diameter)),length=Math.max(cutLength,positive(tool?.stickout,positive(tool?.totalLength,cutLength*1.5))),shaft=positive(tool?.shaftDiameter,diameter),holder=holderForTool(id);
 let assembly=null;try{const g=root.CPFAssemblyGeometry||(typeof require==='function'?require('./assembly-geometry.js'):null);assembly=g.previewMilling(tool,holder);}catch{}
 return {assembly,tip,id,diameter,cutLength,length,shaft,holderDiameter:positive(holder?.diameter,Math.max(diameter,shaft)*1.7),holderLength:positive(holder?.length,diameter*1.35),assignedHolder:!!holder};
}
function cylinder(tip,z,height,radius,segments=64){const out=[],push=(p,n)=>out.push(...p,...n);if(height<=0)return new Float32Array();for(let i=0;i<segments;i++){const a=i*2*Math.PI/segments,b=(i+1)*2*Math.PI/segments,n=[Math.cos(a),Math.sin(a),0],m=[Math.cos(b),Math.sin(b),0],p=[tip[0]+radius*n[0],tip[1]+radius*n[1],z],q=[tip[0]+radius*m[0],tip[1]+radius*m[1],z],P=[p[0],p[1],z+height],Q=[q[0],q[1],z+height];for(const [v,N]of [[p,n],[q,m],[Q,m],[p,n],[Q,m],[P,n],[P,[0,0,1]],[Q,[0,0,1]],[[tip[0],tip[1],z+height],[0,0,1]],[q,[0,0,-1]],[p,[0,0,-1]],[[tip[0],tip[1],z],[0,0,-1]]])push(v,N);}return new Float32Array(out);}
const api={mesh,assembly,cylinder,isTab};root.FertigungsstudioMaterialSurface=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(globalThis);
