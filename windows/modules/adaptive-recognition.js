/* Conservative full-mesh projection above selected stock-local Z. No display decimation. */
(function(root){'use strict';
function recognize({triangles,stock,targetZ},progress=()=>{}){
 if(!Array.isArray(triangles)||!triangles.length||triangles.length>2000000)throw Error('Kein auswertbares Volumenmodell vorhanden.');
 const [w,h,top]=stock||[];if(![w,h,top,targetZ].every(Number.isFinite)||w<=0||h<=0||targetZ<0||targetZ>=top)throw Error('Zielhöhe oder Rohteil ungültig.');
 const pitch=Math.max(.08,Math.max(w,h)/420),nx=Math.ceil(w/pitch),ny=Math.ceil(h/pitch),dx=w/nx,dy=h/ny,mask=new Uint8Array(nx*ny),eps=1e-6;
 let projected=0,work=0;
 function clip(t){const out=[];for(let i=0;i<3;i++){const a=t[i],b=t[(i+1)%3],ina=a[2]>targetZ+eps,inb=b[2]>targetZ+eps;if(ina)out.push(a);if(ina!==inb){const f=(targetZ+eps-a[2])/(b[2]-a[2]);out.push(a.map((v,k)=>v+f*(b[k]-v)));}}return out;}
 // Separating-axis test, also retains projected vertical edges.
 function overlaps(poly,x,y){const X=x+dx,Y=y+dy;for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],ax=-(b[1]-a[1]),ay=b[0]-a[0];if(Math.abs(ax)+Math.abs(ay)<1e-12)continue;let lo=Infinity,hi=-Infinity;for(const p of poly){const s=ax*p[0]+ay*p[1];lo=Math.min(lo,s);hi=Math.max(hi,s);}const q=[ax*x+ay*y,ax*X+ay*y,ax*x+ay*Y,ax*X+ay*Y];if(hi<Math.min(...q)-eps||lo>Math.max(...q)+eps)return false;}return true;}
 for(let k=0;k<triangles.length;k++){
  const t=triangles[k];if(!Array.isArray(t)||t.length!==3||!t.every(p=>Array.isArray(p)&&p.length===3&&p.every(Number.isFinite)))throw Error('Ungültige Modellgeometrie.');
  const poly=clip(t);if(!poly.length)continue;projected++;
  const xs=poly.map(p=>p[0]),ys=poly.map(p=>p[1]),loX=Math.min(...xs),hiX=Math.max(...xs),loY=Math.min(...ys),hiY=Math.max(...ys);
  if(loX<-.0001||loY<-.0001||hiX>w+.0001||hiY>h+.0001||poly.some(p=>p[2]>top+.0001))throw Error('Aufbauten liegen außerhalb des Rohteils. Setup prüfen.');
  const a=Math.max(0,Math.floor(loX/dx-1e-8)),b=Math.min(nx-1,Math.floor(hiX/dx+1e-8)),c=Math.max(0,Math.floor(loY/dy-1e-8)),d=Math.min(ny-1,Math.floor(hiY/dy+1e-8));
  for(let y=c;y<=d;y++)for(let x=a;x<=b;x++){if(++work>50000000)throw Error('Modell für automatische Erkennung zu komplex.');const id=y*nx+x;if(!mask[id]&&overlaps(poly,x*dx,y*dy))mask[id]=1;}
  if(k%2000===0)progress({recognition:true,processed:k,total:triangles.length});
 }
 // Join diagonal contacts by adding protected cells, never by dropping material.
 let changed=true;while(changed){changed=false;for(let y=0;y<ny-1;y++)for(let x=0;x<nx-1;x++){const i=y*nx+x,a=mask[i],b=mask[i+1],c=mask[i+nx],d=mask[i+nx+1];if(a&&d&&!b&&!c||b&&c&&!a&&!d){mask[i]=mask[i+1]=mask[i+nx]=mask[i+nx+1]=1;changed=true;}}}
 const edges=new Map(),key=(x,y)=>y*(nx+1)+x,add=(x,y,X,Y)=>{const a=key(x,y);if(edges.has(a))throw Error('Mehrdeutige Modellkontur.');edges.set(a,key(X,Y));},on=(x,y)=>x>=0&&y>=0&&x<nx&&y<ny&&mask[y*nx+x];
 let cells=0;for(let y=0;y<ny;y++)for(let x=0;x<nx;x++)if(on(x,y)){cells++;if(!on(x,y-1))add(x,y,x+1,y);if(!on(x+1,y))add(x+1,y,x+1,y+1);if(!on(x,y+1))add(x+1,y+1,x,y+1);if(!on(x-1,y))add(x,y+1,x,y);}
 const islands=[];while(edges.size){const start=edges.keys().next().value,ring=[];let id=start;do{ring.push([id%(nx+1)*dx,Math.floor(id/(nx+1))*dy]);const next=edges.get(id);if(next===undefined)throw Error('Offene Kontur in der Modellerkennung.');edges.delete(id);id=next;}while(id!==start&&ring.length<100000);if(id!==start)throw Error('Modellkontur zu komplex.');
  const simple=ring.filter((p,i)=>{const a=ring[(i+ring.length-1)%ring.length],b=ring[(i+1)%ring.length];return Math.abs((p[0]-a[0])*(b[1]-p[1])-(p[1]-a[1])*(b[0]-p[0]))>1e-10;});
  let area=0;for(let i=0;i<simple.length;i++){const a=simple[i],b=simple[(i+1)%simple.length];area+=a[0]*b[1]-b[0]*a[1];}
  if(area>1e-9){if(simple.length>2048||islands.length>=128)throw Error('Zu viele oder zu komplexe Aufbauten.');islands.push(simple);}
 }
 if(projected&&!cells)throw Error('Aufbauten konnten nicht sicher ermittelt werden.');
 const contains=(p,ring)=>{let inside=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){const a=ring[i],b=ring[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])inside=!inside;}return inside;};
 const outerIslands=islands.filter((ring,i)=>!islands.some((other,j)=>i!==j&&contains(ring[0],other)));
 // A full cylindrical boss has samples around the entire rim. Fit only the
