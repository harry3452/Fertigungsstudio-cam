/* Explicit planar model-edge chains with user-confirmed straight gap bridges. */
(function(root){'use strict';
const VERSION='cpf-contour-chain-v1',EPS=1e-4,MAX_POINTS=2048,MAX_SEGMENTS=256;
const fail=s=>{throw Error('Kantenkette / Edge chain: '+s)},copy=x=>JSON.parse(JSON.stringify(x)),dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),near=(a,b)=>dist(a,b)<=EPS;
function point(p){if(!Array.isArray(p)||p.length!==2||!p.every(v=>Number.isFinite(v)&&Math.abs(v)<=1e6))fail('Ungültiger Punkt / Invalid point');return p.slice();}
function hash(s){let n=2166136261;for(let i=0;i<s.length;i++)n=Math.imul(n^s.charCodeAt(i),16777619);return (n>>>0).toString(16);}
// A chamfer rim may belong only to sloping and vertical faces. Collect
// horizontal spans of their wires without inventing closing chords.
function levelRuns(wire){
 const ps=wire.points||[],n=ps.length;
 if(n<2||ps.some(p=>p.length!==3||!p.every(Number.isFinite)))return [];
 const flat=i=>Math.abs(ps[i][2]-ps[(i+1)%n][2])<1e-6;
 const start=ps.findIndex((_,i)=>!flat(i));
 if(start<0)return [wire];
 const runs=[];let run=null;
 for(let j=1;j<n;j++){
  const i=(start+j)%n;
  if(!flat(i)){run=null;continue;}
  if(!run){run={...wire,open:true,points:[ps[i]]};runs.push(run);}
  run.points.push(ps[(i+1)%n]);
 }
 return runs;
}
const pointKey=p=>p.map(x=>Math.round(x*1e6)).join('/');
function supplementalRings(wires,planar,triangles){
 const nodes=new Map(),used=new Set(),rings=[];
 for(const wire of wires)for(const run of levelRuns(wire)){
  const ps=run.points;
  for(let i=0;i<ps.length-(run.open?1:0);i++){
   const p=ps[i],q=ps[(i+1)%ps.length],a=pointKey(p),b=pointKey(q);
   if(a===b)continue;
   if(!nodes.has(a))nodes.set(a,{p,next:new Set()});
   if(!nodes.has(b))nodes.set(b,{p:q,next:new Set()});
   nodes.get(a).next.add(b);nodes.get(b).next.add(a);
  }
 }
 for(const loop of planar)for(const p of loop.points)used.add(pointKey([...p,loop.z]));
 for(const start of nodes.keys()){
  if(used.has(start))continue;
  const points=[];let prev=null,id=start;
  do{
   if(used.has(id))break;
   used.add(id);
   const node=nodes.get(id);
   if(node.next.size!==2)break;
   points.push(node.p);
   const [a,b]=node.next;[prev,id]=[id,a===prev?b:a];
  }while(id!==start&&points.length<=512);
  if(id!==start||points.length<3||points.length>512)continue;
  const z=points[0][2],xy=points.map(p=>p.slice(0,2));
  if(points.some(p=>Math.abs(p[2]-z)>1e-5))continue;
  let normalized;
  try{normalized=root.CamPolygonPocket.normalize(xy).points;}catch{continue;}
  const side=sectionSide(normalized,z,triangles);
  if(!side)continue;
  rings.push({id:'step-level-'+hash(points.map(pointKey).join('|')),points:normalized,z,side});
 }
 return rings;
}
// Intersect a horizontal slice just below the rim with a scanline through
// its left wall. Odd/even crossings distinguish a bore from an outer boss.
function sectionSide(ps,z,triangles){
 const ys=ps.map(p=>p[1]),y=Math.min(...ys)+.4731*(Math.max(...ys)-Math.min(...ys));
 const cross=(a,b)=>a[0]+(y-a[1])*(b[0]-a[0])/(b[1]-a[1]);
 let x=Infinity;
 for(let i=0;i<ps.length;i++){
  const a=ps[i],b=ps[(i+1)%ps.length];
  if((a[1]>y)!==(b[1]>y))x=Math.min(x,cross(a,b));
 }
 for(const h of [z-.00001,z+.00001]){
  const hits=[];
  for(const t of triangles){
   if(t.every(p=>p[2]>h)||t.every(p=>p[2]<=h))continue;
   const line=[];
   for(let i=0;i<3;i++){
    const a=t[i],b=t[(i+1)%3];
    if((a[2]>h)===(b[2]>h))continue;
    const k=(h-a[2])/(b[2]-a[2]);
    line.push([a[0]+k*(b[0]-a[0]),a[1]+k*(b[1]-a[1])]);
   }
   if(line.length===2&&(line[0][1]>y)!==(line[1][1]>y))hits.push(cross(...line));
  }
  if(!hits.length||hits.length%2)continue;
  hits.sort((a,b)=>a-b);
  const i=hits.reduce((best,p,j)=>Math.abs(p-x)<Math.abs(hits[best]-x)?j:best,0);
  if(Math.abs(hits[i]-x)<.1)return i%2?'inside':'outside';
 }
 return null;
}
function edges(source){const out=[],seen=new Set();for(const wire of (source?.wires||[]).flatMap(levelRuns).sort((a,b)=>Number(!!a.open)-Number(!!b.open))){if(!Array.isArray(wire.points)||wire.points.length<2)continue;let ps=wire.points.map(p=>p.slice());if(ps.some(p=>p.length!==3||!p.every(Number.isFinite)))continue;const z=ps[0][2];if(ps.some(p=>Math.abs(p[2]-z)>EPS))continue;const closed=!wire.open||dist(ps[0],ps.at(-1))<1e-7;if(closed&&ps.length>2&&dist(ps[0],ps.at(-1))<1e-7)ps.pop();if(ps.length<2)continue;const curves=(wire.segments||[]).filter(s=>s.kind==='circle'&&s.center&&Number.isFinite(s.radius)&&s.radius>0),parts=[];
 for(let i=0;i<ps.length-(closed?0:1);i++){const a=ps[i],b=ps[(i+1)%ps.length];if(dist(a,b)<1e-7)continue;const circle=curves.find(c=>Math.abs(c.center[2]-z)<EPS&&[a,b].every(p=>Math.abs(dist(p,c.center)-c.radius)<EPS));parts.push({points:[a.slice(0,2),b.slice(0,2)],kind:circle?'arc':'line',circle:circle?circle.center.map(v=>v.toFixed(5)).join('/')+'/'+circle.radius.toFixed(5):null});}
 const compatible=(a,b)=>{if(a.kind!==b.kind||a.circle!==b.circle)return false;if(a.kind==='arc')return true;const p=a.points.at(-2),q=a.points.at(-1),r=b.points[1],u=[q[0]-p[0],q[1]-p[1]],v=[r[0]-q[0],r[1]-q[1]];return Math.abs(u[0]*v[1]-u[1]*v[0])<1e-7*Math.max(1,Math.hypot(...u)*Math.hypot(...v))&&u[0]*v[0]+u[1]*v[1]>0;};
 const groups=[];for(const p of parts){const prev=groups.at(-1);if(prev&&compatible(prev,p))prev.points.push(...p.points.slice(1));else groups.push(copy(p));}if(closed&&groups.length>1&&compatible(groups.at(-1),groups[0])){groups[0]={...groups[0],points:[...groups.at(-1).points,...groups[0].points.slice(1)]};groups.pop();}
 for(const group of groups){let points=group.points;if(group.kind==='line')points=[points[0],points.at(-1)];if(points.length>MAX_POINTS)continue;const forward=points.map(p=>p.map(v=>v.toFixed(5)).join('/')).join('|'),back=points.slice().reverse().map(p=>p.map(v=>v.toFixed(5)).join('/')).join('|'),key=z.toFixed(5)+'/'+(forward<back?forward:back);if(seen.has(key))continue;seen.add(key);out.push({id:'edge-'+hash(key),kind:group.kind,points:points.map(point),z,wireId:wire.id});}
 }if(out.length>4096)fail('Zu viele Einzelkanten / Too many individual edges');return out;}
function empty(z){if(!Number.isFinite(z)||Math.abs(z)>1e6)fail('Ungültige Ebene / Invalid plane');return {version:VERSION,z,segments:[],closed:false};}
// Recover the circle from the selected STEP samples even after reversing a chain.
function arcInfo(edge){
 const ps=edge?.points;
 if(edge?.edgeKind!=='arc'||!ps||ps.length<3)fail('Kreisbogen wählen / Select a circular arc');
 const [x,y]=ps[0],mid=ps[Math.floor(ps.length/2)],end=ps.at(-1);
 const a=mid[0]-x,b=mid[1]-y,c=end[0]-x,d=end[1]-y,det=2*(a*d-b*c);
 if(Math.abs(det)<1e-10)fail('Kreis nicht eindeutig / Ambiguous circle');
 const center=point([x+((a*a+b*b)*d-(c*c+d*d)*b)/det,y+((c*c+d*d)*a-(a*a+b*b)*c)/det]);
 const radius=dist(center,ps[0]),dir=Math.sign(det);
 if(radius<EPS||ps.some(p=>Math.abs(dist(center,p)-radius)>EPS))fail('Kein eindeutiger Radius / No unique radius');
 return {center,radius,dir};
}
function arcBridge(left,right){
 const {center:[x,y],radius,dir}=arcInfo(left),next=arcInfo(right);
 const a=left.points.at(-1),b=right.points[0];
 if(dist([x,y],next.center)>EPS||Math.abs(radius-next.radius)>EPS||dir!==next.dir)
  fail('Kreismittelpunkt, Radius oder Richtung passen nicht. / Circle center, radius or direction mismatch.');
 const start=Math.atan2(a[1]-y,a[0]-x),end=Math.atan2(b[1]-y,b[0]-x),tau=2*Math.PI;
 const sweep=dir*((dir*(end-start)+tau)%tau);
 const count=Math.max(2,Math.ceil(Math.abs(sweep)/Math.min(tau/192,2*Math.acos(Math.max(0,1-.004/radius)))));
 if(count>MAX_POINTS)fail('Zu viele Bogenpunkte / Too many arc points');
 const points=[a.slice()];
 for(let i=1;i<count;i++){
  const t=start+sweep*i/count;
  points.push([x+radius*Math.cos(t),y+radius*Math.sin(t)]);
 }
 points.push(b.slice());
 return {kind:'bridge',curve:'arc',confirmed:true,points};
}
function checkArc(d,s,i){
 const parts=d.segments,left=parts[i-1]||(d.closed&&parts.at(-1)),right=parts[i+1]||(d.closed&&parts[0]);
 const expected=arcBridge(left,right).points;
 if(s.points.length!==expected.length||expected.some((p,j)=>!near(p,s.points[j])))fail('Ungültige Radiusverbindung / Invalid arc bridge');
}
function validate(d){if(!d||d.version!==VERSION||!Number.isFinite(d.z)||!Array.isArray(d.segments)||d.segments.length>MAX_SEGMENTS||typeof d.closed!=='boolean')fail('Ungültige Kette / Invalid chain');let total=0,last=null;for(const s of d.segments){if(!['edge','bridge'].includes(s.kind)||!Array.isArray(s.points)||s.points.length<2||s.kind==='edge'&&typeof s.sourceId!=='string'||s.kind==='bridge'&&((s.curve==='arc'?s.points.length<3:s.points.length!==2)||s.confirmed!==true))fail('Unbestätigte Verbindung oder ungültige Kante / Unconfirmed bridge or invalid edge');s.points.forEach(point);if(last&&!near(last,s.points[0]))fail('Offene Lücke ohne Verbindung / Open gap without bridge');if(s.points.some((p,i)=>i&&dist(p,s.points[i-1])<1e-8))fail('Doppelte Punkte / Duplicate points');total+=s.points.length-1;last=s.points.at(-1);}d.segments.forEach((s,i)=>{if(s.kind==='bridge'&&s.curve==='arc')checkArc(d,s,i);});if(total>MAX_POINTS)fail('Zu viele Konturpunkte / Too many contour points');if(d.closed&&(!d.segments.length||!near(d.segments[0].points[0],last)))fail('Kontur nicht geschlossen / Contour not closed');return d;}
function append(d,edge,{bridgeGap=false,reverse=false,roundGap=false}={}){validate(d);if(d.closed)fail('Kontur ist bereits geschlossen / Contour is already closed');if(!edge||!Array.isArray(edge.points)||Math.abs(edge.z-d.z)>EPS)fail('Kante liegt auf anderer Ebene / Edge lies on another plane');if(d.segments.some(s=>s.sourceId===edge.id))fail('Kante bereits gewählt / Edge already selected');const out=copy(d),ps=edge.points.map(point),tail=out.segments.at(-1)?.points.at(-1);if(tail){if(dist(tail,ps.at(-1))<dist(tail,ps[0]))ps.reverse();}else if(reverse)ps.reverse();if(tail&&!near(tail,ps[0])){if(!bridgeGap&&!roundGap)fail('Lücke: Lücken gerade verbinden aktivieren / Gap: enable straight gap bridges');out.segments.push(roundGap?arcBridge(out.segments.at(-1),{edgeKind:edge.kind,points:ps}):{kind:'bridge',confirmed:true,points:[tail.slice(),ps[0].slice()]});}else if(tail)ps[0]=tail.slice();out.segments.push({kind:'edge',sourceId:edge.id,edgeKind:edge.kind,points:ps});if(near(ps.at(-1),out.segments[0].points[0])){out.segments.at(-1).points[out.segments.at(-1).points.length-1]=out.segments[0].points[0].slice();out.closed=true;}validate(out);if(out.closed)polygon(out);return out;}
function close(d,roundGap=false){validate(d);if(d.closed){polygon(d);return copy(d);}if(!d.segments.length)fail('Zuerst Kanten wählen / Select edges first');const out=copy(d),a=out.segments.at(-1).points.at(-1),b=out.segments[0].points[0];if(!near(a,b))out.segments.push(roundGap?arcBridge(out.segments.at(-1),out.segments[0]):{kind:'bridge',confirmed:true,points:[a.slice(),b.slice()]});else out.segments.at(-1).points[out.segments.at(-1).points.length-1]=b.slice();out.closed=true;validate(out);polygon(out);return out;}
function reverse(d){validate(d);return {...copy(d),segments:d.segments.slice().reverse().map(s=>({...copy(s),points:s.points.slice().reverse().map(point)}))};}
const orient=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
function intersects(a,b,c,d){const box=(p,a,b)=>p[0]>=Math.min(a[0],b[0])-1e-7&&p[0]<=Math.max(a[0],b[0])+1e-7&&p[1]>=Math.min(a[1],b[1])-1e-7&&p[1]<=Math.max(a[1],b[1])+1e-7,A=orient(a,b,c),B=orient(a,b,d),C=orient(c,d,a),D=orient(c,d,b);return A*B<0&&C*D<0||Math.abs(A)<1e-7&&box(c,a,b)||Math.abs(B)<1e-7&&box(d,a,b)||Math.abs(C)<1e-7&&box(a,c,d)||Math.abs(D)<1e-7&&box(b,c,d);}
function polygon(d){validate(d);if(!d.closed)fail('Kontur zuerst schließen / Close contour first');const pts=[];for(const s of d.segments)for(const p of s.points)if(!pts.length||!near(pts.at(-1),p))pts.push(point(p));if(near(pts[0],pts.at(-1)))pts.pop();if(pts.length<3||pts.length>MAX_POINTS)fail('Mindestens drei Konturpunkte wählen / Select at least three contour points');for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){if(j===i+1||i===0&&j===pts.length-1)continue;if(intersects(pts[i],pts[(i+1)%pts.length],pts[j],pts[(j+1)%pts.length]))fail('Kontur kreuzt oder berührt sich selbst / Contour crosses or touches itself');}const area=pts.reduce((a,p,i)=>a+p[0]*pts[(i+1)%pts.length][1]-p[1]*pts[(i+1)%pts.length][0],0)/2;if(Math.abs(area)<1e-6)fail('Kontur hat keine Fläche / Contour has no area');return pts;}
function reference(d,{side='outside',meshVersion}={}){const points=polygon(d),startZ=Number(d.z);if(!['inside','outside'].includes(side)||!Number.isFinite(startZ)||startZ<=0)fail('Konturseite oder Start-Z ungültig / Invalid side or start Z');return {id:'chain-'+hash(JSON.stringify(d)),side,z:startZ,points,chain:copy(d),meshVersion};}
function verifyReference(ref){if(!ref?.chain)return true;if(!['inside','outside'].includes(ref.side)||!Number.isFinite(ref.z)||ref.z<=0)fail('Ungültige Konturreferenz / Invalid contour reference');const points=polygon(ref.chain);if(!Array.isArray(ref.points)||points.length!==ref.points.length||points.some((p,i)=>!near(p,ref.points[i])))fail('Gespeicherte Kontur weicht von der Kette ab / Saved contour differs from chain');return true;}
function resolve(ref,source,meshVersion){try{verifyReference(ref);if(!ref.chain)return null;const candidates=edges(source);for(const s of ref.chain.segments){if(s.kind==='bridge')continue;const matches=e=>Math.abs(e.z-ref.chain.z)<EPS&&e.points.length===s.points.length&&(e.points.every((p,i)=>near(p,s.points[i]))||e.points.every((p,i)=>near(p,s.points[s.points.length-1-i])));if(!candidates.some(matches))return null;}return {...copy(ref),z:Number(ref.chain.z),meshVersion};}catch{return null;}}

