/* Conservative 3-axis heightfield previews. No undercut, holder or machine certification. */
(function(root){'use strict';const entryModule=root.CPFSurfaceEntry||(typeof require==='function'?require('./surface-entry.js'):null);
const core=root.CPFStrategyLab||(typeof require==='function'?require('./strategy-lab-core.js'):null),regions=root.CPFMillingRegion||(typeof require==='function'?require('./milling-region.js'):null),EPS=1e-8;
function clip(poly,axis,bound,greater){const out=[];for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],ina=greater?a[axis]>=bound:a[axis]<=bound,inb=greater?b[axis]>=bound:b[axis]<=bound;if(ina)out.push(a);if(ina!==inb){const f=(bound-a[axis])/(b[axis]-a[axis]);out.push(a.map((v,k)=>v+f*(b[k]-v)));}}return out;}
function heightfield(o,progress=()=>{}){const res=core.positive(o.resolution,'Rasterauflösung'),[sx,sy,sz]=o.stock,nx=Math.ceil(sx/res),ny=Math.ceil(sy/res),dx=sx/nx,dy=sy/ny;if(nx*ny>120000)throw Error('3D-Raster zu fein. Größere Auflösung wählen.');if(!Array.isArray(o.triangles)||!o.triangles.length||o.triangles.length>200000)throw Error('3D-Modell fehlt oder enthält zu viele Dreiecke.');const heights=new Float64Array(nx*ny).fill(-Infinity);let work=0;
 for(let k=0;k<o.triangles.length;k++){const t=o.triangles[k];if(!Array.isArray(t)||t.length!==3||!t.every(p=>core.point(p,3)))throw Error('Ungültige Modelldreiecke.');const minX=Math.min(...t.map(p=>p[0])),maxX=Math.max(...t.map(p=>p[0])),minY=Math.min(...t.map(p=>p[1])),maxY=Math.max(...t.map(p=>p[1]));if(maxX<0||maxY<0||minX>sx||minY>sy)continue;const a=Math.max(0,Math.floor(minX/dx)),b=Math.min(nx-1,Math.floor(maxX/dx)),c=Math.max(0,Math.floor(minY/dy)),d=Math.min(ny-1,Math.floor(maxY/dy));for(let j=c;j<=d;j++)for(let i=a;i<=b;i++){if(++work>12000000)throw Error('3D-Geometrie überschreitet das Berechnungsbudget. Auflösung vergrößern.');let poly=t;poly=clip(poly,0,i*dx,true);poly=clip(poly,0,(i+1)*dx,false);poly=clip(poly,1,j*dy,true);poly=clip(poly,1,(j+1)*dy,false);if(poly.length){const z=Math.max(...poly.map(p=>p[2]));if(z>sz+.01)throw Error('Modell liegt über der Rohteiloberseite. Setup prüfen.');heights[j*nx+i]=Math.max(heights[j*nx+i],z);}}if(k%1000===0)progress({stage:'mesh',done:k,total:o.triangles.length});}
 return {nx,ny,dx,dy,heights,stock:o.stock,work};}
const pointSegment=(x,y,a,b)=>{const vx=b[0]-a[0],vy=b[1]-a[1],l=vx*vx+vy*vy,f=l?Math.max(0,Math.min(1,((x-a[0])*vx+(y-a[1])*vy)/l)):0;return Math.hypot(x-a[0]-f*vx,y-a[1]-f*vy);};
function rectDistance(a,b,x0,y0,x1,y1){
 // Axis-aligned segments (including points) equal their bounding rectangle.
 if(a[0]===b[0]||a[1]===b[1]){
  const x=Math.max(0,x0-Math.max(a[0],b[0]),Math.min(a[0],b[0])-x1);
  const y=Math.max(0,y0-Math.max(a[1],b[1]),Math.min(a[1],b[1])-y1);
  return x&&y?Math.hypot(x,y):x+y;
 }
 let lo=0,hi=1;for(let k=0;k<2;k++){const d=b[k]-a[k],min=k?y0:x0,max=k?y1:x1;if(Math.abs(d)<EPS){if(a[k]<min||a[k]>max){lo=2;break;}}else{let t0=(min-a[k])/d,t1=(max-a[k])/d;if(t0>t1)[t0,t1]=[t1,t0];lo=Math.max(lo,t0);hi=Math.min(hi,t1);}}if(lo<=hi&&hi>=0&&lo<=1)return 0;const pr=p=>Math.hypot(Math.max(x0-p[0],0,p[0]-x1),Math.max(y0-p[1],0,p[1]-y1));return Math.min(pr(a),pr(b),pointSegment(x0,y0,a,b),pointSegment(x1,y0,a,b),pointSegment(x1,y1,a,b),pointSegment(x0,y1,a,b));}
