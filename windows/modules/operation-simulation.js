/* Cached single-operation and complete-setup simulation; real paths only. */
(function(root){'use strict';
 const studio=root.FertigungsstudioStudio;
 if(!studio||typeof root.loadCore!=='function'||!root.CamPathData)return;
 const paths=new Map();
 const signatures=new Map();
 let showSelectedRegardlessOfVisibility=false;
 let displayedOperationIds=[];
 const fingerprint=(op)=>{const {id,name,visible,...parameters}=op;return JSON.stringify({op:parameters,finishingSource:op.finishing?root.FertigungsstudioFinishingSources?.signature(studio.project().operations.find(s=>s.id===op.finishing.sourceId))||null:null,stock:studio.project().stock,origin:studio.project().origin,wcs:studio.project().wcs,tools:studio.project().tools,partPlacement:studio.project().partPlacement,stlInfo:studio.project().stlInfo,partOrientation:studio.project().partOrientation});};
 let activeProject=studio.project();
 let assembling=false;
 let sequence=null;
 const get=id=>document.getElementById(id);
 const state=get('studioSim');
 const label=document.createElement('span');label.id='studioSimulationScope';
 label.setAttribute('role','status');label.style.cssText='font-weight:600;max-width:310px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;';
 state.insertBefore(label,state.firstChild);
 function sync(){
  if(studio.project()!==activeProject){activeProject=studio.project();paths.clear();signatures.clear();sequence=null;displayedOperationIds=[];}
  const ids=new Set(activeProject.operations.map(x=>x.id));
  for(const id of paths.keys())if(!ids.has(id)){paths.delete(id);signatures.delete(id);}
 }
 function snapshot(){sync();return studio.project().operations.slice();}
 const originalLoad=root.loadCore;
 root.loadCore=function(d){
  const result=originalLoad(d);
  if(!assembling){showSelectedRegardlessOfVisibility=false;
   sync();const op=studio.currentOperation();
   if(op&&(op.finishing?d.finishing&&Number(d.finishing.sourceId)===Number(op.finishing.sourceId):d.operation===op.kind||op.kind==='facing'&&d.format==='fertigungsstudio-facing-v1')){
    paths.set(op.id,JSON.parse(JSON.stringify(root.FertigungsstudioToolpath.get())));
    signatures.set(op.id,fingerprint(op));
    label.textContent='Einzelbearbeitung: '+op.name;
    sequence=[{name:op.name,start:0,end:d.moves.length}];displayedOperationIds=[op.id];
   }
  }
  return result;
 };
 function requirePath(op){if(op.finishing){if(!root.FertigungsstudioFinishingUI?.validateSource)throw Error('Schlichtmodul fehlt.');root.FertigungsstudioFinishingUI.validateSource(op.finishing,op);}
  const p=paths.get(op.id);
  if(!p)throw Error('Für „'+op.name+'“ fehlt eine berechnete Werkzeugbahn. Bearbeitung zuerst berechnen.');
  if(signatures.get(op.id)!==fingerprint(op))throw Error('Einstellungen für „'+op.name+'“ wurden geändert. Werkzeugbahn neu berechnen.');
  return root.CamPathData.validate(JSON.parse(JSON.stringify(p)));
 }
 const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 function aggregate(ops){
  if(!ops.length)throw Error('Im Setup sind noch keine Bearbeitungen.');
  if(ops.length===1)return {data:requirePath(ops[0]),sections:[{name:ops[0].name,start:0,end:paths.get(ops[0].id).moves.length}]};
  const entries=ops.map(op=>({op,data:requirePath(op)}));
  const first=entries[0].data,stock=first.stock;
  for(const {op,data} of entries){
   if(!same(stock,data.stock))throw Error('Rohteil in „'+op.name+'“ weicht ab. Werkzeugbahn neu berechnen.');
   if(Boolean(first.work_coordinates)!==Boolean(data.work_coordinates))throw Error('Unterschiedliche Koordinatensysteme – Bahnen neu berechnen.');
   if(first.work_coordinates&&(!same(first.work_coordinates.origin_local,data.work_coordinates.origin_local)||first.work_coordinates.rotation_degrees!==data.work_coordinates.rotation_degrees||first.work_coordinates.reverse_z!==data.work_coordinates.reverse_z||first.work_coordinates.system!==data.work_coordinates.system))throw Error('Unterschiedliche Werkstücknullpunkte – Bahnen neu berechnen.');
  }
  const clearance=Math.max(...entries.map(v=>v.data.clearance_z));
  const bottom=Math.min(...entries.map(v=>v.data.bottom_z));
  const moves=[],sections=[];
  let here=[first.start[0],first.start[1],clearance];
  const add=(to,motion,part)=>{
   if(here.every((v,i)=>v===to[i]))return;
   moves.push({motion,to:[...to],sim_operation:part.op.id,sim_tool_diameter:part.data.tool_diameter,sim_tool_number:part.data.tool_number,sim_cutting_length:part.data.cutting_length,sim_cutting_feed:part.data.cutting_feed,sim_plunge_feed:part.data.plunge_feed,sim_rapid_feed:part.data.rapid_feed});
   here=[...to];
  };
  for(const part of entries){
   const d=part.data;
   const sectionStart=moves.length;
   // Connect individual paths only at their stated safe heights; no rapid plunge.
   add([here[0],here[1],clearance],'rapid',part);
   add([d.start[0],d.start[1],clearance],'rapid',part);
   // Individual paths have already passed validation at their own clearance.
   // Lift their air-plane points to the common setup plane; never change cuts.
   const safePoint=p=>[p[0],p[1],p[2]===d.clearance_z?clearance:p[2]];
   for(const move of d.moves){
    moves.push({...move,to:safePoint(move.to),sim_operation:part.op.id,sim_tool_diameter:d.tool_diameter,sim_tool_number:d.tool_number,sim_cutting_length:d.cutting_length,sim_cutting_feed:d.cutting_feed,sim_plunge_feed:d.plunge_feed,sim_rapid_feed:d.rapid_feed});
   }
   here=[...moves[moves.length-1].to];
   sections.push({name:part.op.name,start:sectionStart,end:moves.length});
  }
  const final=entries[entries.length-1];
  add([here[0],here[1],clearance],'rapid',final);
  const includesAdaptive=entries.some(e=>e.data.geometry_source==='adaptive-open-stock-trochoidal'||e.data.adaptive_preview===true);if(moves.length>(includesAdaptive?500000:100000))throw Error('Zu viele Bewegungen für die Setup-Simulation.');
  // The original validator expects a known interchange identifier.
  const combined={...first,adaptive_preview:includesAdaptive,preview_only:entries.some(e=>e.data.preview_only===true),operation:'facing',format:'fertigungsstudio-facing-v1',units:'mm',stock,start:[first.start[0],first.start[1],clearance],clearance_z:clearance,bottom_z:bottom,moves};
  if(first.work_coordinates){
   const w=first.work_coordinates;
   const angle=w.rotation_degrees*Math.PI/180,c=Math.cos(angle),s=Math.sin(angle),sign=w.reverse_z?-1:1;
   const trans=p=>{const x=p[0]-w.origin_local[0],y=p[1]-w.origin_local[1],z=p[2]-w.origin_local[2];return [c*x+s*y,sign*(-s*x+c*y),sign*z];};
   combined.work_coordinates={...w,start:trans(combined.start),moves:moves.map(m=>({motion:m.motion,to:trans(m.to)}))};
  }
  root.CamPathData.validate(combined);
  return {data:combined,sections};
 }
 function show(kind,id){
  sync();const ops=snapshot();
  try{
   const targets=kind==='setup'?ops:ops.filter(o=>o.id===id);
   if(targets.length===0)throw Error(kind==='setup'?'Im Setup sind noch keine Bearbeitungen.':'Bearbeitung nicht gefunden.');
   const {data,sections}=aggregate(targets);
   assembling=true;
   try{root.loadCore(data);}finally{assembling=false;}
   sequence=sections;displayedOperationIds=targets.map(o=>o.id);
   showSelectedRegardlessOfVisibility=true;
   studio.enterSimulation();
   label.textContent=(kind==='setup'?'Gesamtes Setup: ':'Einzelbearbeitung: ')+targets.map(o=>o.name).join(' → ');
   studio.status('Simulation: '+label.textContent+'. '+data.moves.length+' Bewegungen. Kein Kollisionsnachweis, kein NC-Code.');
   root.FertigungsstudioPlayback?.stop();
   return true;
  }catch(err){const message='Simulation nicht gestartet: '+err.message;studio.status(message);root.FertigungsstudioNotices?.show(message,get('studioInfo'));root.FertigungsstudioI18n?.refresh();return false;}
 }
 function current(){
  const selected=studio.currentOperation();
  return selected?show('single',selected.id):show('setup');
 }
 // Capture the real calculations, not illustrative dummy paths.
 document.addEventListener('click',event=>{
  const setup=event.target.closest('[data-sim-setup]');
  const op=event.target.closest('[data-sim-op]');
  if(!setup&&!op)return;
  event.stopPropagation();event.preventDefault();
  if(setup)show('setup');else show('single',Number(op.dataset.simOp));
 },true);
 root.FertigungsstudioOperationSimulation={resetProject(){paths.clear();signatures.clear();root.FertigungsstudioToolpath?.clear();},isCurrent(id){sync();const op=studio.project().operations.find(o=>o.id===id);return !!op&&paths.has(id)&&signatures.get(id)===fingerprint(op);},previewOperation(id){const ok=show('single',id);if(!ok){const message=get('studioInfo')?.textContent||'Werkzeugbahn zuerst berechnen.';root.FertigungsstudioToolpath?.clear();studio.leaveSimulation();studio.status(message);}return ok;},runCurrent:current,runSetup:()=>show('setup'),runOperation:id=>show('single',id),available:()=>{sync();return [...paths.keys()]},isSimulating:()=>showSelectedRegardlessOfVisibility,
 isPathVisible(){const ids=root.FertigungsstudioToolpath?.get()?displayedOperationIds:[];return ids.length?ids.some(id=>studio.project().operations.some(o=>o.id===id&&o.visible)):studio.currentOperation()?.visible!==false;},
 isMoveVisible(move){const id=move?.sim_operation??displayedOperationIds[0];return id==null||studio.project().operations.some(o=>o.id===id&&o.visible);}
 };
})(globalThis);
