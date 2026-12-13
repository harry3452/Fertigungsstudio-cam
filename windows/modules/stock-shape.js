/* Explicit Z-cylinder stock geometry; XY/Z remain its enclosing dimensions. */
(function(root){'use strict';const EPS=1e-6,checks=new WeakMap();
function valid(s){if(!s||![s.x,s.y,s.z].every(v=>typeof v==='number'&&Number.isFinite(v)&&v>0&&v<=100000))throw Error('Ungültige Rohteilabmessungen.');const kind=s.shape??'box';if(!['box','cylinder'].includes(kind))throw Error('Unbekannte Rohteilform.');if(kind==='cylinder'&&(s.axis!=='z'||!Number.isFinite(s.diameter)||!Number.isFinite(s.length)||s.diameter<=0||s.length<=0||Math.abs(s.x-s.diameter)>EPS||Math.abs(s.y-s.diameter)>EPS||Math.abs(s.z-s.length)>EPS))throw Error('Zylindermaße passen nicht zu Durchmesser und Länge.');return s;}
function cylinder(diameter,length,materialId){const D=Number(diameter),L=Number(length);return valid({shape:'cylinder',axis:'z',diameter:D,length:L,x:D,y:D,z:L,materialId});}
function center(s,size){return {x:(s.x-size[0])/2,y:(s.y-size[1])/2,z:s.z-size[2]};}
function contains(s,p,tolerance=EPS){valid(s);if(!Array.isArray(p)||p.length!==3||!p.every(Number.isFinite))return false;if(p.some((v,i)=>v < -tolerance || v>[s.x,s.y,s.z][i]+tolerance))return false;return s.shape!=='cylinder'||Math.hypot(p[0]-s.x/2,p[1]-s.y/2)<=s.diameter/2+tolerance;}
function validateModel(s,triangles,position){valid(s);if(s.shape!=='cylinder')return;if(!Array.isArray(triangles)||!triangles.length||triangles.length>200000)throw Error('Modellgeometrie für Zylinderprüfung fehlt.');const key=JSON.stringify([s.x,s.y,s.z,s.diameter,position]),cached=checks.get(triangles);if(cached?.key===key){if(cached.error)throw Error(cached.error);return;}const shift=['x','y','z'].map(k=>Number(position?.[k]));if(!shift.every(Number.isFinite))throw Error('Ungültige Bauteillage.');for(const t of triangles){if(!Array.isArray(t)||t.length!==3)throw Error('Ungültige Modellgeometrie.');for(const p of t){const q=p.map((v,i)=>v+shift[i]);if(q.length!==3||!q.every(Number.isFinite)||q.some((v,i)=>v < -EPS||v>[s.x,s.y,s.z][i]+EPS)||Math.hypot(q[0]-s.x/2,q[1]-s.y/2)>s.diameter/2+EPS){const error='Bauteil liegt außerhalb des Zylinders. Durchmesser/Länge vergrößern oder Bauteil zentrieren.';checks.set(triangles,{key,error});throw Error(error);}}}checks.set(triangles,{key});}
function fit(triangles,size,materialId,minimum=null){let radius=0;if(!Array.isArray(triangles)||!triangles.length)throw Error('Modellgeometrie für Zylinderprüfung fehlt.');for(const t of triangles)for(const p of t){if(!Array.isArray(p)||p.length!==3||!p.every(Number.isFinite))throw Error('Ungültige Modellgeometrie.');radius=Math.max(radius,Math.hypot(p[0]-size[0]/2,p[1]-size[1]/2));}const up=n=>Math.ceil((n+EPS)*1000)/1000;return cylinder(Math.max(up(2*radius),minimum?.diameter||0),Math.max(.001,size[2],minimum?.length||0),materialId);}
function edges(s,segments=96){valid(s);if(!Number.isInteger(segments)||segments<12||segments>720)throw Error('Ungültige Zylinderauflösung.');if(s.shape!=='cylinder'){const {x,y,z}=s,v=[[0,0,0],[x,0,0],[x,y,0],[0,y,0],[0,0,z],[x,0,z],[x,y,z],[0,y,z]];return [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]].map(([a,b])=>[v[a],v[b]]);}const R=s.diameter/2,out=[],p=(i,z)=>[R+R*Math.cos(i*2*Math.PI/segments),R+R*Math.sin(i*2*Math.PI/segments),z];for(let i=0;i<segments;i++)for(const z of [0,s.z])out.push([p(i,z),p(i+1,z)]);for(let i=0;i<8;i++)out.push([p(i*segments/8,0),p(i*segments/8,s.z)]);return out;}
function pathStock(stock,s){valid(s);return s.shape==='cylinder'?{...stock,shape:'cylinder',axis:'z',diameter:s.diameter,length:s.length}:stock;}
function mask(stock,nx,ny){if(stock.shape!=='cylinder'){if(stock.shape&&stock.shape!=='box')throw Error('Unbekannte Rohteilform.');return null;}const size=stock.max.map((v,i)=>v-stock.min[i]),s=valid({...stock,x:size[0],y:size[1],z:size[2]}),out=new Uint8Array(nx*ny),dx=s.x/nx,dy=s.y/ny;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)out[j*nx+i]=Math.hypot((i+.5)*dx-s.x/2,(j+.5)*dy-s.y/2)<=s.diameter/2?1:0;return out;}
// Tangent polygon for the stock edge. Keep its cardinal sides on the bounding box.
function rim(d){
 const R=d/2,n=Math.max(64,4*Math.ceil(Math.PI/(4*Math.acos(R/(R+.005)))));
 if(!Number.isFinite(n)||n>1024)throw Error('Zylinderumfang zu groß / Cylinder perimeter too large');
 const r=R/Math.cos(Math.PI/n);
 return Array.from({length:n},(_,i)=>[Math.cos,Math.sin].map(fn=>Math.min(d,Math.max(0,R+r*fn((2*i+1)*Math.PI/n)))));
}
// Translate each outside arc as one piece so its tangent and radius survive.
// The closest point of the row band to the centre sets the required clearance.
function faceDisk(path){
 const R=path.stock.max[0]/2,d=path.tool_diameter;
 const points=[path.start,...path.moves.map(m=>m.to)];
 for(let i=0;i<points.length;){
  const right=points[i][0]>R;
  let j=i,low=Infinity,high=-Infinity;
  while(j<points.length&&(points[j][0]>R)===right){
   const p=points[j++];
   if(right?p[0]<2*R+d-1e-5:p[0]>-d+1e-5)throw Error('Unerwartete Planbahn / Unexpected facing pass');
   low=Math.min(low,p[1]);high=Math.max(high,p[1]);
  }
  const dy=Math.max(0,low-R,R-high),span=Math.sqrt(Math.max(0,(R+d)**2-dy*dy));
  const shift=(right?1:-1)*(span-R-d);
  for(;i<j;i++)points[i][0]+=shift;
 }
 return path;
}
const api={rim,faceDisk,valid,cylinder,center,contains,validateModel,fit,edges,pathStock,mask};root.CPFStockShape=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(globalThis);