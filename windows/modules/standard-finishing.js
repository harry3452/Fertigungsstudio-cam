/* Strategy-aware finishing sources and conventional finishing for standard 2D strategies. */
(function(root){'use strict';
const copy=x=>JSON.parse(JSON.stringify(x));
function params(source){return source?.adaptive||source?.[source?.kind]||null;}
function supported(source){return !!source&&!source.finishing&&(!!source.adaptive||['facing','contour','pocket'].includes(source.kind)&&!!params(source));}
function signature(source){return JSON.stringify({kind:source?.kind,params:params(source)});}
function snapshot(source,stock){const a=copy(params(source));if(source.adaptive)return a;const start=Number(a.startZ??stock.z);const target=Number(a.targetZ??(start-Number(a.depth))),floor=Number(a.floorAllowance||0);
 const through=['contour','pocket'].includes(source.kind)&&target+floor<0;
 return {...a,startZ:start,targetZ:through?target+floor:target,sideAllowance:Number(a.sideAllowance||0),floorAllowance:through?0:floor};}
root.FertigungsstudioFinishingSources={params,supported,signature,snapshot};
function positive(v,label){const n=Number(v);if(!Number.isFinite(n)||n<=0)throw Error(label+': ungültiger Wert.');return n;}
function nonnegative(v,label,max=100000){const n=Number(v??0);if(!Number.isFinite(n)||n<0||n>max+1e-7)throw Error(label+': ungültiger Wert.');return n;}
async function plan(o,context={}){
 const s=o.source,k=o.sourceKind,stock=o.stock,tool=o.tool,signal=context.signal,notify=context.progress||(()=>{});
 if(!['facing','contour','pocket'].includes(k)||!s||!Array.isArray(stock))throw Error('Schruppquelle der Schlichtbearbeitung fehlt.');
 const d=positive(tool?.diameter,'Werkzeugdurchmesser'),fl=positive(tool?.cutLength,'Schneidenlänge'),step=positive(o.stepdown,'Tiefenzustellung'),ae=positive(o.engagement,'Seitliche Zustellung'),clear=positive(o.clearance,'Sicherheitshöhe'),feed=positive(o.feed,'Schnittvorschub'),plunge=positive(o.plunge,'Eintauchvorschub');
 if(tool.category!=='mill'||!(k==='facing'?['Schaftfräser','Planfräser']:['Schaftfräser']).includes(tool.type))throw Error('Geeignetes Fräswerkzeug für die Quellstrategie wählen.');
 if(ae>d/2)throw Error('Seitliche Zustellung höchstens halber Fräserdurchmesser.');
 const ref=k==='pocket'?s.modelSelection?.outer:s.modelSelection;if(ref?.chain){const chain=root.CPFContourChain||(typeof require==='function'?require('./contour-chain.js'):null);if(!chain)throw Error('Kantenkettenprüfung fehlt / Edge-chain validation missing');chain.assertHeight(ref,Number(s.startZ));}
 const nominal=Number(s.targetZ),top=Number(s.startZ??stock[2]),side=nonnegative(s.sideAllowance,'Seitliches Aufmaß'),floor=nonnegative(s.floorAllowance,'Bodenaufmaß'),target=Number(o.targetZ);
 if(!Number.isFinite(nominal)||!Number.isFinite(target)||target<nominal-1e-7||target>nominal+floor+1e-7)throw Error('Zielhöhe außerhalb des vorhandenen Aufmaßes.');
 const radial=nonnegative(o.radialRemaining,'Restaufmaß seitlich',side),floorLeft=nonnegative(o.floorRemaining,'Restaufmaß Boden',floor),doFloor=k==='contour'?false:!!o.finishFloor,doWalls=k==='facing'?false:!!o.finishWalls;
 if(nominal<0&&(k==='facing'||doFloor||!(top>0)||Number(tool.stickout)>0&&top-nominal>Number(tool.stickout)))throw Error('Durchbruch nur an erreichbaren Wänden schlichten / Finish reachable walls only.');
 if(!doFloor&&!doWalls)throw Error('Boden oder Wände zum Schlichten auswählen.');
 const roughBottom=nominal+floor,bottom=k==='contour'||doFloor?target+floorLeft:roughBottom;
 if(bottom>roughBottom+1e-7||top<=bottom||stock[2]-bottom>fl+1e-7)throw Error('Schlichtzielhöhe oder Schneidenlänge passt nicht.');
 const chunks=[];let total=0,requests=0;
 function aborted(){if(signal?.aborted)throw new DOMException('Berechnung abgebrochen.','AbortError');}
 function remap(raw,start){const offset=start-stock[2],adjust=p=>[p[0],p[1],p[2]<stock[2]-1e-7?p[2]+offset:p[2]];raw.start=adjust(raw.start);raw.moves=raw.moves.map(m=>({...m,to:adjust(m.to)}));raw.bottom_z=raw.bottom_z+offset;return raw;}
 function add(raw,kind,details={}){aborted();raw.tool_diameter=d;raw.tool_number=tool.id;raw.cutting_feed=feed;raw.plunge_feed=plunge;total+=raw.moves.length+1;if(total>95000)throw Error('Zu viele Schlichtbewegungen. Zustellung oder Werkzeug prüfen.');for(const m of raw.moves)if(m.to[2]<bottom-1e-5)throw Error('Schlichtbahn unterschreitet die Zielhöhe.');root.CamPathData?.validate(raw);chunks.push({kind,path:raw,...details});}
 async function request(url,values){aborted();if(++requests>128)throw Error('Zu viele Schlichtzustellungen.');const body=values.join(' ');if(new TextEncoder().encode(body).length>65536)throw Error('Konturanfrage überschreitet 64 KiB.');const response=await (context.fetch||root.fetch)(url,{method:'POST',headers:{'Content-Type':'application/x-fertigungsstudio'},body,signal});if(!response.ok)throw Error('Schlichtberechnung: '+(await response.text()).slice(0,200));return response.json();}
 const project={stock:{shape:o.stockShape,x:stock[0],y:stock[1],z:stock[2]}};
 async function contour(points,sideMode,remaining){notify({phase:'walls'});if(k==='contour'&&root.FertigungsstudioContourSimplify)points=root.FertigungsstudioContourSimplify.simplify(points,Number(s.tolerance||0)).points;const form={source:'model',points,side:sideMode,direction:s.direction||'climb',spindle:s.spindle||'M3',startZ:top,depth:top-Math.max(0,bottom),sideAllowance:remaining,floorAllowance:Math.min(bottom,0),stepdown:top-bottom,clearance:clear,cuttingFeed:feed,plungeFeed:plunge};const prepared=root.FertigungsstudioContourModel.prepare(project,tool,form),raw=await request('/api/poly-contour',prepared.numbers);
 if(bottom<0){
  root.FertigungsstudioStockAllowance.restoreContourFrame(raw,project,form);
  raw.stock_allowance={floor:bottom,radial:remaining};
 }
 remap(raw,top);if(raw.contour_side!==sideMode)throw Error('Berechnete Kontur entspricht nicht der Quelle.');if(k==='contour'&&s.holdingTabs?.enabled){const tabs=root.CPFHoldingTabs||(typeof require==='function'?require('./holding-tabs.js'):null);if(!tabs)throw Error('Holding-tab geometry missing');return tabs.apply(raw,s.holdingTabs,tabs.context(project,{...s,sideAllowance:remaining},tool));}return raw;}
 let points=null,islands=[];
 if(k==='pocket'){if(s.source==='model'&&!s.modelEnvelope)throw Error('Modell-Schruppquelle neu berechnen / Recalculate model roughing source');if(s.modelEnvelope){const triangles=root.FertigungsstudioSTLPicker?.planningTriangles?.();if(!triangles?.length)throw Error('Modell für Fasenprüfung laden / Load model for chamfer verification');root.CPFPocketModelEnvelope.verify({pocket_model_envelope:s.modelEnvelope,bottom_z:Math.max(0,bottom)},{points:s.modelSelection.outer.points,islands:(s.modelSelection.islands||[]).map(r=>r.points),triangles});}points=s.source==='model'?(s.modelEnvelope?.points||s.modelSelection?.outer?.points):[[Number(s.startX),Number(s.startY)],[Number(s.startX)+Number(s.sizeX),Number(s.startY)],[Number(s.startX)+Number(s.sizeX),Number(s.startY)+Number(s.sizeY)],[Number(s.startX),Number(s.startY)+Number(s.sizeY)]];islands=s.modelEnvelope?.islands||(s.modelSelection?.islands||[]).map(r=>r.points);root.CamPolygonPocket.validateIslands(root.CamPolygonPocket.normalize(points).points,islands);}
 if(doFloor){
  notify({phase:'floor'});const depth=Math.max(roughBottom-bottom,0.0001),start=bottom+depth;
  if(k==='facing'){
   const form={depth,stepdown:step,stepover:ae,clearance:clear,cuttingFeed:feed,plungeFeed:plunge,strategy:s.strategy||'climb',spindle:s.spindle||'M3',floorAllowance:0},prepared=root.FertigungsstudioFacingModel.prepare(project,tool,form);const facing=await request('/api/facing',prepared.numbers);if(o.stockShape==='cylinder')root.CPFStockShape.faceDisk(facing);add(remap(facing,start),'floor');
  }else{
   const opts={points,islands,stock,diameter:d+2*side,depth,stepdown:step,stepover:ae,clearance:clear,feed,plunge,toolNumber:tool.id,cuttingLength:fl};let raw=islands.length?root.CamPolygonPocket.calculate(opts):root.CamPolygonPocket.calculateConcentric(opts);if(islands.length){raw=root.CamPolygonPocket.finishConvexBoundary(raw,{points,islands});if(raw.boundary_finish!=='convex-offset')throw Error('Taschenrand kann nicht vollständig geschlichtet werden.');}root.CamPolygonPocket.verify(raw,points,islands);add(remap(raw,start),'floor');
  }
 }
 if(doWalls){
  if(k==='contour'){points=s.source==='model'?s.modelSelection?.points:o.stockShape==='cylinder'&&s.side!=='inside'?root.CPFStockShape.rim(stock[0]):[[Number(s.marginX||0),Number(s.marginY||0)],[stock[0]-Number(s.marginX||0),Number(s.marginY||0)],[stock[0]-Number(s.marginX||0),stock[1]-Number(s.marginY||0)],[Number(s.marginX||0),stock[1]-Number(s.marginY||0)]];if(!points)throw Error('Konturgeometrie der Schruppquelle fehlt.');}
  const passes=o.wallPasses??1;if(!Number.isInteger(passes)||passes<1||passes>100)throw Error('Anzahl der Schlichtgänge muss zwischen 1 und 100 liegen.');
  for(let i=1;i<=passes+(o.springPass===true?1:0);i++){aborted();const spring=i>passes,remaining=spring||i===passes?radial:side-(side-radial)*i/passes;
   if(k==='contour')add(await contour(points,s.side||'outside',remaining),'walls',{radialRemaining:remaining,spring});
   else{for(const ring of [{points,side:'inside'},...islands.map(points=>({points,side:'outside'}))]){const raw=await contour(ring.points,ring.side,remaining+0.001);root.CamPolygonPocket.verify({...raw,tool_diameter:d+2*remaining},points,islands);add(raw,'walls',{radialRemaining:remaining,spring});}}
  }
 }
 if(!chunks.length)throw Error('Keine Schlichtbahn berechnet.');
 const first=chunks[0].path,moves=[],sections=[];let previous=first.start;
 for(const c of chunks){const start=moves.length;if(c.path.start.some((v,i)=>Math.abs(v-previous[i])>1e-7)){if(previous[2]<stock[2]+clear-1e-5||c.path.start[2]<stock[2]+clear-1e-5)throw Error('Unsichere Schlichtverbindung.');moves.push({motion:'rapid',to:c.path.start.slice(),finishing_kind:'connection'});}for(const m of c.path.moves)moves.push({...m,finishing_kind:c.kind});previous=c.path.moves.at(-1).to;sections.push({kind:c.kind,start,end:moves.length,bottomZ:c.path.bottom_z,...(c.kind==='walls'?{radialRemaining:c.radialRemaining,spring:c.spring}: {})});}
 const result={...first,moves,bottom_z:Math.min(...chunks.map(c=>c.path.bottom_z)),geometry_source:'finish-standard-source',preview_only:true,finishing_tolerance:k==='pocket'?0.001:0,finishing:{wallPolicy:'full-depth-radial-v1',wallPasses:doWalls?(o.wallPasses??1):0,springPass:doWalls&&o.springPass===true,sourceId:o.sourceId,sourceKind:k,sourceTargetZ:nominal,sourceRadialAllowance:side,sourceFloorAllowance:floor,finalRadialAllowance:doWalls?radial:side,finalFloorAllowance:bottom-nominal,finishFloor:doFloor,finishWalls:doWalls,sections}};if(k==='contour'&&s.holdingTabs?.enabled){const tabs=root.CPFHoldingTabs||(typeof require==='function'?require('./holding-tabs.js'):null),ctx=tabs.context(project,{...s,sideAllowance:radial},tool);result.holding_tabs=tabs.describe(s.holdingTabs,ctx);tabs.verify(result,s.holdingTabs,ctx);}root.CamPathData?.validate(result);return result;
}
const api={plan};root.FertigungsstudioStandardFinishing=api;if(typeof module==='object'&&module.exports)module.exports={...api,params,supported,signature,snapshot};
})(globalThis);