function toolRise(tool,dist){const r=Number(tool.diameter)/2;if(dist>r+EPS)return Infinity;if(tool.type==='Kegelfräser'){const tip=core.number(tool.tipDiameter,'Spitzendurchmesser',0,2*r)/2,angle=core.number(tool.coneAngle,'Kegelhalbwinkel',.01,80)*Math.PI/180,height=(r-tip)/Math.tan(angle);if(height>Number(tool.cutLength)+1e-6)throw Error('Kegelmaße passen nicht zur Schneidenlänge.');return Math.max(0,dist-tip)/Math.tan(angle);}if(tool.type==='Kugelfräser')return r-Math.sqrt(Math.max(0,r*r-dist*dist));if(tool.type==='Torusfräser'){const c=Number(tool.radius);if(!(c>0&&c<=r))throw Error('Torus-Eckenradius muss größer 0 und höchstens D/2 sein.');const q=Math.max(0,dist-(r-c));return c-Math.sqrt(Math.max(0,c*c-q*q));}return 0;}
function envelope(field,tool,a,b,allowance=0,counter={work:0},margin=0){const r=Number(tool.diameter)/2+margin,{nx,ny,dx,dy,heights}=field,i0=Math.max(0,Math.floor((Math.min(a[0],b[0])-r)/dx)),i1=Math.min(nx-1,Math.floor((Math.max(a[0],b[0])+r)/dx)),j0=Math.max(0,Math.floor((Math.min(a[1],b[1])-r)/dy)),j1=Math.min(ny-1,Math.floor((Math.max(a[1],b[1])+r)/dy));let z=-Infinity;for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){if(++counter.work>35000000)throw Error('3D-Werkzeugprüfung überschreitet das Berechnungsbudget. Gröbere Auflösung oder größere Bahnabstände wählen.');const h=heights[j*nx+i];// Tool rise is non-negative. A lower cell cannot raise the current maximum.
 if(!Number.isFinite(h)||h+allowance<=z)continue;
 const dist=Math.max(0,rectDistance(a,b,i*dx,j*dy,(i+1)*dx,(j+1)*dy)-margin),actualR=Number(tool.diameter)/2;if(dist<=actualR+EPS)z=Math.max(z,h-toolRise(tool,Math.min(dist,actualR))+allowance);}return z;}
