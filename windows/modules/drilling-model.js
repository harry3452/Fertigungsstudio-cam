(function(root){
'use strict';
const EPS=1e-6,MAX_HOLES=200,MAX_MOVES=100000;
const finite=n=>typeof n==='number'&&Number.isFinite(n);
function fail(msg,ids=[]){const text='Bohren: '+msg;throw root.CPFFieldErrors?.fail?root.CPFFieldErrors.fail(text,ids):Error(text);}
function sampleCircle(points){
 if(!Array.isArray(points)||points.length<8||points.length>2048||points.some(p=>!Array.isArray(p)||p.length!==2||!p.every(finite)))fail('Keine ausreichend genau aufgelöste Kreis-/Bohrkontur.');
 const n=points.length,mx=points.reduce((a,p)=>a+p[0],0)/n,my=points.reduce((a,p)=>a+p[1],0)/n;
 let a=0,b=0,c=0,d=0,e=0;
 for(const p of points){const u=p[0]-mx,v=p[1]-my,q=u*u+v*v;a+=u*u;b+=u*v;c+=v*v;d+=u*q/2;e+=v*q/2;}
 const determinant=a*c-b*b;
 if(determinant<1e-16||!finite(determinant))fail('Kreiskontur geometrisch nicht eindeutig.');
 const cx=mx+(d*c-e*b)/determinant,cy=my+(e*a-d*b)/determinant;
 const rs=points.map(p=>Math.hypot(p[0]-cx,p[1]-cy)),radius=rs.reduce((s,r)=>s+r,0)/n;
 if(!finite(radius)||radius<0.02||radius>50000)fail('Ungültiger Bohrungsradius.');
 const maxError=Math.max(...rs.map(r=>Math.abs(r-radius)));
 // A polygonal square with four corner points must never be inferred as a circle;
 // points need enough angular coverage and meaningful radial consistency.
 const angles=points.map(p=>Math.atan2(p[1]-cy,p[0]-cx)).sort((x,y)=>x-y);
 let maxGap=angles[0]+2*Math.PI-angles.at(-1);
 for(let i=1;i<angles.length;i++)maxGap=Math.max(maxGap,angles[i]-angles[i-1]);
 if(maxGap>0.9||maxError>Math.max(0.035,radius*0.007))fail('Ausgewählte Kontur ist keine ausreichend kreisförmige Bohrung.');
 return {center:[cx,cy],radius,approximate:true,maxDeviation:maxError};
}
function fromLoop(loop,stockTop=null){
 if(!loop||!Array.isArray(loop.points))fail('Geschlossene Kontur fehlt.');
 if(loop.side&&loop.side!=='inside')fail('Bitte eine innere STEP-Bohrungskante auswählen, keine Außenkante.');
 const fitted=sampleCircle(loop.points);
 const analytic=loop.analyticCircle;
 let geometry=fitted;
 if(analytic){
  const c=analytic.center,r=analytic.radius;
  if(!Array.isArray(c)||c.length!==3||!c.every(finite)||!finite(r)||r<=0)fail('Ungültige STEP-Kreisgeometrie.');
  if(Math.hypot(c[0]-fitted.center[0],c[1]-fitted.center[1])>Math.max(0.1,r*0.01)||Math.abs(r-fitted.radius)>Math.max(0.1,r*0.01))fail('STEP-Kreis und Anzeige stimmen nicht überein.');
  geometry={center:c.slice(0,2),radius:r,approximate:false,maxDeviation:fitted.maxDeviation};
 }
 const z=finite(loop.z)?loop.z:stockTop;
 if(!finite(z))fail('Bohrungs-Eintrittshöhe ist unbekannt.');
 return {...geometry,z,diameter:2*geometry.radius,ref:{z,id:loop.id,cadWireId:loop.cadWireId||null,cadFaceId:loop.cadFaceId||null,side:loop.side||'inside',points:loop.points.map(p=>p.slice())}};
}
function flatMill(t){
 return t?.type==='Schaftfräser'&&t.category==='mill'&&Number(t.radius??0)===0&&
  Number(t.cornerRadius??0)===0&&t.catalogShape!=='roughing'&&t.centerCutting!==false;
}
function calculate(options){
 const {holes,stock,tool,depth,step,feed,clearance,mode='simple',heightReference='stock',retract=0.5,through=false,extra=0.2}=options||{};if(!['stock','model'].includes(heightReference))fail('Ungültiger Höhenbezug.',['drill-heightReference']);
 if(!Array.isArray(holes)||!holes.length||holes.length>MAX_HOLES)fail('1 bis 200 Bohrungen auswählen.');
 if(!Array.isArray(stock)||stock.length!==3||!stock.every(x=>finite(x)&&x>0&&x<=100000))fail('Ungültiges Rohteil.');
 const [sx,sy,sz]=stock;
 if(!tool||!Number.isInteger(tool.id)||tool.id<1||tool.id>9999||!finite(tool.diameter)||tool.diameter<=0||!finite(tool.cutLength)||tool.cutLength<=0)fail('Gültigen Bohrer aus der Werkzeugbibliothek wählen.');
 const spot=mode==='spot',single=spot||mode==='simple';
 const mill=tool.type==='Schaftfräser',en=root.FertigungsstudioI18n?.getLanguage?.()==='en';
 if(spot!==(tool.type==='Zentrierbohrer'))fail(en?'Select a spot drill for spot drilling.':'Für Zentrierbohren einen Zentrierbohrer auswählen.',['drill-tool']);
 if(spot){
  if(through||!finite(tool.pointAngle)||tool.pointAngle<=0||tool.pointAngle>=180)fail(en?'Check the spot drill point angle. Breakthrough is unavailable.':'Spitzenwinkel des Zentrierbohrers prüfen. Durchbruch ist nicht möglich.',['drill-tool']);
  if(!finite(depth)||depth<=0||depth>tool.diameter/(2*Math.tan(tool.pointAngle*Math.PI/360))+EPS)fail(en?'Enter a positive spot depth within the tool cone.':'Zentriertiefe größer als null und innerhalb der Werkzeugspitze eingeben.',['drill-depth']);
 }
 if(mill){
  if(!flatMill(tool))fail(en?'Use a flat end mill with center cutting edges.':'Flachen Schaftfräser mit Zentrumsschneide verwenden.',['drill-tool']);
  if(!finite(feed)||feed<=0)fail(en?'Enter a plunge feed.':'Eintauchvorschub eingeben.',['drill-feed']);
 }
 let tip=0;if(through){if(!mill&&(!finite(tool.pointAngle)||tool.pointAngle<=0||tool.pointAngle>=180))fail('Spitzenwinkel des Bohrers fehlt oder ist ungültig.',['drill-tool']);if(!finite(extra)||extra<0||extra>100000)fail('Ungültiger zusätzlicher Durchbruch.',['drill-extra']);if(!mill)tip=tool.diameter/(2*Math.tan(tool.pointAngle*Math.PI/360));}
 const travel=depth+(through?tip+extra:0);
 if(!finite(depth)||depth<=0||depth>1000000)fail('Ungültige Bohrtiefe / Invalid drilling depth.',['drill-depth']);
 if(mill&&travel>tool.cutLength)fail(en?'Cutting length is shorter than the total depth.':'Schneidenlänge ist kürzer als die Gesamttiefe.',['drill-tool']);
 if(travel>tool.cutLength){const en=root.FertigungsstudioI18n?.getLanguage?.()==='en';fail(en?'Cutting length insufficient: required '+travel.toFixed(3)+' mm including drill tip, tool T'+tool.id+' has '+tool.cutLength.toFixed(3)+' mm.':'Schneidenlänge reicht nicht: benötigt '+travel.toFixed(3)+' mm einschließlich Bohrerspitze, Werkzeug T'+tool.id+' hat '+tool.cutLength.toFixed(3)+' mm.',['drill-tool']);}
 if(!['simple','spot','peck','chipbreak'].includes(mode))fail('Ungültiger Bohrmodus.',['drill-mode']);if(!single&&(!finite(step)||step<=0||step>100000))fail('Ungültiger Bohrschritt.',['drill-step']);
 if(!finite(feed)||feed<=0||!finite(clearance)||clearance<=0||sz+clearance>1000000)fail('Ungültiger Vorschub oder Sicherheitshöhe.');
 if(mode==='chipbreak'&&(!finite(retract)||retract<=0||retract>step))fail('Kurzer Rückzug muss positiv und höchstens so groß wie der Bohrschritt sein.',['drill-retract']);
 let bottom=Infinity;const safe=sz+clearance,rad=tool.diameter/2,targets=[];
 const moves=[],positions=[];
 function add(to,motion){if(moves.length>=MAX_MOVES)fail('Zu viele Bohrbewegungen.');moves.push({to,motion});}
 for(const h of holes){
  if(!h||!Array.isArray(h.center)||h.center.length!==2||!h.center.every(finite)||!finite(h.diameter)||h.diameter<=0||!finite(h.z))fail('Ungültige Bohrungsdaten.');
  const [x,y]=h.center;
  if(x-rad<0||y-rad<0||x+rad>sx||y+rad>sy)fail('Bohrung liegt zu nah am Rohteilrand.');
  if(h.z<0||h.z>sz+0.001)fail('Bohrungshöhe liegt außerhalb des Rohteils.',['drill-heightReference']);if(heightReference==='stock'&&Math.abs(h.z-sz)>0.001)fail('Bohrung liegt nicht auf der Rohteiloberseite. Höhenbezug auf Modelloberkante stellen.',['drill-heightReference']);const entryZ=heightReference==='model'?h.z:sz,nominalBottom=entryZ-depth,holeBottom=nominalBottom-(through?tip+extra:0);if(nominalBottom<0&&(through||spot||!(entryZ>0)||(!mill&&tool.type!=='Bohrer')||(Number(tool.stickout)>0&&depth>Number(tool.stickout))))fail('Bohrtiefe reicht unter das Rohteil.',['drill-depth']);bottom=Math.min(bottom,holeBottom);targets.push({center:h.center.slice(),topZ:entryZ,nominalBottomZ:nominalBottom,bottomZ:holeBottom});
  if(mill){
   if(Math.abs(tool.diameter-h.diameter)>.001)fail(en?'End mill must match hole diameter. Use helical bore milling for smaller tools.':'Fräser-Ø muss dem Bohrungs-Ø entsprechen. Für kleinere Fräser Helix-Bohrfräsen wählen.',['drill-tool']);
   if(through&&(Math.abs(nominalBottom)>1e-7||extra<=0))fail(en?'Select the stock bottom and enter a positive breakthrough.':'Rohteilunterseite wählen und positiven Durchbruch eingeben.',[extra<=0?'drill-extra':'drill-depth']);
   if(!through&&Math.abs(nominalBottom)<=EPS)fail(en?'Blind hole must end above the stock bottom.':'Sackloch muss oberhalb der Rohteilunterseite enden.',['drill-depth']);
  }
  if(spot&&(nominalBottom<=EPS||2*depth*Math.tan(tool.pointAngle*Math.PI/360)>h.diameter+.001))fail(en?'Reduce spot depth to stay within the hole.':'Zentriertiefe verringern. Die Zentrierung überschreitet die Bohrung.',['drill-depth']);
  if(!spot&&tool.diameter>h.diameter+0.001)fail('Bohrer ist größer als die gewählte Bohrung (Ø '+h.diameter.toFixed(3)+' mm).');
  if(positions.some(p=>Math.hypot(p[0]-x,p[1]-y)<0.001))fail('Doppelte Bohrungsmitte erkannt.');
  positions.push([x,y]);
  add([x,y,safe],'rapid');
  if(single){
   add([x,y,holeBottom],'feed');
   add([x,y,safe],'rapid');
  }else{
   const stages=Math.ceil(travel/step);
   if(stages>2000)fail('Bohrschritt erzeugt zu viele Rückzüge.');
   for(let k=1;k<=stages;k++){
    const z=Math.max(holeBottom,entryZ-k*step);
    add([x,y,z],'feed');
    add([x,y,mode==='chipbreak'&&k<stages?Math.min(entryZ,z+retract):safe],'rapid');
   }
  }
 }
 const start=[positions[0][0],positions[0][1],safe];
 return {format:'fertigungsstudio-toolpath-v1',operation:'drilling',...(!through&&bottom<0?{through_depth_mm:-bottom}:{}),...(spot?{preview_only:true}:{}),...(mill?{preview_only:true,drill_flat_mill:true}:{}),units:'mm',stock:{min:[0,0,0],max:stock.slice()},tool_diameter:tool.diameter,bottom_z:bottom,clearance_z:safe,start,moves,tool_number:tool.id,cutting_length:tool.cutLength,cutting_feed:feed,plunge_feed:feed,geometry_source:'selected-model-holes',drill_breakthrough:through===true,drill_tip_compensation_mm:tip,drill_extra_mm:through?extra:0,drill_height_reference:heightReference,drill_depth_mm:depth,drill_targets:targets,drill_count:holes.length,drill_mode:mode,drill_step_mm:!single?step:null,drill_retract_mm:mode==='chipbreak'?retract:null};
}
const api={flatMill,sampleCircle,fromLoop,calculate};
root.CamDrillingModel=api;
if(typeof module==='object'&&module.exports)module.exports=api;
})(typeof globalThis==='object'?globalThis:this);
