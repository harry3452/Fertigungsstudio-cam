/* Display-only contour reconstruction. The numerical removal heightfield is never changed. */
(function(root){'use strict';
function mesh(sim,featureEdges=null,detail=true){
 if(sim.turning)return root.CPFTurningSimulation.mesh(sim,detail,featureEdges);
 const {nx,ny,levels,dx,dy,min,max,bottom}=sim,out=[];
 const zAt=(i,j)=>levels[Math.max(0,Math.min(ny-1,j))*nx+Math.max(0,Math.min(nx-1,i))];
 const node=(i,j)=>{const a=Math.max(0,Math.min(nx-1,i-1)),b=Math.max(0,Math.min(ny-1,j-1));const sx=i===0?0:i===nx+1?1:-1,sy=j===0?0:j===ny+1?1:-1;
  const edge=sim.perimeter&&(sx>=0||sy>=0);
  const sample=edge?sim.perimeter[sx>=0?(sy>=0?2*(nx+ny)+2*sx+sy:sx*ny+b):2*ny+sy*nx+a]:null;
  return {sample,x:i===0?min[0]:i===nx+1?max[0]:min[0]+(i-.5)*dx,y:j===0?min[1]:j===ny+1?max[1]:min[1]+(j-.5)*dy,z:edge?(sample?.z??sim.top):zAt(a,b),i:a,j:b};};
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
 // Intersect a grid edge with a line swept by a circular cutter. Test
 // the two side planes and round end caps, clipped to playback progress.
 const progress=sim.position?.()||0,moves=sim.path?.moves;
 function mid(aa,bb){
  const a=aa.z<bb.z?aa:bb,b=a===aa?bb:aa;
  const x=b.x-a.x,y=b.y-a.y,k=a.j*nx+a.i,rim=sim.rim;
  const l=x*x+y*y;
  let t=-1,gx=0,gy=0,contact;
  function cap(cx,cy,r,z){
   const u=a.x-cx,v=a.y-cy,d=u*x+v*y,c=r*r-u*u-v*v,disc=d*d+l*c;
   if(disc<0)return;
   const f=(Math.sqrt(disc)-d)/l;
   if(f>=0&&f<=1.000001&&f>t){t=f;contact=z;gx=u+x*f;gy=v+y*f;}
  }
  function sweep(id){
   const m=moves[id],from=id?moves[id-1].to:sim.path.start;
   const part=Math.min(1,progress-id);
   if(!m||m.motion!=='feed'||part<=0)return;
   const r=(m.sim_tool_diameter??sim.path.tool_diameter)/2;
   const vx=(m.to[0]-from[0])*part,vy=(m.to[1]-from[1])*part;
   const len=Math.hypot(vx,vy),u=a.x-from[0],v=a.y-from[1];
   if(!len){cap(from[0],from[1],r);return;}
   const cx=vx/len,cy=vy/len,den=y*cx-x*cy;
   if(Math.abs(den)>1e-12){
    const side=den>0?r:-r;
    const f=(side-(v*cx-u*cy))/den,along=(u+x*f)*cx+(v+y*f)*cy;
    if(f>=0&&f<=1.000001&&along>=0&&along<=len&&f>t){
     t=f;contact=from[2]+(m.to[2]-from[2])*part*along/len;gx=-cy*side;gy=cx*side;
    }
   }
   const along=u*cx+v*cy,step=x*cx+y*cy;
   if(Math.min(along,along+step)<=0)cap(from[0],from[1],r,from[2]);
   if(Math.max(along,along+step)>=len)cap(from[0]+vx,from[1]+vy,r,from[2]+(m.to[2]-from[2])*part);
  }
  const sloped=a.sample?.sloped??sim.inclined?.[k],finish=a.sample?.finish??sim.finishMap?.[4*k];
  if(l>0&&(a.sample||rim?.[4*k+2]>0)&&b.z>a.z+1e-6){
   const id=(a.sample?.id||sim.sourceMove?.[k]||0)-1;
   if(id>=0&&moves){
    sweep(id);
    // A descending helix records the deepest contact, which trails the
    // side contact. Recover the wall from the whole local swept envelope.
    if(sloped&&finish!==255&&b.z-a.z>Math.max(dx,dy)){
     const radius=a.sample?.r??rim[4*k+2],reach=radius+2*Math.max(dx,dy);
     for(const sign of [-1,1]){
      const limit=detail?96:32;
      for(let offset=1;offset<=limit;offset++){
       const q=id+offset*sign,m=moves[q];
       if(!m||m.motion!=='feed'||q>=progress||m.sim_operation!==moves[id].sim_operation)break;
       const start=q?moves[q-1].to:sim.path.start;
       if(Math.min(m.to[2],start[2])>=b.z)break;
       sweep(q);
       const end=sign===1?m.to:start;
       if((a.x-end[0])**2+(a.y-end[1])**2>reach*reach)break;
      }
     }
    }
    // At rest also resolve changes in the nearest segment across a join.
    if(detail&&!sloped){
     for(let j=Math.max(0,a.j-1);j<=Math.min(ny-1,a.j+1);j++)
      for(let i=Math.max(0,a.i-1);i<=Math.min(nx-1,a.i+1);i++){
       const q=j*nx+i,other=sim.sourceMove[q]-1;
       if(other>=0&&other!==id&&!sim.inclined[q]&&levels[q]===a.z)sweep(other);
      }
    }
   }
   if(t<0&&a.sample)cap(a.sample.x,a.sample.y,a.sample.r);
   else if(t<0)cap(rim[4*k],rim[4*k+1],rim[4*k+2]);
  }
  if(t<0){gradient(a);gradient(b);t=.5;gx=a.gx+b.gx;gy=a.gy+b.gy;}
  t=Math.min(.99999,Math.max(.00001,t));
  // Only interpolate a small local change on a ramp, never across a shoulder.
  const floor=sloped&&a.z>bottom&&contact>=a.z&&contact<b.z&&
   contact-a.z<Math.max(dx,dy)&&finish!==255?contact:a.z;
  return {x:a.x+x*t,y:a.y+y*t,gx,gy,floor};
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
  const normal=p=>{if(p.i!==undefined)return n;gradient(p);const len=Math.hypot(p.gx,p.gy);if(len<1e-9)return n;const smooth=[-p.gx/len,-p.gy/len,0];return smooth[0]*n[0]+smooth[1]*n[1]>-.05?smooth:n;};
  const na=normal(a),nb=normal(b);vertex(a,low,na);vertex(b,low,nb);vertex(b,high,nb);vertex(a,low,na);vertex(b,high,nb);vertex(a,high,na);
 }
 // Continuous ramps and drill points are surfaces, not stacks of steps.
 function blend(a,b){
  if(Math.abs(a.z-b.z)<1e-6)return true;
  if(!sim.inclined||Math.min(a.z,b.z)<=bottom||Math.max(a.z,b.z)>=sim.top)return false;
  const i=a.j*nx+a.i,j=b.j*nx+b.i;
  return !!(a.sample?.sloped||b.sample?.sloped||sim.inclined[i]||sim.inclined[j])&&Math.abs(a.z-b.z)<=1.5*Math.hypot(a.x-b.x,a.y-b.y);
 }
 function patch(poly){
  for(let i=1;i<poly.length-1;i++){
   const a=poly[0],b=poly[i],c=poly[i+1];
   const u=b.x-a.x,v=b.y-a.y,w=b.z-a.z,x=c.x-a.x,y=c.y-a.y,z=c.z-a.z;
   const N=[v*z-w*y,w*x-u*z,u*y-v*x],len=Math.hypot(...N);
   if(!len)continue;
   const n=N.map(t=>t/len);
   for(const p of [a,b,c])vertex(p,p.z,n);
   for(const p of [a,c,b])vertex(p,bottom,[0,0,-1]);
  }
 }
 function curtain(a,b,lowA,lowB,highA,highB,direction,edges){
  const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy);
  if(!len)return;
  const scale=(dy*direction[0]-dx*direction[1]<0?-1:1)/len;
  const n=[dy*scale,-dx*scale,0];
  const normal=p=>{const l=Math.hypot(p.gx,p.gy);return edges&&l>0?[-p.gx/l,-p.gy/l,0]:n;};
  const na=normal(a),nb=normal(b);
  vertex(a,lowA,na);vertex(b,lowB,nb);vertex(b,highB,nb);
  vertex(a,lowA,na);vertex(b,highB,nb);vertex(a,highA,na);
  if(edges&&featureEdges)featureEdges.push(a.x,a.y,highA,b.x,b.y,highB,a.x,a.y,lowA,b.x,b.y,lowB);
 }
 function outer(a,b,direction){if(Math.abs(a.z-b.z)>=1e-6&&blend(a,b)){curtain(a,b,bottom,bottom,a.z,b.z,direction,false);return;}if(Math.abs(a.z-b.z)<1e-6)wall(a,b,bottom,a.z,direction);else{const m=mid(a,b);wall(a,m,bottom,a.z,direction);wall(m,b,bottom,b.z,direction);}}
 function triangle(a,b,c){if(Math.abs(a.z-b.z)<1e-6&&Math.abs(a.z-c.z)<1e-6){top([a,b,c],a.z);return;}
  if(sim.inclined){
   const count=+blend(a,b)+blend(b,c)+blend(c,a);
   if(count===3){patch([a,b,c]);return;}
   if(count===2){
    // End a single sharp edge at the opposite continuous vertex.
    for(const [p,q,r]of [[a,b,c],[b,c,a],[c,a,b]])if(!blend(q,r)){
     const m=mid(q,r),up=q.z>r.z;
     patch([p,q,{...m,z:q.z}]);patch([p,{...m,z:r.z},r]);
     curtain(m,p,Math.min(q.z,r.z),p.z,Math.max(q.z,r.z),p.z,
      up?[r.x-q.x,r.y-q.y]:[q.x-r.x,q.y-r.y],true);
     return;
    }
   }
   if(count===1){
    for(const [p,q,r]of [[a,b,c],[b,c,a],[c,a,b]])if(blend(q,r)){
     const lower=p.z<q.z?p:q;
     if(Math.abs(q.z-r.z)<1e-6&&!lower.sample?.sloped&&!sim.inclined[lower.j*nx+lower.i])break;
     const u=mid(p,q),v=mid(p,r);
     const up=p.z>q.z;
     if(up)top([p,u,v],p.z);
     else if(p.z>bottom)patch([p,{...u,z:u.floor},{...v,z:v.floor}]);
     if(!up||q.z>bottom)patch([{...u,z:up?u.floor:q.z},q,r,{...v,z:up?v.floor:r.z}]);
     curtain(u,v,u.floor,v.floor,Math.max(p.z,q.z),Math.max(p.z,r.z),
      up?[q.x-p.x,q.y-p.y]:[p.x-q.x,p.y-q.y],true);
     return;
    }
   }
  }
  // Binary marching triangle: one straight contour replaces square cell steps.
  for(const [p,q,r]of [[a,b,c],[b,c,a],[c,a,b]])if(Math.abs(q.z-r.z)<1e-6){const u=mid(p,q),v=mid(p,r);top([p,u,v],p.z);top([u,q,r,v],q.z);const direction=p.z>q.z?[q.x-p.x,q.y-p.y]:[p.x-q.x,p.y-q.y];wall(u,v,Math.min(p.z,q.z),Math.max(p.z,q.z),direction);return;}
  // Three heights meet at a shared junction; edge midpoints match neighbours.
  gradient(a);gradient(b);gradient(c);const centre={x:(a.x+b.x+c.x)/3,y:(a.y+b.y+c.y)/3,gx:(a.gx+b.gx+c.gx)/3,gy:(a.gy+b.gy+c.gy)/3};
  for(const [p,q,r]of [[a,b,c],[b,c,a],[c,a,b]]){const u=mid(p,q),v=mid(p,r);top([p,u,centre,v],p.z);wall(u,centre,Math.min(p.z,q.z),Math.max(p.z,q.z),p.z>q.z?[q.x-p.x,q.y-p.y]:[p.x-q.x,p.y-q.y]);}
 }
 const flat=new Float64Array((nx+1)*(ny+1));flat.fill(NaN);
 for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
  const z=zAt(i-1,j-1),B=zAt(i,j-1),C=zAt(i,j),D=zAt(i-1,j),same=Math.abs(z-B)<1e-6&&Math.abs(z-C)<1e-6&&Math.abs(z-D)<1e-6;
  if(sim.perimeter&&(i===0||i===nx||j===0||j===ny)){
   const a=node(i,j),b=node(i+1,j),c=node(i+1,j+1),d=node(i,j+1);
   if(a.z===b.z&&a.z===c.z&&a.z===d.z)flat[j*(nx+1)+i]=a.z;
   else{triangle(a,b,c);triangle(a,c,d);}
   if(j===0)outer(a,b,[0,-1]);if(j===ny)outer(d,c,[0,1]);
   if(i===0)outer(a,d,[-1,0]);if(i===nx)outer(b,c,[1,0]);
   continue;
  }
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
 let assembly=null;try{const g=root.CPFAssemblyGeometry||(typeof require==='function'?require('./assembly-geometry.js'):null);assembly=g.previewMilling(tool,holder,path,move);}catch{}
 return {assembly,tip,id,diameter,cutLength,length,shaft,holderDiameter:positive(holder?.diameter,Math.max(diameter,shaft)*1.7),holderLength:positive(holder?.length,diameter*1.35),assignedHolder:!!holder};
}
function cylinder(tip,z,height,radius,segments=64){const out=[],push=(p,n)=>out.push(...p,...n);if(height<=0)return new Float32Array();for(let i=0;i<segments;i++){const a=i*2*Math.PI/segments,b=(i+1)*2*Math.PI/segments,n=[Math.cos(a),Math.sin(a),0],m=[Math.cos(b),Math.sin(b),0],p=[tip[0]+radius*n[0],tip[1]+radius*n[1],z],q=[tip[0]+radius*m[0],tip[1]+radius*m[1],z],P=[p[0],p[1],z+height],Q=[q[0],q[1],z+height];for(const [v,N]of [[p,n],[q,m],[Q,m],[p,n],[Q,m],[P,n],[P,[0,0,1]],[Q,[0,0,1]],[[tip[0],tip[1],z+height],[0,0,1]],[q,[0,0,-1]],[p,[0,0,-1]],[[tip[0],tip[1],z],[0,0,-1]]])push(v,N);}return new Float32Array(out);}
const api={mesh,assembly,cylinder,isTab};root.FertigungsstudioMaterialSurface=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(globalThis);
