/* Controller-specific review formats for validated, linear XYZ paths. */
(function(root){'use strict';
const catalog=[
 ['mach4','Mach4','nc'],['mach3','Mach3','tap'],['linuxcnc','LinuxCNC','ngc'],
 ['eding','EdingCNC','nc'],['masso','MASSO','nc'],['estlcam','Estlcam','nc'],
 ['grbl','GRBL 1.1','gcode'],['grblhal','grblHAL','gcode'],['fluidnc','FluidNC','gcode'],
 ['uccnc','UCCNC','nc'],['winpc','WinPC-NC','din'],['fanuc','FANUC 0i · ISO','nc'],
 ['siemens','SINUMERIK · ISO','mpf'],['heidenhain','HEIDENHAIN TNC 640 · DIN/ISO','i'],['haas','Haas · Mill','nc']
];
const extensions=['nc','tap','ngc','cnc','gcode','din','mpf','i'];
const en=()=>root.FertigungsstudioI18n?.getLanguage?.()==='en';
const tr=(de,eng)=>en()?eng:de;
function check(ok,de,eng){if(!ok)throw Error(tr(de,eng));}
const allowATC=id=>['mach3','mach4','linuxcnc','masso','uccnc','eding','fanuc','haas'].includes(id);
function defaults(id){
 const row=catalog.find(c=>c[0]===id);
 check(row,'Unbekannte Steuerung','Unknown controller');
 return {version:1,id,name:row[1],ext:row[2],start:'',end:'',change:'same-tool',coolant:'inherit',number:1000,blocks:false};
}
function validate(p){
 const fail=()=>{throw Error(tr('Ungültiges Postprofil','Invalid post profile'));};
 if(!p||typeof p!=='object'||Array.isArray(p))fail();
 const d=defaults(p.id);
 if(Object.keys(p).length!==Object.keys(d).length||Object.keys(d).some(k=>!Object.hasOwn(p,k)))fail();
 if(p.version!==1||typeof p.name!=='string'||!p.name.trim()||p.name.length>64||/[\x00-\x1f<>]/.test(p.name)||
 !extensions.includes(p.ext)||![p.start,p.end].every(v=>typeof v==='string'&&/^[a-zA-Z0-9 ._:,+/-]{0,48}$/.test(v))||
 !['same-tool','manual','auto'].includes(p.change)||p.change==='auto'&&!allowATC(p.id)||
 !['inherit','off','flood','mist'].includes(p.coolant)||typeof p.blocks!=='boolean'||!Number.isInteger(p.number)||p.number<1||p.number>9999)fail();
 return {...p};
}
const key='cpf-post-library-v1';
function library(){
 const list=Object.fromEntries(catalog.map(([id])=>[id,defaults(id)]));
 let selected='mach4';
 const raw=root.localStorage?.getItem(key);
 if(raw){
  const d=JSON.parse(raw);
  if(!Array.isArray(d.items)||d.items.length>80)throw Error('Invalid post library');
  for(const [k,v] of d.items){
   if(!/^copy-[a-z0-9-]{1,60}$/.test(k))throw Error('Invalid post key');
   list[k]=validate(v);
  }
  if(typeof d.selected!=='string'||!Object.hasOwn(list,d.selected))throw Error('Invalid post selection');
  selected=d.selected;
 }
 return {list,selected};
}
function save({list,selected}){
 const items=Object.entries(list).filter(([k])=>k.startsWith('copy-')).map(([k,p])=>[k,validate(p)]);
 check(items.length<=80&&Object.hasOwn(list,selected),'Profilverwaltung prüfen','Check post library');
 root.localStorage.setItem(key,JSON.stringify({selected,items}));
}
function format(r,input){
 const p=validate(input),id=p.id,est=id==='estlcam',win=id==='winpc',tnc=id==='heidenhain',
 simple=est||win||tnc,grbl=['grbl','grblhal','fluidnc'].includes(id),iso=['fanuc','haas'].includes(id);
 const auto=p.change==='auto';
 if(id==='mach4'&&!auto&&!p.blocks&&!p.start&&!p.end)return {...r,filename:r.filename.replace(/\.nc$/,'.'+p.ext)};
 const text=r.code.trimEnd().split(/\r?\n/);
 check(!simple||r.wcs==='G54','Dieses Profil benötigt G54 als einzigen Bezug.','This profile requires G54 as its only work reference.');
 check(id==='mach4'||!text.some(v=>/^G4 P/.test(v)),'Anlaufzeit für dieses Profil auf 0 setzen.','Set spin-up delay to 0 for this profile.');
 check(id==='mach4'||!text.some(v=>/\bG43\b/.test(v)),'Werkzeuglänge manuell einmessen oder anderes Profil wählen.','Select manual tool length or a different profile.');
 check(!est||!text.some(v=>/^S\d+ M4$|^M7$/.test(v)),'Estlcam unterstützt hier nur M3 und kein M7.','Estlcam requires M3 and does not support M7 here.');
 check(!grbl||!text.includes('M7'),'M7 hängt von der Firmware ab. Kühlung ändern.','M7 depends on firmware. Change coolant.');
 const lines=[],program=String(p.number).padStart(4,'0'),wrapped=id==='mach4'||id==='mach3'||iso;
 if(wrapped)lines.push('%');
 if(iso)lines.push('O'+program);
 if(tnc)lines.push('%PF'+program+' G71 *');
 let n=0;
 function add(line){
  if(tnc&&line.startsWith('('))line='; '+line.slice(1,-1);
  const number=tnc||(p.blocks&&!est&&!grbl&&!line.startsWith('('));
  lines.push((number?'N'+(++n*10)+' ':'')+line+(tnc?' *':''));
 }
 if(p.start)add('('+p.start+')');
 let lastTool=0;
 for(let line of text){
  if(line==='%')continue;
  if(line==='M30'){
   if(p.end)add('('+p.end+')');
   if(!est)add(id==='linuxcnc'?'M2':'M30');
   continue;
  }
  if(line==='(CNC PATHFORGE STUDIO - MACH4 3 AXIS TEST OUTPUT)')line='(PATHFORGE '+id.toUpperCase()+' XYZ TEST)';
  if(auto){
   line=line.replace('NO AUTOMATIC TOOL CHANGE','ATC REVIEW ONLY');
   const tool=/^M0 \((?:VERIFY LOADED TOOL|MANUAL CHANGE TO TOOL) T(\d+)/.exec(line);
   if(tool){lastTool=Number(tool[1]);add('T'+lastTool+' M6');}
  }
  if(id!=='mach4'){
   if(line==='G21 G90 G17 G94 G40 G80'){
    if(win){add('G71');add('G90');add('G17');}
    else if(!simple){for(const cmd of ['G21','G90','G17','G94','G40','G80'])add(cmd);}
    continue;
   }
   if(['G50','G69','G15','G52 X0 Y0 Z0','G92.1','G97','G61'].includes(line))continue;
   if(line==='G49'&&(simple||id==='masso'))continue;
   if(/^G5[4-9]$/.test(line)&&simple)continue;
   line=line.replace(' TOOL TIP ZERO WITH G49',' TOOL TIP ZERO');
   if(simple)line=line.replace('G54 TOOL TIP','WORK TOOL TIP');
   if(est||win||tnc||iso||id==='masso'||id==='mach3')line=line.replace(/^([GM])(\d)(?= |$)/,'$10$2');
   if(tnc&&/^G0[01] /.test(line))line=line.replace(/([XYZ])(\d)/g,'$1+$2');
   if(est&&/^S/.test(line))line=line.replace(/^S(\d+) M3$/,'M03 S$1');
  }
  add(line);
 }
 if(auto)check(lastTool>0,'Werkzeugwechsel fehlt','Missing tool change');
 if(wrapped)lines.push('%');
 const code=lines.join('\r\n')+'\r\n';
 // Independently replay the actual output movements with explicit external
 // unit assumptions for controllers whose import settings supply those modes.
 const normalized=lines.map(v=>v.replace(/^N\d+ /,'').replace(/ \*$/,'').replace(/([XYZ])\+/g,'$1'))
  .filter(v=>!/^;|^%PF|^O\d+$|^T\d+ M6$/.test(v))
  .map(v=>v==='G71'?'G21':v==='M2'?'M30':v);
 if(est||tnc)normalized.unshift('G21 G90 G17');
 if(est)normalized.push('M30');
 const audit=(root.CPFNCReplay||(typeof require==='function'?require('./nc-replay.js'):null)).inspect(normalized.join('\n'));
 check(audit.moves.length===r.audit.moves.length&&audit.moves.every((m,i)=>{
  const ref=r.audit.moves[i];return m.motion===ref.motion&&m.feed===ref.feed&&m.to.every((x,j)=>x===ref.to[j]);
 }),'Abweichende NC-Bewegung','NC movement mismatch');
 return {...r,code,lines:lines.length,profile:id,audit,filename:r.filename.replace(/-mach4\.nc$/,'-'+id+'.'+p.ext),reviewOnly:auto||capability(id,'mill')==='review'};
}
function capability(id,process){
 defaults(id);
 if(process==='mill')return ['winpc','fanuc','siemens','heidenhain','haas'].includes(id)?'review':'test';
 if(process==='turn')return id==='mach4'?'test':'reserved';
 if(process==='laser')return 'reserved';
 throw Error('Unknown post process');
}
const api={capability,catalog,extensions,tr,validate,defaults,allowATC,library,save,format};
root.CPFPostProfiles=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(globalThis);