function derivedSpacing(o){const mode=o.spacingMode??'manual';if(mode==='manual')return core.positive(o.engagement,'Bahnabstand');if(mode!=='scallop')throw Error('Ungültige 3D-Bahnabstandsberechnung.');if(!['3d-parallel','3d-cross','3d-radial','3d-spiral'].includes(o.id))throw Error('Rautiefen-Berechnung nur für Parallel-, Kreuz-, Radial- und Spiralschlichten.');const D=core.positive(o.tool?.diameter,'Werkzeugdurchmesser'),r=o.tool.type==='Kugelfräser'?D/2:o.tool.type==='Torusfräser'?Number(o.tool.radius):NaN;if(!(r>0&&r<=D/2))throw Error('Rautiefen-Berechnung benötigt einen Kugel- oder Torusfräser mit gültigem Radius.');const h=core.number(o.scallopHeight,'Theoretische Rautiefe',EPS,r),value=2*Math.sqrt(h*(2*r-h));return Math.min(D,value);}
function paths(o,c,region=regions.compile(o)){o={...o,engagement:derivedSpacing(o)};const [sx,sy]=o.stock,spacing=core.positive(o.engagement,'Bahnabstand'),sample=core.positive(o.resolution,'Rasterauflösung'),bounds=o.bounds||[0,0,sx,sy];if(!Array.isArray(bounds)||bounds.length!==4||!bounds.every(Number.isFinite)||bounds[0]<0||bounds[1]<0||bounds[2]>sx||bounds[3]>sy||bounds[2]<=bounds[0]||bounds[3]<=bounds[1])throw Error('Ungültiger 3D-Bearbeitungsbereich.');const [x0,y0,x1,y1]=bounds,out=[];let nodes=0;const add=pts=>{nodes+=pts.length;if(nodes>85000)throw Error('Zu viele 3D-Abtastpunkte. Bahnabstand oder Rasterauflösung vergrößern.');out.push(pts);};
 function line(a,b){const n=Math.max(1,Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/sample));if(n>85000)throw Error('Zu feine 3D-Abtastung.');return Array.from({length:n+1},(_,i)=>a.map((v,k)=>v+(b[k]-v)*i/n));}
 function parallel(angle){const rad=angle*Math.PI/180,u=[Math.cos(rad),Math.sin(rad)].map(v=>Math.abs(v)<1e-12?0:v),v=[-u[1],u[0]],center=[(x0+x1)/2,(y0+y1)/2],corners=[[x0,y0],[x1,y0],[x1,y1],[x0,y1]],offsets=corners.map(p=>(p[0]-center[0])*v[0]+(p[1]-center[1])*v[1]),low=Math.min(...offsets),high=Math.max(...offsets),count=Math.ceil((high-low)/spacing);if(count>10000)throw Error('Zu viele 3D-Bahnen.');for(let i=0;i<=count;i++){const q=Math.min(high,low+i*spacing),base=center.map((c,k)=>c+v[k]*q);let lo=-Infinity,hi=Infinity;for(let k=0;k<2;k++){const a=k?y0:x0,b=k?y1:x1;if(Math.abs(u[k])<EPS){if(base[k]<a-EPS||base[k]>b+EPS){lo=1;hi=0;break;}}else{const t0=(a-base[k])/u[k],t1=(b-base[k])/u[k];lo=Math.max(lo,Math.min(t0,t1));hi=Math.min(hi,Math.max(t0,t1));}}if(hi-lo<=EPS)continue;const a=base.map((c,k)=>Math.max(k?y0:x0,Math.min(k?y1:x1,c+u[k]*lo))),b=base.map((c,k)=>Math.max(k?y0:x0,Math.min(k?y1:x1,c+u[k]*hi)));add(o.cutDirection!=='one-way'&&i%2?line(b,a):line(a,b));}}
 const angle=core.number(o.angle??(o.direction==='y'?90:0),'Bahnwinkel',-360,360);if(!['zigzag','one-way'].includes(o.cutDirection??'zigzag'))throw Error('Ungültiger Bahnlauf.');if(o.id==='3d-parallel'||o.id==='3d-rough'||o.id==='3d-rest')parallel(angle);else if(o.id==='3d-cross'){parallel(angle);parallel(angle+core.number(o.crossAngle??90,'Kreuzwinkel',1,179));}else{
 const cx=o.customCenter?core.number(o.centerX,'Mitte X',x0,x1):(x0+x1)/2;
 const cy=o.customCenter?core.number(o.centerY,'Mitte Y',y0,y1):(y0+y1)/2;
 const R=Math.hypot(Math.max(x1-cx,cx-x0),Math.max(y1-cy,cy-y0));
 const start=angle*Math.PI/180,sign=o.rotation==='cw'?-1:1;
 if(o.id==='3d-radial'){
  const count=Math.max(4,Math.ceil(2*Math.PI*R/spacing));
  if(count>10000)throw Error('Zu viele radiale Bahnen.');
  for(let k=0;k<count;k++){
   const a=start+sign*2*Math.PI*k/count,co=Math.cos(a),si=Math.sin(a);
   const r=Math.min(Math.abs(co)<EPS?Infinity:((co>0?x1:x0)-cx)/co,Math.abs(si)<EPS?Infinity:((si>0?y1:y0)-cy)/si);
   if(r<EPS)continue;
   const pts=line([cx,cy],[cx+r*co,cy+r*si]);
   add(o.inward?pts.reverse():pts);
  }
 }else{
  const limit=2*Math.PI*R/spacing;
  let pts=[],a=0,iterations=0;
  while(a<=limit){
   if(++iterations>500000)throw Error('Zu viele Spiralpunkte.');
   const r=spacing*a/(2*Math.PI),p=[cx+r*Math.cos(start+sign*a),cy+r*Math.sin(start+sign*a)];
   if(p[0]>=x0&&p[0]<=x1&&p[1]>=y0&&p[1]<=y1)pts.push(p);
   else if(pts.length){add(pts);pts=[];}
   if(nodes+pts.length>85000)throw Error('Zu viele Spiralpunkte.');
   a+=Math.min(.2,sample/Math.max(r,spacing));
  }
  if(pts.length)add(pts);
  if(o.inward){out.reverse();for(const pts of out)pts.reverse();}
 }
}
 const runs=region?region.clipRuns(out):out;
 if(o.stockShape!=='cylinder')return runs;
 // Keep segments within cutter reach. Preserve disconnected runs separately.
 const limit=(sx+Number(o.tool.diameter))/2,clipped=[];
 for(const run of runs){
  let chain=[];
  for(let i=1;i<run.length;i++){
   const a=run[i-1],b=run[i],x=a[0]-sx/2,y=a[1]-sy/2,u=b[0]-a[0],v=b[1]-a[1];
   const A=u*u+v*v,B=x*u+y*v,D=B*B-A*(x*x+y*y-limit*limit);
   if(!A)continue;
   if(D<=0){chain=[];continue;}
   const l=Math.max(0,(-B-Math.sqrt(D))/A),h=Math.min(1,(-B+Math.sqrt(D))/A);
   if(h<=l){chain=[];continue;}
   const point=t=>[a[0]+u*t,a[1]+v*t];
   if(!chain.length||l>EPS){chain=[point(l)];clipped.push(chain);}
   chain.push(point(h));if(h<1-EPS)chain=[];
  }
 }
 return clipped;}

