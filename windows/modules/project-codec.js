(function(root){
'use strict';
const VERSION='fertigungsstudio-project-v6',MACHINE_VERSION='fertigungsstudio-project-v7',LIMITS_VERSION='fertigungsstudio-project-v8',MILLING_VERSION='fertigungsstudio-project-v9',ENTRY_VERSION='fertigungsstudio-project-v10',STOCK_VERSION='fertigungsstudio-project-v11',TABS_VERSION='fertigungsstudio-project-v12',CONTOUR_ENTRY_VERSION='fertigungsstudio-project-v13',STAY_DOWN_VERSION='fertigungsstudio-project-v14',CHAIN_VERSION='fertigungsstudio-project-v15';
const MAX_PATH_RAW_BYTES=128000000;
function pathContext(value){return [value.mesh?value.mesh.format+':'+value.mesh.byteLength+':'+value.mesh.crc32:null,value.preview?value.preview.byteLength+':'+value.preview.crc32:null,value.topology?value.topology.byteLength+':'+value.topology.crc32:null];}
function savedPaths(value,context){if(!obj(value)||value.format!=='cpf-saved-toolpaths-v1'||!['gzip-base64','json-base64'].includes(value.encoding)||typeof value.engine!=='string'||value.engine.length>100||!Number.isInteger(value.rawByteLength)||value.rawByteLength<2||value.rawByteLength>MAX_PATH_RAW_BYTES||!/^[0-9a-f]{8}$/.test(value.crc32)||JSON.stringify(value.context)!==JSON.stringify(context))fail('Ungültige gespeicherte Werkzeugbahnen.');const bytes=decode(value.base64,value.byteLength);if(checksum(bytes)!==value.crc32)fail('Werkzeugbahn-Prüfsumme stimmt nicht.');return {format:value.format,engine:value.engine,encoding:value.encoding,rawByteLength:value.rawByteLength,bytes};}
const MAX_MODEL_BYTES=24000000;
const MAX_FILE_BYTES=50000000;
const MAX_OPS=200,MAX_TOOLS=3000,MAX_MATERIALS=300;
const finite=v=>typeof v==='number'&&Number.isFinite(v);
const obj=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
const fail=s=>{throw Error(s);};
const table=new Uint32Array(256);
for(let n=0;n<256;n++){let x=n;for(let i=0;i<8;i++)x=(x&1)?0xedb88320^(x>>>1):(x>>>1);table[n]=x>>>0;}
function checksum(bytes){let c=0xffffffff;for(const b of bytes)c=table[(c^b)&255]^(c>>>8);return ((c^0xffffffff)>>>0).toString(16).padStart(8,'0');}
function asBytes(bytes){if(bytes instanceof Uint8Array)return bytes;if(bytes instanceof ArrayBuffer)return new Uint8Array(bytes);fail('Modell-Datei ist kein Bytepuffer.');}
function encode(bytes){bytes=asBytes(bytes);if(!bytes.length||bytes.length>MAX_MODEL_BYTES)fail('Modell-Datei muss zwischen 1 Byte und 24 MB groß sein.');let chunks=[];const step=24576;for(let pos=0;pos<bytes.length;pos+=step){const end=Math.min(pos+step,bytes.length);let part='';for(let i=pos;i<end;i++)part+=String.fromCharCode(bytes[i]);chunks.push(btoa(part));}return chunks.join('');}
function decode(base64,expectedLength){if(typeof base64!=='string'||!Number.isInteger(expectedLength)||expectedLength<1||expectedLength>MAX_MODEL_BYTES||base64.length>Math.ceil(MAX_MODEL_BYTES/3)*4||base64.length%4!==0||!/^[A-Za-z0-9+/]*={0,2}$/.test(base64))fail('Ungültige eingebettete Modelldaten.');let binary;try{binary=atob(base64);}catch{fail('Modelldaten können nicht dekodiert werden.');}if(binary.length!==expectedLength)fail('STL-Größe stimmt nicht mit der Projektdatei überein.');const bytes=new Uint8Array(binary.length);for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);return bytes;}
function safeProject(p){
 if(p?.machine!=null){if(!root.CPFMachineProfiles)fail("Machine profile validation missing");root.CPFMachineProfiles.validate(p.machine);}

 if(p?.laserDrawing!==undefined){if(!root.CPFLaserDrawing||p.stlInfo)fail('Ungültiges Laserprojekt / Invalid laser project.');root.CPFLaserDrawing.validate(p.laserDrawing);}

 if(!obj(p)||typeof p.name!=='string'||!p.name.trim()||p.name.length>240)fail('Ungültiger Projektname.');
 if(!obj(p.stock)||![p.stock.x,p.stock.y,p.stock.z].every(x=>finite(x)&&x>0&&x<=100000))fail('Ungültige Rohteilabmessungen.');if(p.stock.shape!==undefined){const shape=root.CPFStockShape||(typeof require==='function'?require('./stock-shape.js'):null);if(!shape)fail('Rohteilform-Modul fehlt.');shape.valid(p.stock);}
 if(!obj(p.origin)||![p.origin.x,p.origin.y,p.origin.z].every(finite)||
   p.origin.x<0||p.origin.x>p.stock.x||p.origin.y<0||p.origin.y>p.stock.y||p.origin.z<0||p.origin.z>p.stock.z||
   ![0,90,180,270].includes(p.origin.rotation)||typeof p.origin.reverseZ!=='boolean')fail('Ungültiger Werkstücknullpunkt.');
 if(!['G54','G55','G56','G57','G58','G59'].includes(p.wcs))fail('Unbekanntes Werkstückkoordinatensystem.');
 for(const [key,limit] of [['materials',MAX_MATERIALS],['tools',MAX_TOOLS],['operations',MAX_OPS]])if(!Array.isArray(p[key])||(key!=='operations'&&!p[key].length)||p[key].length>limit)fail('Ungültige Anzahl bei '+key+'.');
 function ids(items,required){const seen=new Set();for(const item of items){if(!obj(item)||!Number.isSafeInteger(item.id)||item.id<1||seen.has(item.id)||typeof item.name!=='string'||!item.name.trim()||item.name.length>250)fail('Ungültiger oder doppelter '+required+'-Eintrag.');seen.add(item.id);}return seen;}
 const materials=ids(p.materials,'Material'),tools=ids(p.tools,'Werkzeug'),operations=ids(p.operations,'Bearbeitung');
 if(!materials.has(p.stock.materialId))fail('Rohteilmaterial nicht in Materialliste.');
 for(const op of p.operations){if(!['facing','contour','pocket','drilling','surface3d','turning'].includes(op.kind)||typeof op.visible!=='boolean')fail('Unbekannte Bearbeitungsart.');}
 for(const op of p.operations){if(['surface3d','turning'].includes(op.kind)&&!op.strategy)fail('Lokale Strategie fehlt.');if(op.strategy){const c=op.strategy,def=root.CPFStrategyLab?.defs.find(d=>d.id===c.id);if(!obj(c)||c.version!==1||!def||def.kind!==op.kind||!obj(c.params)||JSON.stringify(c.params).length>300000)fail('Ungültige lokale Strategie.');for(const key of ['contour','profile'])if(c.params[key]!==undefined&&(!Array.isArray(c.params[key])||c.params[key].length>(key==='contour'?2048:1000)||!c.params[key].every(p=>Array.isArray(p)&&p.length===2&&p.every(finite))))fail('Ungültige Strategie-Geometrie.');if(c.params.islands!==undefined&&(!Array.isArray(c.params.islands)||c.params.islands.length>32||c.params.islands.some(poly=>!Array.isArray(poly)||poly.length<3||poly.length>2048||!poly.every(p=>Array.isArray(p)&&p.length===2&&p.every(finite)))||c.params.islands.reduce((n,poly)=>n+poly.length,0)>4096))fail('Ungültige ausgesparte Strategiebereiche.');if(c.params.holes!==undefined&&(!Array.isArray(c.params.holes)||c.params.holes.length>200||!c.params.holes.every(h=>obj(h)&&[h.x,h.y,h.diameter].every(finite))))fail('Ungültige Strategie-Bohrungen.');}if(op.turningPreview){if(op.kind!=='turning'||!obj(op.turningPreview)||typeof op.turningPreview.context!=='string'||op.turningPreview.context.length>400000||!root.CPFTurningStrategies)fail('Ungültige gespeicherte Drehvorschau.');root.CPFTurningStrategies.validate(op.turningPreview.path);}}
 for(const op of p.operations)if(op.turnPost!==undefined){const c=op.turnPost;if(op.kind!=='turning'||!obj(c)||c.version!==1||c.profile!=='mach4-turn-xz-v1'||!obj(c.options)||JSON.stringify(c.options).length>3000)fail('Invalid saved turning post settings');}
 for(const op of p.operations){for(const cfg of [op.contour,op.finishing?.sourceSnapshot])if(cfg?.holdingTabs!==undefined){const tabs=root.CPFHoldingTabs||(typeof require==='function'?require('./holding-tabs.js'):null);if(!tabs)fail('Holding-tab validation missing');tabs.normalize(cfg.holdingTabs);}}
 for(const op of p.operations)for(const cfg of [op.contour,op.finishing?.sourceSnapshot])if(cfg?.entryType!==undefined){const entry=root.CPFContourEntry||(typeof require==='function'?require('./contour-entry.js'):null);if(!entry)fail('Contour-entry validation missing');entry.normalize(cfg);}
 for(const op of p.operations)if(op.pocket?.keepToolDown!==undefined&&typeof op.pocket.keepToolDown!=='boolean')fail('Ungültige Werkzeug-unten-Einstellung / Invalid keep-tool-down setting');
 for(const op of p.operations)for(const ref of [op.contour?.modelSelection,op.pocket?.modelSelection?.outer,op.finishing?.sourceSnapshot?.modelSelection?.outer,op.finishing?.sourceSnapshot?.modelSelection])if(ref?.chain){const chain=root.CPFContourChain||(typeof require==='function'?require('./contour-chain.js'):null);if(!chain)fail('Edge-chain validation missing');chain.verifyReference(ref);}
 // Bohrungen dürfen nur strukturierte Geometriereferenzen enthalten.
 for(const op of p.operations){
  if(op.drilling===undefined)continue;
  const d=op.drilling;
  if(op.kind!=='drilling'||!obj(d)||![1,2].includes(d.version)||!Array.isArray(d.holes)||d.holes.length>200)
   fail('Ungültige Bohrbearbeitungsdaten.');
  if(d.version===2){
   if(!['stock','model'].includes(d.heightReference)||d.through!=null&&typeof d.through!=='boolean'||
      d.mode!=null&&!['simple','spot','peck','chipbreak'].includes(d.mode))
    fail('Ungültiger Höhenbezug oder Bohrzyklus.');
   if(d.bottomEdge!=null&&(!obj(d.bottomEdge)||!finite(d.bottomEdge.z)||d.bottomEdge.side!=='inside'||d.floor!=null))
    fail('Ungültige untere Bohrungskante.');
  }
  const rings=d.version===2&&d.bottomEdge?[...d.holes,{ref:d.bottomEdge}]:d.holes;
  for(const h of rings){
   if(!obj(h)||!obj(h.ref)||(h.ref.z!==undefined&&!finite(h.ref.z))||typeof h.ref.id!=='string'||h.ref.id.length>250||
     !['inside','outside'].includes(h.ref.side)||!Array.isArray(h.ref.points)||
     h.ref.points.length<8||h.ref.points.length>2048||
     !h.ref.points.every(v=>Array.isArray(v)&&v.length===2&&v.every(finite))||
     (h.ref.cadWireId!=null&&!/^F[1-9]\d{0,4}-W[1-9]\d{0,4}$/.test(h.ref.cadWireId)))
     fail('Ungültige gespeicherte Bohrungskontur.');
  }
  if(d.floor!=null&&(!obj(d.floor)||!finite(d.floor.z)||!Array.isArray(d.floor.point)||
    d.floor.point.length!==3||!d.floor.point.every(finite)||
    Math.abs(d.floor.z-d.floor.point[2])>0.0001||
    (d.floor.cadFaceId!=null&&!/^F[1-9]\d{0,4}$/.test(d.floor.cadFaceId))))
    fail('Ungültige gespeicherte Bohrungsbodenfläche.');
 }
 if(p.partOrientation!==undefined&&!root.FertigungsstudioPartOrientation?.valid(p.partOrientation))fail('Ungueltige Bauteilausrichtung.');
 if(p.partPlacement!==undefined){if(!obj(p.partPlacement)||!['x','y','z'].every(k=>finite(p.partPlacement[k])&&p.partPlacement[k]>=0))fail('Ungültige STL-Position.');}
 if(p.stlInfo!==undefined){if(!obj(p.stlInfo))fail('Ungültige Modellmetadaten.');if(p.stlInfo.format!==undefined&&!['stl','dxf','step'].includes(p.stlInfo.format))fail('Ungültiges Modellformat.');if(!obj(p.stlInfo)||typeof p.stlInfo.name!=='string'||p.stlInfo.name.length>250||!Array.isArray(p.stlInfo.size)||p.stlInfo.size.length!==3||!p.stlInfo.size.every(x=>finite(x)&&x>=0)||!p.stlInfo.size.some(x=>x>0))fail('Ungültige Modell-Metadaten.');}
 // Shared picks are only references to the exact embedded STL + current setup.
 // Validate their shape and bounds, not just their presence in the JSON.
 if(p.sharedGeometry!==undefined){
  const g=p.sharedGeometry;
  if(!p.stlInfo||!p.partPlacement||!obj(g)||g.version!==1||typeof g.signature!=='string'||
     g.signature.length<10||g.signature.length>220||!Array.isArray(g.edges)||!Array.isArray(g.faces)||
     g.edges.length>48||g.faces.length>48)fail('Ungültige gemeinsame Geometrieablage.');
  const validPoint=(v,n)=>Array.isArray(v)&&v.length===n&&v.every(finite);
  const ids=new Set();
  for(const e of g.edges){
   if(!obj(e)||!/^K[1-9][0-9]{0,4}$/.test(e.id)||ids.has(e.id)||!obj(e.ref)||
      (e.ref.cadWireId!=null&&!/^F[1-9]\d{0,4}-W[1-9]\d{0,4}$/.test(e.ref.cadWireId))||
      typeof e.ref.id!=='string'||e.ref.id.length>250||!['inside','outside'].includes(e.ref.side)||
      !Array.isArray(e.ref.points)||e.ref.points.length<3||e.ref.points.length>2048||
      !e.ref.points.every(v=>validPoint(v,2)))fail('Ungültige gespeicherte Modellkante.');
   ids.add(e.id);
  }
  for(const e of g.faces){
   if(!obj(e)||!/^F[1-9][0-9]{0,4}$/.test(e.id)||ids.has(e.id)||!obj(e.ref)||
      (e.ref.cadFaceId!=null&&!/^F[1-9]\d{0,4}$/.test(e.ref.cadFaceId))||
      !finite(e.ref.z)||!validPoint(e.ref.point,3)||Math.abs(e.ref.z-e.ref.point[2])>0.0001)
      fail('Ungültige gespeicherte Modellfläche.');
   ids.add(e.id);
  }
 }
 // Structured project data, not executable instructions. Reject dangerous special keys.
 const stack=[p];let nodes=0;while(stack.length){if(++nodes>150000)fail('Projekt enthält zu viele Datenfelder.');const item=stack.pop();if(item&&typeof item==='object')for(const [k,v] of Object.entries(item)){if(['__proto__','prototype','constructor'].includes(k))fail('Ungültiger Schlüssel in Projektdatei.');if(v&&typeof v==='object')stack.push(v);else if(typeof v==='number'&&!Number.isFinite(v))fail('Ungültige Zahl in Projektdatei.');}}
 return {materials,tools,operations};
}
function withToolpaths(value,toolpaths){if(toolpaths){value.toolpaths={...toolpaths,context:pathContext(value)};savedPaths(value.toolpaths,value.toolpaths.context);}return value;}
function pack(project,modelBytes,selectedOperationId,selectedToolId,previewBytes=null,stepTopology=null,toolpaths=null){
 safeProject(project);let mesh=null;
 if(modelBytes){const bytes=asBytes(modelBytes);if(!project.stlInfo||!project.partPlacement)fail('Modell-Metadaten und Platzierung fehlen.');mesh={format:project.stlInfo.format||'stl',fileName:project.stlInfo.name,byteLength:bytes.length,crc32:checksum(bytes),base64:encode(bytes)};}
 else if(project.stlInfo)fail('Das Modell ist nicht geladen. Bitte Bauteil erneut laden, bevor das Projekt gespeichert wird.');
 let preview=null;
 if(project.stlInfo?.format==='step'){
  if(!mesh||!previewBytes)fail('Die STEP-Vorschau fehlt. STEP-Modell erneut importieren.');
  const bytes=asBytes(previewBytes);
  preview={format:'stl',byteLength:bytes.length,crc32:checksum(bytes),base64:encode(bytes)};
 }else if(previewBytes)fail('Zusätzliche Vorschau nur für STEP zulässig.');
 let topology=null;
 if(project.stlInfo?.format==='step'&&stepTopology!=null){
  if(!root.FertigungsstudioSTEP?.validateTopology)fail('STEP-Topologieprüfung fehlt.');
  const validated=root.FertigungsstudioSTEP.validateTopology(stepTopology);
  const contents=new TextEncoder().encode(JSON.stringify(validated));
  if(contents.length>4000000)fail('STEP-Topologie überschreitet das Größenlimit.');
  topology={byteLength:contents.length,crc32:checksum(contents),data:validated};
 }else if(stepTopology!=null)fail('STEP-Topologie ohne STEP-Modell.');
 const needsHoldingTabs=project.operations.some(op=>op.contour?.holdingTabs?.enabled||op.finishing?.sourceSnapshot?.holdingTabs?.enabled);const needsEntryVersion=project.operations.some(op=>op.kind==='surface3d'&&(op.strategy?.params?.spacingMode==='scallop'||['ramp','helix'].includes(op.strategy?.params?.entryType)));const result={format:project.operations.some(op=>op.contour?.modelSelection?.chain||op.pocket?.modelSelection?.outer?.chain||op.finishing?.sourceSnapshot?.modelSelection?.outer?.chain||op.finishing?.sourceSnapshot?.modelSelection?.chain)?CHAIN_VERSION:project.operations.some(op=>op.pocket?.keepToolDown===true)?STAY_DOWN_VERSION:project.operations.some(op=>op.contour?.entryType==='contour-ramp'||op.finishing?.sourceSnapshot?.entryType==='contour-ramp')?CONTOUR_ENTRY_VERSION:needsHoldingTabs?TABS_VERSION:project.stock.shape==='cylinder'?STOCK_VERSION:needsEntryVersion?ENTRY_VERSION:project.operations.some(op=>op.kind==='surface3d')?MILLING_VERSION:root.CPFMachineProfiles?.hasLimits(project.machine)?LIMITS_VERSION:project.machine!=null?MACHINE_VERSION:VERSION,savedAt:new Date().toISOString(),units:'mm',project:JSON.parse(JSON.stringify(project)),view:{selectedOperationId,selectedToolId},mesh,preview,topology};return withToolpaths(result,toolpaths);
}
function unpack(value){
 if(!obj(value))fail('Projektdatei ist kein gültiges Objekt.');
 const legacy=value.format==='fertigungsstudio-project-v1';
 if(!legacy&&value.format!==VERSION&&value.format!==MACHINE_VERSION&&value.format!==LIMITS_VERSION&&value.format!==MILLING_VERSION&&value.format!==ENTRY_VERSION&&value.format!==STOCK_VERSION&&value.format!==TABS_VERSION&&value.format!==CONTOUR_ENTRY_VERSION&&value.format!==STAY_DOWN_VERSION&&value.format!==CHAIN_VERSION&&value.format!=='fertigungsstudio-project-v2'&&value.format!=='fertigungsstudio-project-v3'&&value.format!=='fertigungsstudio-project-v4'&&value.format!=='fertigungsstudio-project-v5')fail('Unbekannte Projektversion.');
 safeProject(value.project);
 const p=value.project;
 let bytes=null;
 if(!legacy&&value.mesh!==null&&value.mesh!==undefined){
  const m=value.mesh;
  if(!obj(m)||!['stl','dxf','step'].includes(m.format)||m.format!==(p.stlInfo?.format||'stl')||!p.stlInfo||!p.partPlacement||typeof m.fileName!=='string'||m.fileName!==p.stlInfo.name||typeof m.crc32!=='string'||!/^[0-9a-f]{8}$/.test(m.crc32))fail('Ungültige Modellbeschreibung.');
  bytes=decode(m.base64,m.byteLength);
  if(checksum(bytes)!==m.crc32)fail('Modell-Prüfsumme stimmt nicht. Die Datei ist beschädigt.');
 }else if(!legacy&&p.stlInfo)fail('Modelldaten fehlen im Projekt.');
 let previewMeshBytes=null;
 if(!legacy && value.mesh?.format==='step'){
  const v=value.preview;
  if(!obj(v)||v.format!=='stl'||!/^[0-9a-f]{8}$/.test(v.crc32))fail('STEP-Vorschau fehlt oder ist ungültig.');
  previewMeshBytes=decode(v.base64,v.byteLength);
  if(checksum(previewMeshBytes)!==v.crc32)fail('STEP-Vorschau-Prüfsumme stimmt nicht.');
 } else if(value.preview!==undefined&&value.preview!==null)fail('Unerwartete zusätzliche Modellvorschau.');
 let stepTopology=null;
 if(value.topology!=null){
  if(value.mesh?.format!=='step'||!obj(value.topology)||!Number.isInteger(value.topology.byteLength)||
     value.topology.byteLength<100||value.topology.byteLength>4000000||
     !/^[0-9a-f]{8}$/.test(value.topology.crc32)||
     !root.FertigungsstudioSTEP?.validateTopology)fail('Ungültige STEP-Topologiedaten.');
  const contents=new TextEncoder().encode(JSON.stringify(value.topology.data));
  if(contents.length!==value.topology.byteLength||checksum(contents)!==value.topology.crc32)
    fail('STEP-Topologie-Prüfsumme stimmt nicht.');
  stepTopology=root.FertigungsstudioSTEP.validateTopology(value.topology.data);
 }
 let toolpaths=null,toolpathWarning='';if((value.format===VERSION||value.format===MACHINE_VERSION||value.format===LIMITS_VERSION||value.format===MILLING_VERSION||value.format===ENTRY_VERSION||value.format===STOCK_VERSION||value.format===TABS_VERSION||value.format===CONTOUR_ENTRY_VERSION||value.format===STAY_DOWN_VERSION||value.format===CHAIN_VERSION)&&value.toolpaths!=null){try{toolpaths=savedPaths(value.toolpaths,pathContext(value));}catch(e){toolpathWarning=e.message;}}
 const view=obj(value.view)?value.view:{};
 return {toolpaths,toolpathWarning,project:p,meshBytes:bytes,previewMeshBytes,meshFormat:value.mesh?.format||null,stepTopology,legacy,selectedOperationId:p.operations.some(o=>o.id===view.selectedOperationId)?view.selectedOperationId:(p.operations[0]?.id??null),selectedToolId:p.tools.some(t=>t.id===view.selectedToolId)?view.selectedToolId:p.tools[0].id};
}
const api={VERSION,MACHINE_VERSION,LIMITS_VERSION,MILLING_VERSION,ENTRY_VERSION,STOCK_VERSION,TABS_VERSION,CONTOUR_ENTRY_VERSION,STAY_DOWN_VERSION,CHAIN_VERSION,MAX_MODEL_BYTES,MAX_FILE_BYTES,MAX_PATH_RAW_BYTES,checksum,encode,decode,pack,unpack,safeProject,withToolpaths};
root.FertigungsstudioProjectCodec=api;
if(typeof module==='object'&&module.exports)module.exports=api;
})(typeof globalThis==='object'?globalThis:this);
