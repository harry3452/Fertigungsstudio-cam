/* Shared local strategy editor: left dock, in-model picks, workers and XZ preview. */
(function(root){'use strict';const core=root.CPFStrategyLab,studio=root.FertigungsstudioStudio,$=id=>document.getElementById(id);if(!core||!studio)return;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),clone=v=>JSON.parse(JSON.stringify(v));let bottomMarkers=[],sinkOwner=null,sinkSelection=[];let worker=null,url=null,unlock=null,runId=0,turnFrame=null,turnView=null;
const style=document.createElement('style');style.textContent='#studioMenuPopup{max-height:calc(100vh - 175px);overflow-y:auto}#lab-form label{display:block;margin:10px 0}#lab-form input,#lab-form select,#lab-form textarea{display:block;box-sizing:border-box;width:100%;margin-top:5px;padding:8px;border:1px solid var(--studio-line);border-radius:6px;background:var(--studio-panel);color:var(--studio-ink)}#lab-form input[type=checkbox]{display:inline-block;width:auto;margin-right:6px}#lab-form textarea{min-height:130px;font-family:Consolas,monospace}#lab-form small{display:block;color:var(--studio-muted);font-size:12px;line-height:1.4;margin:5px 0}#lab-tabs{display:flex;gap:3px;flex-wrap:wrap;margin-bottom:12px}#lab-tabs button{font-size:12px;padding:7px}#lab-tabs button[aria-selected=true]{border-color:var(--studio-accent);color:var(--studio-accent)}#lab-form section[hidden]{display:none}#lab-picks>div{display:flex;justify-content:space-between;align-items:center;margin:5px 0}#cpfTurningViewport{position:absolute;inset:0;z-index:16;background:var(--studio-panel);display:flex;flex-direction:column;overflow:hidden;padding:15px;box-sizing:border-box}#cpfTurningViewport[hidden]{display:none!important}#cpfTurningViewport svg{width:100%;min-height:220px;flex:1;background:var(--studio-bg);border-radius:8px}#cpfTurningViewport .turn-actions{display:flex;gap:8px;align-items:center;padding-top:10px;flex-wrap:wrap}#cpfTurningViewport input[type=range]{flex:1;min-width:100px}#cpfTurningViewport button,#cpfTurningViewport select{padding:7px;border:1px solid var(--studio-line);border-radius:5px;background:var(--studio-panel);color:var(--studio-ink)}';document.head.appendChild(style);
const notice=(text,error=false)=>{const node=$('lab-message');if(node){node.textContent=text;node.className=error?'studio-error':'';}studio.status(text);if(error)root.FertigungsstudioNotices?.show(root.FertigungsstudioI18n?.translate(text)||text,node||$('studioInfo'));};
function rollModel(){
 const picker=root.FertigungsstudioSTLPicker,src=picker.contourEdgeSource({surfaces:true});
 if(!src?.faces)throw Error(tr('STEP-Modell mit Rundungsflächen erforderlich.','STEP model with fillet faces required.'));
 const groups=root.CPFSurface3D.fillets(src,picker.loops());
 if(!groups.length)throw Error(tr('Keine durchgehende 90°-Außenrundung aus STEP-Kreisbögen erkannt.','No continuous 90° exterior fillet made of STEP arcs found.'));
 return {groups,src};
}
let endRoll=null;
function rollOverlay(data,mode,accept){
 if(endRoll)endRoll();
 const canvas=$('scene'),form=$('lab-form'),view=root.FertigungsstudioPickingView;
 const stock=studio.project().stock,dims=[stock.x,stock.y,stock.z],scale=100/Math.max(...dims,1);
 const project=p=>root.FertigungsstudioNavigation.project(p.map((a,i)=>(a-dims[i]/2)*scale));
 const overlay=document.createElement('canvas');
 overlay.style.cssText='position:fixed;pointer-events:none;z-index:22';overlay.id='lab-roll-preview';
 document.body.appendChild(overlay);
 if(mode)view.enter('roll-edge');
 let key='',items=[],frame,down,hover=null;
 const finish=()=>{
  cancelAnimationFrame(frame);overlay.remove();
  for(const [k,fn]of events)canvas.removeEventListener(k,fn,true);
  document.removeEventListener('keydown',escape,true);
  if(mode&&document.body.dataset.cpfPickKind==='roll-edge')view.exit();
  if(endRoll===finish)endRoll=null;
 };
 const escape=e=>{if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();finish();}};
 function hit(e){
  const rect=canvas.getBoundingClientRect();
  if(!rect.width||!rect.height)return null;
  const x=(e.clientX-rect.left)*canvas.clientWidth/rect.width,y=(e.clientY-rect.top)*canvas.clientHeight/rect.height;
  let found=null,best=Infinity;
  for(const item of items){
   if(mode==='face'){
    for(const [a,b,c] of item.tris){
     const u=b.x-a.x,v=b.y-a.y,w=c.x-a.x,h=c.y-a.y,det=u*h-v*w;
     if(Math.abs(det)<1e-8)continue;
     const f=((x-a.x)*h-(y-a.y)*w)/det,g=(u*(y-a.y)-v*(x-a.x))/det;
     if(f>=0&&g>=0&&f+g<=1)return item.group;
    }
   }else{
    const points=mode==='lower'?item.lower:item.upper;
    for(let i=0;i<points.length;i++){
     const a=points[i],b=points[(i+1)%points.length],u=b.x-a.x,v=b.y-a.y;
     const t=Math.min(1,Math.max(0,((x-a.x)*u+(y-a.y)*v)/(u*u+v*v||1)));
     const d=Math.hypot(x-a.x-t*u,y-a.y-t*v);
     if(d<10&&d<best){best=d;found=item.group;}
    }
   }
  }
  return found;
 }
 const events=[['pointerdown',e=>{if(e.button===0){down=[e.clientX,e.clientY];e.stopImmediatePropagation();}}],
 ['pointermove',e=>{const next=hit(e);if(next!==hover){hover=next;key='';}}],
 ['pointerup',e=>{if(!down||e.button!==0)return;e.stopImmediatePropagation();const d=down;down=null;
  if(Math.hypot(e.clientX-d[0],e.clientY-d[1])>5)return;
  const g=hit(e);if(g){finish();accept(g);}
 }],['pointercancel',()=>{down=null;}]];
 if(mode){for(const [k,fn]of events)canvas.addEventListener(k,fn,true);document.addEventListener('keydown',escape,true);}
 function paint(){
  if(!form.isConnected||!$('studioDialog').open||form.querySelector('[data-lab-pane="geometry"]')?.hidden||mode&&document.body.dataset.cpfPickKind!=='roll-edge'){finish();return;}
  frame=requestAnimationFrame(paint);
  const rect=canvas.getBoundingClientRect(),ratio=Math.min(2,root.devicePixelRatio||1);
  const w=canvas.clientWidth,h=canvas.clientHeight;
  const k=JSON.stringify([rect.x,rect.y,rect.width,rect.height,w,h,ratio,root.FertigungsstudioNavigation.state()]);
  if(k===key)return;key=k;
  // Override the global full-window canvas size. Projection and picking
  // both use the scene's client coordinates, independent of pixel density.
  Object.assign(overlay.style,{left:rect.left+'px',top:rect.top+'px',width:rect.width+'px',height:rect.height+'px'});
  overlay.width=Math.round(rect.width*ratio);overlay.height=Math.round(rect.height*ratio);
  if(!w||!h||!overlay.width||!overlay.height)return;
  const ctx=overlay.getContext('2d');
  ctx.setTransform(overlay.width/w,0,0,overlay.height/h,0,0);
  function stroke(ps,color,width){
   ctx.beginPath();for(const p of ps)ctx.lineTo(p.x,p.y);ctx.closePath();ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
  }
  items=data.groups.map(group=>{
   const {rim,R,top,ids}=group;
   const line=t=>rim.map(([x,y,u,v])=>project([x+u*R*Math.sin(t),y+v*R*Math.sin(t),top-R*(1-Math.cos(t))]));
   const upper=line(0),lower=line(Math.PI/2),tris=[];
   if(mode==='face'){
    ctx.beginPath();
    for(const f of data.src.faces)if(ids.has(f.id))for(const tri of f.triangles){
     const ps=tri.map(project);tris.push(ps);
     ctx.moveTo(ps[0].x,ps[0].y);ctx.lineTo(ps[1].x,ps[1].y);ctx.lineTo(ps[2].x,ps[2].y);ctx.closePath();
    }
    ctx.fillStyle=group===hover?'#ffbf5080':'#36deb962';ctx.fill();
   }
   if(!mode){
    const count=Math.min(32,Math.max(2,Math.ceil(R*Math.PI/(2*data.step))));
    for(let j=1;j<count;j++)stroke(line(j*Math.PI/(2*count)),'#27dfb4aa',1);
   }
   stroke(upper,mode==='upper'&&hover===group?'#ffe860':'#26e9bd',mode==='upper'?4:2);
   stroke(lower,mode==='lower'&&hover===group?'#ffe860':'#ffaf40',mode==='lower'?4:2);
   return {group,upper,lower,tris};
  });
 }
 endRoll=finish;paint();
}
function stop(){if(endRoll)endRoll();if(worker)worker.terminate();worker=null;if(url)URL.revokeObjectURL(url);url=null;runId++;if(unlock)unlock();unlock=null;if($('lab-run'))$('lab-run').disabled=false;if($('lab-stop'))$('lab-stop').disabled=true;}
function defaults(d,t,p){const rec=root.FertigungsstudioToolRecommendations?.propose(t,p.stock.materialId)||{},D=Number(t?.diameter)||8,outer=Math.max(p.stock.x,p.stock.y),L=p.stock.z,internal=d.id==='turn-bore',bore=Math.min(outer*.5,Math.max(4,Number(t?.shaftDiameter||t?.diameter||6)+4));return {method:'normal',orbitRadius:D*.375,rotation:'ccw',toolId:t?.id||0,toolTipDiameter:Number(t?.tipDiameter??Math.max(0,D-2*(Number(t?.cutLength)||2*D)*Math.tan((Number(t?.coneAngle)||3)*Math.PI/180))),toolConeAngle:Number(t?.coneAngle)||3,topZ:p.stock.z,bottomZ:Math.max(0,p.stock.z-Math.min(d.kind==='surface3d'?p.stock.z:3,Number(t?.cutLength)||3)),clearance:d.kind==='turning'?1:5,stepdown:Math.min(2,rec.ap||1),engagement:Math.min(D*.25,rec.ae||D*.25),resolution:Math.max(.25,D/8),allowance:0,sideAllowance:0,angle:0,cutDirection:'zigzag',spacingMode:'manual',scallopHeight:.02,entryType:'plunge',entryAngle:3,entryRadius:Math.max(.5,D*.4),boundaryMode:'tool',islands:[],islandRefs:[],feed:rec.feed||400,plunge:100,rpm:Math.round(rec.rpm||1000),fn:rec.fn||.1,tolerance:.03,pitch:Number(t?.threadPitch)||1.5,holes:[],contour:[],direction:'x',external:false,leftHand:false,chamferWidth:.5,sinkDiameter:Math.min(D,8),stockDiameter:outer,length:L,initialBore:internal?bore:0,sourceId:p.operations.slice(0,p.operations.findIndex(o=>o.id===studio.currentOperation()?.id)).filter(o=>o.kind!=='turning').at(-1)?.id||0,profile:internal?[[Math.min(outer-1,bore+2),0],[Math.min(outer-1,bore+2),-L]]:[[outer-2,0],[outer-2,-L]],axis:'z',centerA:p.stock.x/2,centerB:p.stock.y/2,samples:64,faceDepth:1,grooveZ:-Math.min(5,L/4),grooveWidth:4,insertWidth:2,radialDepth:1,threadLength:Math.min(L,20)};}
function circle(ref){const pts=ref.points;if(!Array.isArray(pts)||pts.length<8)throw Error('Eine runde Bohrungskontur wählen.');const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),x=(Math.min(...xs)+Math.max(...xs))/2,y=(Math.min(...ys)+Math.max(...ys))/2,rs=pts.map(p=>Math.hypot(p[0]-x,p[1]-y)),r=rs.reduce((a,b)=>a+b)/rs.length;if(r<=0||Math.max(...rs.map(v=>Math.abs(v-r)))>Math.max(.03,r*.012))throw Error('Die gewählte Kontur ist nicht kreisförmig.');return {x,y,diameter:2*r,ref:clone(ref)};}
const context=op=>JSON.stringify([op.strategy,studio.project().stock,studio.project().tools.find(t=>t.id===op.strategy.params.toolId)]);
function open(){stop();const op=studio.currentOperation();if(!op?.strategy)return;const d=core.def(op.strategy.id),p=studio.project(),tools=p.tools.filter(t=>{try{core.validateTool(t,d.id);return true;}catch{return false;}}),old=op.strategy.params||{},t=tools.find(t=>t.id===old.toolId)||globalThis.CPFProjectTools?.preferred(tools)||tools.find(t=>t.id===studio.selectedTool()?.id)||tools[0],cfg={...defaults(d,t,p),...clone(old)},turn=d.kind==='turning',surface=d.kind==='surface3d',drill=d.kind==='drilling',circular=['thread-mill','bore-helix'].includes(d.id),line=!turn&&!surface&&!drill&&!circular;if(surface&&old.angle===undefined&&old.direction==='y')cfg.angle=90;let tab='tool';
const tr=(de,en)=>root.FertigungsstudioI18n?.getLanguage?.()==='en'?en:de;
if(turn){
 const earlier=p.operations.slice(0,p.operations.findIndex(v=>v.id===op.id)).filter(v=>v.kind==='turning'&&v.strategy?.params?.stockDiameter);
 const prior=earlier.at(-1)?.strategy.params;
 if(!Object.keys(old).length){
  if(prior){
   for(const key of ['axis','centerA','centerB'])if(prior[key]!=null)cfg[key]=prior[key];
   cfg.stockDiameter=prior.stockDiameter;cfg.length=prior.length;
   const bore=earlier[0].strategy.params.initialBore||0;if(d.id!=='turn-bore'||bore>0)cfg.initialBore=bore;
   cfg.profile[1][1]=-cfg.length;
   if(d.id!=='turn-bore')cfg.profile.forEach(pt=>pt[0]=cfg.stockDiameter*.9);
  }
  cfg.insertWidth=t?.insertWidth||2;
  if(d.id==='turn-part')cfg.grooveWidth=cfg.insertWidth;
  if(d.id==='turn-thread'){cfg.stepdown=.2;cfg.radialDepth=Math.round(.61343*cfg.pitch*1000)/1000;}
  if(d.id==='turn-finish'){
   const rough=earlier.reverse().find(v=>v.strategy.id==='turn-rough'&&v.strategy.params.profile?.length&&!root.CPFTurningStrategies.stockDifference({diameter:v.strategy.params.stockDiameter,length:v.strategy.params.length,bore:v.strategy.params.initialBore},{diameter:cfg.stockDiameter,length:cfg.length,bore:cfg.initialBore}));
   if(rough){cfg.profile=clone(rough.strategy.params.profile);cfg.finishStock=rough.strategy.params.allowance||0;}
  }
 }
 Object.assign(cfg,{referenceDiameter:cfg.referenceDiameter??0,finishPasses:cfg.finishPasses??1,finishStock:cfg.finishStock??0,chipRelief:cfg.chipRelief??0,faceFinish:cfg.faceFinish??0,threadStart:cfg.threadStart??0});
}
if(surface){
 cfg.crossAngle??=90;cfg.centerX??=p.stock.x/2;cfg.centerY??=p.stock.y/2;
 if(d.id==='3d-rest'&&!old.sourceId){
  const sources=p.operations.slice(0,p.operations.findIndex(v=>v.id===op.id)).reverse();
  const source=sources.find(v=>v.strategy?.id==='3d-rough'&&root.FertigungsstudioOperationSimulation?.isCurrent(v.id));
  if(source)cfg.sourceId=source.id;
 }
}
const precise=['ream','bore','tap','bore-helix','slot','thread-mill','chamfer','engrave'].includes(d.id);
const round=precise&&(drill||circular),edge=['chamfer','engrave'].includes(d.id);
if(precise){
 cfg.precision=true;
 cfg.returnFeed??=cfg.feed;
 cfg.nominalDiameter??=Number(t?.catalogKey?.match(/^threadmill-M([0-9.]+)$/)?.[1])||0;
 if(!Object.keys(old).length&&d.id==='engrave')cfg.bottomZ=Math.max(0,cfg.topZ-.2);
 if(round||line){sinkOwner=op;sinkSelection=cfg.holes;}
}
function setTop(z){
 const a=op.strategy.params;
 if(!Number.isFinite(z))return;
 const depth=a.topZ-a.bottomZ;
 if(a.topZ!==z&&(!a.holes?.length||a.bottomZ>=z))a.bottomZ=Math.max(0,z-depth);
 a.topZ=z;
}

if(d.id==='countersink'){cfg.sinkAuto=old.sinkAuto??(Object.keys(old).length===0);sinkOwner=op;sinkSelection=cfg.holes;}
const field=(label,key,type='number')=>'<label>'+label+'<input data-lab-key="'+key+'" id="lab-'+key+'" type="'+type+'" '+(type==='number'?'step="any"':'')+' value="'+esc(cfg[key])+'"></label>',button=(label,id)=>'<button type="button" id="lab-'+id+'">'+label+'</button>',select=(label,key,items)=>'<label>'+label+'<select data-lab-key="'+key+'" id="lab-'+key+'">'+items.map(([v,label])=>'<option value="'+esc(v)+'" '+(String(cfg[key])===String(v)?'selected':'')+'>'+label+'</option>').join('')+'</select></label>',check=(label,key)=>'<label><input data-lab-key="'+key+'" id="lab-'+key+'" type="checkbox" '+(cfg[key]?'checked':'')+'>'+label+'</label>',tabs=[['tool','Werkzeug'],['geometry','Geometrie'],['heights','Höhen'],['passes',turn?tr('Bahnen · Zustellung','Passes · Step'):'Bahnen'],['entry','Eintauchen']];
const stech=['turn-groove','turn-part'].includes(d.id);
let geometry='';if(turn){geometry=field('Rohteildurchmesser (mm)','stockDiameter')+field('Rohteillänge (mm)','length')+(['turn-rough','turn-finish','turn-bore'].includes(d.id)?'<label>Drehprofil · X-Durchmesser ; Z (mm)<textarea id="lab-profile">'+esc(cfg.profile.map(p=>p.join(' ; ')).join('\n'))+'</textarea></label>':'')+(d.id==='turn-bore'?field('Vorbohrung Ø (mm)','initialBore'):'')+(!['turn-face','turn-groove','turn-part','turn-thread','turn-bore'].includes(d.id)?'<details><summary>Hüllprofil vom Modell</summary>'+select('Drehachse','axis',[['x','X'],['y','Y'],['z','Z']])+field('Achsmitte · erste Querkoordinate (mm)','centerA')+field('Achsmitte · zweite Querkoordinate (mm)','centerB')+field('Profilabschnitte','samples')+button('Hüllprofil am Modell übernehmen','model-profile')+'<small>Äußeres Hüllprofil der gewählten Achse. Nach Übernahme im XZ-Bild prüfen.</small></details>':'');}
else if(surface){geometry=(d.id==='3d-rest'?select('Berechnete Schruppquelle','sourceId',p.operations.slice(0,p.operations.findIndex(o=>o.id===op.id)).filter(o=>o.kind!=='turning').map(o=>[String(o.id),esc(o.name)])):'')+button('Bereichskontur am Modell wählen','pick-contour')+button('Bereich aussparen','pick-island')+button('Gesamtes Modell verwenden','all-model')+select('Begrenzung bezieht sich auf','boundaryMode',[['tool','Gesamten Fräser'],['center','Werkzeugmitte']])+'<div id="lab-picks"></div>';}
else if(line){geometry=button('Kontur am Modell wählen','pick-contour')+(edge?'<details><summary>'+tr('Offene Linie über XY','Open line by XY')+'</summary>'+field('X1','manualX1')+field('Y1','manualY1')+field('X2','manualX2')+field('Y2','manualY2')+button(tr('Linie verwenden','Use line'),'line')+'</details>':'')+'<div id="lab-picks"></div>';}
else{geometry=button(d.id==='countersink'?'Senkung am Modell wählen':'Bohrung am Modell wählen','pick-hole')+button('Gleiche Bohrungen übernehmen','same-holes')+'<div id="lab-picks"></div><details><summary>Position über Koordinaten</summary>'+field('Mittelpunkt X (mm)','manualX')+field('Mittelpunkt Y (mm)','manualY')+field('Bohrungsdurchmesser (mm)','manualDiameter')+button('Position hinzufügen','manual-hole')+'</details>';}
if(turn){
 if(stech)geometry+=button(tr('Startposition wählen','Pick start position'),'stech-start')+button(tr('Endposition wählen','Pick end position'),'stech-end')+(d.id==='turn-groove'?button(tr('Nutgrund wählen','Pick groove floor'),'stech-floor'):'')+'<small id="lab-stech-info" aria-live="polite" style="display:block"></small><details><summary>'+tr('Drehachse und Mitte','Turning axis and center')+'</summary>'+select(tr('Drehachse','Turning axis'),'axis',[['x','X'],['y','Y'],['z','Z']])+field(tr('Achsmitte A (mm)','Axis center A (mm)'),'centerA')+field(tr('Achsmitte B (mm)','Axis center B (mm)'),'centerB')+'</details>';
 if(['turn-groove','turn-part','turn-thread'].includes(d.id))geometry+=field(tr('Bezugs-Ø am Absatz (mm) · 0 = Rohteil','Shoulder Ø (mm) · 0 = stock'),'referenceDiameter');
 if(d.id!=='turn-bore')geometry+='<details><summary>'+tr('Hohlmaterial','Hollow stock')+'</summary>'+field('Vorbohrung Ø (mm)','initialBore')+'</details>';
 if(['turn-rough','turn-finish','turn-bore'].includes(d.id)){
  geometry+='<div id="lab-turn-sketch"></div><details><summary>'+tr('Zylinder oder Kegel','Cylinder or taper')+'</summary>'+field(tr('Ø vorne (mm)','Front Ø (mm)'),'manualFront')+field(tr('Ø hinten (mm)','Rear Ø (mm)'),'manualRear')+button(tr('Profil einsetzen','Use profile'),'make-profile')+'</details>';
 }
}
const firstTurn=turn&&p.operations.slice(0,p.operations.findIndex(v=>v.id===op.id)).find(v=>v.kind==='turning'&&v.strategy?.params?.stockDiameter);
if(firstTurn)geometry+=button(tr('Rohteil aus erster Drehbearbeitung übernehmen','Use stock from first turning operation'),'sync-turn-stock');
let heights=turn?field('Sicherheitsabstand (mm)','clearance')+(d.id==='turn-face'?field('Planabtrag (mm)','faceDepth'):'')+(['turn-groove','turn-part'].includes(d.id)?field('Nutposition Z (mm)','grooveZ'):'')+(['turn-groove','turn-thread'].includes(d.id)?field(d.id==='turn-thread'?'Radiale Gewindetiefe (mm)':'Radiale Nuttiefe (mm)','radialDepth'):'')+(d.id==='turn-thread'?field('Gewindelänge (mm)','threadLength'):''):field('Starthöhe Z im Rohteil (mm)','topZ')+button('Startfläche am Modell wählen','pick-top')+field(['slot','bore-helix','thread-mill','ream','bore','tap','drill-deep','drill-chip'].includes(d.id)?tr('Zielhöhe Z (mm) · negativ für Durchbruch','Target Z (mm) · negative for breakthrough'):'Zielhöhe Z im Rohteil (mm)','bottomZ')+button('Zielfläche am Modell wählen','pick-bottom')+(round?button(tr('Untere Kreiskante wählen','Pick lower circular edge'),'lower'):'')+(!surface&&!['ream','bore','tap','thread-mill'].includes(d.id)||['3d-rough','3d-rest','3d-waterline'].includes(d.id)?field(d.id==='3d-waterline'?'Höhenabstand (mm)':d.id==='bore-helix'?tr('Tiefe je Umlauf (mm)','Depth per turn (mm)'):'Tiefenzustellung (mm)','stepdown'):'')+field('Sicherheit über Rohteil (mm)','clearance')+(d.id==='chamfer'?field('Fasenbreite (mm)','chamferWidth'):'')+(d.id==='countersink'?field('Senkdurchmesser (mm)','sinkDiameter'):'')+(surface?field('Aufmaß in Z (mm)','allowance')+field('Seitliches Aufmaß XY (mm)','sideAllowance'):'');
const stepTitle=d.id==='turn-face'?tr('Axiale Zustellung Z (mm)','Axial step Z (mm)'):d.id==='turn-finish'?tr('Max. radiale Zustellung (mm)','Max. radial step (mm)'):tr('Radiale Zustellung (mm)','Radial step (mm)');
let passes=turn?field(stepTitle,'stepdown')+'<small id="lab-step-info" aria-live="polite"></small>'+(['turn-rough','turn-finish','turn-bore'].includes(d.id)?field('Radiales Restaufmaß (mm)','allowance'):'')+(['turn-groove','turn-part'].includes(d.id)?field('Nutbreite (mm)','grooveWidth')+field('Stechplattenbreite (mm)','insertWidth'):''):surface?(d.id!=='3d-waterline'?field('Bahnabstand (mm)','engagement')+(['3d-parallel','3d-cross','3d-radial','3d-spiral'].includes(d.id)?select('Bahnabstand bestimmen','spacingMode',[['manual','Manuell'],['scallop','Aus theoretischer Rautiefe']])+field('Theoretische Rautiefe (mm)','scallopHeight')+'<small id="lab-spacing-info"></small>':''):'')+field('Rasterauflösung (mm)','resolution')+(['3d-parallel','3d-cross','3d-rough','3d-rest'].includes(d.id)?field('Bahnwinkel (°)','angle')+select('Bahnlauf','cutDirection',[['zigzag','Zickzack'],['one-way','Einweg']]):''):field('Bahntoleranz (mm)','tolerance');
if(d.id==='3d-cross')passes+=field(tr('Kreuzwinkel (°)','Cross angle (°)'),'crossAngle');
if(['3d-radial','3d-spiral'].includes(d.id)){
 passes+=field(tr('Startwinkel (°)','Start angle (°)'),'angle')+select(tr('Drehrichtung','Direction'),'rotation',[['ccw',tr('Gegen Uhrzeigersinn','Counterclockwise')],['cw',tr('Im Uhrzeigersinn','Clockwise')]])+check(tr('Von außen nach innen','Outside to center'),'inward');
 geometry+=check(tr('Mittelpunkt selbst festlegen','Custom center'),'customCenter')+'<div id="lab-center-fields">'+field(tr('Mitte X im Rohteil (mm)','Stock center X (mm)'),'centerX')+field(tr('Mitte Y im Rohteil (mm)','Stock center Y (mm)'),'centerY')+'</div>';
}
if(['3d-parallel','3d-cross','3d-radial','3d-spiral'].includes(d.id))passes+=check(tr('Werkzeug bei kurzen Übergängen unten halten','Keep tool down on short links'),'keepLow');
if(['3d-rough','3d-rest'].includes(d.id))passes+=check(tr('Reihenfolge je Tiefenlage wechseln','Alternate order per level'),'reverseLayers');
if(d.id==='3d-waterline')passes+=check(tr('Umlaufrichtung umkehren','Reverse contour direction'),'reverseWaterline');
if(d.id==='turn-face')passes+=field(tr('Letzter Planabtrag (mm) · 0 = aus','Final face cut (mm) · 0 = off'),'faceFinish');
if(['turn-rough','turn-bore'].includes(d.id))passes+=check(tr('Profil mit Restaufmaß nachfahren','Trace profile with allowance'),'traceProfile');
if(d.id==='turn-finish')passes+=check(tr('Schlichtgänge aus Zustellung berechnen','Calculate passes from step'),'finishByStep')+field(tr('Radiales Schlichtaufmaß (mm)','Radial finishing stock (mm)'),'finishStock')+field(tr('Anzahl Schlichtgänge','Finishing passes'),'finishPasses')+check(tr('Federschnitt','Spring pass'),'springPass');
if(['turn-groove','turn-part'].includes(d.id))passes+=field(tr('Spanbruch-Rückzug radial (mm) · 0 = aus','Radial chip relief (mm) · 0 = off'),'chipRelief');
if(d.id==='turn-thread')passes+=field(tr('Gewindeanfang Z (mm)','Thread start Z (mm)'),'threadStart')+check(tr('Federschnitt','Spring pass'),'springPass');
if(d.id==='slot')passes=select('Bahnmethode','method',[['normal','Normal fräsen'],['trochoidal','Wirbelfräsen']])+passes+field('Seitlicher Eingriff ae (mm)','engagement')+field('Wirbelradius (mm)','orbitRadius')+field('Seitliches Aufmaß (mm)','sideAllowance')+'<div id="lab-orbit-options">'+select('Wirbelrichtung','rotation',[['ccw','Gegen Uhrzeigersinn'],['cw','Im Uhrzeigersinn']])+'<small>Geschlossene Nutbegrenzung wählen. Werkzeug und Wirbelkreis müssen hineinpassen; verbleibendes Material nacharbeiten.</small></div>';

if(['ream','bore'].includes(d.id))passes=field(tr('Rückzugsvorschub (mm/min)','Retract feed (mm/min)'),'returnFeed');
if(d.id==='bore-helix')passes+=field(tr('Seitliche Zustellung (mm)','Radial step (mm)'),'engagement')+select(tr('Drehrichtung','Direction'),'rotation',[['ccw',tr('Gegen Uhrzeigersinn','Counterclockwise')],['cw',tr('Im Uhrzeigersinn','Clockwise')]])+check(tr('Federschnitt am Boden','Spring pass at floor'),'springPass');
if(d.id==='tap')passes='';
if(['turn-thread','tap','thread-mill'].includes(d.id))passes+=field('Gewindesteigung (mm)','pitch')+check('Linksgewinde','leftHand');
if(d.id==='thread-mill')passes+=field(tr('Nenn-Ø (mm) · 0 = Modell','Nominal Ø (mm) · 0 = model'),'nominalDiameter')+check('Außengewinde','external');
if(['thread-mill','tap'].includes(d.id))passes+='<small>'+tr('Gewinde als vereinfachter Abtrag ohne Flankenprofil. Kernloch und Freiraum prüfen.','Simplified removal without thread flanks. Check pilot hole and clearance.')+'</small>';
if(edge)passes=check(tr('Laufrichtung umkehren','Reverse direction'),'reverseEdge');

if(d.id==='3d-waterline'){
 cfg.rollRadius??=0;cfg.rollStep??=.08;
 const mode=check(tr('Außenrundung abzeilen','Trace outside fillet'),'rollEdge');
 if(cfg.rollEdge){
  const z=cfg.contourRef?.z;
  if(!cfg.rollWire)cfg.rollRadius=0;if(Number.isFinite(z)&&cfg.rollWire){cfg.topZ=z;cfg.bottomZ=z-cfg.rollRadius-Number(t?.diameter)/2;}
  geometry=mode+button(tr('Oberkante wählen','Pick upper rim'),'roll-upper')+button(tr('Unterkante wählen','Pick lower rim'),'roll-lower')+button(tr('Rundungsfläche wählen','Pick fillet face'),'roll-face')+
   '<small>'+tr('STEP · Ein Klick wählt die umlaufende 90°-Rundung. Grün oben, Orange unten. Die feinen Linien zeigen den Sollkontakt am Modell. Nur für vorgeräumte Außenrundungen mit Kugelfräser.','STEP · One click selects a continuous 90° fillet. Green top, orange bottom. Thin lines show nominal surface contact. Pre-roughed exterior fillets with ball mills only.')+'</small><p id="lab-roll-result"></p><div id="lab-picks"></div>';
  heights=field(tr('Kantenradius (mm)','Edge radius (mm)'),'rollRadius')+'<p id="lab-roll-info"></p>'+field('Sicherheit über Rohteil (mm)','clearance')+field('Aufmaß in Z (mm)','allowance')+field('Seitliches Aufmaß XY (mm)','sideAllowance');
  passes=field(tr('Abstand auf dem Rundungsbogen (mm)','Spacing along fillet (mm)'),'rollStep')+check(tr('Umlaufrichtung umkehren','Reverse contour direction'),'reverseWaterline');
 }else geometry=mode+geometry;
}
studio.showDialog('Strategie · '+d.label,'<div id="lab-form"><nav id="lab-tabs" role="tablist">'+tabs.map(([key,label])=>'<button type="button" role="tab" data-lab-tab="'+key+'">'+label+'</button>').join('')+'</nav><section data-lab-pane="tool"><label>Werkzeug aus Bibliothek<select id="lab-tool">'+tools.map(t=>'<option value="'+t.id+'" '+(t.id===cfg.toolId?'selected':'')+'>T'+t.id+' · '+esc(t.name)+'</option>').join('')+'</select></label>'+button('Werkzeugwerte übernehmen','tool-values')+button('Weitere Werkzeugvorlagen ergänzen','add-tools')+field('Drehzahl n (1/min)','rpm')+(surface&&t?.type==='Kegelfräser'?field('Spitzendurchmesser für Vorschau (mm)','toolTipDiameter')+field('Kegelhalbwinkel für Vorschau (°)','toolConeAngle')+'<small>D ist der größte Schneidendurchmesser. Spitze und Winkel für die Vorschau prüfen.</small>':'')+(turn?field('Vorschub f (mm/U)','fn'):field('Schnittvorschub (mm/min)','feed')+field('Eintauchvorschub (mm/min)','plunge'))+'</section><section data-lab-pane="geometry">'+geometry+'</section><section data-lab-pane="heights">'+heights+'</section><section data-lab-pane="passes">'+passes+'</section><section data-lab-pane="entry">'+((surface&&['3d-rough','3d-rest'].includes(d.id)||d.id==='slot')?select(d.id==='slot'?'Eintauchart':'3D-Eintauchart','entryType',[['plunge','Senkrecht'],['ramp','Rampe'],['helix','Helix']])+field('3D-Eintauchwinkel (°)','entryAngle')+field('3D-Helix-Bahnradius (mm)','entryRadius')+'<small>Rampe und Helix starten ab Rohteiloberseite. Modell, Aufmaß und Aussparungen werden geprüft; getrennte Bereiche werden erneut angefahren.</small>':'')+'<small>'+(turn?'XZ-Bahnvorschau mit radialem Rückzug und axialer Freifahrt. Keine Schneidplattenradius-Kompensation.':surface?'Die 3D-Berechnung verwendet eine obere Modellhülle und die Werkzeugform. Hinterschnitte und Halter werden nicht bearbeitet.':d.id==='slot'?tr('Normale Nut entlang der längsten Kante mit Randumlauf. Für Wirbel die Nutbegrenzung wählen.','Normal slot follows the longest edge with a perimeter pass. Pick the boundary for trochoidal milling.'):line&&cfg.openLine?tr('Offene Mittellinie, wechselnde Richtung je Tiefe.','Open centerline, alternating direction at each depth.'):line?'Konturgeführte Rampe mit abschließendem Umlauf auf Zieltiefe. Mittelpunktsbahn ohne Radiuskompensation.':d.id==='tap'?'Gewindebewegung mit n × Steigung. Synchronisierung und Spindelumkehr sind für einen späteren Post markiert.':'Bohr-/Helixbewegungen mit Rückzug zwischen den Positionen.')+'</small><small>'+(turn?'Dreh-NC über den separaten Mach4-Drehpost je Bearbeitung prüfen. Gewinde-NC bleibt gesperrt.':'Lokaler Prototyp · Bahnvorschau und Parameter. NC-Ausgabe für diese neuen Strategien ist gesperrt.')+'</small></section><p id="lab-message" role="status"></p><div class="studio-modal-actions">'+button('Parameter speichern','save')+button('Werkzeugbahn berechnen','run')+button('Berechnung abbrechen','stop')+button('Schließen','close')+'</div></div>');
if(d.id==='countersink'){const en=root.FertigungsstudioI18n?.getLanguage?.()==='en',first=cfg.holes[0];if(first?.detected){const info=document.createElement('p');info.id='lab-sink-required';info.textContent=(en?'Required countersink: at least Ø ':'Benötigter Senker: mindestens Ø ')+Number(cfg.sinkDiameter).toFixed(3)+' mm · '+first.sinkAngle.toFixed(1)+'°';document.querySelector('[data-lab-pane="tool"]').prepend(info);}if(cfg.sinkAuto){for(const key of ['topZ','bottomZ'])$('lab-'+key).readOnly=true;for(const id of ['lab-pick-top','lab-pick-bottom'])$(id).hidden=true;$('lab-stepdown').closest('label').hidden=true;}}
function showTab(key){if(endRoll)endRoll();tab=key;for(const pane of document.querySelectorAll('[data-lab-pane]'))pane.hidden=pane.dataset.labPane!==key;for(const el of document.querySelectorAll('[data-lab-tab]'))el.setAttribute('aria-selected',String(el.dataset.labTab===key));root.FertigungsstudioFieldHelp?.close();
 if(key==='geometry'&&cfg.rollEdge&&$('lab-roll-result')){
  const result=$('lab-roll-result');result.textContent=tr('Rundung am Modell wählen.','Select fillet on the model.');
  if(cfg.rollWire)try{
   const data=rollModel(),g=data.groups.find(v=>v.loop.cadWireId===cfg.rollWire&&Math.abs(v.top-cfg.topZ)<.00001);
   if(!g)throw Error(tr('Rundung neu wählen.','Reselect the fillet.'));
   if(g){
    result.textContent='R '+Number(g.R.toFixed(5))+' mm · Z '+Number(g.top.toFixed(5))+' → '+Number(g.bottom.toFixed(5))+' mm · '+g.ids.size+tr(' Flächen',' faces');
    rollOverlay({groups:[g],step:cfg.rollStep},null);
   }
  }catch(e){result.textContent=e.message;}
 }
}showTab('tool');$('lab-tabs').onclick=e=>{const el=e.target.closest('[data-lab-tab]');if(el)showTab(el.dataset.labTab);};$('lab-stop').disabled=true;
if($('lab-method')){const methods=()=>{const orbit=$('lab-orbit-options');orbit.hidden=$('lab-method').value!=='trochoidal';for(const el of orbit.querySelectorAll('input,select'))el.disabled=orbit.hidden;entryFields();for(const key of ['entryType','entryAngle','entryRadius']){const el=$('lab-'+key);if(!el)continue;if(orbit.hidden){el.disabled=true;el.closest('label').hidden=true;}else if(key==='entryType'){el.disabled=false;el.closest('label').hidden=false;}}};$('lab-method').onchange=methods;methods();}
function entryFields(){if(d.id==='slot'&&$('lab-method')?.value!=='trochoidal'){for(const k of ['entryType','entryAngle','entryRadius']){const el=$('lab-'+k);if(el){el.disabled=true;el.closest('label').hidden=true;}}return;}const type=$('lab-entryType')?.value;if(!type)return;for(const [key,visible]of [['entryAngle',type!=='plunge'],['entryRadius',type==='helix']]){const node=$('lab-'+key);node.closest('label').hidden=!visible;node.disabled=!visible;}root.FertigungsstudioFieldHelp?.close();}if($('lab-entryType')){$('lab-entryType').onchange=entryFields;entryFields();}
let manualSpacing=Number(cfg.engagement);
function spacingFields(changed=false){const mode=$('lab-spacingMode');if(!mode)return;const automatic=mode.value==='scallop',step=$('lab-engagement'),height=$('lab-scallopHeight'),info=$('lab-spacing-info');if(automatic&&!step.disabled&&changed){manualSpacing=Number(step.value);cfg.engagement=manualSpacing;}if(!automatic&&step.disabled&&changed)step.value=manualSpacing;step.disabled=automatic;height.disabled=!automatic;height.closest('label').hidden=!automatic;info.textContent='';if(automatic)try{const tool=p.tools.find(t=>t.id===Number($('lab-tool').value)),value=root.CPFSurface3D.spacing({id:d.id,tool,spacingMode:'scallop',scallopHeight:height.value});step.value=Math.round(value*1000000)/1000000;info.textContent='Theoretischer Wert für waagerechten Querschnitt. Neigung und Raster können die tatsächliche Oberfläche verändern.';}catch(e){info.textContent=e.message;}root.FertigungsstudioI18n?.refresh();}if($('lab-spacingMode')){$('lab-spacingMode').onchange=()=>spacingFields(true);$('lab-scallopHeight').oninput=()=>spacingFields();spacingFields();}
function explainTurnStep(){
 if(!turn)return;
 const number=k=>Number($('lab-'+k)?.value),step=number('stepdown'),info=$('lab-step-info'),fmt=x=>Number(x.toFixed(5)).toLocaleString(tr('de-DE','en-US'),{maximumFractionDigits:5});
 info.textContent='';
 if(d.id==='turn-finish'){
  const byStep=$('lab-finishByStep').checked,stock=number('finishStock'),count=$('lab-finishPasses');
  count.readOnly=byStep;
  if(byStep&&step>0)count.value=Math.max(1,Math.ceil(stock/step-1e-10));
  if(!stock){info.textContent=tr('Für mehrere Gänge das radiale Schlichtaufmaß eintragen.','Enter radial finishing stock for multiple passes.');return;}
  if(number('finishPasses')>0&&(!byStep||step>0))info.textContent=fmt(stock)+' mm / '+count.value+' = '+fmt(stock/number('finishPasses'))+tr(' mm radial je Gang',' mm radial per pass');
  return;
 }
 if(!(step>0))return;
 if(d.id==='turn-face')info.textContent=tr('Je Plangang bis zu ','Each facing pass removes up to ')+fmt(step)+' mm in Z.';
 else{
  info.textContent=tr('Je Zustellung bis zu ','Each step changes the diameter by up to ')+fmt(2*step)+tr(' mm am Durchmesser.',' mm.');
  if(['turn-groove','turn-part'].includes(d.id)&&!number('chipRelief'))info.textContent+=tr(' Ohne Spanbruch-Rückzug fährt die Schneide durchgehend.',' With zero chip relief the insert feeds continuously.');
 }
}
if(turn){
 const form=$('lab-form');
 form.addEventListener('input',e=>{
  if(d.id==='turn-finish'&&e.target.id==='lab-stepdown')$('lab-finishByStep').checked=true;
  explainTurnStep();
 });
 $('lab-finishByStep')?.addEventListener('change',explainTurnStep);
 explainTurnStep();
}
function read(){const next={...cfg,toolId:Number($('lab-tool').value)};for(const el of $('lab-form').querySelectorAll('[data-lab-key]')){const key=el.dataset.labKey;if(key.startsWith('manual')||el.disabled)continue;if(el.type==='checkbox')next[key]=el.checked;else if(el.type==='number'){if(el.value.trim()===''||!Number.isFinite(Number(el.value)))throw root.CPFFieldErrors.fail('Parameter fehlt oder ist keine gültige Zahl.',[el.id]);next[key]=Number(el.value);}else next[key]=key==='sourceId'?Number(el.value):el.value;}if(next.rollEdge&&Number.isFinite(next.contourRef?.z)){
 next.topZ=next.contourRef.z;next.bottomZ=next.topZ-next.rollRadius-Number(tools.find(t=>t.id===next.toolId)?.diameter)/2;
}
if($('lab-profile'))next.profile=$('lab-profile').value.trim().split(/\r?\n/).filter(Boolean).map(line=>line.trim().split(/[;\s]+/).map(x=>Number(x.replace(',','.'))));return next;}
function persist(){const next=read();Object.assign(cfg,next);op.strategy.params=clone(next);delete op.turningPreview;if(turn)hideTurn();studio.touch();return next;}
function picks(){const node=$('lab-picks');if(!node)return;node.replaceChildren();if(round){sinkSelection=cfg.holes;bottomMarkers=[];const first=cfg.holes[0];
if(first&&Number.isFinite(cfg.bottomZ))for(const r of root.FertigungsstudioSTLPicker.loops({drilling:true})){
 if(Math.abs(r.z-cfg.bottomZ)>.001)continue;
 try{const h=circle(r);if(sinkSelection.some(q=>Math.hypot(h.x-q.x,h.y-q.y)<.03))bottomMarkers.push(r.id);}catch{}
}
}if(surface||line){const s=document.createElement('small');s.textContent=cfg.contour?.length?('Konturpunkte: '+cfg.contour.length):surface&&!cfg.rollEdge?'Gesamtes Modell':'Noch keine Kontur gewählt.';node.appendChild(s);if(surface)for(const [i,island]of (cfg.islands||[]).entries()){const row=document.createElement('div'),label=document.createElement('small'),remove=document.createElement('button');label.textContent='Ausgesparter Bereich '+(i+1);remove.type='button';remove.textContent='×';remove.setAttribute('aria-label','Ausgesparten Bereich entfernen');remove.onclick=()=>{cfg.islands.splice(i,1);cfg.islandRefs?.splice(i,1);picks();};row.append(label,remove);node.appendChild(row);}} else for(const [i,h]of cfg.holes.entries()){const row=document.createElement('div'),label=document.createElement('small'),remove=document.createElement('button');label.textContent=d.id==='countersink'&&h.detected?(root.FertigungsstudioI18n?.getLanguage?.()==='en'?'Countersink Ø ':'Senkung Ø ')+h.sinkDiameter.toFixed(3)+' mm · '+h.sinkAngle.toFixed(1)+(root.FertigungsstudioI18n?.getLanguage?.()==='en'?'° · Pilot hole Ø ':'° · Vorbohrung Ø ')+h.boreDiameter.toFixed(3)+' mm':'Ø '+h.diameter.toFixed(3)+' · X '+h.x.toFixed(3)+' Y '+h.y.toFixed(3);if(round&&['ream','bore'].includes(d.id)){const match=tools.find(t=>Math.abs(t.diameter-h.diameter)<=.02);label.textContent+=match?' · T'+match.id:tr(' · kein passendes Ø',' · no matching Ø');}if(d.id==='countersink'&&!h.detected)label.textContent+=' · Senkungswinkel nicht erkannt; Werkzeugwinkel prüfen.';remove.type='button';remove.textContent='×';remove.onclick=()=>{cfg.holes.splice(i,1);picks();};row.append(label,remove);node.appendChild(row);}}
function applyTool(){const selected=p.tools.find(t=>t.id===Number($('lab-tool').value)),rec=root.FertigungsstudioToolRecommendations?.propose(selected,p.stock.materialId,turn?Number($('lab-stockDiameter').value):null)||{};for(const [key,value]of Object.entries({rpm:rec.rpm,feed:rec.feed,fn:rec.fn,stepdown:rec.ap,engagement:rec.ae,pitch:selected?.threadPitch}))if(value>0&&$('lab-'+key))$('lab-'+key).value=Math.round(value*1000000)/1000000;if(turn&&selected?.insertWidth&&$('lab-insertWidth')){
 const autoWidth=Number($('lab-grooveWidth')?.value)===Number($('lab-insertWidth').value);
 $('lab-insertWidth').value=selected.insertWidth;
 if(d.id==='turn-part'&&autoWidth)$('lab-grooveWidth').value=selected.insertWidth;
 fieldOfStech?.();
}
if(d.id==='thread-mill')$('lab-nominalDiameter').value=Number(selected?.catalogKey?.split('threadmill-M')[1])||0;
if(turn)explainTurnStep();
if(d.id==='tap')syncTap();
if(d.id==='chamfer')synchronizeDepth();
root.FertigungsstudioI18n?.refresh();}
$('lab-add-tools').onclick=()=>{try{studio.addLocalStrategyTools();open();}catch(e){notice(e.message,true);}};$('lab-tool').onchange=()=>{if(surface){try{const next=persist();const selected=p.tools.find(t=>t.id===next.toolId);delete op.strategy.params.toolTipDiameter;delete op.strategy.params.toolConeAngle;studio.touch();open();applyTool();}catch(e){notice(e.message,true);}}else{applyTool();if(d.id==='countersink')synchronizeDepth();}};$('lab-tool-values').onclick=applyTool;picks();
if(firstTurn)$('lab-sync-turn-stock').onclick=()=>{
 const ref=firstTurn.strategy.params;
 for(const key of ['stockDiameter','length','initialBore'])$('lab-'+key).value=ref[key]??0;
 if($('lab-profile')){
  const rows=$('lab-profile').value.trim().split(/\r?\n/).map(line=>line.trim().split(/[;\s]+/).map(x=>Number(x.replace(',','.'))));
  if(rows.length>1&&rows.every(row=>row.length===2&&row.every(Number.isFinite))){
   const D=Number(ref.stockDiameter),L=Number(ref.length);
   for(const pt of rows){
    if(pt[0]>D&&pt[0]-D<=1e-5)pt[0]=D;
    if(Math.abs(pt[1]+L)<=1e-5)pt[1]=-L;
   }
   $('lab-profile').value=rows.map(pt=>pt.join(' ; ')).join('\n');
  }
 }
 $('lab-stockDiameter').dispatchEvent(new Event('input',{bubbles:true}));
};
let fieldOfStech;
if(stech){
 const form=$('lab-form'),scene=$('scene'),picker=root.FertigungsstudioSTLPicker;
 const fieldOf=k=>$('lab-'+k),val=k=>Number(fieldOf(k).value),set=(k,v)=>fieldOf(k).value=Number(v.toFixed(5));
 const status=fieldOf('stech-info'),keys=['start','end',...(d.id==='turn-groove'?['floor']:[])];
 const fmt=x=>Number(x.toFixed(5)).toLocaleString(tr('de-DE','en-US'),{maximumFractionDigits:5});
 let mode='',down=null,marks={},hover=null,edges=[],overlay=null,frame=0,last='',controller;
 const axis=()=>['x','y','z'].indexOf(fieldOf('axis').value);
 const diameter=pt=>{const [a,b]=pt.filter((_,i)=>i!==axis());return 2*Math.hypot(a-val('centerA'),b-val('centerB'));};
 function refresh(){
  const z=val('grooveZ'),w=val('grooveWidth');
  status.textContent='Start Z '+fmt(z)+' · '+tr('Ende','End')+' Z '+fmt(z-w)+' · '+tr('Breite ','Width ')+fmt(w)+' mm'+(mode?' · '+tr('Kante anklicken · Esc bricht ab','Pick edge · Esc cancels'):'');
  for(const key of keys)fieldOf('stech-'+key).setAttribute('aria-pressed',String(key===mode));
  last='';explainTurnStep();
 }
 function finish(){mode='';hover=down=null;refresh();}
 function clear(){
  controller?.abort();controller=null;cancelAnimationFrame(frame);overlay?.remove();overlay=null;marks={};edges=[];cameraKey='';projectedFaces=[];if(form.isConnected)finish();
 }
 function project(pt){
  const dims=[p.stock.x,p.stock.y,p.stock.z],scale=100/Math.max(...dims,1);
  return root.FertigungsstudioNavigation.project(pt.map((v,i)=>(v-dims[i]/2)*scale));
 }
 function paint(){
  if(!form.isConnected||!$('studioDialog').open||studio.currentOperation()?.id!==op.id){clear();return;}
  if(tab!=='geometry'&&mode)finish();
  overlay.hidden=tab!=='geometry';
  const r=scene.getBoundingClientRect(),key=JSON.stringify([root.FertigungsstudioNavigation.state(),r.left,r.top,r.width,r.height]);
  if(last!==key){
   last=key;
   // The global canvas style stretches fixed canvases to the full window.
   // Keep projection, pointer positions and overlay in scene CSS pixels.
   const scale=Math.min(2,root.devicePixelRatio||1);
   Object.assign(overlay.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});
   const w=Math.round(r.width*scale),h=Math.round(r.height*scale);
   if(overlay.width!==w||overlay.height!==h){overlay.width=w;overlay.height=h;}
   const c=overlay.getContext('2d');
   c.setTransform(w/(scene.clientWidth||1),0,0,h/(scene.clientHeight||1),0,0);
   c.clearRect(0,0,scene.clientWidth,scene.clientHeight);
   for(const [item,color] of [[marks.start,'#00e7ac'],[marks.end,'#ffb438'],[marks.floor,'#68caff'],[hover,'#fff479']]){
    if(!item)continue;
    const a=project(item.point);c.strokeStyle=color;c.lineWidth=3;c.beginPath();
    for(const segment of item.lines){const u=project(segment[0]),v=project(segment[1]);c.moveTo(u.x,u.y);c.lineTo(v.x,v.y);}
    c.stroke();c.beginPath();c.arc(a.x,a.y,5,0,Math.PI*2);c.fillStyle=color;c.fill();c.strokeStyle='#183044';c.lineWidth=1;c.stroke();
   }
  }
  frame=requestAnimationFrame(paint);
 }
 // Depth-test at the snapped point, not at the pointer. The rear rim of a
 // groove can project almost exactly onto the visible rim of the other wall.
 let cameraKey='',projectedFaces=[];
 function obscured(x,y,z){
  const key=JSON.stringify([root.FertigungsstudioNavigation.state(),scene.clientWidth,scene.clientHeight]);
  if(cameraKey!==key){
   cameraKey=key;projectedFaces=[];
   for(const tri of picker.planningTriangles()||[]){
    const [a,b,c]=tri.map(project);
    const u=b.x-a.x,v=b.y-a.y,s=c.x-a.x,t=c.y-a.y,det=u*t-v*s;
    if(Math.abs(det)<1e-8)continue;
    projectedFaces.push({a,u,v,s,t,det,d:b.depth-a.depth,e:c.depth-a.depth,
     xmin:Math.min(a.x,b.x,c.x),xmax:Math.max(a.x,b.x,c.x),ymin:Math.min(a.y,b.y,c.y),ymax:Math.max(a.y,b.y,c.y)});
   }
  }
  for(const f of projectedFaces){
   if(x<f.xmin||x>f.xmax||y<f.ymin||y>f.ymax)continue;
   const dx=x-f.a.x,dy=y-f.a.y,i=(dx*f.t-dy*f.s)/f.det,j=(dy*f.u-dx*f.v)/f.det;
   if(i>=0&&j>=0&&i+j<=1&&f.a.depth+i*f.d+j*f.e>z+.08)return true;
  }
  return false;
 }
 function hit(e,allowFace){
  const rect=scene.getBoundingClientRect(),x=(e.clientX-rect.left)*scene.clientWidth/rect.width,y=(e.clientY-rect.top)*scene.clientHeight/rect.height;
  const near=[];
  for(const edge of edges)for(const [a,b] of edge.lines){
   const u=project(a),v=project(b),dx=v.x-u.x,dy=v.y-u.y;
   const t=Math.max(0,Math.min(1,((x-u.x)*dx+(y-u.y)*dy)/(dx*dx+dy*dy||1)));
   const px=u.x+t*dx,py=u.y+t*dy,distance=Math.hypot(x-px,y-py);
   if(distance<=10)near.push({distance,px,py,depth:u.depth+t*(v.depth-u.depth),a,b,t,edge});
  }
  near.sort((a,b)=>a.distance-b.distance||b.depth-a.depth);
  for(const {px,py,depth,a,b,t,edge} of near){
   if(obscured(px,py,depth))continue;
   return {lines:edge.lines,point:a.map((q,i)=>q+t*(b[i]-q)),radius:(diameter(a)+diameter(b))/4};
  }
  if(allowFace&&(mode==='floor'||!edges.length||picker.modelFormat()!=='step')){
   const point=picker.pickSurfacePoint(x,y);if(point)return {point,lines:[]};
  }
  return null;
 }
 function choose(item){
  if(!item)throw Error(tr('Keine Kante getroffen.','No edge selected.'));
  const L=val('length'),z=Number((item.point[axis()]-L).toFixed(5));
  if(!Number.isFinite(z)||z>0||z< -L)throw Error(tr('Position außerhalb der Rohteillänge.','Position outside stock length.'));
  if(mode==='floor'){
   const floorD=item.radius==null?diameter(item.point):2*item.radius;
   const depth=((val('referenceDiameter')||val('stockDiameter'))-floorD)/2;
   if(!(depth>0&&floorD>=val('initialBore')-1e-5))throw Error(tr('Nutgrund und Bezugsdurchmesser prüfen.','Check groove floor and reference diameter.'));
   set('radialDepth',depth);
  }else{
   const other=mode==='start'?'end':'start',prev=marks[other];
   if(prev){
    const w=Math.abs(z-prev.z);
    if(w+1e-6<val('insertWidth')||w<1e-6)throw Error(tr('Abstand kleiner als die Stechplattenbreite. Andere Kante wählen.','Distance smaller than insert width. Pick another edge.'));
    set('grooveZ',Math.max(z,prev.z));set('grooveWidth',w);
   }else set('grooveZ',mode==='start'?z:z+val('grooveWidth'));
  }
  marks[mode]={...item,z};
  if(marks.start&&marks.end&&marks.start.z<marks.end.z)[marks.start,marks.end]=[marks.end,marks.start];
  finish();
 }
 function begin(k){
  if(mode===k)return finish();
  if(!picker?.hasModel())return notice(tr('Zuerst ein Modell laden.','Load a model first.'),true);
  if(!controller){
   picker.end();hideTurn();root.FertigungsstudioToolpath?.clear();studio.leaveSimulation();
   const groups=new Map(),i=axis();
   for(const wire of picker.materialEdges()){
    const points=wire.points||wire;
    for(let n=1;n<points.length;n++){
     const a=points[n-1],b=points[n];if(Math.abs(a[i]-b[i])>1e-5)continue;
     const key=a[i].toFixed(5)+'/'+diameter(a).toFixed(3)+'/'+diameter(b).toFixed(3);
     if(!groups.has(key))groups.set(key,{lines:[]});groups.get(key).lines.push([a,b]);
    }
   }
   edges=[...groups.values()];
   controller=new AbortController();const opts={capture:true,signal:controller.signal};
   overlay=document.createElement('canvas');overlay.id='lab-stech-overlay';overlay.style.cssText='position:fixed;pointer-events:none;z-index:22';document.body.append(overlay);
   scene.addEventListener('pointermove',e=>{if(mode){hover=e.buttons?null:hit(e,false);last='';}},opts);
   for(const event of ['pointerleave','pointercancel','wheel'])scene.addEventListener(event,()=>{hover=down=null;last='';},opts);
   scene.addEventListener('pointerdown',e=>{down=mode&&e.button===0&&e.buttons===1?{x:e.clientX,y:e.clientY,item:hit(e,false)}:null;},opts);
   scene.addEventListener('pointerup',e=>{
    const from=down;down=null;
    if(!mode||!from||e.button!==0||e.buttons||Math.hypot(e.clientX-from.x,e.clientY-from.y)>5)return;
    e.stopImmediatePropagation();
    try{choose(from.item||hit(e,true));}catch(err){notice(err.message,true);}
   },opts);
   root.addEventListener('keydown',e=>{if(mode&&e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();finish();}},opts);
   frame=requestAnimationFrame(paint);
  }
  mode=k;refresh();
 }
 for(const k of keys)fieldOf('stech-'+k).onclick=()=>begin(k);
 form.addEventListener('input',e=>{if(['axis','centerA','centerB','length','grooveZ','grooveWidth','insertWidth','radialDepth','tool','stockDiameter','referenceDiameter'].includes(e.target.id.slice(4)))clear();});
 fieldOfStech=refresh;
 fieldOf('sync-turn-stock')?.addEventListener('click',clear);
 refresh();
}
if($('lab-turn-sketch')){
 const sketch=()=>{
  const canvas=$('lab-turn-sketch');
  try{
   const a=read(),D=a.stockDiameter,L=a.length;
   const pts=root.CPFTurningStrategies.profile(a.profile,L,D,d.id==='turn-bore',a.initialBore);
   const scale=Math.min(300/L,106/D),x=z=>165+(z+L/2)*scale;
   const line=sign=>pts.map(([v,z])=>x(z)+','+(62+sign*v*scale/2)).join(' ');
   canvas.innerHTML='<svg viewBox="0 0 330 126" width="100%"><rect x="'+x(-L)+'" y="'+(62-D*scale/2)+'" width="'+(L*scale)+'" height="'+D*scale+'" stroke="#cea14e" stroke-dasharray="4 3" fill="#809db52b"/><path d="M10 62H320" stroke="#8599ac" stroke-dasharray="6 3"/>'+[-1,1].map(s=>'<polyline points="'+line(s)+'" fill="none" stroke="#20b894" stroke-width="2"/>').join('')+'</svg>';
   const front=-pts[0][1],rear=L+pts.at(-1)[1];
   if(front>1e-5||rear>1e-5){
    const note=document.createElement('small'),fmt=n=>Number(n.toFixed(5)).toLocaleString(tr('de-DE','en-US'),{maximumFractionDigits:5});
    note.id='lab-turn-axial-stock';
    note.textContent=tr('Profillänge ','Profile length ')+fmt(pts[0][1]-pts.at(-1)[1])+tr(' mm · Aufmaß vorne ',' mm · Front stock ')+fmt(front)+tr(' mm · hinten ',' mm · rear ')+fmt(rear)+' mm';
    canvas.append(note);
   }
  }catch(e){canvas.textContent=e.message;}
 };
 for(const key of ['profile','stockDiameter','length','initialBore'])$('lab-'+key).addEventListener('input',sketch);
 $('lab-make-profile').onclick=()=>{try{
 const D=Number($('lab-stockDiameter').value),L=core.positive($('lab-length').value,'Länge');
 const [a,b]=['Front','Rear'].map(k=>core.number($('lab-manual'+k).value,'Ø',.001,D));
 $('lab-profile').value=a+' ; 0\n'+b+' ; '+(-L);sketch();
 }catch(e){notice(e.message,true);}};
 sketch();
}
if($('lab-customCenter')){
 const refreshCenter=()=>{
  const hidden=!$('lab-customCenter').checked;
  $('lab-center-fields').hidden=hidden;
  for(const key of ['centerX','centerY'])$('lab-'+key).disabled=hidden;
 };
 $('lab-customCenter').onchange=refreshCenter;refreshCenter();
}
function syncTap(){
 const f=Number($('lab-rpm').value)*Number($('lab-pitch').value);
 $('lab-feed').readOnly=true;$('lab-feed').value=Number.isFinite(f)?f.toFixed(3):'';
}
if(d.id==='tap'){for(const k of ['rpm','pitch'])$('lab-'+k).addEventListener('input',syncTap);syncTap();}
if($('lab-line'))$('lab-line').onclick=()=>{try{
 const pts=[1,2].map(n=>['X','Y'].map(k=>core.number($('lab-manual'+k+n).value,k,0,k==='X'?p.stock.x:p.stock.y)));
 if(pts[0].every((v,i)=>v===pts[1][i]))throw Error(tr('Linie hat keine Länge.','Line has no length.'));
 cfg.contour=pts;cfg.openLine=true;delete cfg.contourRef;persist();open();showTab('geometry');
}catch(e){notice(e.message,true);}};
if($('lab-lower'))$('lab-lower').onclick=()=>{try{
 const a=persist();
 if(!a.holes.length)throw Error(tr('Zuerst Bohrungen wählen.','Select holes first.'));
 root.FertigungsstudioSTLPicker.begin(ref=>{try{
 if(studio.currentOperation()?.id!==op.id)return;
 const hit=circle(ref);
 if(!Number.isFinite(ref.z)||ref.z>=a.topZ||!a.holes.some(h=>Math.hypot(hit.x-h.x,hit.y-h.y)<.03))throw Error(tr('Untere Kante einer gewählten Bohrung anklicken.','Pick the lower edge of a selected hole.'));
 op.strategy.params.bottomZ=ref.z;studio.touch();open();showTab('heights');
 }catch(e){notice(e.message,true);}}, {drilling:true,maxZ:a.topZ});
}catch(e){notice(e.message,true);}};

