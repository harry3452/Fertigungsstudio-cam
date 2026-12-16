/* Shared nominal cutter/shank/holder geometry in mm. Never invent missing safety dimensions. */
(function(root){'use strict';const E=1e-8,positive=(v,name)=>{if(typeof v!=='number'||!Number.isFinite(v)||v<=0||v>100000)throw Error(name+': positive dimension required');return v;};
function segments(list,name){if(!Array.isArray(list)||list.length>32)throw Error(name+': invalid segment list');return list.map(s=>({height:positive(s.height,name),lowerDiameter:positive(s.lowerDiameter,name),upperDiameter:positive(s.upperDiameter,name)}));}
function milling(tool,holder){return buildBody(tool,holder,false);}
function buildBody(tool,holder,displayOnly){const d=positive(tool.diameter,'diameter'),lc=positive(tool.cutLength,'cutLength'),L=positive(tool.totalLength,'totalLength'),so=positive(tool.stickout,'stickout'),shaft=positive(tool.shaftDiameter,'shaftDiameter');if(lc>so+E||(!displayOnly&&so>=L-E)||so>L+E)throw Error('Cutting length <= stickout < total length required');const allowed=['Schaftfräser','Planfräser','Kugelfräser','Torusfräser','Kegelfräser','Bohrer','Zentrierbohrer','Senker','Fasenfräser','Gravierstichel','Reibahle','Ausdrehwerkzeug','Gewindefräser','Gewindebohrer'];if(!allowed.includes(tool.type))throw Error('Unsupported tool shape');let kind='flat',radius=tool.radius??0,angle=0,tip=0;if(typeof radius!=='number'||!Number.isFinite(radius)||radius<0||radius>d/2||radius>lc)throw Error('Invalid cutting corner radius');if(radius>0&&['Schaftfräser','Planfräser'].includes(tool.type))kind='torus';if(tool.type==='Kugelfräser'){kind='ball';radius=d/2;if(lc<radius)throw Error('Ball exceeds cutting length');}else if(tool.type==='Torusfräser'){kind='torus';if(!(radius>0&&radius<=d/2&&radius<=lc))throw Error('Invalid torus corner radius');}else if(['Kegelfräser','Senker','Fasenfräser','Gravierstichel','Bohrer','Zentrierbohrer'].includes(tool.type)){kind=['Bohrer','Zentrierbohrer'].includes(tool.type)?'drill':'cone';angle=positive(kind==='drill'?tool.pointAngle:tool.coneAngle,'angle');if(angle>=180)throw Error('Angle must be below 180 degrees');tip=['Kegelfräser','Gravierstichel','Fasenfräser'].includes(tool.type)?Number(tool.tipDiameter??0):0;if(!Number.isFinite(tip)||tip<0||tip>d)throw Error('Invalid tip diameter');}
const parts=[{kind:'cutting',z0:0,z1:lc,r0:d/2,r1:d/2,shape:kind,radius,angle,tip:tip/2,halfAngle:tool.type==='Kegelfräser'}],add=(kind,z,seg)=>parts.push({kind,z0:z,z1:z+seg.height,r0:seg.lowerDiameter/2,r1:seg.upperDiameter/2,shape:'frustum'});let z=lc;for(const seg of segments(tool.shaftSegments||[],'shaft')){if(z+seg.height>L+E)throw Error('Shank segments exceed tool length');if(z<so){const h=Math.min(seg.height,so-z),upper=seg.lowerDiameter+(seg.upperDiameter-seg.lowerDiameter)*h/seg.height;add('shank',z,{height:h,lowerDiameter:seg.lowerDiameter,upperDiameter:upper});}z+=seg.height;}if(z<so)add('shank',z,{height:so-z,lowerDiameter:shaft,upperDiameter:shaft});let hs=tool.holderSegments?.length?segments(tool.holderSegments,'holder'):holder?.segments?.length?segments(holder.segments,'holder'):holder?[{height:positive(holder.length,'holder.length'),lowerDiameter:positive(holder.diameter,'holder.diameter'),upperDiameter:holder.diameter}]:[];z=so;for(const seg of hs){add('holder',z,seg);z+=seg.height;}return {version:1,category:'mill',toolId:tool.id,parts,stickout:so,totalLength:L,height:Math.max(so,z),holderKnown:hs.length>0,cuttingShape:kind};}
// Display only. Library templates often omit clamping dimensions. In that case
// show the supplied body up to its full length without changing the tool record.
// Display profile of coaxial STEP rings. Keep the collision envelope separate.
function stepHolderProfile(bytes){
 const v=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
 const n=v.getUint32(80,true);
 if(!n||n>160000||84+n*50!==v.byteLength)return null;
 const lo=[Infinity,Infinity,Infinity],hi=lo.map(()=>-Infinity),levels=lo.map(()=>new Set());
 const coord=(i,k)=>v.getFloat32(96+50*Math.floor(i/3)+12*(i%3)+4*k,true);
 for(let i=0;i<3*n;i++)for(let k=0;k<3;k++){
  const x=coord(i,k);if(!Number.isFinite(x))return null;
  lo[k]=Math.min(lo[k],x);hi[k]=Math.max(hi[k],x);
  if(levels[k].size<=33)levels[k].add(x);
 }
 for(const a of [0,1,2].sort((i,j)=>levels[i].size-levels[j].size)){
  const b=(a+1)%3,c=(a+2)%3,z=[...levels[a]].sort((x,y)=>x-y);
  const D=hi[b]-lo[b],L=hi[a]-lo[a];
  if(z.length<2||z.length>33||D<=0||L<=0||Math.abs(D-(hi[c]-lo[c]))>D*.01)continue;
  const cx=(hi[b]+lo[b])/2,cy=(hi[c]+lo[c])/2;
  const bins=z.slice(1).map((top,k)=>({height:top-z[k],lowerDiameter:0,upperDiameter:0,angles:new Set()}));
  for(let i=0;i<3*n;i+=3){
   const ps=[i,i+1,i+2].map(j=>[coord(j,a),coord(j,b)-cx,coord(j,c)-cy]).sort((p,q)=>p[0]-q[0]);
   if(ps[0][0]===ps[2][0])continue;
   for(let k=z.indexOf(ps[0][0]);k<bins.length&&z[k]<ps[2][0];k++){
    const bin=bins[k];
    for(const [p,q] of [[ps[0],ps[1]],[ps[1],ps[2]],[ps[0],ps[2]]]){
     if(p[0]>z[k]||q[0]<z[k+1])continue;
     for(const [plane,key] of [[z[k],'lowerDiameter'],[z[k+1],'upperDiameter']]){
      const f=(plane-p[0])/(q[0]-p[0]),x=p[1]+f*(q[1]-p[1]),y=p[2]+f*(q[2]-p[2]);
      bin[key]=Math.max(bin[key],2*Math.hypot(x,y));
      bin.angles.add(Math.round(Math.atan2(y,x)*8/Math.PI));
     }
    }
   }
  }
  if(bins.some(s=>s.angles.size<12||!(s.lowerDiameter>0&&s.upperDiameter>0)))continue;
  const reverse=bins[0].lowerDiameter>bins.at(-1).upperDiameter;
  const segments=(reverse?bins.reverse():bins).map(({height,lowerDiameter:l,upperDiameter:u})=>({height,lowerDiameter:reverse?u:l,upperDiameter:reverse?l:u}));
  return {axis:'XYZ'[a],reverse,length:L,diameter:Math.max(...segments.flatMap(s=>[s.lowerDiameter,s.upperDiameter])),segments};
 }
 return null;
}
function previewMilling(tool,holder,path,move){
 if(holder?.stepProfile&&!holder.segments?.length)holder=holder.stepProfile;
 const saved=move?.sim_operation!=null?path?.surface_tools?.[move.sim_operation]:path?.tool_geometry;
 const t={...tool,...saved};
 t.diameter=Number(move?.sim_tool_diameter??saved?.diameter??path?.tool_diameter??tool?.diameter);
 t.cutLength=Number(move?.sim_cutting_length??saved?.cutLength??path?.cutting_length??tool?.cutLength);
 if(t.type==='Kugelfräser')t.radius=t.diameter/2;
 let body;
 try{body=milling(t,holder);}catch{
  const lc=positive(t.cutLength,'cutLength');
  const so=t.stickout>=lc?t.stickout:Math.max(lc,t.totalLength||0);
  const display={...t,stickout:so,totalLength:Math.max(so,t.totalLength||0),shaftDiameter:t.shaftDiameter>0?t.shaftDiameter:t.diameter};
  try{body=buildBody(display,holder,true);}catch{
   body=buildBody({...display,holderSegments:[],shaftSegments:[]},null,true);
  }
  body.previewOnly=true;
 }
 const count=Number(t.teeth);
 body.flutes=Number.isInteger(count)&&count>0?Math.min(6,count):0;
 body.twist=['Planfräser','Ausdrehwerkzeug','Reibahle','Senker','Fasenfräser','Gravierstichel','Gewindebohrer'].includes(t.type)?0:Math.min(1.1/t.diameter,5/t.cutLength);
 body.pitch=t.type?.includes('Gewinde')&&Number.isFinite(t.threadPitch)&&t.threadPitch>0?t.threadPitch*(t.threadHand==='Links'?-1:1):0;
 return body;
}
function radiusAt(part,z){if(z<part.z0-E||z>part.z1+E)return 0;const h=z-part.z0,R=part.r0;if(part.shape==='ball'&&h<R)return Math.sqrt(Math.max(0,R*R-(R-h)**2));if(part.shape==='torus'&&h<part.radius)return R-part.radius+Math.sqrt(Math.max(0,part.radius**2-(part.radius-h)**2));if(part.shape==='drill')return Math.min(R,h*Math.tan(part.angle*Math.PI/360));if(part.shape==='cone')return Math.min(R,part.tip+h*Math.tan(part.angle*Math.PI/(part.halfAngle?180:360)));return part.r0+(part.r1-part.r0)*h/(part.z1-part.z0);}
function surface(assembly,tip=[0,0,0],kind=null,flutes=0){const out=[],push=(p,n)=>out.push(...p,...n),N=48;for(const p of assembly.parts){if(kind&&p.kind!==kind)continue;// Sample the entire hemisphere in equal angles, independently of flute length.
let levels=p.shape==='ball'?[...Array.from({length:16},(_,i)=>p.z0+p.r0*(1-Math.cos(i*Math.PI/32))),...(p.z1>p.z0+p.r0?[p.z0+p.r0]:[]),p.z1]:p.shape==='frustum'?[p.z0,p.z1]:[...new Set([p.z0,p.z1,...Array.from({length:17},(_,i)=>p.z0+(p.z1-p.z0)*i/16),...(['ball','torus'].includes(p.shape)?[p.z0+p.radius]:[]),...(p.shape==='drill'?[p.z0+p.r0/Math.tan(p.angle*Math.PI/360)]:[])])].filter(z=>z>=p.z0&&z<=p.z1).sort((a,b)=>a-b);
if(p.shape==='torus'){
 const r=p.radius;
 levels=[...Array.from({length:16},(_,i)=>p.z0+r*(1-Math.cos(i*Math.PI/32))),p.z0+r];
 if(p.z1>p.z0+r)levels.push(p.z1);
}
if(p.shape==='cone'){
 const shoulder=p.z0+(p.r0-p.tip)/Math.tan(p.angle*Math.PI/(p.halfAngle?180:360));
 if(shoulder>p.z0&&shoulder<p.z1&&!levels.includes(shoulder))levels.push(shoulder),levels.sort((a,b)=>a-b);
}
if(flutes&&assembly.pitch&&p.kind==='cutting'){
 const n=Math.min(96,Math.ceil(4*(p.z1-p.z0)/Math.abs(assembly.pitch)));
 levels=Array.from({length:n+1},(_,i)=>p.z0+(p.z1-p.z0)*i/n);
}
const twist=flutes&&p.kind==='cutting'?assembly.twist||0:0;
if(twist&&['ball','torus'].includes(p.shape)){
 const z=p.z0+p.radius;
 if(p.z1>z)levels.splice(-1,0,...Array.from({length:15},(_,i)=>z+(p.z1-z)*(i+1)/16));
}
for(let k=1;k<levels.length;k++){const a=levels[k-1],b=levels[k],ra=radiusAt(p,a),rb=radiusAt(p,b),slope=(ra-rb)/(b-a),len=Math.hypot(1,slope);for(let j=0;j<N;j++){const u=j*2*Math.PI/N+twist*a,v=(j+1)*2*Math.PI/N+twist*a,U=u+twist*(b-a),V=v+twist*(b-a),A=[tip[0]+ra*Math.cos(u),tip[1]+ra*Math.sin(u),tip[2]+a],B=[tip[0]+ra*Math.cos(v),tip[1]+ra*Math.sin(v),tip[2]+a],C=[tip[0]+rb*Math.cos(V),tip[1]+rb*Math.sin(V),tip[2]+b],D=[tip[0]+rb*Math.cos(U),tip[1]+rb*Math.sin(U),tip[2]+b],n=[Math.cos(u)/len,Math.sin(u)/len,slope/len],m=[Math.cos(v)/len,Math.sin(v)/len,slope/len];if(p.shape==='ball'||p.shape==='torus'){
 const normal=(t,z,r)=>{
  const radial=(r-p.r0+p.radius)/p.radius;
  return [radial*Math.cos(t),radial*Math.sin(t),Math.min(0,(z-p.z0)/p.radius-1)];
 };
 const na=normal(u,a,ra),nb=normal(v,a,ra),nc=normal(V,b,rb),nd=normal(U,b,rb);
 if(ra>0){push(A,na);push(B,nb);push(C,nc);}
 push(A,na);push(C,nc);push(D,nd);continue;
}
for(const [q,norm]of [[A,n],[B,m],[C,m],[A,n],[C,m],[D,n]])push(q,norm);}}for(const [z,normal]of [[p.z0,-1],[p.z1,1]]){const r=radiusAt(p,z);if(!r)continue;for(let j=0;j<N;j++)for(const q of [[tip[0],tip[1],tip[2]+z],[tip[0]+r*Math.cos(j*2*Math.PI/N),tip[1]+r*Math.sin(j*2*Math.PI/N),tip[2]+z],[tip[0]+r*Math.cos((j+1)*2*Math.PI/N),tip[1]+r*Math.sin((j+1)*2*Math.PI/N),tip[2]+z]])push(q,[0,0,normal]);}}return new Float32Array(out);}
function turning(tool){if(tool.category!=='turn')throw Error('Turning tool required');const g=tool.turnGeometry||{};for(const k of ['insertIC','insertThickness','headLength','headWidth','shankHeight'])positive(g[k],k);const L=positive(tool.totalLength,'totalLength'),width=positive(tool.shankSize||tool.shaftDiameter,'shankSize'),nose=Number(tool.radius);if(!Number.isFinite(nose)||nose<0||nose>g.insertIC/2)throw Error('Invalid insert radius');if(g.headLength>L||!['right','left'].includes(g.hand)||!Number.isFinite(g.insertOffset??0))throw Error('Invalid turning head');const shape=String(tool.insert||'')[0],angle=({C:80,D:55,V:35,S:90,T:60,W:80,R:360})[shape];if(!angle)throw Error('Unknown insert shape');if(!Number.isFinite(tool.turnAngle)||tool.turnAngle<=0||tool.turnAngle>=180)throw Error('Invalid entering angle');const rad=g.insertIC/2,edge=g.insertIC/Math.sin(angle*Math.PI/180);let polygon=shape==='R'?Array.from({length:48},(_,i)=>[rad+rad*Math.cos(i*2*Math.PI/48),rad+rad*Math.sin(i*2*Math.PI/48)]):shape==='T'?[[0,0],[g.insertIC*Math.sqrt(3),0],[g.insertIC*Math.sqrt(3)/2,g.insertIC*1.5]]:shape==='W'?[[0,0],[rad*1.8,rad*.15],[rad*2.15,rad*.65],[rad*1.5,rad*2.2],[rad*.8,rad*2.3],[-rad*.15,rad*.65]]:[[0,0],[edge,0],[edge+edge*Math.cos(angle*Math.PI/180),edge*Math.sin(angle*Math.PI/180)],[edge*Math.cos(angle*Math.PI/180),edge*Math.sin(angle*Math.PI/180)]];if(tool.type==='Stechmeißel')polygon=[[0,0],[g.insertIC,0],[g.insertIC,g.headLength*.5],[0,g.headLength*.5]];if(nose>0&&shape!=='R'){const area=polygon.reduce((sum,p,i)=>{const q=polygon[(i+1)%polygon.length];return sum+p[0]*q[1]-q[0]*p[1];},0),sign=area>0?1:-1,rounded=[];for(let i=0;i<polygon.length;i++){const p=polygon[i],a=polygon[(i+polygon.length-1)%polygon.length],b=polygon[(i+1)%polygon.length],la=Math.hypot(a[0]-p[0],a[1]-p[1]),lb=Math.hypot(b[0]-p[0],b[1]-p[1]),u=[(a[0]-p[0])/la,(a[1]-p[1])/la],v=[(b[0]-p[0])/lb,(b[1]-p[1])/lb],angle=Math.acos(Math.max(-1,Math.min(1,u[0]*v[0]+u[1]*v[1]))),trim=nose/Math.tan(angle/2);if(trim>=Math.min(la,lb)/2)throw Error('Insert corner radius does not fit plate edges');const len=Math.hypot(u[0]+v[0],u[1]+v[1]),distance=nose/Math.sin(angle/2),center=[p[0]+(u[0]+v[0])/len*distance,p[1]+(u[1]+v[1])/len*distance],first=[p[0]+u[0]*trim,p[1]+u[1]*trim],last=[p[0]+v[0]*trim,p[1]+v[1]*trim],start=Math.atan2(first[1]-center[1],first[0]-center[0]);let end=Math.atan2(last[1]-center[1],last[0]-center[0]);while((end-start)*sign<0)end+=sign*Math.PI*2;const count=Math.max(3,Math.ceil(Math.abs(end-start)*8));for(let j=0;j<=count;j++){const t=start+(end-start)*j/count;rounded.push([center[0]+nose*Math.cos(t),center[1]+nose*Math.sin(t)]);}}polygon=rounded;}
const theta=(tool.turnAngle-90)*Math.PI/180,hand=g.hand==='left'?-1:1;polygon=polygon.map(([x,y])=>[hand*(x*Math.cos(theta)-y*Math.sin(theta)),x*Math.sin(theta)+y*Math.cos(theta)]);return {version:1,category:'turn',toolId:tool.id,polygon,thickness:g.insertThickness,noseRadius:nose,headLength:g.headLength,headWidth:g.headWidth,height:g.shankHeight,length:L,width,offset:g.insertOffset||0,hand:g.hand,tipDirection:g.tipDirection};}
function turningMesh(tool,tip){const g=turning(tool),internal=['Bohrstange','Innendrehmeißel'].includes(tool.type),poly=internal?g.polygon.map(([x,y])=>[y,-x]):g.polygon,cut=[],body=[],vertex=(out,p,N)=>out.push(...p,...N),tri=(out,a,b,c,N)=>{for(const p of [a,b,c])vertex(out,p,N);},point=(p,z)=>[tip[0]+p[0],tip[1]+p[1],tip[2]+z];for(let i=1;i<poly.length-1;i++){tri(cut,point(poly[0],0),point(poly[i],0),point(poly[i+1],0),[0,0,-1]);tri(cut,point(poly[0],g.thickness),point(poly[i+1],g.thickness),point(poly[i],g.thickness),[0,0,1]);}for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy),N=[dy/len,-dx/len,0];tri(cut,point(a,0),point(b,0),point(b,g.thickness),N);tri(cut,point(a,0),point(b,g.thickness),point(a,g.thickness),N);}const lead=Math.min(g.headLength,g.polygon.reduce((m,p)=>Math.max(m,p[1]),0)*.6),boxes=internal?[{kind:'head',min:[lead,-g.headWidth,-g.height],max:[g.headLength,0,0]},{kind:'shank',min:[g.headLength,-g.width,-g.height],max:[g.length,0,0]}]:[{kind:'head',min:[-g.headWidth/2+g.offset,lead,-g.height],max:[g.headWidth/2+g.offset,g.headLength,0]},{kind:'shank',min:[-g.width/2+g.offset,g.headLength,-g.height],max:[g.width/2+g.offset,g.length,0]}];for(const box of boxes){const [x,y,z]=box.min.map((v,i)=>v+tip[i]),[X,Y,Z]=box.max.map((v,i)=>v+tip[i]);for(const [a,b,c,d,N]of [[[x,y,z],[X,y,z],[X,Y,z],[x,Y,z],[0,0,-1]],[[x,y,Z],[x,Y,Z],[X,Y,Z],[X,y,Z],[0,0,1]],[[x,y,z],[x,y,Z],[X,y,Z],[X,y,z],[0,-1,0]],[[x,Y,z],[X,Y,z],[X,Y,Z],[x,Y,Z],[0,1,0]],[[x,y,z],[x,Y,z],[x,Y,Z],[x,y,Z],[-1,0,0]],[[X,y,z],[X,y,Z],[X,Y,Z],[X,Y,z],[1,0,0]]]){tri(body,a,b,c,N);tri(body,a,c,d,N);}}return {cuttingVertices:new Float32Array(cut),holderVertices:new Float32Array(body),boxes,geometry:g};}
function paint(ctx,assembly,tip,project,{toolMode='full',holder=true}={}){const faces=[];for(const [kind,color]of [['cutting',[171,192,206]],['shank',[151,178,192]],['holder',[95,158,192]]]){if(toolMode==='off'||kind==='shank'&&toolMode!=='full'||kind==='holder'&&(!holder||toolMode!=='full'))continue;const flutes=kind==='cutting'?assembly.flutes:0,twist=assembly.twist||0;
const data=surface(assembly,tip,kind,flutes);for(let i=0;i<data.length;i+=18){const points=[0,6,12].map(k=>project(Array.from(data.slice(i+k,i+k+3)))),phase=flutes&&Math.abs(data[i+5])<.999?flutes*(Math.atan2(data[i+1]-tip[1],data[i]-tip[0])-twist*(data[i+2]-tip[2])):0,
thread=kind==='cutting'&&assembly.pitch&&Math.abs(data[i+5])<.999&&Math.cos((data[i+2]-tip[2])*2*Math.PI/assembly.pitch-Math.atan2(data[i+1]-tip[1],data[i]-tip[0]))<-.35,
light=(thread||phase&&Math.cos(phase)<-.4?.52:1)*(.48+.62*Math.abs(data[i+3]*.3+data[i+4]*.4+data[i+5]*.8));faces.push({points,depth:points.reduce((s,p)=>s+p.depth,0),color:'rgb('+color.map(v=>Math.round(v*light)).join(',')+')'});}}faces.sort((a,b)=>a.depth-b.depth);for(const f of faces){ctx.beginPath();f.points.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.closePath();ctx.fillStyle=f.color;ctx.fill();ctx.strokeStyle=f.color;ctx.lineWidth=.5;ctx.stroke();}return faces.length;}
// Display only. Never feed estimated dimensions into assembly checks.
function turnView(t={},strategy='',widthOverride){
 const g=t.turnGeometry||{},code=String(t.insert||'').trim().toUpperCase(),pos=(v,f)=>Number.isFinite(+v)&&+v>0?+v:f;
 const bar=strategy==='turn-bore'||['Bohrstange','Innendrehmeißel'].includes(t.type),slot=['turn-part','turn-groove'].includes(strategy)||t.type==='Stechmeißel',thread=strategy==='turn-thread'||t.type==='Gewindedrehmeißel';
 const kind=slot?'M':thread?'T':('CDVSTRW'.includes(code[0])?code[0]:'C'),w=pos(bar?t.shaftDiameter:t.shankSize,pos(t.diameter,12)),L=pos(t.totalLength,125),H=pos(g.shankHeight,w),W=pos(g.headWidth,w),hand=g.hand==='left'?-1:1;
 const b=pos(widthOverride,pos(t.insertWidth,pos(Number(code.match(/^MGMN(\d+)/)?.[1])/100,2))),ic=pos(g.insertIC,slot?b:thread?9.525:({DCMT07:6.35,CCMT06:6.35,DCMT11:9.525,VBMT11:6.35,CNMG12:12.7,TNMG16:9.525})[code.slice(0,6)]||w*.56),th=pos(g.insertThickness,code==='DCMT070204'?2.38:ic*.34),offset=Number(g.insertOffset)||0;
 const deg=Math.PI/180,angle=({C:80,D:55,V:35,S:90,T:60,W:80,R:90,M:90})[kind],a=angle*deg,edge=ic/Math.sin(a),theta=(thread?60:180-pos(t.turnAngle,93)-angle)*deg;
 let plate;
 if(slot)plate=[[-b/2,0],[b/2,0],[b*.42,2],[b*.42,14],[-b*.42,14],[-b*.42,2]];
 else if(kind==='R')plate=Array.from({length:48},(_,i)=>[ic*(1+Math.cos(i*Math.PI/24))/2,ic*(1+Math.sin(i*Math.PI/24))/2]);
 else{
  const side=kind==='T'?ic*Math.sqrt(3):edge,point=(r,k)=>[r*Math.cos(k),r*Math.sin(k)],u=point(side,theta),v=point(side,theta+a);
  plate=kind==='T'?[[0,0],u,v]:kind==='W'?[[0,0],point(ic*.78,theta),point(ic*1.18,theta+15*deg),point(ic*1.3,theta+40*deg),point(ic*1.18,theta+65*deg),point(ic*.78,theta+a)]:[[0,0],u,[u[0]+v[0],u[1]+v[1]],v];
 }
 if(kind!=='R'&&t.radius>0){
  plate=plate.flatMap(([x,y],i,P)=>{
   const unit=([X,Y])=>{const d=Math.hypot(X-x,Y-y);return [(X-x)/d,(Y-y)/d,d]},u=unit(P[(i+P.length-1)%P.length]),v=unit(P[(i+1)%P.length]),half=Math.acos(Math.max(-1,Math.min(1,u[0]*v[0]+u[1]*v[1])))/2;
   const trim=Math.min(t.radius/Math.tan(half),.45*u[2],.45*v[2]),r=trim*Math.tan(half),k=trim/(2*Math.cos(half)**2),cx=x+k*(u[0]+v[0]),cy=y+k*(u[1]+v[1]),start=Math.atan2(y+trim*u[1]-cy,x+trim*u[0]-cx);
   return Array.from({length:9},(_,j)=>[cx+r*Math.cos(start+j*(Math.PI-2*half)/8),cy+r*Math.sin(start+j*(Math.PI-2*half)/8)]);
  });
 }
 const minY=Math.min(...plate.map(p=>p[1])),minX=slot||thread?0:Math.min(...plate.map(p=>p[0]));
 plate=plate.map(([x,y])=>[x-minX,y-minY]);
 const depth=Math.max(...plate.map(p=>p[1])),h=Math.min(L,pos(g.headLength,Math.max(depth*1.25,1.55*w))),gap=Math.min(W*.06,ic*.12),left=(slot?-b*.38:thread?-ic*.42:gap)-offset,right=left+W+(g.headWidth||slot||bar?0:w*.10);
 const x=slot?left:bar?gap*1.7-offset:left+W-w+(g.headWidth?0:w*.10),y=Math.min(depth*.32,h*.3);
 const head=slot?[[left,y],[left+b*.76,y],[left+b*.76,h*.63],[right,h*.86],[right,h],[left,h]]:thread?[[left,Math.min(h*.7,depth*.62)],[0,y],[right,Math.min(h*.85,depth)],[right,h],[left,h]]:
 [[left,y],[left+Math.min(W*.33,ic*.42),y*.72],[right,Math.min(h*.78,Math.max(y*1.1,W*Math.tan(Math.min(1,Math.max(.26,theta)))) )],[right,h],[left,h]];
 const shaft=[[x,h],[x+w,h],[x+w,L],[x,L]];
 const mirror=P=>P.map(([u,v])=>[hand*u,v]);
 return {roundShank:t.type==='Bohrstange',plate:mirror(plate),head:mirror(head),shaft:mirror(shaft),kind,bar,slot,thread,w,H,W,L,h,th,ic,b,depth,offset,hand};
}
function viewMesh(profile,tip){
 const {plate,head,shaft,bar,H,th}=profile,cut=[],holder=[];
 function solid(out,P,z0,z1){
  const pts=P.map(([u,v])=>bar?[v,-u]:[u,v]);
  if(profile.hand<0)pts.reverse();
  const vertex=(p,z,n)=>out.push(tip[0]+p[0],tip[1]+p[1],tip[2]+z,...n);
  for(let i=1;i<pts.length-1;i++){
   for(const p of [pts[0],pts[i],pts[i+1]])vertex(p,z1,[0,0,1]);
   for(const p of [pts[0],pts[i+1],pts[i]])vertex(p,z0,[0,0,-1]);
  }
  pts.forEach((p,i)=>{const q=pts[(i+1)%pts.length],dx=q[0]-p[0],dy=q[1]-p[1],d=Math.hypot(dx,dy);if(!d)return;
   for(const [a,z] of [[p,z0],[q,z0],[q,z1],[p,z0],[q,z1],[p,z1]])vertex(a,z,[dy/d,-dx/d,0]);
  });
 }
 solid(cut,plate,-th,0);if(profile.slot){
  solid(holder,[head[0],head[1],head[2],[head[0][0],head[2][1]]],-H,-th);
  solid(holder,[[head[0][0],head[2][1]],...head.slice(2)],-H,-th);
 }else solid(holder,head,-H,-th);if(!profile.roundShank)solid(holder,shaft,-H,-.2);
 else{
  // Axial boring bar with a circular cross-section.
  const r=profile.w/2,cy=tip[1]-(shaft[0][0]+shaft[1][0])/2,cz=tip[2]-r;
  const ring=(x,i)=>[tip[0]+x,cy+r*Math.cos(i*Math.PI/16),cz+r*Math.sin(i*Math.PI/16)];
  for(let i=0;i<32;i++){
   const a=ring(profile.h,i),b=ring(profile.h,i+1),c=ring(profile.L,i+1),d=ring(profile.L,i);
   for(const p of [a,b,c,a,c,d])holder.push(...p,0,(p[1]-cy)/r,(p[2]-cz)/r);
   for(const p of [b,a,[a[0],cy,cz]])holder.push(...p,-1,0,0);
   for(const p of [d,c,[d[0],cy,cz]])holder.push(...p,1,0,0);
  }
 }
 // Z axial, X radial, Y transverse. The insert face is on the -Y side.
 for(const data of [cut,holder])for(let i=0;i<data.length;i+=18){
  for(let k=i;k<i+18;k+=6){data[k+2]=2*tip[2]-data[k+2];data[k+5]*=-1}
  for(let k=i+6;k<i+12;k++)[data[k],data[k+6]]=[data[k+6],data[k]];
 }
 return {cuttingVertices:new Float32Array(cut),holderVertices:new Float32Array(holder),profile};
}
const api={stepHolderProfile,turnView,viewMesh,milling,previewMilling,turning,radiusAt,surface,segments,turningMesh,paint};root.CPFAssemblyGeometry=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(globalThis);