// reference direction; the protected envelope must contain ALL clipped vertices.
function bossCircle(ring){
 if(ring.length<20)return null;
 const x=ring.map(p=>p[0]),y=ring.map(p=>p[1]),cx=(Math.min(...x)+Math.max(...x))/2,cy=(Math.min(...y)+Math.max(...y))/2;
 const nominal=(Math.max(...x)-Math.min(...x))/2,cell=Math.hypot(dx,dy);
 if(nominal<8*cell||ring.some(p=>Math.abs(Math.hypot(p[0]-cx,p[1]-cy)-nominal)>2*cell))return null;
 const samples=[];
 for(const t of triangles)for(const p of clip(t)){
  if(samples.length>=250000)return null;
  samples.push(p);
 }
 if(!samples.length)return null;
 const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 const far=fn=>samples.reduce((a,b)=>fn(a)>fn(b)?a:b);
 const a=far(p=>dist(p,[cx,cy])),b=far(p=>dist(p,a)),u=b[0]-a[0],v=b[1]-a[1];
 const c=far(p=>Math.abs(u*(p[1]-a[1])-v*(p[0]-a[0]))),s=c[0]-a[0],t=c[1]-a[1],det=2*(u*t-v*s);
 if(Math.abs(det)<1e-8)return null;
 const center=[a[0]+((u*u+v*v)*t-(s*s+t*t)*v)/det,a[1]+((s*s+t*t)*u-(u*u+v*v)*s)/det];
 const radius=dist(a,center),angles=[];
 for(const p of samples){
  const d=dist(p,center);
  if(d>radius+1e-5)return null;
  if(Math.abs(d-radius)<1e-5)angles.push(Math.atan2(p[1]-center[1],p[0]-center[0]));
 }
 angles.sort((a,b)=>a-b);
 if(angles.some((a,i)=>a-(i?angles[i-1]:angles.at(-1)-2*Math.PI)>.27))return null;
 const n=4*Math.ceil(Math.max(24,Math.PI/Math.acos(radius/(radius+.002))/4));
 if(n>512)return null;
 const outer=(radius+.00002)/Math.cos(Math.PI/n);
 if(center.some((x,i)=>x<=outer||x+outer>=stock[i]))return null;
 return {center,radius,ring:Array.from({length:n},(_,i)=>[center[0]+outer*Math.cos(i*2*Math.PI/n),center[1]+outer*Math.sin(i*2*Math.PI/n)])};
}
const boss=outerIslands.length===1?bossCircle(outerIslands[0]):null;
if(boss)outerIslands[0]=boss.ring;
// Collapse only convex raster staircases. A hull can enlarge protection,
 // never remove it. Preserve recesses deeper than two raster cells.
function smoothProjection(ring){
 if(ring.length<12)return ring;
 const sorted=ring.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 function chain(points){
  const out=[];
  for(const p of points){
   while(out.length>=2){
    const a=out.at(-2),b=out.at(-1);
    if((b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0])>1e-10)break;
    out.pop();
   }
   out.push(p);
  }
  return out.slice(0,-1);
 }
 const hull=chain(sorted).concat(chain(sorted.reverse()));
 const near=p=>hull.some((a,i)=>{
  const b=hull[(i+1)%hull.length],x=b[0]-a[0],y=b[1]-a[1];
  const t=Math.max(0,Math.min(1,((p[0]-a[0])*x+(p[1]-a[1])*y)/(x*x+y*y)));
  return Math.hypot(p[0]-a[0]-t*x,p[1]-a[1]-t*y)<=Math.hypot(dx,dy)*1.5;
 });
 return hull.length>=3&&ring.every(near)?hull:ring;
}
if(!boss)for(let i=0;i<outerIslands.length;i++)outerIslands[i]=smoothProjection(outerIslands[i]);
return {islands:outerIslands,recognition:{circularBoss:boss?{center:boss.center,radius:boss.radius}:null,mode:'full-mesh-conservative-projection',targetZ,triangleCount:triangles.length,projectedTriangles:projected,gridCell:[dx,dy],cellDiagonal:Math.hypot(dx,dy),holesProtected:true}};
}
const api={recognize};root.FertigungsstudioAdaptiveRecognition=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(globalThis);
