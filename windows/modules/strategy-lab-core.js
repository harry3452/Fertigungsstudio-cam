/* Local strategy workbench: bounded neutral preview paths, no machine post. */
(function(root){'use strict';
const VERSION='cpf-strategy-lab-20261205-1',EPS=1e-8,MAX_MOVES=90000;
const defs=[
 ['spot','Zentrierbohren','Spot drilling','drilling',['Zentrierbohrer','Bohrer']],['drill-deep','Tieflochbohren','Deep-hole drilling','drilling',['Bohrer']],['drill-chip','Spanbrechen','Chip-breaking drilling','drilling',['Bohrer']],['ream','Reiben','Reaming','drilling',['Reibahle']],['countersink','Senken','Countersinking','drilling',['Senker','Fasenfräser']],['bore','Ausspindeln','Boring','drilling',['Ausdrehwerkzeug']],['tap','Gewindebohren','Tapping','drilling',['Gewindebohrer']],
 ['bore-helix','Helix-Bohrfräsen','Helical bore milling','pocket',['Schaftfräser']],['thread-mill','Gewindefräsen','Thread milling','pocket',['Gewindefräser']],['slot','Nutfräsen','Slot milling','contour',['Schaftfräser']],['chamfer','Fasenfräsen','Contour chamfering','contour',['Fasenfräser','Senker']],['engrave','Gravieren','Engraving','contour',['Fasenfräser','Gravierstichel']],
 ['3d-parallel','3D Parallel schlichten','3D parallel finishing','surface3d',['Schaftfräser','Kugelfräser','Torusfräser','Planfräser','Kegelfräser']],['3d-cross','3D Kreuzschlichten','3D cross finishing','surface3d',['Schaftfräser','Kugelfräser','Torusfräser','Planfräser','Kegelfräser']],['3d-radial','3D Radial schlichten','3D radial finishing','surface3d',['Kugelfräser','Torusfräser','Kegelfräser']],['3d-spiral','3D Spiral schlichten','3D spiral finishing','surface3d',['Kugelfräser','Torusfräser','Kegelfräser']],['3d-rough','3D Ebenenschruppen','3D level roughing','surface3d',['Schaftfräser','Torusfräser','Planfräser','Kegelfräser']],
 ['3d-waterline','3D Wasserlinie','3D waterline finishing','surface3d',['Schaftfräser','Kugelfräser','Torusfräser','Kegelfräser']],['3d-rest','3D Restmaterial','3D rest roughing','surface3d',['Schaftfräser','Kugelfräser','Torusfräser','Kegelfräser']],
 ['turn-face','Plandrehen','Face turning','turning',['Außendrehmeißel']],['turn-rough','Längsdrehen schruppen','Longitudinal rough turning','turning',['Außendrehmeißel']],['turn-finish','Profildrehen schlichten','Profile finish turning','turning',['Außendrehmeißel']],['turn-bore','Innendrehen','Internal turning','turning',['Innendrehmeißel','Bohrstange']],['turn-groove','Einstechen','Groove turning','turning',['Stechmeißel']],['turn-part','Abstechen','Parting off','turning',['Stechmeißel']],['turn-thread','Gewindedrehen','Thread turning','turning',['Gewindedrehmeißel']]
].map(([id,label,en,kind,tools])=>({id,label,en,kind,tools}));
function def(id){const d=defs.find(d=>d.id===id);if(!d)throw Error('Unbekannte lokale Strategie.');return d;}
function number(v,label,min=0,max=1000000){if(v==null||v===''||!Number.isFinite(Number(v))||Number(v)<min||Number(v)>max)throw Error(label+': ungültiger Wert.');return Number(v);}
const positive=(v,label)=>number(v,label,EPS),point=(p,n)=>Array.isArray(p)&&p.length===n&&p.every(v=>Number.isFinite(v)&&Math.abs(v)<=1000000);
function validateTool(t,id){const d=def(id);if(!t||!Number.isInteger(t.id)||t.id<1||t.id>9999||!d.tools.includes(t.type)||t.category!==(d.kind==='turning'?'turn':'mill'))throw Error('Passendes Werkzeug für diese Strategie wählen.');if(d.kind!=='turning'){positive(t.diameter,'Werkzeugdurchmesser');positive(t.cutLength,'Schneidenlänge');}return d;}
const throughKinds=new Set(['slot','bore-helix','thread-mill','ream','bore','tap','drill-deep','drill-chip']);
function common(o){const d=validateTool(o.tool,o.id),stock=o.stock;if(!point(stock,3)||stock.some(x=>x<=0))throw Error('Ungültiges Rohteil.');const top=number(o.topZ,'Starthöhe',0,stock[2]),bottom=number(o.bottomZ,'Zielhöhe',throughKinds.has(o.id)?-1000000:0,stock[2]);if(bottom>=top)throw Error('Zielhöhe muss unter der Starthöhe liegen.');if(bottom<0&&(!(top>0)||(Number(o.tool.stickout)>0&&top-bottom>Number(o.tool.stickout)+EPS)))throw Error('Werkzeugreichweite inklusive Durchbruch prüfen.');if(top-bottom>Number(o.tool.cutLength)+EPS)throw Error('Schneidenlänge reicht für diese Tiefe nicht aus.');const safe=stock[2]+positive(o.clearance,'Sicherheitsabstand'),feed=positive(o.feed,'Schnittvorschub'),plunge=positive(o.plunge,'Eintauchvorschub');return {d,stock,top,bottom,safe,feed,plunge};}
function builder(o,c,startXY){const out={format:'fertigungsstudio-toolpath-v1',operation:c.d.kind,units:'mm',stock:{min:[0,0,0],max:c.stock.slice()},tool_diameter:Number(o.tool.diameter),tool_number:o.tool.id,cutting_length:Number(o.tool.cutLength),cutting_feed:c.feed,plunge_feed:c.plunge,bottom_z:c.bottom,clearance_z:c.safe,start:[...startXY,c.safe],moves:[],preview_only:true,geometry_source:'local-strategy-workbench',tool_geometry:{type:o.tool.type,radius:Number(o.tool.radius)||0,diameter:Number(o.tool.diameter),coneAngle:Number(o.tool.coneAngle)||0,tipDiameter:Number(o.tool.tipDiameter)||0,cutLength:Number(o.tool.cutLength)},strategy_lab:{version:VERSION,id:o.id,label:c.d.label}};let here=out.start.slice();return {out,add(to,motion='feed',extra={}){if(!point(to,3))throw Error('Ungültiger Bahnpunkt.');if(to.every((v,i)=>Math.abs(v-here[i])<EPS)&&!extra.event)return;if(out.moves.length>=MAX_MOVES)throw Error('Bahn zu groß. Zustellungen oder Auflösung anpassen.');out.moves.push({motion,to:to.slice(),...extra,...(extra.feed?{sim_cutting_feed:extra.feed,sim_plunge_feed:extra.feed}:{})});here=to.slice();},get here(){return here;},retract(){this.add([here[0],here[1],c.safe],'rapid');},transfer(x,y){this.retract();this.add([x,y,c.safe],'rapid');},finish(){this.retract();if(!out.moves.length)throw Error('Keine Bearbeitungsbahn erzeugt.');return out;}};}
function holes(o){if(!Array.isArray(o.holes)||!o.holes.length||o.holes.length>200||!o.holes.every(h=>point([h.x,h.y,h.diameter],3)&&h.diameter>0))throw Error('Eine oder mehrere Bohrungen am Modell wählen.');return o.holes;}
function roundSegments(radius,tolerance){const tol=positive(tolerance,'Bahntoleranz');return Math.max(24,Math.min(720,Math.ceil(Math.PI/Math.acos(Math.max(-1,Math.min(1,1-tol/radius))))));}
function drill(o){const c=common(o),list=holes(o),b=builder(o,c,[list[0].x,list[0].y]),q=positive(o.stepdown,'Tiefenzustellung');for(const h of list){if(h.x<0||h.y<0||h.x>c.stock[0]||h.y>c.stock[1])throw Error('Bohrung liegt außerhalb des Rohteils.');if(['ream','bore'].includes(o.id)&&Number(o.tool.diameter)>h.diameter+.05)throw Error('Werkzeug ist größer als die gewählte Bohrung.');b.transfer(h.x,h.y);b.add([h.x,h.y,c.top],'feed',{feed:c.plunge});if(o.id==='drill-deep'||o.id==='drill-chip'){const count=Math.ceil((c.top-c.bottom)/q);if(count>1000)throw Error('Zu viele Bohrzustellungen.');for(let i=1;i<=count;i++){const z=Math.max(c.bottom,c.top-i*q);b.add([h.x,h.y,z],'feed',{feed:c.feed});if(i<count){if(o.id==='drill-deep'){b.retract();b.add([h.x,h.y,Math.min(c.top,z+.5)],'feed',{feed:c.plunge});}else b.add([h.x,h.y,Math.min(c.top,z+Math.min(q*.2,1))],'rapid');}}}else{const tapping=o.id==='tap';if(tapping){const rpm=positive(o.rpm,'Drehzahl'),pitch=positive(o.pitch,'Gewindesteigung');const syncFeed=positive(rpm*pitch,'Gewindevorschub');b.out.cutting_feed=syncFeed;b.out.plunge_feed=syncFeed;b.add([h.x,h.y,c.bottom],'feed',{feed:rpm*pitch,event:'synchronized-thread-down'});b.add([h.x,h.y,c.top],'feed',{feed:rpm*pitch,event:'reverse-spindle-thread-up'});b.out.strategy_lab.requiresSynchronization=true;b.out.strategy_lab.threadHand=o.leftHand?'left':'right';}else{b.add([h.x,h.y,c.bottom],'feed',{feed:c.feed});if(['ream','bore'].includes(o.id))b.add([h.x,h.y,c.top],'feed',{feed:c.feed});}}b.retract();}b.out.strategy_lab.holes=list.length;return b.finish();}
function helix(o){const c=common(o),list=holes(o),b=builder(o,c,[list[0].x,list[0].y]),pitch=positive(o.id==='thread-mill'?o.pitch:o.stepdown,'Helixsteigung'),tol=positive(o.tolerance,'Bahntoleranz');for(const h of list){const external=o.external===true&&o.id==='thread-mill',radius=(h.diameter+(external?1:-1)*Number(o.tool.diameter))/2;if(radius<=tol)throw Error('Werkzeug muss kleiner als die Innenbohrung sein.');const n=roundSegments(radius,tol),turns=(c.top-c.bottom)/pitch,total=Math.ceil(turns*n);if(total>MAX_MOVES)throw Error('Helix enthält zu viele Bewegungen.');const sign=o.leftHand?-1:1,up=o.id==='thread-mill',startZ=up?c.bottom:c.top;b.transfer(h.x+radius,h.y);b.add([h.x+radius,h.y,startZ],'feed',{feed:c.plunge});for(let i=1;i<=total;i++){const f=i/total,a=sign*Math.PI*2*turns*f,z=up?c.bottom+(c.top-c.bottom)*f:c.top-(c.top-c.bottom)*f;b.add([h.x+radius*Math.cos(a),h.y+radius*Math.sin(a),z],'feed',{feed:c.feed});}if(!up){for(let i=1;i<=n;i++){const a=sign*Math.PI*2*(turns+i/n);b.add([h.x+radius*Math.cos(a),h.y+radius*Math.sin(a),c.bottom],'feed',{feed:c.feed});}}b.retract();}b.out.strategy_lab.pitch=pitch;b.out.strategy_lab.threadHand=o.leftHand?'left':'right';return b.finish();}
function contour(o){const c=common(o),ring=o.contour;if(!Array.isArray(ring)||ring.length<3||ring.length>2048||!ring.every(p=>point(p,2)))throw Error('Eine geschlossene Modellkontur wählen.');const lengths=ring.map((p,i)=>Math.hypot(p[0]-ring[(i+1)%ring.length][0],p[1]-ring[(i+1)%ring.length][1])),length=lengths.reduce((a,b)=>a+b,0);if(length<EPS)throw Error('Kontur hat keine Länge.');const q=positive(o.stepdown,'Tiefenzustellung'),layers=Math.ceil((c.top-c.bottom)/q);if(layers*ring.length>MAX_MOVES-10)throw Error('Zu viele Konturbewegungen.');const b=builder(o,c,ring[0]);b.add([...ring[0],c.top],'feed',{feed:c.plunge});for(let layer=1;layer<=layers;layer++){const a=c.top-(layer-1)*q,target=Math.max(c.bottom,c.top-layer*q);let travelled=0;for(let i=0;i<ring.length;i++){travelled+=lengths[i];b.add([...ring[(i+1)%ring.length],Math.max(target,a-(a-target)*travelled/length)],'feed',{feed:c.feed});}}for(let i=1;i<=ring.length;i++)b.add([...ring[i%ring.length],c.bottom],'feed',{feed:c.feed});b.out.strategy_lab.centerline=true;return b.finish();}
function slotTrochoidal(o){const c=common(o),engine=root.FertigungsstudioAdaptive||(typeof require==='function'?require('./adaptive-clearing.js'):null),raw=engine.plan({stock:[c.stock[0],c.stock[1],c.top],diameter:Number(o.tool.diameter),cuttingLength:Number(o.tool.cutLength),toolNumber:o.tool.id,targetZ:c.bottom,stepdown:o.stepdown,engagement:o.engagement,clearance:o.clearance,feed:c.feed,plunge:c.plunge,boundary:o.contour,islands:[],orbitRadius:o.orbitRadius,arcTolerance:o.tolerance,rotation:o.rotation,sideAllowance:o.sideAllowance||0});const oldSafe=raw.clearance_z;raw.stock.max=c.stock.slice();raw.clearance_z=c.safe;const adjust=p=>[p[0],p[1],Math.abs(p[2]-oldSafe)<EPS?c.safe:p[2]];raw.start=adjust(raw.start);raw.moves=raw.moves.map(m=>({...m,to:adjust(m.to)}));if(o.entryType&&o.entryType!=='plunge'){const entry=root.CamPocketEntry||(typeof require==='function'?require('./pocket-entry.js'):null);raw.pocket_trochoidal={seed:raw.adaptive.seed};const applied=entry.apply(raw,{type:o.entryType,angle:o.entryAngle,radius:o.entryRadius,stockTop:c.top,toolDiameter:Number(o.tool.diameter)+2*(o.sideAllowance||0),stepdown:o.stepdown,points:o.contour,islands:[],bounds:[0,0,c.stock[0],c.stock[1]]});Object.assign(raw,applied);}raw.operation='contour';raw.strategy_lab={version:VERSION,id:'slot',method:'trochoidal',label:c.d.label};return raw;}
function countersink(o){const list=holes(o),tool=o.tool;validateTool(tool,'countersink');const angle=positive(tool.coneAngle,'Senkerwinkel');if(angle>=180)throw Error('Ungültiger Senkerwinkel.');const diameter=positive(o.sinkDiameter,'Senkdurchmesser');if(diameter>Number(tool.diameter)+EPS)throw Error('Senkdurchmesser ist größer als das Werkzeug.');const tangent=Math.tan(angle*Math.PI/360),targets=list.map(h=>{if(h.detected&&Math.abs(h.sinkAngle-angle)>.5)throw Error('Senkerwinkel passt nicht zur gewählten Senkung.');const top=Number.isFinite(h.z)?h.z:o.topZ;if(h.detected&&diameter<h.boreDiameter-EPS)throw Error('Senkdurchmesser ist kleiner als die Vorbohrung.');return {...h,top,bottom:top-diameter/(2*tangent)};}),top=targets[0].top,bottom=Math.min(...targets.map(h=>h.bottom)),c=common({...o,topZ:top,bottomZ:bottom}),b=builder(o,c,[list[0].x,list[0].y]);for(const h of targets){if(h.x-diameter/2<0||h.y-diameter/2<0||h.x+diameter/2>c.stock[0]||h.y+diameter/2>c.stock[1])throw Error('Senkung liegt außerhalb des Rohteils.');if(h.top-h.bottom>tool.cutLength+EPS||h.bottom<0)throw Error('Senktiefe überschreitet Rohteil oder Schneidenlänge.');b.transfer(h.x,h.y);b.add([h.x,h.y,h.bottom],'feed');b.retract();}b.out.countersink={diameter,angle,targets:targets.map(h=>({x:h.x,y:h.y,topZ:h.top,tipZ:h.bottom}))};return b.finish();}
function cycle(o){
 const c=common(o),list=holes(o),D=Number(o.tool.diameter),b=builder(o,c,[list[0].x,list[0].y]);
 const tapping=o.id==='tap',pitch=tapping?positive(o.pitch,'Gewindesteigung'):0;
 if(tapping){
  if(o.tool.threadPitch>0&&Math.abs(o.tool.threadPitch-pitch)>.001)throw Error('Gewindesteigung passt nicht zum Werkzeug.');
  b.out.cutting_feed=b.out.plunge_feed=positive(positive(o.rpm,'Drehzahl')*pitch,'Gewindevorschub');
  Object.assign(b.out.strategy_lab,{requiresSynchronization:true,threadHand:o.leftHand?'left':'right',pitch});
 }
 for(const h of list){
  if(tapping){
   if(h.diameter>D+.02||h.diameter<D-1.25*pitch-.02)throw Error('Kernloch oder Nennmaß passt nicht zum Gewindebohrer.');
  }else if(Math.abs(D-h.diameter)>.02)throw Error('Werkzeugdurchmesser muss dem gewählten Fertigmaß entsprechen.');
  b.transfer(h.x,h.y);
  b.add([h.x,h.y,c.top],'feed',{feed:c.plunge});
  if(tapping){
   b.add([h.x,h.y,c.bottom],'feed',{feed:b.out.cutting_feed,event:'synchronized-thread-down'});
   b.add([h.x,h.y,c.top],'feed',{feed:b.out.cutting_feed,event:'reverse-spindle-thread-up'});
  }else{
   b.add([h.x,h.y,c.bottom],'feed',{feed:c.feed});
   b.add([h.x,h.y,c.top],'feed',{feed:positive(o.returnFeed??c.feed,'Rückzugsvorschub')});
  }
 }
 b.out.strategy_lab.holes=list.length;
 return b.finish();
}
function circularCycle(o){
 const c=common(o),list=holes(o),D=Number(o.tool.diameter),b=builder(o,c,[list[0].x,list[0].y]);
 const thread=o.id==='thread-mill',outside=thread&&o.external;
 const pitch=positive(thread?o.pitch:o.stepdown,'Helixsteigung'),tol=positive(o.tolerance,'Bahntoleranz');
 const sign=(thread?o.leftHand:o.rotation==='cw')?-1:1;
 if(thread&&o.tool.threadPitch>0&&Math.abs(o.tool.threadPitch-pitch)>.001)throw Error('Gewindesteigung passt nicht zum Werkzeug.');
 for(const h of list){
  const nominal=thread&&o.nominalDiameter?positive(o.nominalDiameter,'Nenndurchmesser'):h.diameter;
  if(thread&&!outside&&D>=nominal-pitch-EPS)throw Error('Werkzeug passt nicht ins angenommene Kernloch.');
  if(thread&&(h.diameter>nominal+.02||h.diameter<nominal-1.25*pitch-.02||outside&&Math.abs(h.diameter-nominal)>.02))throw Error('Nenndurchmesser und gewählte Geometrie passen nicht zusammen.');
  const radius=(nominal+(outside?D:-D))/2-(outside?.61343*pitch:0);
  if(radius<=tol||(!outside&&D>=h.diameter-EPS))throw Error('Werkzeug muss kleiner als die Innenbohrung sein.');
  const xy=(r,a)=>[h.x+r*Math.cos(a),h.y+r*Math.sin(a)];
  function spiral(r,from,to,turns,start=0){
   const n=Math.ceil(roundSegments(r,tol)*turns);
   if(!Number.isFinite(n)||n>MAX_MOVES)throw Error('Zu viele Helixbewegungen.');
   for(let i=1;i<=n;i++)b.add([...xy(r,start+sign*2*Math.PI*turns*i/n),from+(to-from)*i/n],'feed',{feed:c.feed});
   return start+sign*2*Math.PI*turns;
  }
  if(thread){
   const lead=outside?(nominal+D)/2+pitch:0;
   b.transfer(...xy(lead,0));
   b.add([...xy(lead,0),c.bottom],'feed',{feed:c.plunge});
   b.add([...xy(radius,0),c.bottom],'feed',{feed:c.feed});
   const end=spiral(radius,c.bottom,c.top,(c.top-c.bottom)/pitch);
   b.add([...xy(lead,end),c.top],'feed',{feed:c.feed});
  }else{
   const ae=number(o.engagement??D*.3,'Seitliche Zustellung',EPS,D*.8);
   const inner=Math.min(radius,D*.4),rings=Math.ceil((radius-inner)/ae);
   if(rings>1000)throw Error('Zu viele radiale Zustellungen.');
   b.transfer(...xy(inner,0));b.add([...xy(inner,0),c.top],'feed',{feed:c.plunge});
   let z=c.top;
   while(z>c.bottom+EPS){
    const target=Math.max(c.bottom,z-pitch);
    spiral(inner,z,target,1);
    for(let i=0;i<=rings;i++){
     const r=i===rings?radius:inner+ae*i;
     b.add([...xy(r,0),target]);spiral(r,target,target,1);
    }
    if(o.springPass&&target===c.bottom)spiral(radius,target,target,1);
    b.add([...xy(inner,0),target]);z=target;
   }
   b.add([h.x,h.y,c.bottom]);
  }
  b.retract();
 }
 Object.assign(b.out.strategy_lab,{pitch,holes:list.length,...(thread?{threadHand:o.leftHand?'left':'right',external:!!outside}:{})});
 return b.finish();
}
function straightSlot(o){
 const c=common(o),ring=o.contour,D=Number(o.tool.diameter),ae=number(o.engagement,'Seitliche Zustellung',EPS,D),q=positive(o.stepdown,'Tiefenzustellung');
 if(!Array.isArray(ring)||ring.length<3||ring.length>2048||!ring.every(p=>point(p,2)))throw Error('Geschlossene Nutbegrenzung wählen.');
 const inset=D/2+number(o.sideAllowance??0,'Seitliches Aufmaß');
 let poly=ring.slice(),axis,len=0;
 const edges=ring.map(([x,y],i)=>{const [u,v]=ring[(i+1)%ring.length];return [x,y,u-x,v-y];});
 const sense=Math.sign(edges.reduce((s,[x,y,u,v])=>s+x*v-y*u,0));
 if(!sense)throw Error('Ungültige Nutkontur.');
 for(const [x,y,u,v] of edges){
  const l=Math.hypot(u,v);if(l<EPS)continue;
  if(l>len){len=l;axis=[u/l,v/l];}
  const dist=p=>sense*((p[1]-y)*u-(p[0]-x)*v)/l;
  if(ring.some(p=>dist(p)<-1e-5))throw Error('Für eine Nut mit Einbuchtungen Taschenfräsen verwenden.');
  const next=[];
  poly.forEach((p,i)=>{
   const a=poly[(i+poly.length-1)%poly.length],da=dist(a)-inset,dp=dist(p)-inset;
   if((da< -EPS)!==(dp< -EPS))next.push(a.map((x,k)=>x+(p[k]-x)*da/(da-dp)));
   if(dp>=-EPS)next.push(p);
  });
  poly=next;
  if(!poly.length)throw Error('Werkzeug und Aufmaß passen nicht in die Nut.');
 }
 const [u,v]=axis,at=([x,y])=>u*y-v*x,across=([x,y])=>u*x+v*y;
 const lo=Math.min(...poly.map(at)),hi=Math.max(...poly.map(at)),rows=Math.ceil((hi-lo-EPS)/ae);
 if(rows>10000||Math.ceil((c.top-c.bottom)/q)>1000)throw Error('Zu viele Nutbahnen.');
 const sweep=[];
 for(let i=0;i<=rows;i++){
  const y=lo+(hi-lo)*i/(rows||1),xs=[];
  poly.forEach((p,j)=>{
   const a=poly[(j+1)%poly.length],dy=at(a)-at(p);
   if(Math.abs(at(p)-y)<EPS)xs.push(across(p));
   if((at(p)-y)*(at(a)-y)<0)xs.push(across(p)+(across(a)-across(p))*(y-at(p))/dy);
  });
  if(!xs.length)throw Error('Nutquerschnitt ungültig.');
  const pair=[Math.min(...xs),Math.max(...xs)];
  if(i%2)pair.reverse();
  for(const x of pair)sweep.push([u*x-v*y,v*x+u*y]);
 }
 const b=builder(o,c,sweep[0]);
 b.add([...sweep[0],c.top],'feed',{feed:c.plunge});
 for(let z=c.top;z>c.bottom+EPS;){
  z=Math.max(c.bottom,z-q);
  b.add([...sweep[0],z],'feed',{feed:c.plunge});
  for(const p of sweep)b.add([...p,z]);
  for(const p of [...poly,poly[0],sweep[0]])b.add([...p,z]);
 }
 b.out.strategy_lab.rows=rows+1;
 return b.finish();
}
function edgeCycle(o){
 const angle=number(o.tool.coneAngle||90,'Werkzeugwinkel',1,179),tip=number(o.tool.tipDiameter??0,'Spitzendurchmesser')/2;
 const depth=o.id==='chamfer'?(positive(o.chamferWidth,'Fasenbreite')-tip)/Math.tan(angle*Math.PI/360):o.topZ-o.bottomZ;
 if(depth<=0||depth*Math.tan(angle*Math.PI/360)+tip>o.tool.diameter/2+EPS)throw Error('Fasenbreite oder Gravurtiefe passt nicht zur Werkzeugspitze.');
 const params={...o,bottomZ:o.topZ-depth};
 if(!o.openLine)return contour(params);
 const c=common(params),pts=o.contour;
 if(!Array.isArray(pts)||pts.length<2||pts.length>2048||!pts.every(p=>point(p,2))||!pts.some(p=>Math.hypot(p[0]-pts[0][0],p[1]-pts[0][1])>EPS))throw Error('Offene Linie prüfen.');
 const b=builder(o,c,pts[0]),q=positive(o.stepdown,'Tiefenzustellung');
 b.add([...pts[0],c.top],'feed',{feed:c.plunge});
 for(let z=c.top,forward=true;z>c.bottom+EPS;forward=!forward){
  z=Math.max(c.bottom,z-q);b.add([...b.here.slice(0,2),z],'feed',{feed:c.plunge});
  for(const p of forward?pts:pts.slice().reverse())b.add([...p,z]);
 }
 return b.finish();
}
function precisionPlan(o){
 for(const h of o.holes||[])if(h.x<0||h.y<0||h.x>o.stock[0]||h.y>o.stock[1])throw Error('Bohrung liegt außerhalb des Rohteils.');
 if(['ream','bore','tap'].includes(o.id))return cycle(o);
 if(['bore-helix','thread-mill'].includes(o.id))return circularCycle(o);
 if(o.id==='slot')return o.method==='trochoidal'?slotTrochoidal(o):straightSlot(o);
 return edgeCycle(o);
}
function plan(o){
 if(!throughKinds.has(o.id)||!(Number(o.bottomZ)<0))return planLevels(o);
 const c=common(o),extra=-c.bottom;
 // The trochoidal planner uses a nonnegative stock frame.
 const shifted=o.id==='slot'&&o.method==='trochoidal';
 const path=planLevels(shifted?{...o,stock:[c.stock[0],c.stock[1],c.stock[2]+extra],topZ:c.top+extra,bottomZ:0}:o);
 if(shifted){
  path.stock.max=c.stock.slice();path.start[2]=path.clearance_z=c.safe;
  for(const move of path.moves)move.to[2]=Math.abs(move.to[2]-extra-c.safe)<EPS?c.safe:move.to[2]-extra;
  path.adaptive.cutTop=c.top;path.adaptive.targetZ=c.bottom;
  path.bottom_z=c.bottom;
  if(path.adaptive?.boundaryFinish)path.adaptive.boundaryFinish.levels=path.adaptive.boundaryFinish.levels.map(z=>z-extra);
 }
 path.strategy_lab.startZ=c.top;path.strategy_lab.bottomZ=c.bottom;
 path.through_depth_mm=extra;
 return path;
}
function planLevels(o){if(o.precision===true&&['ream','bore','tap','bore-helix','slot','thread-mill','chamfer','engrave'].includes(o.id))return precisionPlan(o);if(o.id==='countersink'&&o.sinkAuto===true)return countersink(o);const d=def(o.id);if(o.id==='slot'&&o.method==='trochoidal')return slotTrochoidal(o);if(d.kind==='turning')throw Error('Drehmodul verwenden.');if(d.kind==='surface3d')throw Error('3D-Modul verwenden.');return d.kind==='drilling'?drill(o):['thread-mill','bore-helix'].includes(o.id)?helix(o):contour(o);}
function supportTools(materials=[]){const base=root.CPFStandardToolCatalog?.build(materials).find(t=>t.type==='Bohrer'&&t.substrate==='HSS'&&t.diameter===6)?.profiles||{},defs=[['Zentrierbohrer',3,6,40],['Zentrierbohrer',6,10,50],['Reibahle',6,24,80],['Reibahle',8,32,90],['Reibahle',10,40,100],['Reibahle',12,48,110],['Senker',12,6,60],['Senker',16,8,70],['Ausdrehwerkzeug',10,30,80],['Ausdrehwerkzeug',16,40,100],['Gravierstichel',6,8,50]];return defs.map(([type,d,cutLength,totalLength])=>{const profiles=JSON.parse(JSON.stringify(base));for(const p of Object.values(profiles)){p.feed=type==='Reibahle'?.08:type==='Ausdrehwerkzeug'?.05:.04;p.feedUnit=type==='Gravierstichel'?'tooth':'rev';p.reviewRequired=true;}return {localStrategyTemplate:type+'-'+d,name:type+' Ø'+d+' · Startvorlage',category:'mill',type,diameter:d,shaftDiameter:d,cutLength,totalLength,teeth:type==='Reibahle'?6:2,radius:0,coneAngle:90,pointAngle:90,substrate:'HSS',geometryStatus:'nominal-template',profiles};});}
const api={supportTools,VERSION,MAX_MOVES,defs,def,number,positive,point,validateTool,common,builder,roundSegments,plan};root.CPFStrategyLab=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(globalThis);
