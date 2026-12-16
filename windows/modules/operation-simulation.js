/* Cached single-operation and complete-setup simulation; real paths only. */
(function(root){'use strict';
 const studio=root.FertigungsstudioStudio;
 if(!studio||typeof root.loadCore!=='function'||!root.CamPathData)return;
 const paths=new Map();
 const signatures=new Map();let pathRevision=0,savedPathRevision=0;let exportReport={operations:0,paths:0,missing:[]};
 let showSelectedRegardlessOfVisibility=false;
 let displayedOperationIds=[];
 const fingerprint=(op)=>{const {id,name,visible,...parameters}=op;
  const p=studio.project(),r=root.CPFRecalc,ids=new Set([r?.tool(op)]);
  const parent=r?.source(op);if(parent)ids.add(r.tool(p.operations.find(o=>o.id===parent)||{}));
  const tools=ids.has(undefined)||!r||!r.tool(op)?p.tools:p.tools.filter(t=>ids.has(t.id));return JSON.stringify({op:parameters,strategySource:op.strategy?.id==='3d-rest'?(()=>{const s=studio.project().operations.find(o=>o.id===Number(op.strategy.params.sourceId));if(!s)return null;const {id,name,visible,...v}=s;return v;})():null,finishingSource:op.finishing?root.FertigungsstudioFinishingSources?.signature(studio.project().operations.find(s=>s.id===op.finishing.sourceId))||null:null,stock:studio.project().stock,origin:studio.project().origin,wcs:studio.project().wcs,tools,holders:tools.map(t=>[t.id,studio.holderForTool?.(t.id)]),partPlacement:studio.project().partPlacement,stlInfo:studio.project().stlInfo,partOrientation:studio.project().partOrientation});};
 let activeProject=studio.project();
 let assembling=false;
 let sequence=null;let activeView={kind:'none'};
 const get=id=>document.getElementById(id);
 const state=get('studioSim');
 const label=document.createElement('span');label.id='studioSimulationScope';
 label.setAttribute('role','status');label.style.cssText='font-weight:600;max-width:310px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;';
 state.insertBefore(label,state.firstChild);
 function sync(){
  if(studio.project()!==activeProject){activeProject=studio.project();pathRevision=savedPathRevision=0;paths.clear();signatures.clear();sequence=null;displayedOperationIds=[];}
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
    paths.set(op.id,JSON.parse(JSON.stringify(root.FertigungsstudioToolpath.get())));pathRevision++;
    signatures.set(op.id,fingerprint(op));
    label.textContent='Einzelbearbeitung: '+op.name;
    sequence=[{name:op.name,start:0,end:d.moves.length}];displayedOperationIds=[op.id];activeView={kind:'single',id:op.id};
   }
  }
  return result;
 };
 function requirePath(op,copy=true){if(op.strategy?.id==='3d-rest'){const ops=studio.project().operations,source=ops.find(s=>s.id===Number(op.strategy.params.sourceId));if(!source||ops.indexOf(source)>=ops.indexOf(op))throw Error('Restmaterial-Quelle muss vor der Bearbeitung stehen.');requirePath(source,false);}if(op.finishing){if(!root.FertigungsstudioFinishingUI?.validateSource)throw Error('Schlichtmodul fehlt.');root.FertigungsstudioFinishingUI.validateSource(op.finishing,op);}
  const p=paths.get(op.id);
  if(!p)throw Error('Für „'+op.name+'“ fehlt eine berechnete Werkzeugbahn. Bearbeitung zuerst berechnen.');
  if(op.finishing&&(op.finishing.finishWalls||op.finishing.sourceKind==='contour')&&p.finishing?.wallPolicy!=='full-depth-radial-v1')throw Error('Schlichtbahn verwendet alte Wandzustellungen. Schlichtbearbeitung neu berechnen.');
  if(op.finishing&&p.geometry_source==='finish-open-stock'&&p.finishing?.connectionPolicy!=='clearance-direct-v2')throw Error('Schlichtbahn verwendet alte Verbindungsfahrten. Schlichtbearbeitung neu berechnen.');
  if(signatures.get(op.id)!==fingerprint(op))throw Error('Einstellungen für „'+op.name+'“ wurden geändert. Werkzeugbahn neu berechnen.');
  return root.CamPathData.validate(copy?JSON.parse(JSON.stringify(p)):p);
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
    moves.push({...move,to:safePoint(move.to),sim_operation:part.op.id,sim_tool_diameter:d.tool_diameter,sim_tool_number:d.tool_number,sim_cutting_length:d.cutting_length,sim_cutting_feed:move.sim_cutting_feed??d.cutting_feed,sim_plunge_feed:move.sim_plunge_feed??d.plunge_feed,sim_rapid_feed:d.rapid_feed});
   }
   here=[...moves[moves.length-1].to];
   sections.push({name:part.op.name,start:sectionStart,end:moves.length});
  }
  const final=entries[entries.length-1];
  add([here[0],here[1],clearance],'rapid',final);
  const includesAdaptive=entries.some(e=>e.data.geometry_source==='adaptive-open-stock-trochoidal'||e.data.adaptive_preview===true);if(moves.length>(includesAdaptive?500000:100000))throw Error('Zu viele Bewegungen für die Setup-Simulation.');
  // The original validator expects a known interchange identifier.
  const combined={...first,adaptive_preview:includesAdaptive,preview_only:bottom<stock.min[2]||entries.some(e=>e.data.preview_only===true),operation:'facing',format:'fertigungsstudio-facing-v1',units:'mm',stock,start:[first.start[0],first.start[1],clearance],clearance_z:clearance,bottom_z:bottom,moves};
  combined.simulation_fillets=Object.fromEntries(entries.filter(e=>e.data.strategy_lab?.roundEdge).map(e=>[e.op.id,e.data.strategy_lab]));
  combined.surface_tools=Object.fromEntries(entries.filter(e=>e.data.operation==='surface3d'&&e.data.tool_geometry).map(e=>[e.op.id,e.data.tool_geometry]));
  combined.simulation_drill_ids=entries.filter(e=>e.data.operation==='drilling').map(e=>e.op.id);
  combined.simulation_drill_breakthrough=entries.filter(e=>e.data.operation==='drilling'&&e.data.drill_breakthrough===true).map(e=>({id:e.op.id,allowance:e.data.drill_tip_compensation_mm+e.data.drill_extra_mm})).concat(entries.filter(e=>e.data.operation==="contour"&&e.data.contour_breakthrough_mm>0&&e.data.stock_allowance?.floor===-e.data.contour_breakthrough_mm).map(e=>({id:e.op.id,allowance:e.data.contour_breakthrough_mm}))).concat(entries.filter(e=>e.data.through_depth_mm>0).map(e=>({id:e.op.id,allowance:e.data.through_depth_mm})));
  combined.holding_tab_regions=entries.flatMap(e=>e.data.holding_tabs?[e.data.holding_tabs]:[]);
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
   if(targets.some(o=>o.kind==='turning'))return kind==='setup'?root.CPFTurningSimulation.openSetup():root.CPFStrategyLabUI.preview(id);
   if(targets.length===0)throw Error(kind==='setup'?'Im Setup sind noch keine Bearbeitungen.':'Bearbeitung nicht gefunden.');
   const {data,sections}=aggregate(targets);
   assembling=true;
   try{root.loadCore(data);}finally{assembling=false;}
   sequence=sections;displayedOperationIds=targets.map(o=>o.id);activeView=kind==='setup'?{kind:'setup'}:{kind:'single',id};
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

 async function exportSavedPaths(geometry){
  sync();const io=root.FertigungsstudioProjectToolpaths,p=studio.project(),records=[],missing=[];let turningCount=0;
  for(const op of p.operations){
   if(op.kind==='turning'){if(root.CPFStrategyLabUI?.isTurningCurrent(op))turningCount++;else missing.push({id:op.id,name:op.name,reason:'not-current'});continue;}
   if(!paths.has(op.id)||signatures.get(op.id)!==fingerprint(op)){missing.push({id:op.id,name:op.name,reason:paths.has(op.id)?'changed':'not-calculated'});continue;}
   try{const path=requirePath(op,false);validateSavedPath(path.work_coordinates?Object.fromEntries(Object.entries(path).filter(([k])=>k!=='work_coordinates')):path,op);const {work_coordinates,...portable}=path;records.push({operationId:op.id,signature:await io.signature(p,op),path:portable});}
   catch(error){throw Error(op.name+': '+error.message);}
  }
  const turning=root.CPFTurningSimulation?.active(),view=turning?(turning.opId==null?{kind:'setup'}:{kind:'single',id:turning.opId}):root.FertigungsstudioToolpath.get()?activeView:{kind:'none'};
  const data=await io.encode(records,view,geometry);exportReport={operations:p.operations.length,paths:records.length+turningCount,missing};return data?{...data,count:records.length}:null;
 }

 function validateSavedPath(path,op){root.CamPathData.validate(path);if(path.work_coordinates||path.moves.some(m=>m.sim_operation!==undefined||m.sim_tool_number!==undefined))throw Error('Ungültige gespeicherte Einzelbahn.');if(op.finishing?Number(path.finishing?.sourceId)!==Number(op.finishing.sourceId):path.operation!==op.kind&&!(op.kind==='facing'&&path.format==='fertigungsstudio-facing-v1'))throw Error('Werkzeugbahn gehört zu einer anderen Bearbeitung.');if(op.strategy&&path.strategy_lab?.id!==op.strategy.id)throw Error('Gespeicherte Bahn gehört zu einer anderen Strategie. / Saved path belongs to another strategy.');const p=studio.project(),cfg=op.finishing||op.adaptive||op.strategy?.params||op[op.kind],tool=p.tools.find(t=>t.id===Number(op.kind==='drilling'&&!op.strategy?(cfg?.tool??cfg?.toolId):cfg?.toolId));if(!tool||!Number.isFinite(Number(path.cutting_length))||!Number.isFinite(Number(tool.cutLength))||path.tool_number!==tool.id||Math.abs(path.tool_diameter-Number(tool.diameter))>1e-7||Math.abs(Number(path.cutting_length)-Number(tool.cutLength))>1e-7)throw Error('Gespeicherte Werkzeugbahn passt nicht zum Werkzeug.');if(!path.stock.min.every(v=>v===0)||!path.stock.max.every((v,i)=>Math.abs(v-[p.stock.x,p.stock.y,p.stock.z][i])<1e-7))throw Error('Gespeicherte Werkzeugbahn passt nicht zum Rohteil.');return path;}
 async function restoreSavedPaths(descriptor,geometry){sync();paths.clear();signatures.clear();activeView={kind:'none'};if(!descriptor)return {restored:0,skipped:0,view:{kind:'none'},warning:''};const io=root.FertigungsstudioProjectToolpaths,p=studio.project(),pending=[];let payload;try{payload=await io.decode(descriptor,geometry);for(const r of payload.records){const op=p.operations.find(o=>o.id===r.operationId);if(!op||r.signature!==await io.signature(p,op))continue;try{validateSavedPath(r.path,op);pending.push({op,path:root.FertigungsstudioFacingModel.attachWorkCoordinates(r.path,p)});}catch{}}
  const stamp=root.FertigungsstudioFinishingUI.stamp();for(const {op}of pending)if(op.adaptive){op.adaptive.stamp=stamp;if(op.adaptive.startStamp)op.adaptive.startStamp=stamp;if(op.adaptive.floorStamp!==undefined)op.adaptive.floorStamp=stamp;}for(const {op}of pending)if(op.finishing){op.finishing.sourceStamp=stamp;const snapshot=op.finishing.sourceSnapshot;if(snapshot?.stamp!==undefined)snapshot.stamp=stamp;if(snapshot?.startStamp)snapshot.startStamp=stamp;if(snapshot?.floorStamp!==undefined)snapshot.floorStamp=stamp;const source=p.operations.find(s=>s.id===Number(op.finishing.sourceId));op.finishing.sourceSignature=root.FertigungsstudioFinishingSources.signature(source);}
  for(const {op,path}of pending){paths.set(op.id,path);signatures.set(op.id,fingerprint(op));}for(const {op}of pending)if(op.finishing){try{requirePath(op,false);}catch{paths.delete(op.id);signatures.delete(op.id);}}
  return {restored:paths.size,skipped:payload.records.length-paths.size,view:payload.view,warning:paths.size<payload.records.length?'Nicht passende Werkzeugbahnen wurden verworfen. Bitte neu berechnen.':''};
 }catch(error){paths.clear();signatures.clear();return {restored:0,skipped:payload?.records?.length||0,view:{kind:'none'},warning:'Werkzeugbahnen nicht wiederhergestellt: '+error.message};}}
 function restoreSavedView(view){sync();if(!view||view.kind==='none')return false;if(view.kind==='single'&&studio.project().operations.some(o=>o.id===view.id&&o.kind==='turning'))return root.CPFStrategyLabUI.preview(view.id);if(view.kind==='setup'&&studio.project().operations.every(o=>o.kind==='turning')){try{return root.CPFTurningSimulation.openSetup();}catch{return false;}}if(view?.kind==='setup'){try{const ops=snapshot();if(!ops.length)return false;ops.forEach(op=>requirePath(op,false));return show('setup');}catch{return false;}}const id=view?.kind==='single'?view.id:studio.currentOperation()?.id;const op=studio.project().operations.find(o=>o.id===id);if(!op)return false;try{requirePath(op,false);return show('single',id);}catch{return false;}}
 function getPostSource(id){sync();const p=studio.project(),op=p.operations.find(o=>o.id===id);if(!op)throw Error('Zuerst eine Bearbeitung im Baum wählen und ihre Werkzeugbahn berechnen.');const cfg=root.CNCPathForgeMach4Strategies?.config(op);if(!cfg)throw Error('Die gewählte Strategie wird von diesem 3-Achs-Post noch nicht unterstützt.');const tool=p.tools.find(t=>t.id===cfg?.toolId);if(!tool)throw Error('Werkzeugbahn und gewähltes Werkzeug stimmen nicht überein.');const path=root.FertigungsstudioFacingModel.attachWorkCoordinates(requirePath(op),p);return {project:{name:p.name,stock:{...p.stock},origin:{...p.origin},wcs:p.wcs,...(p.machine?{machine:JSON.parse(JSON.stringify(p.machine))}:{})},operation:JSON.parse(JSON.stringify(op)),tool:JSON.parse(JSON.stringify(tool)),holder:studio.holderForTool?.(tool.id)||null,path,stamp:JSON.stringify([fingerprint(op),pathRevision,p.name,op.name])};}
 function getPostSetupSources(){sync();const p=studio.project();if(!p.operations.length)throw Error('Das Setup enthält keine ausgebbaren Bearbeitungen oder zu viele Bearbeitungen.');return p.operations.map(op=>{try{return getPostSource(op.id);}catch(error){error.operationName=op.name;throw error;}});}
 root.FertigungsstudioOperationSimulation={getPreviewSource(id){sync();const op=studio.project().operations.find(o=>o.id===Number(id));if(!op||op.kind==='turning')throw Error('Fräsquelle wählen.');const path=requirePath(op);return {path,tool:{...studio.project().tools.find(t=>t.id===path.tool_number),...(path.tool_geometry||{})},stamp:fingerprint(op)};},getPostSource,getPostSetupSources,revision:()=>pathRevision,hasUnsavedPaths:()=>pathRevision!==savedPathRevision,saveReport:()=>structuredClone(exportReport),markPathsSaved(revision=pathRevision){savedPathRevision=revision;},exportSavedPaths,restoreSavedPaths,restoreSavedView,resetProject(){pathRevision=savedPathRevision=0;activeView={kind:'none'};paths.clear();signatures.clear();root.FertigungsstudioToolpath?.clear();},isCurrent(id){sync();const op=studio.project().operations.find(o=>o.id===id);try{return !!op&&!!requirePath(op,false);}catch{return false;}},previewOperation(id){const ok=show('single',id);if(!ok){const message=get('studioInfo')?.textContent||'Werkzeugbahn zuerst berechnen.';root.FertigungsstudioToolpath?.clear();studio.leaveSimulation();studio.status(message);}return ok;},runCurrent:current,runSetup:()=>show('setup'),runOperation:id=>show('single',id),available:()=>{sync();return [...paths.keys()]},isSimulating:()=>showSelectedRegardlessOfVisibility,
 isPathVisible(){const ids=root.FertigungsstudioToolpath?.get()?displayedOperationIds:[];return ids.length?ids.some(id=>studio.project().operations.some(o=>o.id===id&&o.visible)):studio.currentOperation()?.visible!==false;},
 isMoveVisible(move){const id=move?.sim_operation??displayedOperationIds[0];return id==null||studio.project().operations.some(o=>o.id===id&&o.visible);}
 };
})(globalThis);