// Explicit draft only: bridge straight supporting-side openings; never replace by a convex hull.
function outlinePoints(input){let ps=input.map(p=>point(p.slice(0,2)));if(ps.length>1&&near(ps[0],ps.at(-1)))ps.pop();ps=ps.filter((p,i)=>!i||!near(p,ps[i-1]));let changed=true;while(changed&&ps.length>3){changed=false;for(let i=0;i<ps.length;i++){const a=ps[(i+ps.length-1)%ps.length],b=ps[i],c=ps[(i+1)%ps.length],u=[b[0]-a[0],b[1]-a[1]],v=[c[0]-b[0],c[1]-b[1]];if(Math.abs(u[0]*v[1]-u[1]*v[0])<1e-8*Math.max(1,Math.hypot(...u)*Math.hypot(...v))&&u[0]*v[0]+u[1]*v[1]>0){ps.splice(i,1);changed=true;break;}}}return ps;}
function equivalent(a,b){a=outlinePoints(a);b=outlinePoints(b);if(a.length!==b.length)return false;return b.some((p,k)=>near(p,a[0])&&[1,-1].some(sign=>a.every((q,i)=>near(q,b[(k+sign*i+b.length)%b.length]))));}
function outerDraft(source,reference){if(reference?.side!=='outside'||!Array.isArray(reference.points))fail('Außenkontur oder Außenkantenkette wählen / Select an outside contour or outside edge chain');let base;if(reference.chain){verifyReference(reference);if(!resolve(reference,source,0))fail('Kantenkette passt nicht zum Modell / Edge chain does not match model');base=copy(reference.chain);}else{const wires=(source?.wires||[]).filter(w=>Array.isArray(w.points)&&w.points.length>=3&&w.points.every(p=>p.length===3&&p.every(Number.isFinite)&&Math.abs(p[2]-reference.z)<EPS)&&equivalent(w.points,reference.points));if(!wires.length)fail('Außenkontur passt nicht zum Modell / Outside contour does not match model');const segments=edges({wires:[wires[0]]}).map(e=>({kind:'edge',sourceId:e.id,edgeKind:e.kind,points:e.points.map(point)}));base={...empty(reference.z),segments,closed:true};}const all=polygon(base),area=all.reduce((s,p,i)=>s+orient([0,0],p,all[(i+1)%all.length]),0);if(Math.abs(area)<1e-6)fail('Kontur hat keine Fläche / Contour has no area');const sign=Math.sign(area);let segments=copy(base.segments);
 const support=s=>s.kind==='edge'&&s.edgeKind==='line'&&all.every(p=>sign*orient(s.points[0],s.points.at(-1),p)>=-1e-7*Math.max(1,dist(s.points[0],s.points.at(-1))));let count=0;
 for(let iteration=0;iteration<MAX_SEGMENTS;iteration++){let found=false;for(let i=0;i<segments.length&&!found;i++){const a=segments[i];if(!support(a))continue;const x=a.points[0],y=a.points.at(-1),u=[y[0]-x[0],y[1]-x[1]],len=Math.hypot(...u);for(let step=2;step<segments.length-1;step++){const j=(i+step)%segments.length,b=segments[j];if(!support(b))continue;const p=b.points[0],q=b.points.at(-1),v=[q[0]-p[0],q[1]-p[1]];if(Math.abs(orient(x,y,p))>1e-7*len||Math.abs(orient(x,y,q))>1e-7*len||u[0]*v[0]+u[1]*v[1]<=0||(p[0]-y[0])*u[0]+(p[1]-y[1])*u[1]<=EPS*len)continue;const rotated=segments.slice(i).concat(segments.slice(0,i));if(!rotated.slice(1,step).some(s=>s.kind==='edge'))continue;segments=[rotated[0],{kind:'bridge',confirmed:true,points:[y.slice(),p.slice()]},...rotated.slice(step)];count++;found=true;break;}}if(!found)break;}
 if(!count)fail('Keine gerade Taschenöffnung erkannt. Einzelkanten verwenden / No straight pocket opening detected; use individual edges');const draft={...empty(base.z),segments,closed:true};polygon(draft);return {draft,bridgeCount:draft.segments.filter(s=>s.kind==='bridge').length};}

function assertHeight(ref,startZ){if(!ref)return true;const z=Number(ref.chain?.z??ref.z);if(!Number.isFinite(z)||!Number.isFinite(Number(ref.z))||Math.abs(Number(ref.z)-z)>1e-5||!Number.isFinite(Number(startZ))||Math.abs(Number(startZ)-z)>1e-5)fail('Modellhöhenbezug geändert. Kanten neu übernehmen und Bahn neu berechnen / Model height reference changed; reselect edges and recalculate');return true;}
const api={arcInfo,supplementalRings,assertHeight,outerDraft,VERSION,edges,empty,validate,append,close,reverse,polygon,reference,verifyReference,resolve};root.CPFContourChain=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(globalThis);
