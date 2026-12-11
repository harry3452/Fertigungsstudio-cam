/* Strategy identities and geometry checks for experimental 3-axis NC export. */
(function(root){'use strict';
const error=()=>{throw Error('Strategie und berechnete Bahn passen nicht zusammen. Bitte die Bearbeitung neu berechnen.');},close=(a,b)=>typeof a==='number'&&Number.isFinite(a)&&typeof b==='number'&&Number.isFinite(b)&&Math.abs(a-b)<1e-5;
function config(op){if(op?.strategy)return null;if(op?.finishing){const c=op.finishing;return {...c,type:'finishing',cuttingFeed:c.feed,plungeFeed:c.plunge,spindle:c.spindle||c.sourceSnapshot?.spindle,allowPostSpindle:true};}if(op?.adaptive){const c=op.adaptive;return {...c,type:c.method==='trochoidal'?'trochoidal':'roughing',cuttingFeed:c.feed,plungeFeed:c.plunge,allowPostSpindle:true};}if(op?.kind==='drilling'){const c=op.drilling;return c?{...c,type:'drilling',toolId:Number(c.tool),cuttingFeed:Number(c.feed),plungeFeed:Number(c.feed),allowPostSpindle:true}:null;}const c=op?.[op?.kind];return c&&['facing','contour','pocket'].includes(op.kind)?{...c,type:op.kind,allowPostSpindle:op.kind==='pocket'}:null;}
function geometry(c){const s=c.modelSelection;if(c.source==='model'){if(!s?.outer?.points)error();return {outer:s.outer.points,islands:(s.islands||[]).map(r=>r.points)};}const x=Number(c.startX),y=Number(c.startY),w=Number(c.sizeX),h=Number(c.sizeY);if(![x,y,w,h].every(Number.isFinite)||w<=0||h<=0)error();return {outer:[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],islands:[]};}
function dependency(name){if(!root[name])throw Error('Geometrieprüfung für diese Strategie ist nicht verfügbar.');return root[name];}
function sections(path,meta){let end=0;if(!Array.isArray(meta?.sections)||!meta.sections.length)error();for(const s of meta.sections){if(!['floor','walls'].includes(s.kind)||!Number.isInteger(s.start)||!Number.isInteger(s.end)||s.start!==end||s.end<=s.start||s.end>path.moves.length||!Number.isFinite(s.bottomZ))error();for(let i=s.start;i<s.end;i++)if(path.moves[i].to[2]<s.bottomZ-1e-5)error();end=s.end;}if(end!==path.moves.length)error();}
function verify(input){const {operation:op,path:d,tool,project:p}=input,c=config(op);if(!c)throw Error('Die gewählte Strategie wird von diesem 3-Achs-Post noch nicht unterstützt.');
 const extended=['roughing','trochoidal','finishing','pocket'].includes(c.type);
 if(d.adaptive_preview!==undefined&&d.adaptive_preview!==false)throw Error('Diese Bahn ist nur für Vorschau vorgesehen und wird nicht als NC ausgegeben.');
 if(d.preview_only!==undefined&&d.preview_only!==false&&!(extended&&d.preview_only===true))throw Error('Diese Bahn ist nur für Vorschau vorgesehen und wird nicht als NC ausgegeben.');
 if(c.type==='roughing'||c.type==='trochoidal'){
  const tro=c.type==='trochoidal',meta=tro?d.adaptive:d.roughing;
  if(d.operation!=='pocket'||d.geometry_source!==(tro?'adaptive-open-stock-trochoidal':'parallel-open-stock')||!meta||!Array.isArray(c.islands)||!close(meta.targetZ,c.targetZ)||!close(meta.radialAllowance,c.sideAllowance||0)||!close(meta.floorAllowance,c.floorAllowance||0)||!close(d.bottom_z,c.targetZ+(c.floorAllowance||0)))error();
  dependency(tro?'FertigungsstudioAdaptive':'FertigungsstudioParallelRoughing').verify(d,{diameter:Number(tool.diameter),orbitRadius:c.orbitRadius,arcTolerance:c.arcTolerance,rotation:c.rotation,sideAllowance:c.sideAllowance||0,floorAllowance:c.floorAllowance||0,targetZ:c.targetZ,engagement:c.engagement,islands:c.islands.map(r=>r.points)});
 }else if(c.type==='finishing'){
  const meta=d.finishing,s=c.sourceSnapshot;
  if(!s||!meta||meta.sourceId!==c.sourceId||!close(meta.sourceTargetZ,s.targetZ)||!close(meta.sourceRadialAllowance,s.sideAllowance||0)||!close(meta.sourceFloorAllowance,s.floorAllowance||0))error();sections(d,meta);if(c.finishWalls||c.sourceKind==='contour'){if(meta.wallPolicy!=='full-depth-radial-v1')throw Error('Schlichtbahn verwendet alte Wandzustellungen. Schlichtbearbeitung neu berechnen.');if(meta.wallPasses!==(c.wallPasses??1)||meta.springPass!==(c.springPass===true))error();}
  if(c.sourceKind==='adaptive'){
   if(d.operation!=='pocket'||d.geometry_source!=='finish-open-stock'||!Array.isArray(c.detectedGeometry?.islands))error();if(meta.connectionPolicy!=='clearance-direct-v2')throw Error('Schlichtbahn verwendet alte Verbindungsfahrten. Schlichtbearbeitung neu berechnen.');
   dependency('FertigungsstudioFinishing').verify(d,{...c,source:s,diameter:Number(tool.diameter),islands:c.detectedGeometry.islands});
  }else{
   if(!['facing','contour','pocket'].includes(c.sourceKind)||d.geometry_source!=='finish-standard-source'||meta.sourceKind!==c.sourceKind)error();
   const bottom=c.sourceKind==='contour'||c.finishFloor?c.targetZ+(c.floorRemaining||0):s.targetZ+(s.floorAllowance||0);
   if(!close(d.bottom_z,bottom)||!close(meta.finalFloorAllowance,bottom-s.targetZ)||!close(meta.finalRadialAllowance,c.finishWalls?c.radialRemaining||0:s.sideAllowance||0))error();
   if(c.sourceKind==='pocket'){const g=geometry(s);dependency('CamPolygonPocket').verify({...d,tool_diameter:Number(tool.diameter)+2*meta.finalRadialAllowance},g.outer,g.islands);}
   if(c.sourceKind==='facing'&&d.format!=='fertigungsstudio-facing-v1'||c.sourceKind==='contour'&&d.operation!=='contour')error();
  }
 }else if(c.type==='pocket'){
  if(d.operation!=='pocket'||d.finishing||d.roughing||d.adaptive||!['expanding-geodesic-pocket','contour-parallel-convex-pocket','stl-pocket-with-islands','stl-freeform-outline','stl-rectangular-inner-edge','manual-positioned-rectangle'].includes(d.geometry_source))error();
  const g=geometry(c);if(d.pocket_fronts)(root.CPFPocketFronts||(typeof require==='function'?require('./pocket-fronts.js'):dependency('CPFPocketFronts'))).verify(d,{points:g.outer,islands:g.islands,diameter:Number(tool.diameter)+2*(Number(c.sideAllowance)||0),cutterDiameter:Number(tool.diameter),stepover:Number(c.stepover)});(root.CamPocketEntry||(typeof require==='function'?require('./pocket-entry.js'):dependency('CamPocketEntry'))).verify(d,{type:c.entry||'plunge',angle:Number(c.entryAngle??2),radius:Number(c.helixRadius??2)});dependency('CamPolygonPocket').verify({...d,tool_diameter:Number(tool.diameter)+2*(Number(c.sideAllowance)||0)},g.outer,g.islands);(root.CPFPocketStayDown||(typeof require==='function'?require('./pocket-stay-down.js'):dependency('CPFPocketStayDown'))).verify(d,{enabled:c.keepToolDown===true,diameter:Number(tool.diameter)+2*(Number(c.sideAllowance)||0),cutterDiameter:Number(tool.diameter),engagement:Number(c.stepover),points:g.outer,islands:g.islands});
 }else if(c.type==='drilling'){
  if(d.operation!=='drilling'||d.geometry_source!=='selected-model-holes'||d.preview_only===true||d.finishing||d.adaptive||d.roughing||!close(d.bottom_z,p.stock.z-Number(c.depth))||d.drill_mode!==c.mode||!Number.isInteger(d.drill_count)||d.drill_count<1||!Array.isArray(c.holes)||d.drill_count!==c.holes.length||c.mode==='peck'&&!close(d.drill_step_mm,Number(c.step)))error();
 }else{
  if(d.finishing||d.roughing||d.adaptive||(d.operation!==c.type&&!(c.type==='facing'&&d.format==='fertigungsstudio-facing-v1'&&d.operation===undefined)))error();
 }
 const chainRef=c.type==='contour'?c.modelSelection:c.type==='finishing'&&c.sourceKind==='contour'?c.sourceSnapshot?.modelSelection:null;if(chainRef?.chain){dependency('CPFContourChain').verifyReference(chainRef);if(!root.FertigungsstudioSTLPicker?.resolveLoop(chainRef))throw Error('Kantenkette erneut am Modell prüfen / Recheck edge chain against the model');}
 if(c.type==='contour'){const entry=root.CPFContourEntry||(typeof require==='function'?require('./contour-entry.js'):null),tabs=root.CPFHoldingTabs||(typeof require==='function'?require('./holding-tabs.js'):null);if(!entry||!tabs)throw Error('Contour-entry verification missing');entry.verify(d,c,tabs.context(p,c,tool));}
 if(c.type==='contour'||c.type==='finishing'&&c.sourceKind==='contour'){const tabs=root.CPFHoldingTabs||(typeof require==='function'?require('./holding-tabs.js'):null);if(!tabs)throw Error('Holding-tab verification missing');const source=c.type==='contour'?c:{...c.sourceSnapshot,sideAllowance:c.radialRemaining||0};tabs.verify(d,source.holdingTabs,tabs.context(p,source,tool));}else if(d.holding_tabs)error();
 return c;
}
const api={config,verify};root.CNCPathForgeMach4Strategies=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(globalThis);