function remainingStock(field,source,tool,progress=()=>{}){if(!source||!Array.isArray(source.moves)||source.moves.length>100000||!Array.isArray(source.start))throw Error('Berechnete Schruppquelle wählen.');const {nx,ny,dx,dy}=field,R=Number(tool.diameter)/2,levels=new Float64Array(nx*ny).fill(field.stock[2]);if(!(R>0))throw Error('Quellwerkzeug fehlt.');let from=source.start,work=0;for(let k=0;k<source.moves.length;k++){const move=source.moves[k],to=move.to;if(move.motion==='feed'){const count=Math.max(1,Math.ceil(Math.hypot(...to.map((v,i)=>v-from[i]))/(Math.min(dx,dy)/2)));if(count>100000)throw Error('Quellbahn enthält zu lange Einzelsegmente.');for(let n=0;n<=count;n++){const p=from.map((v,i)=>v+(to[i]-v)*n/count);if(p[2]>=field.stock[2])continue;const i0=Math.max(0,Math.floor((p[0]-R)/dx)),i1=Math.min(nx-1,Math.floor((p[0]+R)/dx)),j0=Math.max(0,Math.floor((p[1]-R)/dy)),j1=Math.min(ny-1,Math.floor((p[1]+R)/dy));for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){if(++work>35000000)throw Error('Restmaterial-Quelle zu groß. Gröbere Auflösung wählen.');const far=Math.max(...[[i*dx,j*dy],[(i+1)*dx,j*dy],[i*dx,(j+1)*dy],[(i+1)*dx,(j+1)*dy]].map(q=>Math.hypot(p[0]-q[0],p[1]-q[1])));if(far<=R)levels[j*nx+i]=Math.min(levels[j*nx+i],Math.max(0,p[2]+toolRise(tool,far)));}}}from=to;if(k%1000===0)progress({stage:'rest',done:k,total:source.moves.length});}return levels;}
function potential(field,remaining,tool,a,b,z){const {nx,ny,dx,dy}=field,R=Number(tool.diameter)/2;for(let j=Math.max(0,Math.floor((Math.min(a[1],b[1])-R)/dy));j<=Math.min(ny-1,Math.floor((Math.max(a[1],b[1])+R)/dy));j++)for(let i=Math.max(0,Math.floor((Math.min(a[0],b[0])-R)/dx));i<=Math.min(nx-1,Math.floor((Math.max(a[0],b[0])+R)/dx));i++){const dist=rectDistance(a,b,i*dx,j*dy,(i+1)*dx,(j+1)*dy);if(dist<=R&&remaining[j*nx+i]>z+toolRise(tool,dist)+1e-6)return true;}return false;}
// A ball end mill follows the exterior quarter round from the upper tangent
// to the vertical wall. Z values in the path refer to the tip, not contact.
// Pair each top edge with the opposite edge of the SAME STEP face.
// Reject bevels and partial blends by checking the intervening profile.
function fillets(source,loops){
 const faces=new Map(source.faces.map(f=>[f.id,f])),byEdge=new Map(),result=[];
 for(const wire of source.wires)for(const id of wire.edgeIds||[]){
  if(!byEdge.has(id))byEdge.set(id,[]);
  byEdge.get(id).push(wire);
 }
 const same=(x,y)=>Math.abs(x-y)<.00005;
 for(const loop of loops){
  if(loop.side!=='outside'||!loop.cadWireId)continue;
  const wire=source.wires.find(w=>w.id===loop.cadWireId);
  if(!wire?.segments?.length||wire.faceSurface!=='plane')continue;
  const parts=[],ids=new Set(),top=loop.z;
  for(const arc of wire.segments){
   if(arc.kind!=='circle'||!arc.center||!same(arc.center[2],top))break;
   const neighbors=(byEdge.get(arc.id)||[]).filter(w=>w.faceId!==wire.faceId);
   if(neighbors.length!==1)break;
   const side=neighbors[0],face=faces.get(side.faceId),[x,y]=arc.center;
   const lower=side.segments.find(e=>e.kind==='circle'&&e.center&&same(e.center[0],x)&&same(e.center[1],y)&&e.center[2]<top-.0001);
   if(!lower||!face?.triangles.length||face.surface==='plane')break;
   const bottom=lower.center[2],R=top-bottom,sign=Math.sign(lower.radius-arc.radius);
   if(!same(Math.abs(lower.radius-arc.radius),R)||parts.length&&!same(parts[0].R,R))break;
   let middle=false,upper=false,base=false;
   const valid=face.triangles.every(t=>t.every(([u,v,z])=>{
    const radial=sign*(Math.hypot(u-x,v-y)-arc.radius),h=z-bottom;
    if(h>R*.2&&h<R*.8)middle=true;
    if(same(z,top))upper=true;
    if(same(z,bottom))base=true;
    return h>=-.00005&&radial>=-.00005&&same(Math.hypot(radial,h),R);
   }));
   if(!valid||!middle||!upper||!base)break;
   ids.add(side.faceId);parts.push({x,y,R,sign,r:arc.radius});
  }
  if(parts.length!==wire.segments.length)continue;
  const rim=[],points=loop.points;
  for(let i=0;i<points.length;i++){
   const [x,y]=points[i],b=points[(i+1)%points.length];
   if(Math.hypot(x-b[0],y-b[1])<1e-7)continue;
   const part=parts.find(p=>same(Math.hypot(x-p.x,y-p.y),p.r)&&same(Math.hypot(b[0]-p.x,b[1]-p.y),p.r));
   if(!part)break;
   const a=Math.atan2(y-part.y,x-part.x),end=Math.atan2(b[1]-part.y,b[0]-part.x);
   const sweep=Math.atan2(Math.sin(end-a),Math.cos(end-a));
   const steps=Math.max(1,Math.ceil(Math.abs(sweep)*Math.sqrt((part.r+part.R+5)/.006)));
   for(let j=0;j<steps;j++){
    const u=Math.cos(a+sweep*j/steps),v=Math.sin(a+sweep*j/steps);
    rim.push([part.x+part.r*u,part.y+part.r*v,u*part.sign,v*part.sign,part.sign*part.r]);
   }
   if(i===points.length-1||i===points.length-2&&Math.hypot(b[0]-points[0][0],b[1]-points[0][1])<1e-7){
    const R=parts[0].R;
    result.push({loop,top,R,bottom:top-R,ids,rim,plane:wire.faceId});break;
   }
  }
 }
 return result;
}
function rollEdge(o,c,progress){
 if(o.tool.type!=='Kugelfräser')throw Error('Zum Abzeilen der Rundung einen Kugelfräser wählen.');
 const R=core.positive(o.rollRadius,'Kantenradius'),r=Number(o.tool.diameter)/2;
 const q=core.positive(o.rollStep,'Bogenabstand'),stock=c.stock,top=c.top;
 const pad=o.rollRim?.length ? .006 : .009,reach=R+r,depth=top-reach;
 if(depth<0||reach>o.tool.cutLength||Math.abs(c.bottom-depth)>1e-5)throw Error('Kugelspitze unter Rohteil oder Schneidenlänge zu kurz.');
 if(o.islands?.length||o.allowance||o.sideAllowance)throw Error('Für die Rundung Aufmaße auf 0 setzen und Aussparungen entfernen.');
 const ring=(o.rollRim||o.contour).map(p=>p.slice(0,2));
 if(ring.length>2&&Math.hypot(ring[0][0]-ring.at(-1)[0],ring[0][1]-ring.at(-1)[1])<1e-6)ring.pop();
 const n=ring.length,passes=Math.max(2,Math.ceil(R*Math.PI/(2*q)));
 if(n<12||n>5000||passes>300||(passes+1)*(n+4)>95000)throw Error('Geschlossene, fein aufgelöste Rundung wählen und Bogenabstand prüfen.');
 const area=ring.reduce((s,[x,y],i)=>s+x*ring[(i+1)%n][1]-y*ring[(i+1)%n][0],0);
 if(!Number.isFinite(area)||Math.abs(area)<1e-5)throw Error('Ungültige Außenkante.');
 if(area<0)ring.reverse();
 const exact=o.rollRim?.slice();if(exact&&area<0)exact.reverse();
 const directions=ring.map(([x,y],i)=>{
  const [u,v]=ring[(i+1)%n],len=Math.hypot(u-x,v-y);
  if(len<1e-7)throw Error('Doppelte Konturpunkte.');
  return [(v-y)/len,(x-u)/len,len];
 });
 const normals=ring.map((p,i)=>{
  if(exact){
   const [,,x,y,radius]=exact[i];
   if(!Number.isFinite(radius)||Math.abs(Math.hypot(x,y)-1)>.00001||radius<0&&-radius<=reach+pad)throw Error('Kugelfräser zu groß für den Innenbogen.');
   return [x,y];
  }
  const a=directions[(i+n-1)%n],b=directions[i],cos=a[0]*b[0]+a[1]*b[1],sin=a[0]*b[1]-a[1]*b[0];
  if(cos<.95||sin<0&&-sin*reach>=(a[2]+b[2])*.51)throw Error('Kante nicht tangential oder Kugelfräser zu groß für den Innenbogen.');
  const x=a[0]*b[2]+b[0]*a[2],y=a[1]*b[2]+b[1]*a[2],len=Math.hypot(x,y);
  return [x/len,y/len];
 });
 const check=rollClearance(o,depth,r),builder=core.builder(o,c,ring[0]);
 for(let j=0;j<=passes;j++){
  const t=j*Math.PI/(2*passes),offset=(reach+pad)*Math.sin(t),z=depth+(reach+pad)*Math.cos(t);
  const pts=ring.map(([x,y],i)=>[x+offset*normals[i][0],y+offset*normals[i][1],z]);
  if(o.reverseWaterline)pts.reverse();
  builder.transfer(pts[0][0],pts[0][1]);builder.add(pts[0],'feed',{feed:c.plunge});
  for(let i=0;i<n;i++){
   const a=pts[i],b=pts[(i+1)%n];
   check(a,b);
   builder.add(b,'feed',{feed:c.feed});
  }
  builder.retract();progress({stage:'waterlines',done:j+1,total:passes+1});
 }
 const path=builder.finish();
 Object.assign(path.strategy_lab,{roundEdge:true,rollRadius:R,tipBottom:depth,passes:passes+1,normalClearance:pad});
 return path;
}
// Every tested subtriangle must lie beyond a supporting plane of the
// moving ball and the vertical cylinder extending up from its equator.
function rollClearance(o,depth,r){
 const cells=new Map(),cell=Math.max(r,1),triangles=o.triangles;
 if(!triangles?.length)throw Error('Modell für Rundungsprüfung fehlt.');
 let work=0;
 function visit(x0,y0,x1,y1,fn){
  for(let x=Math.floor(x0/cell);x<=Math.floor(x1/cell);x++)
   for(let y=Math.floor(y0/cell);y<=Math.floor(y1/cell);y++){
    if(++work>5000000)throw Error('Rundungsprüfung zu umfangreich.');
    fn(x+','+y);
   }
 }
 for(const tri of triangles){
  if(tri.length!==3||!tri.every(p=>p.length===3&&p.every(Number.isFinite)))throw Error('Ungültiges Modell.');
  const hi=Math.max(...tri.map(p=>p[2]));if(hi<depth)continue;
  const x=tri.map(p=>p[0]),y=tri.map(p=>p[1]),box={tri,hi,l:Math.min(...x),b:Math.min(...y),h:Math.max(...x),t:Math.max(...y)};
  visit(box.l,box.b,box.h,box.t,k=>{if(!cells.has(k))cells.set(k,[]);cells.get(k).push(box);});
 }
 const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2];
 let tests=0,serial=0;
 return (a,b)=>{
  const dx=b[0]-a[0],dy=b[1]-a[1],length=dx*dx+dy*dy,z=a[2]+r;
  if(!(length>1e-14))throw Error('Rundungsbahn degeneriert.');
  function clear(p,q,s,k){
   if(++tests>40000000)throw Error('Rundungsprüfung zu umfangreich.');
   const x=(p[0]+q[0]+s[0])/3-a[0],y=(p[1]+q[1]+s[1])/3-a[1],v=Math.min(0,(p[2]+q[2]+s[2])/3-z);
   const t=Math.max(0,Math.min(1,(x*dx+y*dy)/length)),u=x-t*dx,w=y-t*dy,d=u*u+w*w+v*v;
   if(d<=r*r)return false;
   const limit=Math.sqrt(d)*r+Math.max(0,dx*u+dy*w);
   const beyond=h=>(h[0]-a[0])*u+(h[1]-a[1])*w+(h[2]-z)*v>limit;
   if(beyond(p)&&beyond(q)&&beyond(s))return true;
   if(!k)return false;
   const pq=mid(p,q),qs=mid(q,s),sp=mid(s,p);
   return clear(p,pq,sp,k-1)&&clear(pq,q,qs,k-1)&&clear(sp,qs,s,k-1)&&clear(pq,qs,sp,k-1);
  }
  const x0=Math.min(a[0],b[0])-r,y0=Math.min(a[1],b[1])-r,x1=Math.max(a[0],b[0])+r,y1=Math.max(a[1],b[1])+r;
  serial++;
  visit(x0,y0,x1,y1,key=>{
   for(const box of cells.get(key)||[]){
    if(box.id===serial||box.hi<a[2]||box.l>x1||box.b>y1||box.h<x0||box.t<y0)continue;
    box.id=serial;
    if(!clear(...box.tri,8))throw Error('Modell im Werkzeugweg. Obere Außenkante, Radius und Kugelfräser prüfen.');
   }
  });
 };
}
function waterlines(o,c,field,b,progress,region=regions.compile(o)){const q=core.positive(o.stepdown,'Höhenabstand'),n=Math.ceil((c.top-c.bottom-Number(o.allowance||0))/q),counter={work:0},{nx,ny,dx,dy}=field;if(n<1||n>500||n*nx*ny>50000000)throw Error('Zu viele Wasserlinienhöhen.');const values=new Float64Array(nx*ny),eligible=new Uint8Array(nx*ny),margin=Math.hypot(dx,dy)/2;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const p=[(i+.5)*dx,(j+.5)*dy];eligible[j*nx+i]=(o.stockShape!=='cylinder'||Math.hypot(p[0]-o.stock[0]/2,p[1]-o.stock[1]/2)<=(o.stock[0]+Number(o.tool.diameter))/2+margin)&&(!region||region.allowed(p,margin))?1:0;values[j*nx+i]=envelope(field,o.tool,p,p,Number(o.allowance)||0,counter,margin+Number(o.sideAllowance||0));}let count=0;for(let layer=1;layer<=n;layer++){const z=Math.max(c.bottom+Number(o.allowance||0),c.top-layer*q),edges=[],free=(i,j)=>i>=0&&j>=0&&i<nx&&j<ny&&(!o.bounds||(i*dx>=o.bounds[0]-EPS&&j*dy>=o.bounds[1]-EPS&&(i+1)*dx<=o.bounds[2]+EPS&&(j+1)*dy<=o.bounds[3]+EPS))&&eligible[j*nx+i]===1&&Number.isFinite(values[j*nx+i])&&values[j*nx+i]<=z+EPS;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)if(!free(i,j)){if(i&&free(i-1,j))edges.push([[i,j],[i,j+1]]);if(j&&free(i,j-1))edges.push([[i+1,j],[i,j]]);if(i+1<nx&&free(i+1,j))edges.push([[i+1,j+1],[i+1,j]]);if(j+1<ny&&free(i,j+1))edges.push([[i,j+1],[i+1,j+1]]);}if(o.reverseWaterline)for(const e of edges)e.reverse();const starts=new Map();edges.forEach((e,i)=>{const k=e[0].join(',');if(!starts.has(k))starts.set(k,[]);starts.get(k).push(i);});const seen=new Set();for(let start=0;start<edges.length;start++){if(seen.has(start))continue;let index=start,first=true;while(index!=null&&!seen.has(index)){seen.add(index);const e=edges[index],a=[e[0][0]*dx,e[0][1]*dy],to=[e[1][0]*dx,e[1][1]*dy];if(first){b.transfer(a[0],a[1]);b.add([...a,z],'feed',{feed:c.plunge});first=false;}const next=(starts.get(e[1].join(','))||[]).find(i=>!seen.has(i));
 const nextEdge=edges[next];
 if(!nextEdge||nextEdge[1][0]-e[1][0]!==e[1][0]-e[0][0]||nextEdge[1][1]-e[1][1]!==e[1][1]-e[0][1]){
  b.add([...to,z],'feed',{feed:c.feed});count++;
 }
 index=next;}b.retract();}progress({stage:'waterlines',done:layer,total:n});}if(!count)throw Error('Keine Wasserlinien im gewählten Höhenbereich.');const result=b.finish();result.strategy_lab.sweptEnvelope=true;result.strategy_lab.waterlineGrid=true;result.strategy_lab.allowance=Number(o.allowance)||0;result.strategy_lab.sideAllowance=Number(o.sideAllowance)||0;result.strategy_lab.region=region?{boundaryMode:region.mode,margin:region.margin,outerPoints:region.outer.length,islands:region.islands.length}:null;result.strategy_lab.grid={nx,ny,dx,dy};return result;}

