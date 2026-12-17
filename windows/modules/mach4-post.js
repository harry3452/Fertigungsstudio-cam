/* Mach4 3-axis test post for validated milling and drilling paths. Apache-2.0. */
(function(root){'use strict';
const PROFILE='mach4-mill-3-axis-v1',MAX_MOVES=100000;
const ERR={source:'Zuerst eine Bearbeitung im Baum wählen und ihre Werkzeugbahn berechnen.',preview:'Diese Bahn ist nur für Vorschau vorgesehen und wird nicht als NC ausgegeben.',length:'Werkzeuglängenbezug wählen.',offset:'H-Nummer muss eine ganze Zahl zwischen 1 und 9999 sein.',rpm:'Drehzahl muss eine ganze Zahl zwischen 1 und 1000000 sein.',coolant:'Kühlungsausgabe wählen.',delay:'Spindel-Anlaufzeit muss zwischen 0 und 600 Sekunden mit höchstens drei Nachkommastellen liegen.',precision:'Ausgabegenauigkeit muss zwischen 3 und 6 Nachkommastellen liegen.',spindle:'Spindelrichtung zuerst in der Strategie festlegen und die Bahn neu berechnen.',tool:'Werkzeugbahn und gewähltes Werkzeug stimmen nicht überein.',feed:'Vorschübe fehlen oder stimmen nicht mit der berechneten Strategie überein.',frame:'Für diesen 3-Achs-Post muss die Z-Achse nach oben zeigen.',origin:'Ungültiger Werkstücknullpunkt für die NC-Ausgabe.',stock:'Werkzeugbahn und Rohteil stimmen nicht überein.',clearance:'Sicherheitshöhe nach Rundung zu klein. Mehr Abstand oder höhere Genauigkeit wählen.',resolution:'Die gewählte Genauigkeit bildet die Schnitttiefe nicht ab. Mehr Nachkommastellen wählen.',contract:'Werkzeugbahnprüfung fehlt.'};
const strategies=root.CNCPathForgeMach4Strategies||(typeof require==='function'?require('./mach4-strategies.js'):null);
const finite=n=>typeof n==='number'&&Number.isFinite(n),positive=n=>finite(n)&&n>0&&n<=1000000;
function fail(key){throw Error(ERR[key]);}
function validateOptions(o={}){if(o.spindle!=null&&o.spindle!==''&&!['M3','M4'].includes(o.spindle))fail('spindle');if(!Number.isInteger(o.rpm)||!positive(o.rpm))fail('rpm');if(!['manual-zero','table'].includes(o.lengthMode))fail('length');if(o.lengthMode==='table'&&(!Number.isInteger(o.offset)||o.offset<1||o.offset>9999))fail('offset');if(!['off','flood','mist'].includes(o.coolant))fail('coolant');if(!finite(o.spinup)||o.spinup<0||o.spinup>600||Math.abs(o.spinup*1000-Math.round(o.spinup*1000))>1e-7)fail('delay');if(!Number.isInteger(o.precision)||o.precision<3||o.precision>6)fail('precision');return {rpm:o.rpm,lengthMode:o.lengthMode,offset:o.lengthMode==='table'?o.offset:null,coolant:o.coolant,spinup:o.spinup,precision:o.precision,...(o.spindle?{spindle:o.spindle}:{})};}
function comment(v){return String(v??'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9 ._:+\/-]/g,' ').replace(/\s+/g,' ').trim().slice(0,100);}
function compile(input,options){const o=validateOptions(options),{project:p,operation:op,path:d,tool}=input||{};if(!p||!op||!d||!tool)fail('source');if(p.machine!=null){const machines=root.CPFMachineProfiles||(typeof require==='function'?require('./machine-profiles.js'):null);if(!machines)fail('contract');machines.assertPost(p.machine);machines.assertLimits(p.machine,o,d);}if(!strategies)fail('contract');if(d.moves?.some(m=>m.sim_operation!==undefined||m.sim_tool_number!==undefined))fail('preview');if(!root.CamPathData?.validate)fail('contract');root.CamPathData.validate(d);if(d.moves.length>MAX_MOVES)throw Error('Zu viele Bahnbewegungen für diesen Testpost.');const cfg=strategies.verify(input),spindle=cfg.spindle||(cfg.allowPostSpindle?o.spindle:null);if(!['M3','M4'].includes(spindle)){if(cfg.allowPostSpindle)throw Error('Spindelrichtung im Post festlegen (M3 oder M4).');fail('spindle');}if(d.pocket_fronts&&spindle!=='M3')throw Error('Diese Gleichlauf-Taschenbahn benötigt M3 / This climb pocket path requires M3');if(tool.category!=='mill'||!(cfg.type==='chamfer'?['Fasenfräser','Senker']:cfg.type==='3d-waterline'?['Schaftfräser','Kugelfräser','Torusfräser','Kegelfräser']:cfg.type==='drilling'?['Bohrer']:['Schaftfräser','Planfräser']).includes(tool.type)||!Number.isInteger(tool.id)||tool.id<1||tool.id>9999||cfg.toolId!==tool.id||d.tool_number!==tool.id||!positive(Number(tool.diameter))||!positive(Number(tool.cutLength))||!finite(d.cutting_length)||Math.abs(d.tool_diameter-Number(tool.diameter))>1e-7||Math.abs(d.cutting_length-Number(tool.cutLength))>1e-7)fail('tool');if(!positive(d.cutting_feed)||!positive(d.plunge_feed)||!finite(cfg.cuttingFeed)||!finite(cfg.plungeFeed)||Math.abs(d.cutting_feed-cfg.cuttingFeed)>1e-7||Math.abs(d.plunge_feed-cfg.plungeFeed)>1e-7)fail('feed');if(!p.stock||!['x','y','z'].every(k=>positive(p.stock[k]))||!d.stock.min.every(v=>v===0)||!d.stock.max.every((v,i)=>Math.abs(v-[p.stock.x,p.stock.y,p.stock.z][i])<1e-7))fail('stock');const origin=p.origin;if(!origin||origin.reverseZ!==false)fail('frame');if(!['G54','G55','G56','G57','G58','G59'].includes(p.wcs)||![0,90,180,270].includes(origin.rotation)||!['x','y','z'].every(k=>finite(origin[k])&&Math.abs(origin[k])<=1000000))fail('origin');
const preflight=root.CPFToolPreflight||(typeof require==='function'?require('./tool-preflight.js'):null);if(!preflight)fail('contract');preflight.assert(input);
const basis={0:[1,0],90:[0,1],180:[-1,0],270:[0,-1]}[origin.rotation],transform=q=>{const x=q[0]-origin.x,y=q[1]-origin.y;return [basis[0]*x+basis[1]*y,-basis[1]*x+basis[0]*y,q[2]-origin.z];};
const rounded=n=>{const v=Number(n.toFixed(o.precision));return Object.is(v,-0)?0:v;},number=n=>String(rounded(n)),safe=d.clearance_z-origin.z;if(rounded(safe)-rounded(p.stock.z-origin.z)<Math.pow(10,-o.precision)*.999)fail('clearance');if(rounded(d.cutting_feed)<=0||rounded(Math.min(d.plunge_feed,d.cutting_feed))<=0)fail('feed');if(rounded(d.stock.max[2]-origin.z)<=rounded(d.bottom_z-origin.z))fail('resolution');const start=transform(d.start),bounds={min:[...start],max:[...start]};
 const motion=[];
 let from=d.start;
 for(const move of d.moves){
  const q=transform(move.to);
  for(let i=0;i<3;i++){
   bounds.min[i]=Math.min(bounds.min[i],q[i]);bounds.max[i]=Math.max(bounds.max[i],q[i]);
  }
  const limit=move.motion==='feed'?(move.to[2]<from[2]-1e-8?Math.min(d.cutting_feed,d.plunge_feed):d.cutting_feed):null;
  const feed=op.strategy&&limit!=null&&move.feed!=null?Math.min(limit,move.feed):limit;
  motion.push({kind:move.motion,xyz:q.map(rounded),feed:feed===null?null:rounded(feed)});
  from=move.to;
 }
 return {id:op.id,name:comment(op.name),job:comment(p.name),wcs:p.wcs,toolId:tool.id,
  toolName:comment(tool.name),start:start.map(rounded),clearance:safe,options:o,spindle,motion,bounds};
}
function prepare(input,options){
 const op=compile(input,options);
 return [op];
}
function setupProgram(inputs,options){
 if(!Array.isArray(inputs)||!inputs.length||inputs.length>1000)throw Error('Das Setup enthält keine ausgebbaren Bearbeitungen oder zu viele Bearbeitungen.');
 const first=inputs[0],frame=x=>JSON.stringify([x?.project?.stock,x?.project?.origin,x?.project?.wcs]),tool=x=>JSON.stringify(x?.tool);
 if(inputs.some(x=>frame(x)!==frame(first)))throw Error('Alle Setup-Bearbeitungen müssen dasselbe Rohteil und Nullpunktsystem verwenden.');
 const multipleTools=inputs.some(x=>tool(x)!==tool(first));if(multipleTools&&options.toolChangeMode!=='manual')throw Error('Manuellen Werkzeugwechsel ausdrücklich auswählen. / Manual tool changes must be explicitly selected.');if(inputs.some(x=>JSON.stringify(x.project.machine??null)!==JSON.stringify(first.project.machine??null)))throw Error('Setup machine profiles differ.');
 const definitions=new Map(),offsets=new Map(),owners=new Map();for(const x of inputs){const key=JSON.stringify([x.tool,x.holder??null]);if(definitions.has(x.tool.id)&&definitions.get(x.tool.id)!==key)throw Error('Conflicting geometry for the same tool number.');definitions.set(x.tool.id,key);if(options.lengthMode==='table'){const H=options.toolOffsets?.[x.tool.id]??options.byOperation?.[x.operation.id]?.offset??options.offset,localH=options.byOperation?.[x.operation.id]?.offset;if(localH!=null&&H!==localH)throw Error('Conflicting H offsets for the same tool.');if(offsets.has(x.tool.id)&&offsets.get(x.tool.id)!==H)throw Error('Conflicting H offsets for the same tool.');if(multipleTools&&owners.has(H)&&owners.get(H)!==x.tool.id)throw Error('Different tools require distinct H offsets.');offsets.set(x.tool.id,H);owners.set(H,x.tool.id);}}
 if(new Set(inputs.map(x=>x?.operation?.id)).size!==inputs.length)throw Error('Doppelte Bearbeitung im Setup.');
 const total=inputs.reduce((n,x)=>n+(Array.isArray(x?.path?.moves)?x.path.moves.length:MAX_MOVES+1),0);
 if(total>MAX_MOVES)throw Error('Das Setup enthält zu viele Bahnbewegungen für diesen Testpost.');
 const programs=inputs.map(x=>{try{const local={...options,...(options.byOperation?.[x.operation.id]||{})};if(multipleTools&&local.lengthMode==='table'){const H=options.toolOffsets?.[x.tool.id]??options.byOperation?.[x.operation.id]?.offset;if(!Number.isInteger(H)||H<1||H>9999)throw Error('Each changed tool requires an explicit H offset.');local.offset=H;}return compile(x,local);}catch(error){error.operationName=x.operation?.name;throw error;}});
 return programs;
}
// Plan a complete sequence of controller-independent events. No text parsing.
function compose(operations,setup){
 const first=operations[0],precision=first.options.precision;
 const safe=Number(Math.max(...operations.map(op=>op.clearance)).toFixed(precision));
 const events=[],bounds={min:[0,0,safe],max:[0,0,safe]};
 let moves=0;
 const add=(kind,data={})=>events.push({kind,...data});
 add('begin',{job:first.job,title:setup?'SETUP - '+operations.length+' OPERATIONS':first.name,tool:first.toolId,name:first.toolName});
 add('modes');add('stop');add('coolant',{mode:'off'});add('cancelLength');
 add('frame',{wcs:first.wcs});
 add('verify',{tool:first.toolId,offset:first.options.offset,wcs:first.wcs});
 for(const [i,op] of operations.entries()){
  const change=i>0&&op.toolId!==operations[i-1].toolId,o=op.options;
  if(setup)add('operation',{index:i+1,name:op.name});
  if(change){
   add('rapid',{xyz:[null,null,safe]});add('stop');add('coolant',{mode:'off'});add('cancelLength');
   add('change',{tool:op.toolId});
  }
  add('rapid',{xyz:[null,null,safe],offset:i===0||change?o.offset:null});
  add('rapid',{xyz:[op.start[0],op.start[1],null]});
  const local=Number(op.clearance.toFixed(precision));
  if(setup&&local!==safe)add('rapid',{xyz:[null,null,local]});
  add('spindle',{rpm:o.rpm,direction:op.spindle});
  if(o.spinup>0)add('dwell',{seconds:o.spinup});
  if(o.coolant!=='off')add('coolant',{mode:o.coolant});
  for(const move of op.motion)events.push(move);
  add('coolant',{mode:'off'});add('stop');
  moves+=op.motion.length;
  for(let j=0;j<3;j++){
   bounds.min[j]=Math.min(bounds.min[j],op.bounds.min[j]);
   bounds.max[j]=Math.max(bounds.max[j],op.bounds.max[j]);
  }
 }
 add('rapid',{xyz:[null,null,safe]});add('rapid',{xyz:[0,0,null]});add('end');
 const file=v=>v.replace(/[^A-Za-z0-9._-]+/g,'_').replace(/^\.+/,'').slice(0,60)||'project';
 return {events,filename:file(first.job)+'-'+(setup?'setup':file(first.name)),moves,bounds,
  options:first.options,toolId:first.toolId,wcs:first.wcs,...(setup?{operations:operations.length}:{})};
}
function emit(ops,setup,o){
 const profiles=root.CPFPostProfiles||(typeof require==='function'?require('./post-profiles.js'):null);
 return profiles.format(compose(ops,setup),o.post??profiles.defaults('mach4'));
}
function generate(data,o){return emit(prepare(data,o),false,o);}
function generateSetup(data,o){return emit(setupProgram(data,o),true,o);}
const policy=()=>root.CPFPreviewSafety||(typeof require==='function'?require('./preview-safety.js'):null),protect=result=>{const p=policy();if(!p)throw Error('Machine output locked: preview policy missing');return p.protect(result);};
const api={PROFILE,MAX_MOVES,ERR,validateOptions,generate:(...args)=>protect(generate(...args)),generateSetup:(...args)=>protect(generateSetup(...args))};root.CNCPathForgeMach4Post=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(globalThis);
