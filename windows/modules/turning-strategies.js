/* X diameter / Z lathe previews. Tool-nose/holder collision and synchronized NC are not implemented. */
(function(root){'use strict';const core=root.CPFStrategyLab||(typeof require==='function'?require('./strategy-lab-core.js'):null),EPS=1e-7;
function profile(points,length,diameter,inside=false,bore=0){if(!Array.isArray(points)||points.length<2||points.length>1000||!points.every(p=>core.point(p,2)&&p[0]>0&&p[0]<=diameter+EPS&&p[1]<=EPS&&p[1]>=-length-EPS))throw Error('Drehprofil als X-Durchmesser / negatives Z eingeben.');if(points[0][1]-points.at(-1)[1]<=EPS)throw Error('Drehprofil benötigt eine positive Länge innerhalb des Rohteils.');for(let i=1;i<points.length;i++)if(points[i][1]>points[i-1][1]+EPS||Math.hypot(points[i][0]-points[i-1][0],points[i][1]-points[i-1][1])<EPS)throw Error('Drehprofil muss in absteigender Z-Reihenfolge verlaufen.');if(inside&&points.some(p=>p[0]<bore-EPS))throw Error('Innenprofil muss größer als die Vorbohrung sein.');return points.map(p=>p.slice());}
function intervals(points,radius,allowance,inside){const ranges=[];for(let i=1;i<points.length;i++){const a=points[i-1],b=points[i],ra=a[0]/2+(inside?-allowance:allowance),rb=b[0]/2+(inside?-allowance:allowance);if(Math.abs(a[1]-b[1])<EPS)continue;const good=r=>inside?r>=radius-EPS:r<=radius+EPS,ga=good(ra),gb=good(rb);if(!ga&&!gb)continue;let z0=a[1],z1=b[1];if(ga!==gb){const z=a[1]+(b[1]-a[1])*(radius-ra)/(rb-ra);if(ga)z1=z;else z0=z;}if(Math.abs(z0-z1)>EPS){const last=ranges.at(-1);if(last&&Math.abs(last[1]-z0)<EPS)last[1]=z1;else ranges.push([z0,z1]);}}return ranges;}
function validate(d){if(!d||d.format!=='cpf-turning-preview-v1'||d.units!=='mm'||d.coordinates!=='X-diameter/Z'||d.preview_only!==true||!core.point(d.start,2)||!Array.isArray(d.moves)||!d.moves.length||d.moves.length>core.MAX_MOVES||!Number.isInteger(d.toolId))throw Error('Ungültige Drehvorschau.');const stockD=core.positive(d.stock?.diameter,'Rohteildurchmesser'),length=core.positive(d.stock?.length,'Rohteillänge'),safe=core.positive(d.clearance,'Sicherheitsabstand'),bore=Number(d.stock.bore)||0,internal=d.strategy==='turn-bore';if(d.profile)profile(d.profile,length,stockD,internal,bore);let p=d.start;for(const m of d.moves){if(!core.point(m.to,2)||!['rapid','feed'].includes(m.motion)||m.to[0]<-EPS||m.to[0]>stockD+2*safe+EPS||m.to[1]<-length-EPS||m.to[1]>safe+EPS||m.motion==='feed'&&!(m.feed>0))throw Error('Ungültige Drehbewegung.');if(m.motion==='rapid'&&Math.abs(m.to[1]-p[1])>EPS){if(internal?Math.max(m.to[0],p[0])>bore-2*safe+EPS:Math.min(m.to[0],p[0])<stockD+2*safe-EPS)throw Error('Dreh-Eilgang hat keinen freien axialen Rückzugsraum.');}if(m.motion==='rapid'&&Math.abs(m.to[0]-p[0])>EPS&&Math.abs(m.to[1]-p[1])<=EPS&&(internal?m.to[0]>p[0]+EPS:m.to[0]<p[0]-EPS))throw Error('Dreh-Eilgang darf nicht radial ins Material führen.');p=m.to;}if(Math.abs(p[0]-d.start[0])>EPS||Math.abs(p[1]-d.start[1])>EPS)throw Error('Drehbahn endet nicht am Rückzugspunkt.');return d;}
function plan(o){const d=core.validateTool(o.tool,o.id);if(d.kind!=='turning')throw Error('Keine Drehstrategie.');const D=core.positive(o.stockDiameter,'Rohteildurchmesser'),L=core.positive(o.length,'Rohteillänge'),safe=core.positive(o.clearance,'Sicherheitsabstand'),q=o.id==='turn-finish'&&!o.finishByStep?null:core.positive(o.stepdown,o.id==='turn-face'?'Axiale Zustellung':'Radiale Zustellung'),fn=core.positive(o.fn,'Umdrehungsvorschub'),rpm=core.positive(o.rpm,'Drehzahl'),bore=core.number(o.initialBore??0,'Vorbohrung',0,D),inside=o.id==='turn-bore',allowance=core.number(o.allowance??0,'Radiales Aufmaß',0,D/2),feed=core.positive(fn*rpm,'Schnittvorschub');if(inside&&bore<=2*safe)throw Error('Vorbohrung ist für den inneren Rückzug zu klein.');if(inside&&Number(o.tool.shaftDiameter||o.tool.diameter)>=bore-2*safe)throw Error('Bohrstange passt nicht mit Sicherheitsabstand in die Vorbohrung.');if(bore>=D)throw Error('Vorbohrung muss kleiner als das Rohteil sein.');
 const refD=['turn-groove','turn-part','turn-thread'].includes(o.id)&&o.referenceDiameter!==undefined&&o.referenceDiameter!==0?core.number(o.referenceDiameter,'Bezugsdurchmesser',bore+EPS,D):D;
 const safeX=inside?bore-2*safe:D+2*safe,out={format:'cpf-turning-preview-v1',units:'mm',coordinates:'X-diameter/Z',preview_only:true,strategy:o.id,label:d.label,toolId:o.tool.id,clearance:safe,stock:{diameter:D,length:L,bore},start:[safeX,safe],moves:[],meta:{version:core.VERSION,feedPerRevolution:fn,rpm,radialAllowance:allowance,toolNoseCompensation:false}};let p=out.start.slice();const add=(to,motion='feed',extra={})=>{if(to.every((v,i)=>Math.abs(v-p[i])<EPS)&&!extra.event)return;if(out.moves.length>=core.MAX_MOVES)throw Error('Drehbahn zu groß.');out.moves.push({to:to.slice(),motion,...(motion==='feed'?{feed}:{}),...extra});p=to.slice();},withdraw=()=>add([safeX,p[1]],'rapid'),transfer=z=>{withdraw();add([safeX,z],'rapid');},pass=(radius,z0,z1)=>{transfer(z0);add([2*radius,z0]);add([2*radius,z1]);withdraw();};
 if(o.id==='turn-face'){const depth=core.positive(o.faceDepth,'Planabtrag');if(depth>L)throw Error('Planabtrag größer als Rohteillänge.');const leave=core.number(o.faceFinish??0,'Schlichtabtrag',0,Math.min(q,depth));
  const n=Math.ceil((depth-leave)/q);
  if(n>1000)throw Error('Zu viele Planzustellungen.');
  for(let i=1;i<=n+(leave>0?1:0);i++){
   const z=i>n?-depth:-Math.min(depth-leave,i*q);
   transfer(z);add([bore,z]);withdraw();
  }}
 else if(['turn-groove','turn-part'].includes(o.id)){const z=core.number(o.grooveZ,'Nutposition',-L,0),width=core.positive(o.grooveWidth,'Nutbreite'),toolWidth=core.positive(o.insertWidth,'Stechplattenbreite'),depth=o.id==='turn-part'?(refD-bore)/2:core.positive(o.radialDepth,'Nuttiefe');if(width<toolWidth-EPS||z-width<-L-EPS||depth>(refD-bore)/2+EPS)throw Error('Nutbreite, Nutlage oder Nuttiefe passen nicht zum Rohteil.');const widthPasses=Math.max(0,Math.ceil((width-toolWidth-EPS)/(toolWidth*.8))),layers=Math.ceil(depth/q);
  const relief=core.number(o.chipRelief??0,'Spanbruch-Rückzug',0,q);
  if((widthPasses+1)*layers>10000)throw Error('Zu viele Stechzustellungen.');
  out.meta.insertWidth=toolWidth;
  for(let j=0;j<=widthPasses;j++){
   const pos=z-toolWidth/2-(width-toolWidth)*j/(widthPasses||1);transfer(pos);
   for(let i=1;i<=layers;i++){
    const x=Math.max(bore,refD-2*Math.min(depth,i*q));
    add([x,pos]);
    if(i<layers&&relief)add([x+2*relief,pos]);
   }
   withdraw();
  }}
 else if(o.id==='turn-thread'){const pitch=core.positive(o.pitch,'Gewindesteigung'),depth=core.positive(o.radialDepth,'Gewindetiefe'),threadLength=core.positive(o.threadLength,'Gewindelänge');const start=core.number(o.threadStart??0,'Gewindeanfang',-L,0);
  if(depth>=(refD-bore)/2||threadLength>L+start+EPS)throw Error('Gewindetiefe oder Gewindelänge passen nicht zum Rohteil.');const n=Math.ceil(depth/q);if(n>1000)throw Error('Zu viele Gewindezustellungen.');for(let i=1;i<=n+(o.springPass?1:0);i++){const x=refD-2*depth*Math.min(n,i)/n;
  const entry=start===0?safe:start;transfer(entry);add([x,entry]);add([x,start-threadLength],'feed',{feed:core.positive(rpm*pitch,'Gewindevorschub'),event:'spindle-synchronous-thread'});withdraw();}out.meta.threadDiameter=refD;out.meta.threadStart=start;out.meta.requiresSynchronization=true;out.meta.pitch=pitch;out.meta.threadHand=o.leftHand?'left':'right';}
 else{const prof=profile(o.profile,L,D,inside,bore);out.profile=prof;const radii=prof.map(p=>p[0]/2);const trace=offset=>{
   const shift=inside?-2*offset:2*offset;
   transfer(prof[0][1]);
   for(const [x,z] of prof)add([Math.max(bore,Math.min(D,x+shift)),z]);
   withdraw();
  };
  if(o.id==='turn-finish'){
   const stock=core.number(o.finishStock??0,'Schlichtaufmaß',0,D/2);
   if(o.finishByStep&&!stock)throw Error('Schlichtaufmaß für die Zustellung angeben.');
   const count=o.finishByStep?Math.max(1,Math.ceil(stock/q-1e-10)):core.number(o.finishPasses??1,'Schlichtgänge',1,50);
   if(count>50)throw Error('Radiale Zustellung zu klein für maximal 50 Gänge.');
   if(!Number.isInteger(count))throw Error('Schlichtgänge ganzzahlig eingeben.');
   if(count>1&&!stock)throw Error('Schlichtaufmaß für mehrere Gänge angeben.');
   if(Math.max(...radii)+allowance>D/2+EPS)throw Error('Restaufmaß überschreitet Rohteildurchmesser.');
   for(let i=1;i<=count;i++)trace(allowance+stock*(count-i)/count);
   if(o.springPass)trace(allowance);
  }else{const min=inside?bore/2:Math.min(...radii)+allowance,max=inside?Math.max(...radii)-allowance:D/2;if(max<=min+EPS)throw Error('Kein radiales Schruppaufmaß vorhanden.');const n=Math.ceil((max-min)/q);if(n>1000)throw Error('Zu viele Drehzustellungen.');for(let i=1;i<=n;i++){const r=inside?Math.min(max,min+i*q):Math.max(min,max-i*q);for(const [z0,z1]of intervals(prof,r,allowance,inside))pass(r,z0,z1);}
  if(o.traceProfile)trace(allowance);
  }}
 withdraw();add(out.start,'rapid');if(!out.moves.some(m=>m.motion==='feed'))throw Error('Keine Drehbearbeitung erzeugt.');return validate(out);}
function fromMesh(o){const triangles=o.triangles;if(!Array.isArray(triangles)||!triangles.length||triangles.length>200000)throw Error('Zuerst ein Volumenmodell laden.');const axis=({x:0,y:1,z:2})[o.axis||'z'];if(axis==null)throw Error('Drehachse wählen.');const axes=[0,1,2].filter(a=>a!==axis),samples=Math.round(core.number(o.samples??64,'Profilauflösung',4,512));if(samples*triangles.length>12000000)throw Error('Modell zu groß für diese Profilauflösung.');let front=-Infinity,back=Infinity;for(const t of triangles)for(const p of t){if(!core.point(p,3))throw Error('Ungültiges Modell.');front=Math.max(front,p[axis]);back=Math.min(back,p[axis]);}const length=front-back;if(length<EPS)throw Error('Modell hat keine Länge entlang der Drehachse.');const center=o.center;if(!core.point(center,2))throw Error('Achsmitte muss zwei Koordinaten enthalten.');const points=[];for(let k=0;k<=samples;k++){const cut=front-length*k/samples;let radius=0;for(const t of triangles){const hits=[];for(let i=0;i<3;i++){const a=t[i],b=t[(i+1)%3];if(Math.abs(a[axis]-cut)<EPS)hits.push(a);if((a[axis]<cut&&b[axis]>cut)||(a[axis]>cut&&b[axis]<cut)){const f=(cut-a[axis])/(b[axis]-a[axis]);hits.push(a.map((v,j)=>v+f*(b[j]-v)));}}for(const p of hits)radius=Math.max(radius,Math.hypot(p[axes[0]]-center[0],p[axes[1]]-center[1]));}if(radius<EPS)throw Error('Keine geschlossene Außenhülle an einer Profilstelle. Achse oder Mitte prüfen.');points.push([2*radius,-length*k/samples]);}return {profile:points,length,diameter:Math.max(...points.map(p=>p[0])),axis,front,approximate:true};}
// Mesh-derived dimensions can differ by a few millionths of a millimetre.
const stockTolerance=1e-5;
function stockDifference(a,b){
 for(const key of ['diameter','length','bore']){
  const x=a[key]??(key==='bore'?0:NaN),y=b[key]??(key==='bore'?0:NaN);
  if(!Number.isFinite(x)||!Number.isFinite(y)||Math.abs(x-y)>stockTolerance)return key;
 }
 return null;
}
function fitModelProfile(result,D,L,en=false){
 D=core.positive(D,'Rohteildurchmesser');L=core.positive(L,'Rohteillänge');
 if(result.diameter>D+stockTolerance)throw Error((en?'Profile exceeds stock diameter. Check axis and stock. Required Ø ':'Profil größer als Rohteil. Achse und Rohteil prüfen. Benötigter Ø ')+Number(result.diameter.toFixed(5))+' mm.');
 if(result.length-L>stockTolerance)throw Error((en?'Profile longer than stock (mm) ':'Profillänge größer als Rohteillänge (mm) ')+Number(result.length.toFixed(5))+' / '+L);
 // Mesh positions run from the rear stock plane towards the front. Lathe Z0 is at the front.
 const front=result.front??result.length;
 if(!Number.isFinite(front)||front>L+stockTolerance||front<result.length-stockTolerance)throw Error(en?'Profile outside stock. Check setup placement.':'Drehprofil außerhalb des Rohteils. Bauteillage im Setup prüfen.');
 const start=Math.min(0,front-L),snap=z=>Math.abs(z)<stockTolerance?0:Math.abs(z+L)<stockTolerance?-L:z;
 return profile(result.profile.map(([x,z])=>[Math.min(x,D),snap(z+start)]),L,D);
}
const api={stockDifference,fitModelProfile,profile,intervals,validate,plan,fromMesh};root.CPFTurningStrategies=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(globalThis);
