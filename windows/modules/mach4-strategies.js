/* Strategy identities and geometry checks for experimental 3-axis NC export. */
(function(root){'use strict';
const error=()=>{throw Error('Strategie und berechnete Bahn passen nicht zusammen. Bitte die Bearbeitung neu berechnen.');},close=(a,b)=>typeof a==='number'&&Number.isFinite(a)&&typeof b==='number'&&Number.isFinite(b)&&Math.abs(a-b)<1e-5;
function config(op){if(op?.strategy){
 const {id,params:q,version}=op.strategy;
 if(version!==1||!q||!['chamfer','3d-waterline'].includes(id))return null;
 return {type:id,toolId:q.toolId,cuttingFeed:q.feed,plungeFeed:q.plunge,allowPostSpindle:true};
}if(op?.finishing){const c=op.finishing;return {...c,type:'finishing',cuttingFeed:c.feed,plungeFeed:c.plunge,spindle:c.spindle||c.sourceSnapshot?.spindle,allowPostSpindle:true};}if(op?.adaptive){const c=op.adaptive;return {...c,type:c.method==='trochoidal'?'trochoidal':'roughing',cuttingFeed:c.feed,plungeFeed:c.plunge,allowPostSpindle:true};}if(op?.kind==='drilling'){const c=op.drilling;return c?{...c,type:'drilling',toolId:Number(c.tool),cuttingFeed:Number(c.feed),plungeFeed:Number(c.feed),allowPostSpindle:true}:null;}const c=op?.[op?.kind];return c&&['facing','contour','pocket'].includes(op.kind)?{...c,type:op.kind,allowPostSpindle:op.kind==='pocket'}:null;}
function geometry(c){const s=c.modelSelection;if(c.source==='model'){if(!s?.outer?.points)error();return {outer:c.modelEnvelope?.points||s.outer.points,islands:c.modelEnvelope?.islands||(s.islands||[]).map(r=>r.points)};}const x=Number(c.startX),y=Number(c.startY),w=Number(c.sizeX),h=Number(c.sizeY);if(![x,y,w,h].every(Number.isFinite)||w<=0||h<=0)error();return {outer:[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],islands:[]};}
function dependency(name){if(!root[name])throw Error('Geometrieprüfung für diese Strategie ist nicht verfügbar.');return root[name];}
function sections(path,meta){let end=0;if(!Array.isArray(meta?.sections)||!meta.sections.length)error();for(const s of meta.sections){if(!['floor','walls'].includes(s.kind)||!Number.isInteger(s.start)||!Number.isInteger(s.end)||s.start!==end||s.end<=s.start||s.end>path.moves.length||!Number.isFinite(s.bottomZ))error();for(let i=s.start;i<s.end;i++)if(path.moves[i].to[2]<s.bottomZ-1e-5)error();end=s.end;}if(end!==path.moves.length)error();}
// Rebuild the two supported local strategies against the current model.
// The display mesh, cached tool parameters and preview flag alone are not proof.
function verifyLocal({operation:op,path:d,project:p,tool},c){
 const lab=root.CPFStrategyLab||(typeof require==='function'?require('./strategy-lab-core.js'):null);
 const surface=root.CPFSurface3D||(typeof require==='function'?require('./surface3d-strategies.js'):null);
 const picker=root.FertigungsstudioSTLPicker,water=c.type==='3d-waterline';
 if(!lab||!water&&c.type!=='chamfer'||d.preview_only!==true||d.geometry_source!=='local-strategy-workbench'||
    d.strategy_lab?.id!==c.type||d.strategy_lab.version!==lab.VERSION||d.operation!==op.kind||
    d.roughing||d.finishing||d.adaptive||d.holding_tabs||d.through_depth_mm!=null||d.bottom_z<0)error();
 const spec=lab.validateTool(tool,c.type);
 if(spec.kind!==op.kind||tool.id!==c.toolId)error();
 const o={...op.strategy.params,id:c.type,tool:{...tool},stock:[p.stock.x,p.stock.y,p.stock.z]};
 const ref=o.contourRef;
 if(water){
  if(!surface||!picker?.planningTriangles)throw Error('3D-Modell laden / Load 3D model');
  o.stockShape=p.stock.shape;
  o.triangles=picker.planningTriangles();
  if(!o.triangles?.length)error();
  delete o.rollRim;delete o.bounds;
  if(tool.type==='Kegelfräser'){
   if(!close(o.toolTipDiameter,tool.tipDiameter)||!close(o.toolConeAngle,tool.coneAngle))error();
  }
  if(o.rollEdge){
   if(!ref||!o.rollWire||!d.strategy_lab.roundEdge)error();
   const loops=picker.loops(),groups=surface.fillets(picker.contourEdgeSource({surfaces:true}),loops);
   const roll=groups.find(g=>g.loop.cadWireId===o.rollWire&&g.loop.id===ref.id);
   if(!roll||!close(roll.R,o.rollRadius)||!close(roll.loop.z,ref.z)||roll.loop.side!=='outside'||
      roll.loop.points.length!==ref.points?.length||!roll.loop.points.every((pt,i)=>pt.slice(0,2).every((v,k)=>close(v,ref.points[i][k]))))error();
   o.rollRim=roll.rim;o.contour=roll.loop.points;
  }else if(d.strategy_lab.roundEdge)error();
  if(o.contour?.length){
   const xs=o.contour.map(pt=>pt[0]),ys=o.contour.map(pt=>pt[1]);
   o.bounds=[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)];
  }
  for(const island of o.islandRefs||[])if(island&&!picker.resolveLoop(island))error();
 }else{
  if(!o.precision||!(tool.coneAngle>0&&tool.coneAngle<180))error();
  if(o.reverseEdge)o.contour=o.contour.slice().reverse();
 }
 if(ref&&!(water&&o.rollEdge)&&!picker?.resolveLoop(ref))error();
 const rebuilt=water?surface.plan(o):lab.plan(o);
 const samePoint=(a,b)=>a?.length===3&&a.every((v,i)=>close(v,b?.[i]));
 if(!samePoint(rebuilt.start,d.start)||!close(rebuilt.clearance_z,d.clearance_z)||!close(rebuilt.bottom_z,d.bottom_z)||
    rebuilt.moves.length!==d.moves.length||!rebuilt.moves.length||
    !Object.keys(rebuilt.tool_geometry).every(k=>rebuilt.tool_geometry[k]===d.tool_geometry?.[k]))error();
 for(const [i,m] of rebuilt.moves.entries()){
  const move=d.moves[i];
  if(move.motion!==m.motion||!samePoint(m.to,move.to)||move.feed!==m.feed||move.event!=null||
     (move.feed!=null&&(!Number.isFinite(move.feed)||move.feed<=0||move.feed>Math.max(c.cuttingFeed,c.plungeFeed))))error();
 }
 return c;
}
function verify(input){const {operation:op,path:d,tool,project:p}=input,c=config(op);if(!c)throw Error('Die gewählte Strategie wird von diesem 3-Achs-Post noch nicht unterstützt.');
 const extended=['roughing','trochoidal','finishing','pocket'].includes(c.type);
 if(d.adaptive_preview!==undefined&&d.adaptive_preview!==false)throw Error('Diese Bahn ist nur für Vorschau vorgesehen und wird nicht als NC ausgegeben.');
 if(op.strategy)return verifyLocal(input,c);
 if(d.strategy_lab)error();
 if(d.preview_only!==undefined&&d.preview_only!==false&&!(extended&&d.preview_only===true))throw Error('Diese Bahn ist nur für Vorschau vorgesehen und wird nicht als NC ausgegeben.');
 if(c.type==='roughing'||c.type==='trochoidal'){
  const tro=c.type==='trochoidal',meta=tro?d.adaptive:d.roughing;
  if(d.operation!=='pocket'||d.geometry_source!==(tro?'adaptive-open-stock-trochoidal':'parallel-open-stock')||!meta||!close(meta.cutTop??p.stock.z,c.startZ??p.stock.z)||!Array.isArray(c.islands)||!close(meta.targetZ,c.targetZ)||!close(meta.radialAllowance,c.sideAllowance||0)||!close(meta.floorAllowance,c.floorAllowance||0)||!close(d.bottom_z,c.targetZ+(c.floorAllowance||0)))error();
  dependency(tro?'FertigungsstudioAdaptive':'FertigungsstudioParallelRoughing').verify(d,{diameter:Number(tool.diameter),orbitRadius:c.orbitRadius,arcTolerance:c.arcTolerance,rotation:c.rotation,sideAllowance:c.sideAllowance||0,floorAllowance:c.floorAllowance||0,targetZ:c.targetZ,engagement:c.engagement,islands:c.islands.map(r=>r.points)});
 }else if(c.type==='finishing'){
  const meta=d.finishing,s=c.sourceSnapshot;
  if(!s||!meta||meta.sourceId!==c.sourceId||!close(meta.sourceTargetZ,s.targetZ)||!close(meta.sourceRadialAllowance,s.sideAllowance||0)||!close(meta.sourceFloorAllowance,s.floorAllowance||0))error();sections(d,meta);if(c.finishWalls||c.sourceKind==='contour'){if(meta.wallPolicy!=='full-depth-radial-v1')throw Error('Schlichtbahn verwendet alte Wandzustellungen. Schlichtbearbeitung neu berechnen.');if(meta.wallPasses!==(c.wallPasses??1)||meta.springPass!==(c.springPass===true))error();}
  if(c.sourceKind==='adaptive'){
   if(d.operation!=='pocket'||d.geometry_source!=='finish-open-stock'||!Array.isArray(c.detectedGeometry?.islands))error();if(meta.connectionPolicy!=='clearance-direct-v2')throw Error('Schlichtbahn verwendet alte Verbindungsfahrten. Schlichtbearbeitung neu berechnen.');
   dependency('FertigungsstudioFinishing').verify(d,{...c,source:s,diameter:Number(tool.diameter),islands:c.detectedGeometry.islands});
  }else{
   if(!['facing','contour','pocket'].includes(c.sourceKind)||d.geometry_source!=='finish-standard-source'||meta.sourceKind!==c.sourceKind)error();
   if(d.bottom_z<0&&(!['contour','pocket'].includes(c.sourceKind)||!c.finishWalls||c.finishFloor||!close(d.bottom_z,s.targetZ)||!close(-d.bottom_z,d.contour_breakthrough_mm)||s.startZ-d.bottom_z>tool.cutLength))error();
   const bottom=c.sourceKind==='contour'||c.finishFloor?c.targetZ+(c.floorRemaining||0):s.targetZ+(s.floorAllowance||0);
   if(!close(d.bottom_z,bottom)||!close(meta.finalFloorAllowance,bottom-s.targetZ)||!close(meta.finalRadialAllowance,c.finishWalls?c.radialRemaining||0:s.sideAllowance||0))error();
   if(c.sourceKind==='pocket'){if(s.source==='model'&&!s.modelEnvelope)throw Error('Modell-Schruppquelle neu berechnen / Recalculate model roughing source');if(s.modelEnvelope){const triangles=root.FertigungsstudioSTLPicker?.planningTriangles?.();if(!triangles?.length)throw Error('Modell für Fasenprüfung laden / Load model for chamfer verification');dependency('CPFPocketModelEnvelope').verify({pocket_model_envelope:s.modelEnvelope,bottom_z:Math.max(0,d.bottom_z)},{points:s.modelSelection.outer.points,islands:(s.modelSelection.islands||[]).map(r=>r.points),triangles});}const g=geometry(s);dependency('CamPolygonPocket').verify({...d,tool_diameter:Number(tool.diameter)+2*meta.finalRadialAllowance},g.outer,g.islands);}
   if(c.sourceKind==='facing'&&d.format!=='fertigungsstudio-facing-v1'||c.sourceKind==='contour'&&d.operation!=='contour')error();
  }
 }else if(c.type==='pocket'){
  if(d.bottom_z<0||d.through_depth_mm!==undefined){
   const start=Number(c.startZ),depth=Number(c.depth),floor=Number(c.floorAllowance||0);
   if(!(d.bottom_z<0&&start>0&&start<=p.stock.z&&depth>0&&
    (floor===0||floor<0&&close(start,depth))&&close(d.pocket_start_z,start)&&
    close(start-depth+floor,d.bottom_z)&&close(d.through_depth_mm,-d.bottom_z)&&
    (c.measuredFloorZ==null||Number(c.measuredFloorZ)===0)&&depth-floor<=tool.cutLength))error();
  }
  if(c.method==='parallel-long'&&!d.pocket_parallel||c.method==='trochoidal'&&!d.pocket_trochoidal)error();
  if(d.operation!=='pocket'||d.finishing||d.roughing||d.adaptive&&!d.pocket_trochoidal||!['parallel-long-edge-pocket','pocket-trochoidal','expanding-geodesic-pocket','contour-parallel-convex-pocket','stl-pocket-with-islands','stl-freeform-outline','stl-rectangular-inner-edge','manual-positioned-rectangle'].includes(d.geometry_source))error();
  if(c.source==='model'&&!d.pocket_model_envelope)throw Error('Modelltasche mit Fasenprüfung neu berechnen / Recalculate model pocket with chamfer protection');const reference=c.source==='model'?{points:c.modelSelection.outer.points,islands:(c.modelSelection.islands||[]).map(r=>r.points)}:null;const g=geometry(c);if(d.pocket_model_envelope){const api=dependency('CPFPocketModelEnvelope'),triangles=root.FertigungsstudioSTLPicker?.planningTriangles?.();if(!triangles?.length)throw Error('Modell für Fasenprüfung laden / Load model for chamfer verification');api.verify(d,{...reference,triangles});}if(d.pocket_fronts||d.pocket_trochoidal||d.pocket_parallel)(root.CPFPocketFronts||(typeof require==='function'?require('./pocket-fronts.js'):dependency('CPFPocketFronts'))).verify(d,{points:d.pocket_model_envelope?reference.points:g.outer,islands:d.pocket_model_envelope?reference.islands:g.islands,diameter:Number(tool.diameter)+2*(Number(c.sideAllowance)||0),cutterDiameter:Number(tool.diameter),stepover:Number(c.stepover),method:c.method,orbitRadius:c.method==='trochoidal'?Number(c.orbitRadius):undefined,arcTolerance:c.method==='trochoidal'?Number(c.arcTolerance):undefined,rotation:c.rotation});(root.CamPocketEntry||(typeof require==='function'?require('./pocket-entry.js'):dependency('CamPocketEntry'))).verify(d,{type:c.entry||'plunge',angle:Number(c.entryAngle??2),radius:Number(c.helixRadius??2)});dependency('CamPolygonPocket').verify({...d,tool_diameter:Number(tool.diameter)+2*(Number(c.sideAllowance)||0)},g.outer,g.islands);(root.CPFPocketStayDown||(typeof require==='function'?require('./pocket-stay-down.js'):dependency('CPFPocketStayDown'))).verify(d,{enabled:!d.pocket_trochoidal&&!d.pocket_parallel&&c.keepToolDown===true,diameter:Number(tool.diameter)+2*(Number(c.sideAllowance)||0),cutterDiameter:Number(tool.diameter),engagement:Number(c.stepover),points:g.outer,islands:g.islands});
 }else if(c.type==='drilling'){
  if(d.operation!=='drilling'||d.geometry_source!=='selected-model-holes'||d.preview_only===true||d.finishing||d.adaptive||d.roughing||!c.through&&(c.heightReference||'stock')==='stock'&&!close(d.bottom_z,p.stock.z-Number(c.depth))||d.drill_mode!==c.mode||!Number.isInteger(d.drill_count)||d.drill_count<1||!Array.isArray(c.holes)||d.drill_count!==c.holes.length||c.mode!=='simple'&&!close(d.drill_step_mm,Number(c.step)))error();
  if(d.bottom_z<0||c.heightReference==='model'||c.mode==='chipbreak'||c.through===true){const picker=root.FertigungsstudioSTLPicker,engine=root.CamDrillingModel||(typeof require==='function'?require('./drilling-model.js'):null),holes=c.holes.map(h=>h.center?h:engine.fromLoop(picker?.resolveLoop(h.ref),p.stock.z)),expected=engine.calculate({holes,stock:[p.stock.x,p.stock.y,p.stock.z],tool,depth:Number(c.depth),step:Number(c.step),feed:Number(c.feed),clearance:Number(c.clearance),mode:c.mode,heightReference:c.heightReference||'stock',retract:Number(c.retract??0.5),through:c.through===true,extra:Number(c.extra??0.2)});if(d.drill_height_reference!==(c.heightReference||'stock')||!close(d.bottom_z,expected.bottom_z)||d.moves.length!==expected.moves.length||d.moves.some((m,i)=>m.motion!==expected.moves[i].motion||m.to.some((v,k)=>!close(v,expected.moves[i].to[k]))))error();}
 }else{
  if(d.finishing||d.roughing||d.adaptive||(d.operation!==c.type&&!(c.type==='facing'&&d.format==='fertigungsstudio-facing-v1'&&d.operation===undefined)))error();
 }
 const chainRef=c.type==='contour'?c.modelSelection:c.type==='pocket'?c.modelSelection?.outer:c.type==='finishing'&&c.sourceKind==='contour'?c.sourceSnapshot?.modelSelection:c.type==='finishing'&&c.sourceKind==='pocket'?c.sourceSnapshot?.modelSelection?.outer:null;if(chainRef?.chain){dependency('CPFContourChain').verifyReference(chainRef);dependency('CPFContourChain').assertHeight(chainRef,c.type==='finishing'?c.sourceSnapshot?.startZ:c.startZ);if(!root.FertigungsstudioSTLPicker?.resolveLoop(chainRef))throw Error('Kantenkette erneut am Modell prüfen / Recheck edge chain against the model');}
 if(c.type==='contour'){
  const extra=-Number(c.floorAllowance||0);
  if(extra>0||d.contour_breakthrough_mm!==undefined||d.bottom_z<d.stock.min[2]-1e-7){
   if(!(extra>0)||d.contour_breakthrough_mm!==extra||d.stock_allowance?.floor!==-extra||
    Math.abs(d.bottom_z+extra)>1e-7||!close(Number(c.startZ??p.stock.z)-Number(c.depth),0)||
    !(Number(c.depth)+extra<=tool.cutLength))error();
  }
  const entry=root.CPFContourEntry||(typeof require==='function'?require('./contour-entry.js'):null),tabs=root.CPFHoldingTabs||(typeof require==='function'?require('./holding-tabs.js'):null);if(!entry||!tabs)throw Error('Contour-entry verification missing');entry.verify(d,c,tabs.context(p,c,tool));}
 if(c.type==='contour'||c.type==='finishing'&&c.sourceKind==='contour'){const tabs=root.CPFHoldingTabs||(typeof require==='function'?require('./holding-tabs.js'):null);if(!tabs)throw Error('Holding-tab verification missing');const source=c.type==='contour'?c:{...c.sourceSnapshot,sideAllowance:c.radialRemaining||0};tabs.verify(d,source.holdingTabs,tabs.context(p,source,tool));}else if(d.holding_tabs)error();
 return c;
}
const api={config,verify};root.CNCPathForgeMach4Strategies=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(globalThis);