function pickFloor(key){try{persist();root.FertigungsstudioSTLPicker.beginFace(detail=>{if(studio.currentOperation()?.id!==op.id)return;op.strategy.params[key]=detail.z;studio.touch();open();showTab('heights');});}catch(e){notice(e.message,true);}}
if($('lab-rollEdge')){
 $('lab-rollEdge').onchange=()=>{
  try{
   const next=read();
   if(next.rollEdge&&next.islands?.length)throw Error(tr('Zuerst ausgesparte Bereiche entfernen.','Remove excluded regions first.'));
   const oldHeights=cfg.rollSavedHeights;
   if(next.rollEdge)next.rollSavedHeights=[cfg.topZ,cfg.bottomZ];
   else if(oldHeights){[next.topZ,next.bottomZ]=oldHeights;delete next.rollSavedHeights;}
   op.strategy.params=clone(next);studio.touch();open();$('lab-tabs').querySelector('[data-lab-tab=geometry]').click();
  }catch(e){$('lab-rollEdge').checked=!!cfg.rollEdge;notice(e.message,true);}
 };
 if(cfg.rollEdge){
  for(const mode of ['upper','lower','face'])$('lab-roll-'+mode).onclick=()=>{
   try{
    const next=read(),data=rollModel();
    notice(mode==='lower'?tr('Orange Unterkante anklicken.','Click the orange lower rim.'):mode==='face'?tr('Markierte Rundungsfläche anklicken.','Pick the highlighted fillet face.'):tr('Grüne Oberkante anklicken.','Click the green upper rim.'));
    rollOverlay(data,mode,g=>{
     if(studio.currentOperation()?.id!==op.id)return;
     const l=g.loop;
     next.contourRef={id:l.id,side:l.side,z:l.z,cadWireId:l.cadWireId,cadFaceId:l.cadFaceId,points:clone(l.points)};
     next.contour=clone(l.points);next.rollRadius=g.R;next.rollWire=l.cadWireId;
     next.topZ=g.top;next.bottomZ=g.bottom-Number(t?.diameter||0)/2;
     op.strategy.params=next;studio.touch();open();$('lab-tabs').querySelector('[data-lab-tab=geometry]').click();
    });
   }catch(e){notice(e.message,true);}
  };
  $('lab-rollRadius').readOnly=true;
  const update=()=>{
   const z=cfg.contourRef?.z,R=Number($('lab-rollRadius').value),wall=z-R,tip=wall-Number(t?.diameter)/2;
   $('lab-roll-info').textContent=!cfg.rollWire||!Number.isFinite(z)?tr('Zuerst Rundung wählen.','Pick fillet first.'):
    tr('Oberkante Z ','Top Z ')+Number(z.toFixed(4))+tr(' · Rundungsende Z ',' · End of fillet Z ')+Number(wall.toFixed(4))+tr(' · Tiefste Kugelspitze Z ',' · Lowest tip Z ')+Number(tip.toFixed(4))+' mm';
  };
  $('lab-rollRadius').oninput=update;update();
 }
}
if($('lab-pick-top'))$('lab-pick-top').onclick=()=>pickFloor('topZ');if($('lab-pick-bottom'))$('lab-pick-bottom').onclick=()=>pickFloor('bottomZ');
if($('lab-pick-contour'))$('lab-pick-contour').onclick=()=>{try{persist();root.FertigungsstudioSTLPicker.begin(ref=>{if(studio.currentOperation()?.id!==op.id)return;op.strategy.params.contour=clone(ref.points);op.strategy.params.contourRef=clone(ref);if(Number.isFinite(ref.z)&&!surface)setTop(ref.z);if(edge)op.strategy.params.openLine=false;studio.touch();open();showTab('geometry');});}catch(e){notice(e.message,true);}};
if($('lab-all-model'))$('lab-all-model').onclick=()=>{cfg.contour=[];cfg.islands=[];cfg.islandRefs=[];delete cfg.contourRef;picks();};
if($('lab-pick-island'))$('lab-pick-island').onclick=()=>{try{persist();root.FertigungsstudioSTLPicker.begin(ref=>{if(studio.currentOperation()?.id!==op.id)return;const params=op.strategy.params;if((params.islands||[]).length>=32){notice('Maximal 32 ausgesparte Bereiche.',true);return;}(params.islands||=[]).push(clone(ref.points));(params.islandRefs||=[]).push(clone(ref));studio.touch();open();showTab('geometry');});}catch(e){notice(e.message,true);}};
function addHole(h){if(cfg.holes.length>=200)throw Error('Maximal 200 Bohrungen.');if(!cfg.holes.some(q=>Math.hypot(q.x-h.x,q.y-h.y)<.001))cfg.holes.push(h);picks();}
if($('lab-pick-hole'))$('lab-pick-hole').onclick=()=>{try{persist();root.FertigungsstudioSTLPicker.begin(ref=>{try{if(studio.currentOperation()?.id!==op.id)return;const h=d.id==='countersink'?root.CPFCountersinkModel.recognize(ref,root.FertigungsstudioSTLPicker.contourEdgeSource({surfaces:true})):circle(ref);if(d.id==='countersink'){cfg.sinkDiameter=h.sinkDiameter||h.diameter;op.strategy.params.sinkDiameter=cfg.sinkDiameter;op.strategy.params.sinkAuto=true;}if(round&&cfg.holes.some(q=>Number.isFinite(q.ref?.z)&&Math.abs(q.ref.z-ref.z)>.001))throw Error(tr('Gleiche Starthöhe wählen.','Select a common start height.'));
if(round&&!cfg.holes.length)setTop(ref.z);addHole(h);op.strategy.params.holes=clone(cfg.holes);op.strategy.params.topZ=ref.z??cfg.topZ;studio.touch();open();showTab('geometry');}catch(e){notice(e.message,true);}},round?{drilling:true}:{});}catch(e){notice(e.message,true);}};
if($('lab-same-holes'))$('lab-same-holes').onclick=()=>{try{if(!cfg.holes.length)throw Error('Zuerst eine Bohrung wählen.');const first=cfg.holes[0];for(const ref of root.FertigungsstudioSTLPicker.loops(round?{drilling:true}:{})){if(ref.side!=='inside'||Number.isFinite(first.ref?.z)&&Math.abs(ref.z-first.ref.z)>.001)continue;try{const h=d.id==='countersink'?root.CPFCountersinkModel.recognize(ref,root.FertigungsstudioSTLPicker.contourEdgeSource({surfaces:true})):circle(ref);if(Math.abs(h.diameter-first.diameter)<.01&&(d.id!=='countersink'||h.detected===first.detected&&(!h.detected||Math.abs(h.sinkAngle-first.sinkAngle)<.5&&Math.abs(h.boreDiameter-first.boreDiameter)<.01)))addHole(h);}catch{}}picks();}catch(e){notice(e.message,true);}};
if($('lab-manual-hole'))$('lab-manual-hole').onclick=()=>{try{addHole({x:core.number($('lab-manualX').value,'X',0,p.stock.x),y:core.number($('lab-manualY').value,'Y',0,p.stock.y),diameter:core.positive($('lab-manualDiameter').value,'Durchmesser')});}catch(e){notice(e.message,true);}};
if($('lab-model-profile'))$('lab-model-profile').onclick=()=>{try{const next=read(),result=root.CPFTurningStrategies.fromMesh({triangles:root.FertigungsstudioSTLPicker.planningTriangles(),axis:next.axis,center:[next.centerA,next.centerB],samples:next.samples});Object.assign(cfg,next,{profile:root.CPFTurningStrategies.fitModelProfile(result,next.stockDiameter,next.length,root.FertigungsstudioI18n?.getLanguage?.()==='en')});op.strategy.params=clone(cfg);studio.touch();open();showTab('geometry');}catch(e){notice(e.message,true);}};
function synchronizeDepth(){const selected=p.tools.find(t=>t.id===Number($('lab-tool').value)),angle=Number(selected?.coneAngle)||90,top=Number($('lab-topZ')?.value);if(d.id==='chamfer'){const width=Number($('lab-chamferWidth').value);$('lab-bottomZ').value=top-(width-Number(selected?.tipDiameter||0)/2)/Math.tan(angle*Math.PI/360);}if(d.id==='countersink'){const diameter=Number($('lab-sinkDiameter').value);$('lab-bottomZ').value=top-diameter/(2*Math.tan(angle*Math.PI/360));}}
if(d.id==='chamfer'||d.id==='countersink'){if(!Object.keys(old).length||d.id==='countersink'&&cfg.sinkAuto)synchronizeDepth();for(const key of ['chamferWidth','sinkDiameter','topZ'])if($('lab-'+key))$('lab-'+key).addEventListener('input',synchronizeDepth);}
if((precise||surface)&&$('lab-add-tools'))$('lab-add-tools').hidden=tools.length>0;
if(round)$('lab-bottomZ').addEventListener('change',()=>{cfg.bottomZ=Number($('lab-bottomZ').value);picks();});
if(d.id==='chamfer'){synchronizeDepth();$('lab-bottomZ').readOnly=true;$('lab-pick-bottom').hidden=true;}

