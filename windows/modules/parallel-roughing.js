/* Conventional parallel open-stock roughing around automatically recognized islands. */
(function(root){'use strict';
function boundaryContour(raw,distance,gridCell){
 const g=root.CamPolygonPocket,ring=g.normalize(raw).points.slice(),cross=(a,b,c)=>(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]);
 const sorted=ring.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]),lower=[],upper=[];for(const p of sorted){while(lower.length>1&&cross(lower.at(-2),lower.at(-1),p)<=1e-10)lower.pop();lower.push(p);}for(const p of sorted.slice().reverse()){while(upper.length>1&&cross(upper.at(-2),upper.at(-1),p)<=1e-10)upper.pop();upper.push(p);}const hull=lower.slice(0,-1).concat(upper.slice(0,-1));
 const segmentDistance=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy)));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy);};
 const tolerance=Array.isArray(gridCell)&&gridCell.every(Number.isFinite)?Math.hypot(...gridCell)+1e-6:1e-6,indent=Math.max(...ring.map(p=>Math.min(...hull.map((a,i)=>segmentDistance(p,a,hull[(i+1)%hull.length])))));
 // Only smooth raster stair steps within the known conservative projection cell.
 let contour=indent<=tolerance?hull:ring;const area=contour.reduce((n,a,i)=>{const b=contour[(i+1)%contour.length];return n+a[0]*b[1]-b[0]*a[1];},0);if(area<0)contour=contour.slice().reverse();
 const D=distance+.006,maxAngle=Math.min(Math.PI/12,2*Math.acos((distance+.001)/D)),out=[];
 for(let i=0;i<contour.length;i++){const a=contour[(i+contour.length-1)%contour.length],b=contour[i],c=contour[(i+1)%contour.length],u=[b[0]-a[0],b[1]-a[1]],v=[c[0]-b[0],c[1]-b[1]],L=Math.hypot(...u),M=Math.hypot(...v),n=[u[1]/L,-u[0]/L],m=[v[1]/M,-v[0]/M],turn=u[0]*v[1]-u[1]*v[0];
  if(turn>1e-10){const start=Math.atan2(n[1],n[0]),angle=Math.atan2(n[0]*m[1]-n[1]*m[0],n[0]*m[0]+n[1]*m[1]),steps=Math.max(1,Math.ceil(angle/maxAngle));for(let j=0;j<=steps;j++){const t=start+angle*j/steps;out.push([b[0]+D*Math.cos(t),b[1]+D*Math.sin(t)]);}}
  else if(turn< -1e-10){const p=[b[0]+n[0]*D,b[1]+n[1]*D],q=[b[0]+m[0]*D,b[1]+m[1]*D],t=((q[0]-p[0])*v[1]-(q[1]-p[1])*v[0])/turn;out.push([p[0]+t*u[0],p[1]+t*u[1]]);}
  else out.push([b[0]+m[0]*D,b[1]+m[1]*D]);
 }
 try{return g.normalize(out).points;}catch{throw Error('Konturumfahrt geometrisch nicht eindeutig. Kleineres Werkzeug verwenden oder Kontur nachfahren ausschalten.');}
}
// Successive complete offsets clipped against a clearance rectangle. The
// seam follows the farthest corner, so its first descent is outside stock.
function profileWall(ring,center,R){
 const geometry=root.FertigungsstudioAdaptiveRecognition||(typeof require==='function'?require('./adaptive-recognition.js'):null);
 const n=96,r=R/Math.cos(Math.PI/n);
 const offsets=Array.from({length:n},(_,i)=>[r*Math.cos(i*2*Math.PI/n),r*Math.sin(i*2*Math.PI/n)]);
 // Circumscribed tool discs and tangent lines bound each edge capsule.
 return geometry.radialCover(center,add=>{
  ring.forEach((a,i)=>{
   const b=ring[(i+1)%ring.length],u=b[0]-a[0],v=b[1]-a[1],d=R/Math.hypot(u,v);
   for(const f of [d,-d])add([a[0]-v*f,a[1]+u*f],[b[0]-v*f,b[1]+u*f]);
   const circle=offsets.map(([x,y])=>[a[0]+x,a[1]+y]);
   circle.forEach((p,j)=>add(p,circle[(j+1)%n]));
  });
 });
}
function profileRows(wall,[x,y],w,h,r,ae,passes,round){
 // March from an expanded cylinder to the protected profile on the same rays.
 // When the projection is off-centre, solve for each ray's positive intersection.
 const cx=x-w/2,cy=y-h/2,outer=w/2+r+.2;
 let gap=0;
 const shifts=wall.map(([a,b])=>{
  const u=a-x,v=b-y,pad=r+.2;
  const dot=u*cx+v*cy,len2=u*u+v*v;
  const t=round?Math.max(0,(Math.sqrt(dot*dot+len2*(outer*outer-cx*cx-cy*cy))-dot)/len2-1):Math.max(0,Math.min(u?((u>0?w+pad:-pad)-x)/u:Infinity,v?((v>0?h+pad:-pad)-y)/v:Infinity)-1);
  gap=Math.max(gap,Math.hypot(u,v)*t);return [u*t,v*t];
 });
 const count=Math.max(1,Math.ceil(gap/(.98*Math.min(ae,r))));
 if((count+1)*passes*wall.length>95000)throw Error('Zu viele Bahnsegmente.');
 return Array.from({length:count+1},(_,j)=>wall.map((p,i)=>p.map((a,k)=>a+shifts[i][k]*(1-j/count))));
}
function radialRows(ring,w,h,r,margin,R,ae,passes,progress,round){
 const xs=ring.map(p=>p[0]),ys=ring.map(p=>p[1]),x=(Math.min(...xs)+Math.max(...xs))/2,y=(Math.min(...ys)+Math.max(...ys))/2;
 const radii=ring.map(p=>Math.hypot(p[0]-x,p[1]-y)),radius=Math.max(...radii);
 if(ring.length<24||radius-Math.min(...radii)>.0001)return null;
 const inner=radius+R+.001,dx=x>w/2?-x:w-x,dy=y>h/2?-y:h-y;
 if(round&&Math.hypot(x-w/2,y-h/2)>.0001)return null;
  const outer=(round?w/2:Math.hypot(dx,dy))+r+.15,angle=Math.atan2(dy,dx);
 if(inner>=outer||Math.min(x,y,w-x,h-y)+margin<=inner+.02)return null;
 const count=Math.ceil((outer-inner)/(.99*Math.min(ae,r))),n=Math.max(48,Math.ceil(Math.PI/Math.acos(outer/(outer+Math.min(.01,ae*.05)))));
 if(count>2000||n>2048||(count+1)*n*passes>300000)throw Error('Zu viele Kreisbahnen / Too many circular passes');
 const loops=[];
 for(let j=0;j<=count;j++){
  const radius=(outer-(outer-inner)*j/count)/Math.cos(Math.PI/n);
  let points=Array.from({length:n},(_,i)=>[x+radius*Math.cos(angle+2*Math.PI*i/n),y+radius*Math.sin(angle+2*Math.PI*i/n)]);
  for(const [k,sign,edge] of [[0,1,-margin],[0,-1,w+margin],[1,1,-margin],[1,-1,h+margin]]){
   const next=[];
   for(let i=0;i<points.length;i++){
    const a=points[i],b=points[(i+1)%points.length],inA=sign*(a[k]-edge)>=0,inB=sign*(b[k]-edge)>=0;
    if(inA)next.push(a);
    if(inA!==inB)next.push(a.map((v,l)=>v+(b[l]-v)*(edge-a[k])/(b[k]-a[k])));
   }
   points=next;
  }
  const seam=[x+radius*Math.cos(angle),y+radius*Math.sin(angle)];
  let first=0;
  const d=p=>Math.hypot(p[0]-seam[0],p[1]-seam[1]);
  for(let i=1;i<points.length;i++)if(d(points[i])<d(points[first]))first=i;
  loops.push(points.slice(first).concat(points.slice(0,first)));
  if(j%10===0)progress({parallel:true,row:j,rows:count});
 }
 return loops;
}
function plan(o,progress=()=>{}){if(o.method==='parallel-long'){const swap=o.stock[1]>o.stock[0],xy=p=>[p[1],p[0],...p.slice(2)],options={...o,lockAxis:true,method:'parallel',stock:swap?[o.stock[1],o.stock[0],o.stock[2]]:o.stock,islands:swap?(o.islands||[]).map(r=>r.map(xy)):o.islands,recognition:swap&&o.recognition?{...o.recognition,radialCenter:o.recognition.radialCenter?.slice().reverse(),gridCell:o.recognition.gridCell?.slice().reverse()}:o.recognition},out=plan(options,progress);if(swap){out.stock={min:xy(out.stock.min),max:xy(out.stock.max)};out.start=xy(out.start);out.moves=out.moves.map(m=>({...m,to:xy(m.to)}));out.roughing.envelope=out.roughing.envelope.map(xy);out.roughing.boundaryContours=out.roughing.boundaryContours.map(c=>({...c,points:c.points.map(xy)}));}out.roughing.orientation='long-edge';out.roughing.axis=swap?[0,1]:[1,0];verify(out,o);return out;}
 const g=root.CamPolygonPocket;if(!g)throw Error('Polygon-Geometrie fehlt.');
 const num=(x,label,min=0,max=100000)=>{if(!Number.isFinite(x)||x<min||x>max)throw Error(label+': ungültiger Wert.');return x;};
 const [w,h,top]=(o.stock||[]).map(x=>num(x,'Rohteil',.001));if(!w||!h||!top)throw Error('Rohteil fehlt.');
 const diameter=num(o.diameter,'Durchmesser',.01),r=diameter/2,side=num(o.sideAllowance||0,'Seitliches Aufmaß',0,Math.max(diameter,o.allowanceLimit||0)),floor=num(o.floorAllowance||0,'Bodenaufmaß',0,top),target=num(o.targetZ,'Zielhöhe',0,top),bottom=target+floor,ap=num(o.stepdown,'Tiefenzustellung',.001,top),ae=num(o.engagement,'Seitliche Zustellung',diameter*.03,diameter*.8),clearance=num(o.clearance,'Sicherheit',.001),feed=num(o.feed,'Schnittvorschub',.001),plunge=num(o.plunge,'Eintauchvorschub',.001),length=num(o.cuttingLength,'Schneidenlänge',.001),cutTop=num(o.startZ??top,'Zielhöhe / Start der Bearbeitung',bottom,top),passes=Math.max(1,Math.ceil((cutTop-bottom)/ap-1e-9));
 if(!o.floorFinish&&cutTop<=bottom+1e-7)throw Error('Endhöhe mit Bodenaufmaß muss unter der Starthöhe liegen.');
 if(bottom>=top||top-bottom>length+1e-7||passes>200)throw Error('Zielhöhe, Tiefenzustellung oder Schneidenlänge passen nicht.');if(!Number.isInteger(o.toolNumber)||o.toolNumber<1||o.toolNumber>9999)throw Error('Werkzeugnummer ungültig.');
 const round=o.stockShape==='cylinder';
 if(round&&Math.abs(w-h)>1e-6)throw Error('Zylinderabmessungen stimmen nicht überein.');
 const stock={min:[0,0,0],max:[w,h,top],...(round?{shape:'cylinder',axis:'z',diameter:w,length:top}:{})};
 const margin=r+side+1,envelope=[[-3*margin,-3*margin],[w+3*margin,-3*margin],[w+3*margin,h+3*margin],[-3*margin,h+3*margin]],R=r+side+.004;
 const center=o.recognition?.radialCenter,rings=g.validateIslands(o.recognition?.mode==='full-mesh-conservative-projection'||center?envelope:[[0,0],[w,0],[w,h],[0,h]],o.islands||[]);
 const index=rings.map(points=>({points,x:Math.min(...points.map(p=>p[0])),X:Math.max(...points.map(p=>p[0])),y:Math.min(...points.map(p=>p[1])),Y:Math.max(...points.map(p=>p[1]))}));
 const nearby=(a,b,rad)=>index.filter(q=>q.X>=Math.min(a[0],b[0])-rad&&q.x<=Math.max(a[0],b[0])+rad&&q.Y>=Math.min(a[1],b[1])-rad&&q.y<=Math.max(a[1],b[1])+rad).map(q=>q.points);
 const safePoint=p=>g.clearPoint(p,envelope,R*R,nearby(p,p,R)),safeSegment=(a,b)=>g.clearSegment(a,b,envelope,R*R,nearby(a,b,R));
 const step=Math.max(diameter/3,Math.max(w,h)/300),min=-margin,nx=Math.ceil((w+2*margin)/step)+1,ny=Math.ceil((h+2*margin)/step)+1,count=nx*ny;if(count>100000)throw Error('Rohteil für das Werkzeug zu groß.');
 const at=id=>[min+(id%nx)*step,min+Math.floor(id/nx)*step],valid=new Int8Array(count),edgeCache=new Int8Array(count*2),queue=new Int32Array(count),seen=new Uint32Array(count),parents=new Int32Array(count);let generation=0;
 const validNode=id=>{if(!valid[id])valid[id]=safePoint(at(id))?1:-1;return valid[id]===1;},edge=(a,b)=>{const k=Math.min(a,b)*2+(Math.abs(a-b)===nx?1:0);if(!edgeCache[k])edgeCache[k]=safeSegment(at(a),at(b))?1:-1;return edgeCache[k]===1;};
 const automatic=!o.lockAxis&&o.cutMode!=='walls';
 let axis=automatic&&h>w?[0,1]:[1,0];
 if(automatic&&rings.length===1){
  const ring=rings[0];let best=diameter;
  for(let i=0;i<ring.length;i++){
   const p=ring[i],q=ring[(i+1)%ring.length],x=q[0]-p[0],y=q[1]-p[1],l=Math.hypot(x,y);
   if(l>best){best=l;const k=(x<0||(!x&&y<0))?-l:l;axis=[x/k,y/k];}
  }
 }
 const [C,S]=axis,project=([x,y])=>[x*C+y*S,-x*S+y*C];
 const local=rings.map(ring=>ring.map(project)),origin=project([w/2,h/2]),vs=round?[origin[1]-w/2,origin[1]+w/2]:[0,-w*S,h*C,h*C-w*S],vMin=Math.min(...vs),vMax=Math.max(...vs);
 const material=root.CPFMaterialLinks||(typeof require==='function'?require('./material-links.js'):null);
 if(!material)throw Error('Materialprüfung fehlt / Material check missing');
 const history=material.create({diameter,engagement:ae,stock,clearanceZ:top+clearance});
 const wall=center&&rings.length===1?profileWall(rings[0],center,R):null;
 const loops=automatic&&rings.length===1?wall?profileRows(wall,center,w,h,r,ae,passes,round):radialRows(rings[0],w,h,r,margin,R,ae,passes,progress,round):null;
 const firstV=vMin-r,firstU=origin[0]-Math.sqrt((w/2+r+.2)**2-(w/2+r)**2);
 const startXY=(loops?loops[0][0]:round?[firstU*C-firstV*S,firstU*S+firstV*C]:[min,min]).map(v=>Math.round(v*1e8)/1e8),trace=[];let here=startXY,links=0;
 function append(p,kind){const point=p.map(v=>Math.round(v*1e8)/1e8);if(Math.hypot(point[0]-here[0],point[1]-here[1])<1e-8)return;if(o.cutMode!=='walls')history.add([...here,bottom],[...point,bottom],{motion:'feed'});const last=trace.at(-1),prev=trace.length>1?trace.at(-2).point:startXY;if(last?.kind===kind){const a=[here[0]-prev[0],here[1]-prev[1]],b=[point[0]-here[0],point[1]-here[1]];if(Math.abs(a[0]*b[1]-a[1]*b[0])<1e-8&&a[0]*b[0]+a[1]*b[1]>=0){last.point=point;here=point;return;}}trace.push({point,kind});here=point;if((trace.length+2)*passes>95000)throw Error('Zu viele Bahnsegmente. Weniger Tiefenlagen oder groesseres Werkzeug waehlen.');}
 function anchor(p){const cx=Math.round((p[0]-min)/step),cy=Math.round((p[1]-min)/step),candidates=[];for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){const x=cx+i,y=cy+j;if(x<0||y<0||x>=nx||y>=ny)continue;const id=y*nx+x,c=at(id);candidates.push({id,p:c,d:(c[0]-p[0])**2+(c[1]-p[1])**2});}candidates.sort((a,b)=>a.d-b.d);for(const q of candidates)if(validNode(q.id)&&safeSegment(p,q.p))return q.id;throw Error('Kein sicherer Verbindungsweg. Kleineres Werkzeug oder separate Taschenstrategie verwenden.');}
 function route(p){if(safeSegment(here,p)){append(p,'link');links++;return;}const from=anchor(here),to=anchor(p);generation++;let read=0,write=1;queue[0]=from;seen[from]=generation;parents[from]=-1;while(read<write&&seen[to]!==generation){const a=queue[read++],x=a%nx,y=Math.floor(a/nx);for(const b of [x? a-1:-1,x+1<nx?a+1:-1,y?a-nx:-1,y+1<ny?a+nx:-1])if(b>=0&&seen[b]!==generation&&validNode(b)&&edge(a,b)){seen[b]=generation;parents[b]=a;queue[write++]=b;}}if(seen[to]!==generation)throw Error('Kein sicherer Verbindungsweg. Kleineres Werkzeug oder separate Taschenstrategie verwenden.');const chain=[];for(let a=to;a!==from;a=parents[a])chain.push(a);append(at(from),'link');for(const a of chain.reverse())append(at(a),'link');append(p,'link');links++;}
 function intervals(y,lo,hi){const blocked=[];
  for(const ring of local){const crossing=[];for(let i=0;i<ring.length;i++){const a=ring[i],b=ring[(i+1)%ring.length];if((a[1]>y)!==(b[1]>y))crossing.push(a[0]+(y-a[1])*(b[0]-a[0])/(b[1]-a[1]));
    const candidates=[];for(const p of [a,b])if(Math.abs(y-p[1])<=R){const d=Math.sqrt(Math.max(0,R*R-(y-p[1])**2));candidates.push(p[0]-d,p[0]+d);}const vx=b[0]-a[0],vy=b[1]-a[1],len=Math.hypot(vx,vy);if(len>1e-12){const ox=-vy/len*R,oy=vx/len*R,quad=[[a[0]+ox,a[1]+oy],[b[0]+ox,b[1]+oy],[b[0]-ox,b[1]-oy],[a[0]-ox,a[1]-oy]];for(let k=0;k<4;k++){const p=quad[k],q=quad[(k+1)%4];if((p[1]>y)!==(q[1]>y))candidates.push(p[0]+(y-p[1])*(q[0]-p[0])/(q[1]-p[1]));if(Math.abs(p[1]-y)<1e-10)candidates.push(p[0]);}}
    if(candidates.length)blocked.push([Math.min(...candidates),Math.max(...candidates)]);
   }crossing.sort((a,b)=>a-b);for(let i=0;i+1<crossing.length;i+=2)blocked.push([crossing[i],crossing[i+1]]);
  }
  blocked.sort((a,b)=>a[0]-b[0]);const merged=[];for(const p of blocked){const last=merged.at(-1);if(last&&p[0]<=last[1]+1e-7)last[1]=Math.max(last[1],p[1]);else merged.push(p.slice());}const free=[];let x=lo;for(const [a,b]of merged){if(a>x+1e-6)free.push([x,Math.min(hi,a-.0002)]);x=Math.max(x,b+.0002);}if(x<hi)free.push([x,hi]);return free.filter(([a,b])=>b-a>.0001);
 }
 // Group adjacent passes by connected span, so an island does not cause
 // repeated crossings of the stock. Try the accessible end of each pass first.
 const rows=Math.ceil((vMax-vMin+diameter)/(.98*Math.min(ae,r)));
 if(!loops&&rows>2000)throw Error('Zu viele parallele Fräsbahnen.');
 let cuts=0;
 function travel(p){
  const path=history.route(here,p,bottom,safeSegment);
  if(!path)return false;
  for(const q of path.slice(1))append(q,'link');
  links++;return true;
 }
 function lanes(){
  const groups=[];let last=[];
  for(let j=0;j<=rows;j++){
   const v=vMin-r+(vMax-vMin+diameter)*j/rows;
   let lo=-Infinity,hi=Infinity;
   for(const [d,offset,size] of [[C,-S*v,w],[S,C*v,h]]){
    if(Math.abs(d)<1e-10)continue;
    const a=(-margin-offset)/d,b=(size+margin-offset)/d;
    lo=Math.max(lo,Math.min(a,b));hi=Math.min(hi,Math.max(a,b));
   }
   if(round){
    const span=Math.sqrt(Math.max(0,(w/2+r+.2)**2-(v-origin[1])**2));
    lo=origin[0]-span;hi=origin[0]+span;
   }
   const next=[];
   for(const [l,u] of intervals(v,lo,hi)){
    const mask=(l===lo?1:0)+(u===hi?2:0);
    let group=last.find(g=>g.mask===mask&&Math.min(g.u,u)>Math.max(g.l,l));
    if(group)last.splice(last.indexOf(group),1);
    else {group={mask,lines:[]};groups.push(group);}
    group.l=l;group.u=u;next.push(group);
    const line=[l,u].map(t=>[t*C-v*S,t*S+v*C]);
    if(!safeSegment(...line))throw Error('Werkzeugbahn unterschreitet Konturabstand.');
    group.lines.push(line);
   }
   last=next;
   if(j%10===0)progress({parallel:true,row:j,rows});
  }
  const distance=p=>Math.hypot(p[0]-here[0],p[1]-here[1]);
  for(const group of groups){
   for(const line of group.lines){
    if(distance(line[1])<distance(line[0]))line.reverse();
    if(!travel(line[0])){
     line.reverse();
     if(!travel(line[0])){
      const mid=line[0].map((x,i)=>(x+line[1][i])/2);
      if(!travel(mid))throw Error('Konturumfahrt oder Bahn von außen nicht erreichbar. Kleinere seitliche Zustellung oder kleineres Werkzeug wählen.');
      append(line[0],'cut');
     }
    }
    append(line[1],'cut');cuts++;
   }
  }
 }
 const boundaries=[];
 if(loops){
  for(let j=0;j<loops.length;j++){
   const pts=loops[j],isWall=j===loops.length-1&&o.finishBoundary!==false;
   append(pts[0],'link');if(j)links++;
   for(const p of pts.slice(1).concat([pts[0]]))append(p,isWall?'boundary':'cut');
   if(isWall)boundaries.push({island:0,points:pts});else cuts++;
  }
 }else if(o.cutMode!=='walls')lanes();
 if(!loops&&o.finishBoundary!==false)for(let k=0;k<rings.length;k++){const points=wall||boundaryContour(rings[k],R,o.recognition?.gridCell);for(let i=0;i<points.length;i++)if(!safeSegment(points[i],points[(i+1)%points.length]))throw Error('Konturumfahrt nicht mit Werkzeug und Aufmaß erreichbar. Kleineres Werkzeug verwenden oder Kontur nachfahren ausschalten.');let first=0;for(let i=1;i<points.length;i++)if(Math.hypot(points[i][0]-here[0],points[i][1]-here[1])<Math.hypot(points[first][0]-here[0],points[first][1]-here[1]))first=i;const loop=points.slice(first).concat(points.slice(0,first));if(o.cutMode==='walls')route(loop[0]);else {const i=loop.findIndex(travel);if(i<0)throw Error('Konturumfahrt von außen nicht erreichbar.');loop.push(...loop.splice(0,i));}for(let i=1;i<loop.length;i++)append(loop[i],'boundary');append(loop[0],'boundary');boundaries.push({island:k,points:loop});}
 if(o.cutMode==='walls')route(startXY);if(!cuts&&!boundaries.length)throw Error('Keine erreichbare Bearbeitungsfläche gefunden.');
 const safe=top+clearance,start=[...startXY,safe],moves=[];for(let layer=1;layer<=passes;layer++){const z=Math.max(bottom,cutTop-layer*ap);moves.push({motion:'feed',to:[...startXY,z],feed:plunge,roughing_kind:'entry'});for(const m of trace)moves.push({motion:'feed',to:[...m.point,z],feed,roughing_kind:m.kind});moves.push({motion:'rapid',to:[...here,safe]});if(layer<passes&&(here[0]!==startXY[0]||here[1]!==startXY[1]))moves.push({motion:'rapid',to:[...startXY,safe]});}
 const data={format:'fertigungsstudio-toolpath-v1',operation:'pocket',units:'mm',stock,start,moves,tool_number:o.toolNumber,tool_diameter:diameter,cutting_length:length,cutting_feed:feed,plunge_feed:plunge,bottom_z:bottom,clearance_z:safe,geometry_source:'parallel-open-stock',preview_only:true,roughing:{method:'parallel',cutMode:o.cutMode==='walls'?'walls':'parallel',cutTop,boundaryPass:o.finishBoundary!==false,boundaryContours:boundaries,boundaryLoopsPerLayer:boundaries.length,boundaryProjectionCell:o.recognition?.gridCell||null,passes,axis:loops?null:axis,orientation:loops?'island-concentric':'parallel',outsideEntry:o.cutMode!=='walls',rows:loops?.length??(rows+1),cutsPerLayer:cuts,linksPerLayer:links,radialAllowance:side,floorAllowance:floor,targetZ:target,stepover:ae,envelope,constantEngagement:false}};const checked=material.apply(data,{engagement:ae});verify(checked,o);return checked;
}
function verify(data,o){const g=root.CamPolygonPocket,meta=data.roughing;if(!meta||meta.method!=='parallel'||data.tool_diameter!==o.diameter)throw Error('Ungültige Schruppbahn.');g.verify({...data,tool_diameter:data.tool_diameter+2*(o.sideAllowance||0)},meta.envelope,o.islands||[]);for(const m of data.moves)if(m.to[2]<o.targetZ+(o.floorAllowance||0)-1e-6)throw Error('Bodenaufmaß unterschritten.');if(meta.outsideEntry){
 let prev=data.start;const [w,h]=data.stock.max;
 for(const {to} of data.moves){
  const [x,y,z]=to;
  if(z<prev[2]&&(x!==prev[0]||y!==prev[1]||(o.stockShape==='cylinder'?Math.hypot(x-w/2,y-h/2)-w/2:Math.hypot(Math.max(-x,x-w,0),Math.max(-y,y-h,0)))<o.diameter/2))throw Error('Zustellung innerhalb des Rohteils gesperrt / Internal plunge blocked');
  prev=to;
 }
}
const material=root.CPFMaterialLinks||(typeof require==='function'?require('./material-links.js'):null);material.verify(data,{engagement:o.engagement??meta.stepover});return true;}
const api={plan,verify,boundaryContour};root.FertigungsstudioParallelRoughing=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(globalThis);
