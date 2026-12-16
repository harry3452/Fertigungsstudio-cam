(()=>{'use strict';
const studio=globalThis.FertigungsstudioStudio;
const model=globalThis.CamDrillingModel;
const picker=()=>globalThis.FertigungsstudioSTLPicker;
if(!studio||!model||!studio.setDrillingLauncher)return;
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>Number(n).toLocaleString('de-DE',{maximumFractionDigits:4});
const op=()=>{const v=studio.currentOperation();return v?.kind==='drilling'?v:null};
const tools=()=>studio.project().tools.filter(t=>(t.type==='Bohrer'||t.type==='Zentrierbohrer'||model.flatMill(t))&&t.category==='mill'&&Number(t.diameter)>0&&Number(t.cutLength)>0).sort((a,b)=>Number(a.type!=='Bohrer')-Number(b.type!=='Bohrer'));
const fields=['depth','step','feed','clearance','tool','mode','heightReference','retract','through','extra'];
let editorOp=null,pending=null,tab='tool',picking=false,pickMode=null,pickRestore=null;
function config(){return op()?.drilling&&typeof op().drilling==='object'?op().drilling:{};}
function holeRefs(){return Array.isArray(config().holes)?config().holes:[];}
function holeGeometry(){const p=picker();if(!p?.hasModel())return [];
 return holeRefs().map(r=>{
  if(!r||!r.ref)throw Error('Ungültiger gespeicherter Bohrungseintrag.');
  const live=p.resolveLoop(r.ref);if(!live)throw Error('Eine ausgewählte Bohrung passt nicht mehr zum Modell oder Rohteil. Bitte Bohrungen neu auswählen.');
  return model.fromLoop(live,studio.project().stock.z);
 });
}
function floorGeometry(){const c=config(),p=picker();if(c.bottomEdge){const edge=p?.resolveLoop(c.bottomEdge);if(!edge)throw Error('Gewählte Unterkante passt nicht mehr zum Modell. Bitte neu auswählen.');const hole=model.fromLoop(edge,studio.project().stock.z);return {z:hole.z,point:[...hole.center,hole.z],edge:true};}if(!c.floor)return null;
 const f=p?.resolveFace(c.floor);if(!f)throw Error('Gespeicherte Bohrungsbodenfläche passt nicht mehr zum Modell. Bitte neu auswählen.');
 return f;
}
function capture(){const v={...config(),...(pending||{})};for(const id of fields){const n=$('drill-'+id);if(n)v[id]=n.type==='checkbox'?n.checked:n.value;}if(v.mode==='spot'){v.floor=null;v.bottomEdge=null;v.through=false;}return v;}
function changed(values){const c=op();if(!c)throw Error('Bitte die Bohrbearbeitung auswählen.');const reference=values.heightReference??$('drill-heightReference')?.value??config().heightReference??(config().version===2?'model':'stock');c.drilling={...config(),...values,heightReference:reference,version:2};studio.touch();studio.render();}
function message(v,error=false){const n=$('drill-message');if(n){n.textContent=v;n.classList.toggle('studio-error',error);if(error)globalThis.FertigungsstudioNotices?.present(n);}else studio.status(v);}
function save(){try{changed(capture());pending=null;message('Bohrparameter gespeichert. Datei → Speichern sichert das Projekt.');}catch(e){message(e.message,true);}}
function validate(){
 const c=capture(),p=studio.project(),hs=holeGeometry();
 if(!hs.length)throw Error('Bitte zuerst mindestens eine Bohrungskante anklicken.');
 const t=tools().find(t=>String(t.id)===String(c.tool));
 if(!t)throw Error('Bohrer oder flachen Schaftfräser wählen.');
 const direct=hs.some(h=>Number(c.depth)>(c.heightReference==='model'?h.z:p.stock.z));
 if(direct&&c.through)throw globalThis.CPFFieldErrors.fail(globalThis.FertigungsstudioI18n?.getLanguage?.()==='en'?'Enter either total depth or automatic breakthrough.':'Entweder Gesamttiefe oder automatischen Durchbruch wählen.',['drill-through']);
 if(direct&&floorGeometry()?.z>0)throw globalThis.CPFFieldErrors.fail('Tiefe überschreitet den Modellboden.',['drill-depth']);
 if(model.flatMill(t)||direct)for(const h of hs){
  const floor=picker()?.findBlindFloor?.(h);
  if(floor&&(c.through||(c.heightReference==="model"?h.z:studio.project().stock.z)-Number(c.depth)<floor.z-.001))throw globalThis.CPFFieldErrors.fail(globalThis.FertigungsstudioI18n?.getLanguage?.()==='en'?'Depth exceeds the model floor.':'Tiefe überschreitet den Modellboden.',['drill-depth']);
 }
 const depth=Number(c.depth),step=Number(c.step),feed=Number(c.feed),clearance=Number(c.clearance);
 const path=model.calculate({holes:hs,stock:[p.stock.x,p.stock.y,p.stock.z],tool:t,depth,step,feed,clearance,mode:c.mode,heightReference:c.heightReference||'stock',retract:Number(c.retract??0.5),through:c.through===true,extra:Number(c.extra??0.2)});
 return {c,path,t,hs};
}
function run(){
 try{
  const {c,path,t,hs}=validate();
  globalThis.CamPathData.validate(path);
  const f=globalThis.FertigungsstudioFacingModel;
  const work=f.attachWorkCoordinates(path,studio.project());
  globalThis.CamPathData.validate(work);
  changed(c);studio.selectTool(t.id);
  if(typeof loadCore!=='function')throw Error('Werkzeugbahnanzeige ist nicht verfügbar.');
  loadCore(work);studio.enterSimulation();studio.closeDialog();
  studio.status('Bohren: '+hs.length+' Bohrungen · '+path.moves.length+' Vorschau-Bewegungen · geometrisch, keine CNC-Freigabe.');
 }catch(e){message(e.message,true);}
}
function setTab(name){tab=name;
 document.querySelectorAll('[data-drill-tab]').forEach(b=>{
  const show=b.dataset.drillTab===name;b.setAttribute('aria-selected',String(show));b.tabIndex=show?0:-1;
  $('drill-pane-'+b.dataset.drillTab).hidden=!show;
 });
}
function open(){
 if(!op())return;if(editorOp!==op()){editorOp=op();pending=null;tab='tool';}
 const available=tools(),initial=globalThis.CPFProjectTools?.preferred(available)||available[0];
 const p=studio.project(),c={heightReference:config().version===2?'model':Object.keys(config()).length?'stock':'model',depth:'3',through:false,extra:'0.2',retract:'0.5',step:'2',feed:model.flatMill(initial)?'':'100',clearance:'5',mode:'simple',tool:String(initial?.id||''),...config(),...(pending||{})};
 const nav=[['tool','Werkzeug'],['holes','Geometrie'],['params','Höhen'],['cycle','Bohrzyklus']];
 const pane=(id,body)=>'<section id="drill-pane-'+id+'" class="studio-op-pane" role="tabpanel"'+(id!=='holes'?' hidden':'')+'>'+body+'</section>';
 const entry=(label,id,value)=>'<label>'+label+'<input id="drill-'+id+'" type="number" required min="'+(id==='extra'?'0':'0.001')+'" step="any" value="'+esc(value)+'"></label>';
 let holes=[],pickError='';try{holes=holeGeometry();}catch(e){pickError=e.message;}
 let floor=null;try{floor=floorGeometry();}catch(e){pickError=pickError||e.message;}
 const holeText=holes.length?holes.map((h,i)=>'<div class="studio-row"><span><strong>Bohrung '+(i+1)+'</strong> · Ø '+fmt(h.diameter)+' mm · X '+fmt(h.center[0])+' / Y '+fmt(h.center[1])+(h.approximate?' · angenähert':' · STEP exakt')+'</span><button type="button" data-remove-drill="'+i+'" title="Bohrung entfernen">✕</button></div>').join(''):'<p>Noch keine Bohrung ausgewählt.</p>';
 const diameters=[...new Set(holes.map(h=>fmt(h.diameter)))];
 const summary=holes.length+' × '+(diameters.length===1?'Ø '+diameters[0]+' mm':(globalThis.FertigungsstudioI18n?.getLanguage?.()==='en'?'different diameters':'verschiedene Durchmesser'));
 const holePane='<p>Bohrungsinnenkanten direkt am Bauteil auswählen.</p><button type="button" id="drill-pick">Bohrung am Modell anklicken (+)</button>'+(holes.length?'<button type="button" id="drill-same">Gleiche Bohrungsgrößen auswählen</button><details id="drill-selection" style="margin:8px 0;border:1px solid var(--studio-line);border-radius:6px"><summary style="padding:9px;cursor:pointer;font-weight:600">'+esc(summary)+'</summary><div id="drill-picked">'+holeText+'</div><button type="button" id="drill-clear">Bohrungen löschen</button></details>':holeText);
 const paramPane='<div class="studio-modal-grid"><label>Höhenbezug<select id="drill-heightReference"><option value="model" '+(c.heightReference==='model'?'selected':'')+'>Gewählte Modelloberkante</option><option value="stock" '+(c.heightReference==='stock'?'selected':'')+'>Rohteiloberseite (bisheriger Bezug)</option></select></label>'+entry('Bohrtiefe ab gewähltem Bezug (mm)','depth',c.depth)+entry('Sicherheitshöhe über Rohteil (mm)','clearance',c.clearance)+'</div><div id="drill-breakthrough-controls" style="display:flex;flex-direction:column;gap:8px"><button type="button" id="drill-pick-bottom-edge">Untere Bohrungskante wählen</button><label style="display:flex;align-items:center;gap:8px"><input style="width:auto;flex:none" id="drill-through" type="checkbox" '+(c.through?'checked':'')+'><span id="drill-through-caption">Bohrerspitze durchfahren (voller Durchmesser)</span></label><small id="drill-direct-info" hidden></small><div id="drill-extra-box">'+entry('Zusätzlicher Durchbruch (mm)','extra',c.extra)+'</div></div><button type="button" id="drill-pick-floor" '+(picker()?.modelFormat?.()==='dxf'?'disabled':'')+'>Bohrungsboden am Modell anklicken</button><p id="drill-floor-picked">'+(floor?'Boden Z '+fmt(floor.z)+' mm':'Kein Boden gewählt – Bohrtiefe manuell eingeben.')+'</p>';
 const english=globalThis.FertigungsstudioI18n?.getLanguage?.()==='en';
 const toolPane='<p id="drill-spot-note" hidden>'+(english?'Spot drilling · Enter the tip depth under Heights. Preview only.':'Zentrierbohren · Spitzentiefe unter Höhen eingeben. Nur Vorschau.')+'</p>'+'<p id="drill-flat-note" hidden>'+(english?'Use a center-cutting flat end mill matching the hole diameter. Enter plunge feed. Preview only.':'Nur über Mitte schneidende, flache Schaftfräser mit Bohrungs-Ø verwenden. Eintauchvorschub eingeben. Nur Vorschau.')+'</p>'+'<div class="studio-modal-grid"><label>Bohrwerkzeug<select id="drill-tool">'+(available.length?available.map(t=>'<option value="'+t.id+'" '+(String(c.tool)===String(t.id)?'selected':'')+'>T'+t.id+' · '+esc(t.name)+' · Ø '+fmt(t.diameter)+' · Schneide '+fmt(t.cutLength)+' mm</option>').join(''):'<option value="">Kein Bohrer in der Werkzeugliste</option>')+'</select></label></div>'+entry('Bohrvorschub (mm/min)','feed',c.feed);
 const cyclePane='<div class="studio-modal-grid"><label>Bohrablauf<select id="drill-mode"><option value="simple" '+(c.mode==='simple'?'selected':'')+'>Durchgehend eintauchen</option><option value="spot" '+(c.mode==='spot'?'selected':'')+'>'+(english?'Spot drilling':'Zentrierbohren')+'</option><option value="peck" '+(c.mode==='peck'?'selected':'')+'>' + (english?'Deep drilling · Full retract':'Tieflochbohren · voller Rückzug') + '</option><option value="chipbreak" '+(c.mode==='chipbreak'?'selected':'')+'>Spanbruch mit kurzem Rückzug</option></select></label><div id="drill-retract-box">'+entry('Kurzer Rückzug (mm)','retract',c.retract)+'</div><div id="drill-step-box">'+entry('Maximaler Bohrschritt (mm)','step',c.step)+'</div></div>';
 studio.showDialog('Bohren · Modellgeometrie-Vorschau',
  '<nav class="studio-op-tabs" role="tablist" aria-label="Bohren">'+nav.map(([id,label])=>'<button type="button" role="tab" data-drill-tab="'+id+'">'+label+'</button>').join('')+'</nav>'+pane('tool',toolPane)+pane('holes',holePane)+pane('params',paramPane)+pane('cycle',cyclePane)+
  '<p id="drill-message" role="status" aria-live="polite"></p><div class="studio-modal-actions"><button type="button" id="drill-save">Parameter speichern</button><button type="button" class="primary" id="drill-run">Werkzeugbahn berechnen</button><button type="button" id="drill-close">Schließen</button></div>');
 nav.forEach(([id])=>{document.querySelector('[data-drill-tab="'+id+'"]').onclick=()=>setTab(id)});
 $('drill-save').onclick=save;$('drill-run').onclick=run;$('drill-close').onclick=()=>studio.closeDialog();
 $('drill-heightReference').onchange=()=>{if($('drill-mode').value==='spot')return;try{const floor=floorGeometry(),hs=holeGeometry();if(floor&&hs.length){const top=$('drill-heightReference').value==='model'?hs[0].z:p.stock.z;const depth=top-floor.z;if(depth>0)$('drill-depth').value=String(Number(depth.toFixed(6)));}}catch(e){message(e.message,true);}};
 $('drill-pick-bottom-edge').onclick=()=>beginPick('bottom');$('drill-through').onchange=updateCycle;
 if($('drill-same'))$('drill-same').onclick=selectSame;
 const mode=$('drill-mode'),select=$('drill-tool'),depth=$('drill-depth');
 const selected=()=>available.find(t=>String(t.id)===select.value);
 const isSpot=t=>t?.type==='Zentrierbohrer';
 let wasSpot=c.mode==='spot',regularTool=wasSpot?null:select.value;
 const depths={spot:wasSpot?depth.value:'',regular:wasSpot?'':depth.value};
 function showDepthMeaning(){
  const note=$('drill-direct-info');
  let top=p.stock.z;try{if($('drill-heightReference').value==='model')top=holeGeometry()[0]?.z;}catch{note.hidden=true;return;}
  note.hidden=mode.value==='spot'||!(Number(depth.value)>top);
  if(!note.hidden)note.textContent=$('drill-through').checked?
   (english?'Choose total depth or automatic breakthrough.':'Gesamttiefe oder automatischen Durchbruch wählen.'):
   model.flatMill(selected())?(english?'Total depth to flat cutting edge.':'Gesamttiefe bis zur flachen Schneide.'):
   (english?'Depth to tip only. For full diameter use automatic breakthrough.':'Tiefe bis zur Spitze. Für den vollen Durchmesser automatischen Durchbruch nutzen.');
 }
 depth.addEventListener('input',showDepthMeaning);
 $('drill-heightReference').addEventListener('change',showDepthMeaning);
 function updateCycle(){
  const spot=mode.value==='spot',flat=model.flatMill(selected()),single=spot||mode.value==='simple';
  if(spot!==wasSpot){
   depths[wasSpot?'spot':'regular']=depth.value;
   depth.value=depths[spot?'spot':'regular'];wasSpot=spot;
  }
  $('drill-spot-note').hidden=!spot;
  $('drill-flat-note').hidden=!flat;
  $('drill-through-caption').textContent=flat?(english?'End mill breakthrough (no tip allowance)':'Fräser durchfahren (ohne Spitzenzuschlag)'):(english?'Drill tip breakthrough (full diameter)':'Bohrerspitze durchfahren (voller Durchmesser)');
  $('drill-breakthrough-controls').hidden=spot;
  $('drill-breakthrough-controls').style.display=spot?'none':'flex';
  if(spot)$('drill-through').checked=false;
  $('drill-through').disabled=spot;
  $('drill-extra').disabled=spot||!$('drill-through').checked;
  $('drill-extra-box').hidden=$('drill-extra').disabled;
  $('drill-pick-floor').hidden=spot;
  showDepthMeaning();
  $('drill-floor-picked').hidden=spot;
  for(const [id,hide] of [['step',single],['retract',mode.value!=='chipbreak']]){
   const field=$('drill-'+id);field.disabled=hide;$('drill-'+id+'-box').hidden=hide;
  }
 }
 select.addEventListener('change',()=>{
  if(isSpot(selected()))mode.value='spot';
  else{regularTool=select.value;if(mode.value==='spot')mode.value='simple';}
  updateCycle();
 });
 mode.onchange=()=>{
  const spot=mode.value==='spot';
  if(spot!==isSpot(selected())){
   const t=spot?available.find(isSpot):available.find(t=>String(t.id)===regularTool)||available.find(t=>!isSpot(t));
   if(!t){mode.value=wasSpot?'spot':'simple';message(english?'No matching tool in the library.':'Kein passendes Werkzeug in der Bibliothek.',true);return;}
   select.value=String(t.id);select.dispatchEvent(new Event('change',{bubbles:true}));
  }
  updateCycle();
 };
 if(isSpot(selected()))mode.value='spot';
 updateCycle();
 $('drill-pick').onclick=()=>beginPick('hole');$('drill-pick-floor').onclick=()=>beginPick('floor');
 if($('drill-clear'))$('drill-clear').onclick=()=>{pending={...capture(),holes:[],floor:null,bottomEdge:null,through:false};changed(pending);globalThis.CPFEditorWorkflow?globalThis.CPFEditorWorkflow.reopen(()=>{studio.closeDialog();open();}):(studio.closeDialog(),open());};
 document.querySelectorAll('[data-remove-drill]').forEach(b=>{b.onclick=()=>{
  const i=Number(b.dataset.removeDrill),refs=holeRefs().filter((_,j)=>i!==j);
  pending={...capture(),holes:refs,...(!refs.length?{floor:null,bottomEdge:null,through:false}:{})};changed(pending);globalThis.CPFEditorWorkflow?globalThis.CPFEditorWorkflow.reopen(()=>{studio.closeDialog();open();}):(studio.closeDialog(),open());
 }});
 setTab(tab);if(pickError)message(pickError,true);
 globalThis.FertigungsstudioFieldHelp?.register({'drill-heightReference':['Höhenbezug','Modelloberkante: Die Tiefe beginnt an der ausgewählten Bohrungskante. Rohteiloberseite: bisheriger Bezug für ältere Bearbeitungen.','depth'],'drill-depth':['Bohrtiefe ab gewähltem Bezug (mm)','Die Tiefe bezieht sich auf Modell- oder Rohteiloberseite. Ein gewählter Bohrungsboden übernimmt seine gemessene Höhe.','depth'],'drill-clearance':['Sicherheitshöhe über Rohteil (mm)','Zwischen Bohrungen wird oberhalb des Rohteils verfahren. Spannmittel sind zusätzlich zu berücksichtigen.','clearance'],'drill-feed':['Bohrvorschub (mm/min)','Werte stammen aus der Werkzeugbibliothek und bleiben für diese Bearbeitung veränderbar.','tool'],'drill-mode':['Bohrablauf','Durchgehend eintauchen: ein Schnitt bis zur Tiefe. Bohrschritte: nach jedem Schritt vollständig zur Sicherheitshöhe zurückziehen.','depth']});pending=null;
}
function selectSame(){try{pending=capture();const hs=holeGeometry(),seed=hs[0];if(!seed)return;const refs=holeRefs().slice(),seen=hs.map(x=>x.center),floor=pending.floor;for(const loop of picker().loops({drilling:true})){let hole;try{hole=model.fromLoop(loop,studio.project().stock.z);}catch{continue;}if(Math.abs(hole.diameter-seed.diameter)>.01||Math.abs(hole.z-seed.z)>.001||seen.some(p=>Math.hypot(p[0]-hole.center[0],p[1]-hole.center[1])<.001))continue;if(floor){const bottom=picker().findBlindFloor?.(hole);if(!bottom||Math.abs(bottom.z-floor.z)>.001)continue;}if(refs.length>=200)throw Error('Maximal 200 Bohrungen je Bearbeitung.');refs.push({ref:hole.ref});seen.push(hole.center);}changed({...pending,holes:refs});globalThis.CPFEditorWorkflow.reopen(()=>{studio.closeDialog();open();});}catch(e){message(e.message,true);}}
function beginPick(kind){
 if(!picker()?.hasModel()){message('Zuerst ein STL-, DXF- oder STEP-Modell laden.',true);return;}
 pending=capture();tab=kind==='hole'?'holes':'params';picking=true;pickMode=kind;
 try{
  const callback=d=>{
   pending=capture();picking=false;pickMode=null;
   try{
    if(kind==='hole'){
     const h=model.fromLoop(d,studio.project().stock.z);
     const reference=pending.heightReference||config().heightReference||'model';if(reference==='stock'&&Math.abs(h.z-studio.project().stock.z)>0.001)throw globalThis.CPFFieldErrors.fail('Bohrung nicht auf der Rohteiloberseite. Höhenbezug auf Modelloberkante stellen.',['drill-heightReference']);
     if(holeRefs().some(x=>x.ref?.id===h.ref.id))throw Error('Diese Bohrung wurde bereits ausgewählt.');
     const existing=holeGeometry();if(existing.some(x=>Math.hypot(x.center[0]-h.center[0],x.center[1]-h.center[1])<0.001))throw Error('Diese Bohrungsmitte ist bereits ausgewählt.');
     if(existing.length>=200)throw Error('Maximal 200 Bohrungen je Bearbeitung.');
     const previous=holeGeometry(),newHoles=[...holeRefs(),{ref:h.ref}];
     if(previous.length&&pending.floor){if(reference==='model'&&previous.some(old=>Math.abs(old.z-h.z)>.001))throw Error('Für einen gemeinsamen Boden Bohrungen mit gleicher Starthöhe auswählen.');
      const otherFloor=picker().findBlindFloor?.(h);
      if(!otherFloor||Math.abs(otherFloor.z-config().floor.z)>0.001)
       throw Error('Unterschiedliche Bohrungsbodenhöhen: Bitte getrennte Bohrbearbeitungen anlegen.');
     }
     // For a blind STEP hole, an actual horizontal B-Rep bottom face at the
     // selected hole center provides its exact model Z. A through-hole has
     // no bottom face there, therefore no depth is inferred.
     const floor=pending.mode!=='spot'&&previous.length===0?picker().findBlindFloor?.(h):null;
     if(floor){
      const measured=Number(((reference==='model'?h.z:studio.project().stock.z)-floor.z).toFixed(6));
      if(measured>0){changed({...pending,holes:newHoles,floor:{cadFaceId:floor.cadFaceId,z:floor.z,point:floor.point.slice()},depth:String(measured)});
       pending={...pending,depth:String(measured)};
      }else changed({...pending,holes:newHoles});
     }else changed({...pending,holes:newHoles});
     try{globalThis.FertigungsstudioSharedGeometry?.recordEdge(d);}catch{}
    }else if(kind==='bottom'){
     const hs=holeGeometry();if(!hs.length)throw Error('Zuerst eine Bohrung auswählen.');const edge=model.fromLoop(d,studio.project().stock.z);if(!hs.some(x=>Math.hypot(x.center[0]-edge.center[0],x.center[1]-edge.center[1])<.01&&Math.abs(x.diameter-edge.diameter)<.01))throw Error('Untere Kante gehört nicht zu einer gewählten Bohrung.');const reference=pending.heightReference||config().heightReference||'model',top=reference==='model'?hs[0].z:studio.project().stock.z;if(reference==='model'&&hs.some(x=>Math.abs(x.z-top)>.001))throw Error('Für einen gemeinsamen Boden Bohrungen mit gleicher Starthöhe auswählen.');if(edge.z<-.000001||edge.z>=top-.000001)throw Error('Untere Kante muss unter der gewählten Oberkante liegen.');const depth=String(Number((top-edge.z).toFixed(6))),through=(pending.through===true||!model.flatMill(tools().find(t=>String(t.id)===pending.tool)))&&!picker().findBlindFloor?.(hs.find(x=>Math.hypot(x.center[0]-edge.center[0],x.center[1]-edge.center[1])<.01));changed({...pending,depth,bottomEdge:edge.ref,floor:null,through});pending={...pending,depth,through};
    }else{
     const hs=holeGeometry();if(!hs.length)throw Error('Zuerst eine Bohrung auswählen.');
     if(!hs.some(h=>Math.hypot(h.center[0]-d.point[0],h.center[1]-d.point[1])<h.radius-0.001))throw Error('Bodenfläche liegt nicht innerhalb einer gewählten Bohrung.');
     const reference=pending.heightReference||config().heightReference||'model';if(reference==='model'&&hs.some(h=>Math.abs(h.z-hs[0].z)>.001))throw Error('Für einen gemeinsamen Boden Bohrungen mit gleicher Starthöhe auswählen.');const depth=(reference==='model'?hs[0].z:studio.project().stock.z)-d.z;
     if(depth<=0)throw Error('Bodenhöhe liegt nicht unter dem gewählten Bezug.');
     changed({...pending,bottomEdge:null,through:false,floor:{cadFaceId:d.cadFaceId||null,z:d.z,point:d.point.slice()},depth:String(Number(depth.toFixed(6)))});
     pending={...pending,through:false,depth:String(Number(depth.toFixed(6)))};
     try{globalThis.FertigungsstudioSharedGeometry?.recordFace(d);}catch{}
    }
    pickRestore='';
   }catch(e){pickRestore=e.message;}
   open();if(pickRestore){message(pickRestore,true);pickRestore=null;}
  };
  if(kind==='hole'||kind==='bottom')picker().begin(callback,{drilling:true,...(kind==='bottom'?{maxZ:Math.min(...holeGeometry().map(x=>x.z))}:{})});
  else picker().beginFace(callback,{belowTop:true});
  const overlay=$('studioModelPickHint');if(overlay){overlay.querySelector('strong').textContent=kind==='hole'?'Bohrung auswählen':kind==='bottom'?'Untere Bohrungskante wählen':'Bohrungsboden auswählen';overlay.querySelector('span').textContent=kind==='hole'?'Geschlossenen Bohrungskreis anklicken (keine Außenkontur)':kind==='bottom'?'Ansicht drehen oder Unten wählen, dann den unteren Bohrungskreis anklicken.':'Waagerechte Bodenfläche innerhalb einer gewählten Bohrung anklicken';}
 }catch(e){picking=false;open();message(e.message,true);}
}
function cancelPick(){if(!picking)return;if($('drill-tool'))pending=capture();picking=false;pickMode=null;open();message('Modellauswahl abgebrochen. Parameter bleiben erhalten.');}
$('studioModelPickCancel')?.addEventListener('click',cancelPick);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&picking){picker()?.end();cancelPick();e.stopPropagation();}},true);
studio.setDrillingLauncher(open);
globalThis.FertigungsstudioDrillingUI={open,markedIds(){if(!op()||!picking&&(!$('studioDialog')?.open||!$('drill-tool')))return [];try{const hs=holeGeometry(),ids=hs.map(x=>x.ref.id),bottom=config().bottomEdge?floorGeometry():null;if(bottom)for(const loop of picker().loops({drilling:true})){if(Math.abs(loop.z-bottom.z)>.001)continue;let edge;try{edge=model.fromLoop(loop,studio.project().stock.z);}catch{continue;}if(hs.some(x=>Math.hypot(x.center[0]-edge.center[0],x.center[1]-edge.center[1])<.01&&Math.abs(x.diameter-edge.diameter)<.01))ids.push(edge.ref.id);}return [...new Set(ids)];}catch{return [];}}};
})();