$('lab-save').onclick=()=>{try{persist();notice('Strategieparameter gespeichert.');}catch(e){notice(e.message,true);}};
$('lab-run').onclick=()=>{try{const options=persist(),tool=p.tools.find(t=>t.id===options.toolId);core.validateTool(tool,d.id);options.id=d.id;if(edge&&options.reverseEdge)options.contour=options.contour.slice().reverse();options.tool=clone(tool);
if(d.id==='3d-waterline'&&options.rollEdge){
 if(!options.rollWire||!options.contourRef)throw Error('STEP-Rundung über Oberkante, Unterkante oder Fläche wählen.');
}
if(d.id==='countersink'&&options.sinkAuto)for(const hole of options.holes){if(!hole.ref)continue;const live=root.FertigungsstudioSTLPicker.resolveLoop(hole.ref),fresh=root.CPFCountersinkModel.recognize(live,root.FertigungsstudioSTLPicker.contourEdgeSource({surfaces:true}));if(hole.detected&&(!fresh.detected||Math.abs(fresh.sinkAngle-hole.sinkAngle)>.01||Math.abs(fresh.sinkDiameter-hole.sinkDiameter)>.001))throw Error('Senkung passt nicht mehr zum Modell. Neu wählen.');}if(tool.type==='Kegelfräser'){options.tool.tipDiameter=options.toolTipDiameter;options.tool.coneAngle=options.toolConeAngle;}options.stock=[p.stock.x,p.stock.y,p.stock.z];if(d.kind==='surface3d')options.stockShape=p.stock.shape;if(d.id==='3d-waterline'&&options.rollEdge){
 // Compare the entire live rim without the 512-point pocket normalizer.
 const ref=options.contourRef;
 const rim=root.FertigungsstudioSTLPicker.loops().find(l=>l.id===ref.id&&l.side==='outside'&&Math.abs(l.z-ref.z)<.00001&&l.points.length===ref.points.length&&l.points.every((p,i)=>Math.hypot(p[0]-ref.points[i][0],p[1]-ref.points[i][1])<.00002));
 if(!rim)throw Error('Rundungskante neu wählen.');
 const roll=rollModel().groups.find(g=>g.loop.cadWireId===options.rollWire&&g.loop.id===rim.id);
 if(!roll||Math.abs(roll.R-options.rollRadius)>.00001)throw Error('Rundung neu wählen. Modellprofil geändert.');
 options.rollRim=roll.rim;options.contour=clone(rim.points);
}else if(cfg.contourRef&&!root.FertigungsstudioSTLPicker.resolveLoop(cfg.contourRef))throw Error('Modellkontur ist nicht mehr aktuell. Neu wählen.');for(const h of cfg.holes)if(h.ref&&!root.FertigungsstudioSTLPicker.resolveLoop(h.ref))throw Error('Bohrung ist nicht mehr aktuell. Neu wählen.');if(surface){for(const ref of cfg.islandRefs||[])if(ref&&!root.FertigungsstudioSTLPicker.resolveLoop(ref))throw Error('Ausgesparter Bereich ist nicht mehr aktuell. Neu wählen.');options.triangles=root.FertigungsstudioSTLPicker.planningTriangles();if(cfg.contour?.length){const xs=cfg.contour.map(v=>v[0]),ys=cfg.contour.map(v=>v[1]);options.bounds=[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)];}}if(d.id==='chamfer'&&cfg.chamferWidth>Number(tool.diameter)/2)throw Error('Fasenbreite ist größer als der Werkzeugradius.');if(d.id==='countersink'&&cfg.sinkDiameter>Number(tool.diameter))throw Error('Senkdurchmesser ist größer als das Werkzeug.');if(d.id==='3d-rest'){const source=root.FertigungsstudioOperationSimulation.getPreviewSource(options.sourceId);options.sourcePath=source.path;options.sourceTool=source.tool;options.sourceStamp=source.stamp;}const sourceStamp=options.sourceStamp;const mine=++runId,projectRef=studio.project(),version=root.FertigungsstudioSTLPicker?.modelVersion(),polygonSource=(()=>{const s=[...document.scripts].map(x=>x.textContent).find(x=>x.includes('root.CamPolygonPocket=')),end=s.indexOf('root.CamPolygonPocket='),begin=s.lastIndexOf('(function(root)',end),stop=s.indexOf("})(typeof globalThis==='object'?globalThis:this);",end)+"})(typeof globalThis==='object'?globalThis:this);".length;return s.slice(begin,stop);})(),entrySource=(()=>{const s=[...document.scripts].map(x=>x.textContent).find(x=>x.includes('root.CamPocketEntry=')),end=s.indexOf('root.CamPocketEntry='),begin=s.lastIndexOf('(function(root)',end),stop=s.indexOf('})(globalThis);',end)+'})(globalThis);'.length;return s.slice(begin,stop);})(),source=polygonSource+'\n'+entrySource+'\n'+['cpfMaterialLinks','cpfAdaptiveCore','cpfMillingRegion','cpfStrategyLabCore','cpfSurfaceEntry','cpfSurface3D','cpfTurningStrategies'].map(id=>$(id)?.textContent||'').join('\n');if(!source.includes('root.CPFStrategyLab='))throw Error('Strategiemodule fehlen.');url=URL.createObjectURL(new Blob([source,'\nonmessage=e=>{try{const o=e.data,d=CPFStrategyLab.def(o.id),progress=p=>postMessage({progress:p}),path=d.kind==="surface3d"?CPFSurface3D.plan(o,progress):d.kind==="turning"?CPFTurningStrategies.plan(o):CPFStrategyLab.plan(o);postMessage({path});}catch(e){postMessage({error:e.message});}};'],{type:'text/javascript'}));worker=new Worker(url);const controls=[...$('lab-form').querySelectorAll('input,select,textarea,button')].filter(n=>!n.dataset.labTab&&!['lab-stop','lab-close'].includes(n.id)),disabled=controls.map(n=>n.disabled);unlock=()=>controls.forEach((n,i)=>n.disabled=disabled[i]);controls.forEach(n=>n.disabled=true);$('lab-stop').disabled=false;notice('Werkzeugbahn wird berechnet …');worker.onmessage=e=>{if(mine!==runId)return;if(e.data.progress){const v=e.data.progress;notice('Berechnung: '+v.done+' / '+v.total);return;}const result=e.data;stop();if(result.error){notice(result.error,true);
const key=[[/Kreuzwinkel/,'crossAngle'],[/Mitte X/,'centerX'],[/Mitte Y/,'centerY'],[/Raster|Auflösung/,'resolution'],[/Schruppquelle|Quelle/,'sourceId'],[/Bahnabstand/,'engagement'],[/Wasserlinienhöhen/,'stepdown'],[/Bezugsdurchmesser/,'referenceDiameter'],[/Bohrstange|Vorbohrung/,'initialBore'],[/Drehprofil|Innenprofil/,'profile'],[/Schlichtgänge/,'finishPasses'],[/Schlichtaufmaß/,'finishStock'],[/Spanbruch/,'chipRelief'],[/Planabtrag/,'faceDepth'],[/Schlichtabtrag/,'faceFinish'],[/Nutbreite/,'grooveWidth'],[/Gewindeanfang/,'threadStart'],[/Gewindetiefe/,'radialDepth'],[/Werkzeug|Schneidenlänge/,'tool'],[/Steigung|steigung/,'pitch'],[/Nenn/,'nominalDiameter'],[/Seitliche/,'engagement'],[/Rückzug/,'returnFeed'],[/Fasenbreite/,'chamferWidth'],[/Zielhöhe|Gravurtiefe/,'bottomZ'],[/Starthöhe/,'topZ'],[/Zustellung/,'stepdown'],[/Bohrung/,'pick-hole'],[/Nut|Kontur/,'pick-contour']].find(([r])=>r.test(result.error))?.[1];
const el=key&&$('lab-'+key);if((precise||turn||surface)&&el&&el.closest('[data-lab-pane]')){showTab(el.closest('[data-lab-pane]').dataset.labPane);el.focus();el.select?.();}return;}if(studio.project()!==projectRef||studio.currentOperation()?.id!==op.id||root.FertigungsstudioSTLPicker?.modelVersion()!==version){notice('Projekt oder Modell wurde während der Berechnung geändert.',true);return;}try{if(d.id==='3d-rest'&&root.FertigungsstudioOperationSimulation.getPreviewSource(options.sourceId).stamp!==sourceStamp)throw Error('Schruppquelle wurde während der Berechnung geändert.');if(turn){op.turningPreview={context:context(op),path:result.path};root.CPFEditorWorkflow?.accept(op);studio.touch();if(!root.CPFRecalc?.running)showTurn(op);notice('Drehbahn berechnet. X wird als Durchmesser dargestellt.');}else{root.CamPathData.validate(result.path);const path=root.FertigungsstudioFacingModel.attachWorkCoordinates(result.path,p);root.loadCore(path);studio.enterSimulation();studio.closeDialog();studio.status(d.label+' · berechnete lokale Vorschau · '+path.moves.length+' Bewegungen');if(path.adaptive?.boundaryFinish?.incompleteSegments)root.FertigungsstudioNotices?.show(root.FertigungsstudioI18n?.translate("Konturumlauf: In engen oder getrennten Bereichen bleibt Restmaterial. Kleineren Fräser oder separate Restbearbeitung verwenden.")||"Konturumlauf: In engen oder getrennten Bereichen bleibt Restmaterial. Kleineren Fräser oder separate Restbearbeitung verwenden.");}}catch(e){notice(e.message,true);}};worker.onerror=e=>{stop();notice(e.message||'Strategieberechnung fehlgeschlagen.',true);};worker.postMessage(options);}catch(e){stop();notice(e.message,true);}};
$('lab-stop').onclick=()=>{stop();notice('Berechnung abgebrochen.');};$('lab-close').onclick=()=>{stop();studio.closeDialog();};if(!tools.length){notice('Passendes Werkzeug für diese Strategie in der Werkzeugliste anlegen.',true);$('lab-run').disabled=true;}
root.FertigungsstudioFieldHelp?.register?.({'lab-spacingMode':['Bahnabstand bestimmen','Manuell stellt den seitlichen Abstand direkt ein. Aus theoretischer Rautiefe berechnet ihn aus Kugelradius oder Torus-Eckenradius. Gilt als Richtwert für einen waagerechten Querschnitt, nicht als zugesicherte Rauheit an geneigten Freiformflächen.','stepover'],'lab-scallopHeight':['Theoretische Rautiefe (mm)','Geometrische Spitzenhöhe zwischen Bahnen. Kleinere Werte ergeben engere Bahnen und mehr Rechenaufwand. Rasterauflösung und Modellneigung getrennt prüfen.','stepover'],'lab-entryType':['3D-Eintauchart','Rampe senkt entlang einer freien Bahnstrecke ab. Helix sucht einen freien Kreis samt Verbindung und Werkzeugdurchmesser. Passt kein Einstieg, wird die Berechnung abgebrochen; kein stiller Wechsel zum senkrechten Eintauchen.','depth'],'lab-entryAngle':['3D-Eintauchwinkel (°)','Maximaler Winkel gegenüber XY, zwischen 0,1 und 15 Grad. Eintauchvorschub gilt für alle Einstiegsbewegungen.','depth'],'lab-entryRadius':['3D-Helix-Bahnradius (mm)','Radius der Werkzeugmittelpunktsbahn. Zusätzlich muss der volle Fräser in den freien Kreis passen.','contour'],'lab-boundaryMode':['Begrenzung bezieht sich auf','Gesamter Fräser hält den Schneidendurchmesser samt seitlichem Aufmaß innerhalb der Kontur und außerhalb ausgesparter Bereiche. Werkzeugmitte begrenzt nur die Mittelpunktsbahn; der Fräser darf darüber hinausragen.','contour'],'lab-pick-island':['Bereich aussparen','Kontur direkt am Modell wählen. Der Bereich bleibt über alle Tiefenlagen ausgespart; bis zu 32 Bereiche sind möglich. Aufbauten werden unabhängig davon aus dem vollständigen Modell berücksichtigt.','contour'],'lab-angle':['Bahnwinkel (°)','Winkel der Parallelbahnen in der XY-Ebene: 0 Grad entlang X, 90 Grad entlang Y. Kreuzschlichten ergänzt die senkrechte Richtung.','stepover'],'lab-cutDirection':['Bahnlauf','Zickzack wechselt die Richtung benachbarter Bahnen. Einweg fährt alle Bahnen in gleicher Richtung und zieht zwischen den Bahnen auf Sicherheitshöhe zurück. Keine pauschale Gleichlaufzusage für 3D-Flächen.','stepover'],'lab-sideAllowance':['Seitliches Aufmaß XY (mm)','Vergrößert den geschützten Modellbereich seitlich in XY. Zusammen mit Aufmaß in Z bleibt Material für eine spätere Schlichtbearbeitung. Kein konstantes Normalenaufmaß einer Freiformfläche.','depth'],'lab-allowance':['Aufmaß in Z (mm)','Vertikaler Abstand über der oberen Modellhülle und der gewählten Zielhöhe. Seitliches Aufmaß wird getrennt in XY eingestellt.','depth'],'lab-bottomZ':['Zielhöhe Z im Rohteil (mm)','Absolute Höhe im Rohteil. Eine Modellfläche kann den Wert direkt übernehmen.','depth'],'lab-stepdown':[turn?stepTitle:'Tiefenzustellung (mm)',turn?(d.id==='turn-face'?tr('Maximaler Abtrag je Durchgang in Z.','Maximum cut per pass along Z.'):d.id==='turn-finish'?tr('Eingabe aktiviert die automatische Gangzahl. Das Schlichtaufmaß wird gleichmäßig verteilt.','Editing enables automatic pass count. Finishing stock is divided evenly.'):tr('Zustellung am Radius. X wird als Durchmesser ausgegeben.','Radial step. X is expressed as diameter.')):'Maximale Absenkung je Tiefenlage.','depth'],'lab-clearance':['Sicherheitsabstand (mm)','Freiraum für die Verbindungen zwischen Bearbeitungen.','clearance'],'lab-resolution':['Rasterauflösung (mm)','Kleinere Werte verfeinern die obere 3D-Hülle, benötigen aber mehr Rechenzeit.','tolerance'],'lab-engagement':['Bahnabstand (mm)','Seitlicher Abstand benachbarter Fräsbahnen.','stepover'],...(turn?{'lab-allowance':['Radiales Restaufmaß (mm)','Radiales Material, das am Profil verbleiben soll.','depth']}:{} )});
}
function hideTurn(){root.CPFTurningSimulation?.close();if(turnFrame)cancelAnimationFrame(turnFrame);turnFrame=null;turnView=null;if($('cpfTurningViewport'))$('cpfTurningViewport').hidden=true;}
function showTurn(op){const saved=op?.turningPreview;if(!saved||saved.context!==context(op)){hideTurn();studio.status('Drehbahn zuerst berechnen.');return false;}try{return root.CPFTurningSimulation.open(op);}catch(error){notice(error.message,true);return false;}}
function preview(id){const op=studio.project().operations.find(o=>o.id===id);return op?.kind==='turning'?showTurn(op):null;}
const sim=root.FertigungsstudioOperationSimulation;if(sim){for(const key of ['previewOperation','runOperation']){const native=sim[key];sim[key]=function(id){const op=studio.project().operations.find(o=>o.id===id);if(op?.kind==='turning')return showTurn(op);hideTurn();return native.call(this,id);};}const run=sim.runCurrent;sim.runCurrent=()=>studio.currentOperation()?.kind==='turning'?showTurn(studio.currentOperation()):run();const setup=sim.runSetup;sim.runSetup=()=>{if(studio.project().operations.some(o=>o.kind==='turning')){try{return root.CPFTurningSimulation.openSetup();}catch(e){notice(e.message,true);return false;}}return setup();};}

