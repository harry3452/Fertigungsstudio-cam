/* Portable planar drawing model. DXF provider first; local optical preview only. */
(function(root){'use strict';
const MAX_POINTS=30000,MAX_PATHS=10000,roles=['cut','engrave','mark','reference'],finite=n=>typeof n==='number'&&Number.isFinite(n),point=p=>Array.isArray(p)&&p.length===2&&p.every(n=>finite(n)&&Math.abs(n)<=100000);
function validate(d){const fail=()=>{throw Error('Ungültige Laserzeichnung / Invalid laser drawing.');};if(!d||d.format!=='cpf-laser-drawing-v1'||d.sourceKind!=='dxf'||d.units!=='mm'||typeof d.name!=='string'||!d.name||d.name.length>255||!Array.isArray(d.layers)||!d.layers.length||d.layers.length>512||!Array.isArray(d.paths)||!d.paths.length||d.paths.length>MAX_PATHS||!d.bounds||!point(d.bounds.min)||!point(d.bounds.max)||d.bounds.max.some((v,i)=>v<d.bounds.min[i]||v-d.bounds.min[i]>100000)||Math.max(...d.bounds.max.map((v,i)=>v-d.bounds.min[i]))<=0||!finite(d.tolerance)||d.tolerance<.001||d.tolerance>1)fail();const names=new Set();for(const l of d.layers){if(!l||typeof l.name!=='string'||!l.name||l.name.length>255||names.has(l.name)||typeof l.visible!=='boolean'||!roles.includes(l.role))fail();names.add(l.name);}const ids=new Set();let count=0;for(const p of d.paths){if(!p||!Number.isInteger(p.id)||p.id<1||ids.has(p.id)||!names.has(p.layer)||typeof p.closed!=='boolean'||!Array.isArray(p.points)||p.points.length<2||p.closed&&p.points.length<4)fail();ids.add(p.id);count+=p.points.length;if(count>MAX_POINTS)fail();for(const q of p.points)if(!point(q)||q.some((v,i)=>v<d.bounds.min[i]-1e-7||v>d.bounds.max[i]+1e-7))fail();if(p.closed&&Math.hypot(p.points[0][0]-p.points.at(-1)[0],p.points[0][1]-p.points.at(-1)[1])>1e-7)fail();}if(!Array.isArray(d.warnings)||d.warnings.length>128||d.warnings.some(w=>typeof w!=='string'||w.length>2000))fail();if(d.sourceBase64!==undefined&&(typeof d.sourceBase64!=='string'||d.sourceBase64.length>10666672||d.sourceBase64.length%4||!/^[A-Za-z0-9+/]*={0,2}$/.test(d.sourceBase64)))fail();if(d.jobs!==undefined){
 if(!Array.isArray(d.jobs)||d.jobs.length>100)fail();
 for(const j of d.jobs)verifyJob(j,ids);
}
return d;}
const profiles=[
 {id:'fine',de:'Fein',en:'Fine',width:.1},
 {id:'normal',de:'Standard',en:'Standard',width:.2},
 {id:'wide',de:'Breit',en:'Wide',width:.4}
];
const kinds=['cut','engrave','mark'];
function verifyJob(job,ids){
 if(!job||!kinds.includes(job.kind)||!Array.isArray(job.ids)||!job.ids.length||job.ids.length>MAX_PATHS||new Set(job.ids).size!==job.ids.length||job.ids.some(i=>!ids.has(i)))throw Error('Konturen wählen / Select paths');
 for(const [key,min,max,label] of [['speed',1,100000,'Geschwindigkeit / Speed'],['power',.01,100,'Leistung / Power'],['passes',1,50,'Durchgänge / Passes'],['width',.001,10,'Strahlbreite / Beam width'],['spacing',.01,100,'Zeilenabstand / Spacing'],['angle',-180,180,'Winkel / Angle']]){
  if(!finite(job[key])||job[key]<min||job[key]>max||key==='passes'&&!Number.isInteger(job[key]))throw Object.assign(Error(label+' ('+min+' – '+max+')'),{field:key});
 }
 if(typeof job.fill!=='boolean'||job.fill&&job.kind!=='engrave')throw Error('Füllmodus prüfen / Check fill mode');
}
function hatch(paths,spacing,deg){
 const a=deg*Math.PI/180,u=Math.cos(a),v=Math.sin(a),edges=[];
 let low=Infinity,high=-Infinity;
 for(const p of paths){
  const pts=p.points.map(([x,y])=>[x*u+y*v,y*u-x*v]);
  for(let i=1;i<pts.length;i++){
   const [x,y]=pts[i-1],[X,Y]=pts[i];
   if(Math.abs(y-Y)<1e-10)continue;
   edges.push([x,y,X,Y]);low=Math.min(low,y,Y);high=Math.max(high,y,Y);
  }
 }
 const count=Math.ceil((high-low)/spacing);
 if(!Number.isFinite(count)||count>30000||count*edges.length>8000000)throw Error('Zeilenabstand oder Auswahl prüfen / Check spacing or selection');
 const lines=[],world=(x,y)=>[x*u-y*v,x*v+y*u];
 for(let i=0;i<count;i++){
  const y=(high+low+(2*i-count+1)*spacing)/2,xs=[];
  for(const [x0,y0,x1,y1] of edges)if((y0>y)!==(y1>y))xs.push(x0+(x1-x0)*(y-y0)/(y1-y0));
  xs.sort((a,b)=>a-b);
  if(xs.length%2)throw Error('Offene Fläche / Open region');
  if(i%2)xs.reverse();
  for(let j=0;j<xs.length;j+=2){
   if(Math.abs(xs[j]-xs[j+1])>1e-8)lines.push([world(xs[j],y),world(xs[j+1],y)]);
   if(lines.length>50000)throw Error('Zu viele Zeilen / Too many lines');
  }
 }
 return lines;
}
function plan(d,j){
 validate(d);
 verifyJob(j,new Set(d.paths.map(p=>p.id)));
 const ids=new Set(j.ids),allowed=new Set(d.layers.filter(l=>l.visible&&l.role!=='reference').map(l=>l.name));
 const paths=d.paths.filter(p=>ids.has(p.id)&&allowed.has(p.layer));
 if(paths.length!==ids.size)throw Error('Auswahl enthält ausgeblendete oder Referenzebenen / Hidden or reference layer selected');
 if((j.fill||j.kind==='cut')&&paths.some(p=>!p.closed))throw Error('Geschlossene Konturen wählen / Select closed contours');
 const area=p=>Math.abs(p.points.slice(1).reduce((s,[x,y],i)=>s+p.points[i][0]*y-p.points[i][1]*x,0));
 if(j.kind==='cut'||j.fill){
  const areas=new Map(paths.map(p=>[p,area(p)]));
  if(paths.some(p=>areas.get(p)<1e-9))throw Error('Kontur ohne Fläche / Degenerate contour');
  if(j.kind==='cut')paths.sort((a,b)=>areas.get(a)-areas.get(b));
 }
 const lines=j.fill?hatch(paths,j.spacing,j.angle):paths.map(p=>p.points);
 const moves=[];let end=null,time=0,length=0,travel=0;
 function add(q,on){
  if(end){
   const mm=Math.hypot(q[0]-end[0],q[1]-end[1]);
   if(mm>1e-9){
    if(moves.length>=100000)throw Error('Zu viele Bewegungen / Too many moves');
    const start=time;time+=60*mm/(on?j.speed:6000);
    if(on)length+=mm;else travel+=mm;
    moves.push({a:end,b:q,on,start,time,kind:j.kind,width:j.width,power:on?j.power:0});
   }
  }
  end=q;
 }
 for(const line of lines)for(let k=0;k<j.passes;k++){
  const reverse=k%2&&j.kind!=='cut';
  for(let i=0;i<line.length;i++)add(line[reverse?line.length-1-i:i],i>0);
 }
 if(!length)throw Error('Keine Laserbahn / Empty laser path');
 return {moves,time,length,travel,preview_only:true};
}
function combine(d,jobs){
 const moves=[];let time=0;
 for(const j of jobs){
  const p=plan(d,j);
  if(moves.length+p.moves.length>99999)throw Error('Zu viele Bewegungen / Too many moves');
  if(moves.length){
   const a=moves.at(-1).b,b=p.moves[0].a,start=time;
   time+=Math.hypot(b[0]-a[0],b[1]-a[1])/100;
   if(time>start)moves.push({a,b,start,time,on:false,power:0});
  }
  for(const m of p.moves)moves.push({...m,start:m.start+time,time:m.time+time});
  time+=p.time;
 }
 return {moves,time,preview_only:true};
}
const api={validate,profiles,plan,combine,MAX_POINTS,MAX_PATHS,roles};root.CPFLaserDrawing=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(globalThis);