function plan(o,progress=()=>{}){const c=core.common(o);if(c.d.kind!=='surface3d')throw Error('Keine 3D-Strategie.');if(o.id==='3d-waterline'&&o.rollEdge)return rollEdge(o,c,progress);o={...o,engagement:derivedSpacing(o)};const allowance=core.number(o.allowance??0,'3D-Aufmaß',0);if(allowance>=c.safe-c.stock[2])throw Error('Sicherheitsabstand muss größer als das 3D-Aufmaß sein.');if(Number(o.engagement)>Number(o.tool.diameter))throw Error('3D-Bahnabstand darf den Werkzeugdurchmesser nicht überschreiten.');if(o.entryType&&o.entryType!=='plunge'&&!['3d-rough','3d-rest'].includes(o.id))throw Error('Rampe und Helix sind nur beim 3D-Schruppen verfügbar.');const side=core.number(o.sideAllowance??0,'Seitliches Aufmaß',0),region=regions.compile(o),field=heightfield(o,progress);if(o.id==='3d-waterline')return waterlines(o,c,field,core.builder(o,c,[0,0]),progress,region);const rest=o.id==='3d-rest';if(rest&&(!(o.sourceTool?.diameter>Number(o.tool.diameter))||!o.sourcePath))throw Error('Restmaterial benötigt eine berechnete Quelle und einen kleineren Fräser.');const remaining=rest?remainingStock(field,o.sourcePath,o.sourceTool,progress):null,runs=paths(o,c,region),counter={work:0},safeFloor=c.bottom+allowance,b=core.builder(o,c,runs[0]?.[0]||[0,0]),evaluated=[];const accessible=(a,b,z)=>{if(region){const spans=region.intervals(a,b);if(!spans.length||spans[0][0]>EPS||spans.at(-1)[1]<1-EPS||spans.some((span,i)=>i&&span[0]>spans[i-1][1]+EPS))return false;}return envelope(field,o.tool,a,b,allowance,counter,side)<=z+EPS;};
 const entry=entryModule.prepare(o,c,accessible);
 let covered=0,links=0;
 for(let k=0;k<runs.length;k++){const run=runs[k];if(run.length<2)continue;const req=[];for(let i=0;i<run.length-1;i++)req.push(envelope(field,o.tool,run[i],run[i+1],allowance,counter,side));const points=run.map((p,i)=>{const h=Math.max(req[i-1]??-Infinity,req[i]??-Infinity);return Number.isFinite(h)?[p[0],p[1],Math.max(safeFloor,h)]:null;});evaluated.push({run,req,points});if(k%10===0)progress({stage:'paths',done:k,total:runs.length});}
 function finishRun(points){
  let active=false;
  for(let i=0;i<points.length;i++){
   const p=points[i];
   if(!p||p[2]>c.top+EPS){active=false;continue;}
   if(!active){
    if(!points[i+1]||points[i+1][2]>c.top+EPS)continue;
    const a=b.here,dist=Math.hypot(a[0]-p[0],a[1]-p[1]);
    // Only bridge short adjacent finishing rows, never roughing or rest cuts.
    if(o.keepLow&&!entry&&!rest&&o.id!=='3d-rough'&&a[2]<=c.top+EPS&&dist<=o.engagement*1.05+EPS&&Math.abs(a[2]-p[2])<=o.engagement&&accessible(a.slice(0,2),p.slice(0,2),Math.min(a[2],p[2]))){
     b.add(p,'feed',{feed:c.feed});links++;
    }else if(entry)entry.enter(b,points,i);
    else{b.transfer(p[0],p[1]);b.add(p,'feed',{feed:c.plunge});}
    active=true;
   }else{
    const next=points[i+1],a=b.here;
    if(next&&next[2]<=c.top+EPS&&a[2]===p[2]&&p[2]===next[2]){
     const x=p[0]-a[0],y=p[1]-a[1],u=next[0]-p[0],v=next[1]-p[1];
     if(x*u+y*v>0&&Math.abs(x*v-y*u)<1e-12)continue;
    }
    b.add(p,'feed',{feed:c.feed});covered++;
   }
  }
  if(!o.keepLow||rest||o.id==='3d-rough')b.retract();
 }
 if(o.id==='3d-rough'||rest){const q=core.positive(o.stepdown,'Tiefenzustellung'),layers=Math.ceil((c.top-safeFloor)/q);if(layers<1||layers>500)throw Error('Ungültige Anzahl 3D-Tiefenlagen.');for(let k=1;k<=layers;k++){const z=Math.max(safeFloor,c.top-k*q);for(const row of (o.reverseLayers&&k%2===0?evaluated.slice().reverse():evaluated)){const pts=row.run.map((p,i)=>Number.isFinite(Math.max(row.req[i-1]??-Infinity,row.req[i]??-Infinity))&&Math.max(row.req[i-1]??-Infinity,row.req[i]??-Infinity)<=z+EPS&&(!rest||potential(field,remaining,o.tool,row.run[Math.max(0,i-1)],row.run[Math.min(row.run.length-1,i+1)],z))?[...p,z]:null);finishRun(o.reverseLayers&&k%2===0?pts.reverse():pts);}progress({stage:'layers',done:k,total:layers});}}else for(const row of evaluated)finishRun(row.points);
 if(!covered)throw Error('Kein zugänglicher 3D-Abtrag in diesem Bereich.');const result=b.finish();result.strategy_lab.grid={nx:field.nx,ny:field.ny,dx:field.dx,dy:field.dy};result.strategy_lab.sweptEnvelope=true;result.strategy_lab.allowance=allowance;result.strategy_lab.sideAllowance=side;result.strategy_lab.angle=Number(o.angle??(o.direction==='y'?90:0));result.strategy_lab.cutDirection=o.cutDirection??'zigzag';result.strategy_lab.region=region?{boundaryMode:region.mode,margin:region.margin,outerPoints:region.outer.length,islands:region.islands.length}:null;result.strategy_lab.coverageSegments=covered;result.strategy_lab.lowLinks=links;result.strategy_lab.spacing={mode:o.spacingMode??'manual',stepoverMm:o.engagement,scallopHeight:o.spacingMode==='scallop'?Number(o.scallopHeight):null,reference:'horizontal-cross-section'};if(rest){result.strategy_lab.sourceId=o.sourceId;result.strategy_lab.remainingUpperBound=true;}if(entry)entry.finish(result);result.strategy_lab.limitations=['upper-height-envelope','no-undercuts','no-holder-collision','preview-only'];return result;}
const api={fillets,spacing:derivedSpacing,remainingStock,potential,waterlines,heightfield,toolRise,rectDistance,envelope,paths,plan};root.CPFSurface3D=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(globalThis);