new MutationObserver(()=>{if(worker&&!$('lab-form'))stop();if(turnView&&(studio.project()!==turnView.project||studio.currentOperation()?.id!==turnView.opId))hideTurn();}).observe($('studioDialogBody'),{childList:true});$('studioDialog').addEventListener('close',()=>{if(!$('studioDialog').open)stop();});
document.addEventListener('click',e=>{if(!e.target.closest('#studioViewMaterial'))return;const path=root.FertigungsstudioToolpath?.get(),ops=studio.project().operations,supported=id=>core.defs.some(d=>d.id===id&&d.kind==='surface3d')||['spot','drill-deep','drill-chip','ream','countersink','bore','tap','bore-helix','thread-mill','slot','chamfer','engrave'].includes(id),ids=new Set(ops.filter(o=>o.strategy&&!supported(o.strategy.id)).map(o=>o.id)),local=path?.strategy_lab&&!supported(path.strategy_lab.id)||path?.moves?.some(m=>ids.has(m.sim_operation));if(local&&path?.operation!=='turning'){e.preventDefault();e.stopImmediatePropagation();notice('Für lokale Strategien steht zunächst die Bahnvorschau zur Verfügung. Materialabtrag ist noch nicht gekoppelt.',true);}},true);root.CPFStrategyLabUI={markedIds(picking=false){if(!(picking||$('studioDialog')?.open&&$('lab-picks'))||!sinkOwner||studio.currentOperation()!==sinkOwner)return [];
const a=sinkOwner.strategy.params,ids=sinkSelection.map(h=>h.ref?.id).filter(id=>id!=null);
if(a.contourRef)ids.push(a.contourRef.id);
if(a.precision&&sinkSelection.length)ids.push(...bottomMarkers);return ids;},open,stop,preview,hideTurn,isTurningCurrent:op=>!!op?.turningPreview&&op.turningPreview.context===context(op),create:id=>studio.createLocalStrategy(id)};
})(globalThis);
