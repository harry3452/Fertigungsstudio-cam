/* Separate conventional finishing derived from an explicit roughing source. */
(function(root){'use strict';
// Keep links between cutting contours above the stock, in both simulation and NC.
function clearanceLinks(path,plunge){
 // Keep actual cutting runs. Rebuild every non-cutting connection directly
 // between contour endpoints; discard inherited outside-stock anchor returns.
 const safe=path.clearance_z,runs=[];let original=path.start,run=null;
 for(const move of path.moves){
  const cutting=move.motion==='feed'&&['cut','boundary'].includes(move.roughing_kind);
  if(cutting){if(!run){run={start:original.slice(),moves:[]};runs.push(run);}run.moves.push(move);}else run=null;
  original=move.to;
 }
 if(!runs.length)throw Error('Keine Schlichtkontur zum Verbinden vorhanden.');
 const start=[runs[0].start[0],runs[0].start[1],safe],moves=[];let previous=start.slice();
 function add(move){if(move.motion==='rapid'&&move.to.every((v,i)=>Math.abs(v-previous[i])<1e-8))return;moves.push({...move,to:move.to.slice()});previous=move.to.slice();}
 for(const r of runs){
  add({motion:'rapid',to:[previous[0],previous[1],safe],finishing_connection:'retract'});
  add({motion:'rapid',to:[r.start[0],r.start[1],safe],finishing_connection:'transfer'});
  add({motion:'feed',to:r.start,feed:plunge,roughing_kind:'entry',finishing_connection:'entry'});
  for(const move of r.moves)add(move);
 }
 add({motion:'rapid',to:[previous[0],previous[1],safe],finishing_connection:'retract'});
 return {...path,start,moves,finishing_clearance_links:runs.length};
}
function plan(o,progress=()=>{}){
 const normal=root.FertigungsstudioParallelRoughing,g=root.CamPolygonPocket;if(!normal||!g)throw Error('Schlichtgeometrie fehlt.');
 const value=(n,label,min=0,max=100000)=>{if(!Number.isFinite(n)||n<min||n>max)throw Error(label+': ungültiger Wert.');return n;};
 const walls=o.finishWalls===true,floorCut=o.finishFloor===true;
 const source=o.source||{},sourceTarget=value(source.targetZ,'Quellzielhöhe'),sourceSide=value(source.sideAllowance??0,'Quellaufmaß seitlich'),sourceFloor=value(source.floorAllowance??0,'Quellaufmaß Boden'),target=value(o.targetZ,'Zielhöhe',sourceTarget,sourceTarget+sourceFloor),radial=walls?value(o.radialRemaining??0,'Restaufmaß seitlich',0,sourceSide):sourceSide,floor=floorCut?value(o.floorRemaining??0,'Restaufmaß Boden',0,sourceFloor):sourceFloor,roughBottom=sourceTarget+sourceFloor,finalBottom=floorCut?target+floor:roughBottom;
 if(roughBottom>=o.stock?.[2])throw Error('Schruppquelle hat keine gültige Bearbeitungstiefe.');if(!Number.isInteger(o.sourceId)||o.sourceId<1)throw Error('Schruppquelle fehlt.');if(!walls&&!floorCut)throw Error('Boden oder Wände zum Schlichten auswählen.');if(finalBottom>roughBottom+1e-7)throw Error('Zielhöhe und Restaufmaß liegen über dem geschruppten Boden.');if(walls&&!(o.islands||[]).length)throw Error('Keine Aufbauten zum Wandschlichten vorhanden.');
 const common={stockShape:o.stockShape,stock:o.stock,diameter:o.diameter,cuttingLength:o.cuttingLength,toolNumber:o.toolNumber,stepdown:o.stepdown,engagement:floorCut?o.engagement:Number(o.diameter)*.2,allowanceLimit:sourceSide,clearance:o.clearance,feed:o.feed,plunge:o.plunge,islands:o.islands,recognition:o.recognition,floorAllowance:0},parts=[];
 if(floorCut){progress({finishing:true,phase:'floor'});parts.push({kind:'floor',path:normal.plan({...common,floorFinish:true,startZ:roughBottom,targetZ:finalBottom,sideAllowance:walls?radial:sourceSide,finishBoundary:false},p=>progress({...p,finishing:true,phase:'floor'}))});}
 const wallPasses=walls?(o.wallPasses??1):0;if(walls&&(!Number.isInteger(wallPasses)||wallPasses<1||wallPasses>100))throw Error('Anzahl der Schlichtgänge muss zwischen 1 und 100 liegen.');
 if(walls)for(let pass=1;pass<=wallPasses+(o.springPass===true?1:0);pass++){
  const spring=pass>wallPasses,remaining=spring||pass===wallPasses?radial:sourceSide-(sourceSide-radial)*pass/wallPasses;
  progress({finishing:true,phase:'walls',pass,spring});parts.push({kind:'walls',radialRemaining:remaining,spring,path:normal.plan({...common,targetZ:floorCut?finalBottom:Math.max(finalBottom,roughBottom),stepdown:o.stock[2],sideAllowance:remaining,cutMode:'walls',finishBoundary:true},p=>progress({...p,finishing:true,phase:'walls'}))});
 }
 const linkedParts=parts.map(part=>({...part,path:clearanceLinks(part.path,o.plunge)}));
 const first=linkedParts[0].path,moves=[],sections=[];let previous=first.start;
 for(const part of linkedParts){const p=part.path,start=moves.length;if(p.start.some((v,i)=>Math.abs(v-previous[i])>1e-8)){if(previous[2]!==first.clearance_z||p.start[2]!==first.clearance_z)throw Error('Unsichere Schlichtverbindung.');moves.push({motion:'rapid',to:p.start.slice(),finishing_kind:'connection'});}for(const m of p.moves)moves.push({...m,to:m.to.slice(),finishing_kind:part.kind});previous=p.moves.at(-1).to;sections.push({kind:part.kind,start,end:moves.length,depthLayers:p.roughing.passes,bottomZ:p.bottom_z,...(part.kind==='walls'?{radialRemaining:part.radialRemaining,spring:part.spring}: {})});if(moves.length>95000)throw Error('Zu viele Schlichtbewegungen. Zustellung oder Werkzeug prüfen.');}
 const path={...first,moves,geometry_source:'finish-open-stock',preview_only:true,bottom_z:Math.min(...sections.map(s=>s.bottomZ)),finishing:{connectionPolicy:'clearance-direct-v2',wallPolicy:'full-depth-radial-v1',wallPasses,springPass:walls&&o.springPass===true,sourceId:o.sourceId,sourceTargetZ:sourceTarget,sourceRadialAllowance:sourceSide,sourceFloorAllowance:sourceFloor,targetZ:target,finalRadialAllowance:walls?radial:sourceSide,finalFloorAllowance:floorCut?target-sourceTarget+floor:sourceFloor,finishWalls:walls,finishFloor:floorCut,sections,envelope:first.roughing.envelope}};delete path.roughing;verify(path,o);return path;
}
function verify(path,o){const meta=path.finishing;if(!meta||meta.connectionPolicy!=='clearance-direct-v2'||meta.sourceId!==o.sourceId||path.tool_diameter!==o.diameter||path.moves.length>95000)throw Error('Ungültige Schlichtbahn.');const side=o.finishWalls?o.radialRemaining??0:o.source.sideAllowance??0;root.CamPolygonPocket.verify({...path,tool_diameter:path.tool_diameter+2*side},meta.envelope,o.islands||[]);const limit=o.finishFloor?o.targetZ+(o.floorRemaining??0):o.source.targetZ+(o.source.floorAllowance??0);for(const move of path.moves)if(move.to[2]<limit-1e-6)throw Error('Schlichtbahn unterschreitet die Zielhöhe.');return true;}
const api={plan,verify};root.FertigungsstudioFinishing=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(globalThis);
