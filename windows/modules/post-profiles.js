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
// V2 profiles add declarative output rules. No executable imports.
function rules(id){
 const padded=['estlcam','winpc','heidenhain','fanuc','haas','masso','mach3'].includes(id);
 return {digits:padded?2:1,step:10,repeatFeed:false,spindleFirst:id==='estlcam',
  end:id==='estlcam'?'eof':id==='linuxcnc'?'M2':'M30',wrap:['mach4','mach3','fanuc','haas'].includes(id),
  maxRpm:0,maxFeed:0};
}
function validateRules(id,v,fail){
 const d=rules(id);
 if(!v||typeof v!=='object'||Array.isArray(v)||Object.keys(v).length!==Object.keys(d).length||
  Object.keys(d).some(k=>!Object.hasOwn(v,k)||typeof v[k]!==typeof d[k]))fail();
 if(![1,2].includes(v.digits)||![1,5,10,20,100].includes(v.step)||
   ![v.maxRpm,v.maxFeed].every(n=>Number.isSafeInteger(n)&&n>=0&&n<=1000000)||
   !(id==='estlcam'?v.end==='eof':['M2','M30'].includes(v.end)))fail();
 if(['heidenhain','estlcam'].includes(id)&&
   (v.wrap!==d.wrap||v.digits!==d.digits||v.spindleFirst!==d.spindleFirst||v.end!==d.end))fail();
 return Object.fromEntries(Object.keys(d).map(k=>[k,v[k]]));
}
function upgrade(input){
 const p=validate(input);
 return {...p,version:2,rules:p.rules||rules(p.id)};
}
function validate(p){
 const fail=()=>{throw Error(tr('Ungültiges Postprofil','Invalid post profile'));};
 if(!p||typeof p!=='object'||Array.isArray(p))fail();
 const d=defaults(p.id);if(p.version===2)d.rules=validateRules(p.id,p.rules,fail);
 if(Object.keys(p).length!==Object.keys(d).length||Object.keys(d).some(k=>!Object.hasOwn(p,k)))fail();
 if(![1,2].includes(p.version)||typeof p.name!=='string'||!p.name.trim()||p.name.length>64||/[\x00-\x1f<>]/.test(p.name)||
 !extensions.includes(p.ext)||![p.start,p.end].every(v=>typeof v==='string'&&/^[a-zA-Z0-9 ._:,+/-]{0,48}$/.test(v))||
 !['same-tool','manual','auto'].includes(p.change)||p.change==='auto'&&!allowATC(p.id)||
 !['inherit','off','flood','mist'].includes(p.coolant)||typeof p.blocks!=='boolean'||!Number.isInteger(p.number)||p.number<1||p.number>9999)fail();
 return {...p,...(p.version===2?{rules:d.rules}:{})};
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
function format({events,...result},input){
 const p=upgrade(input),id=p.id,r=p.rules,est=id==='estlcam',win=id==='winpc',tnc=id==='heidenhain';
 const simple=est||win||tnc,grbl=['grbl','grblhal','fluidnc'].includes(id),iso=['fanuc','haas'].includes(id);
 const auto=p.change==='auto',mach=id==='mach4';
 const modified=custom(p);
 check(!simple||result.wcs==='G54','Dieses Profil benötigt G54 als einzigen Bezug.','This profile requires G54 as its only work reference.');
 const lines=[],program=String(p.number).padStart(4,'0');
 if(r.wrap)lines.push('%');
 if(iso)lines.push('O'+program);
 if(tnc)lines.push('%PF'+program+' G71 *');
 let n=0,feed=null;
 function add(line){
  if(tnc&&line.startsWith('('))line='; '+line.slice(1,-1);
  const number=tnc||(p.blocks&&!est&&!grbl&&!line.startsWith('('));
  lines.push((number?'N'+(++n*r.step)+' ':'')+line+(tnc?' *':''));
 }
 const word=(letter,num)=>letter+String(num).padStart(r.digits,'0');
 const m=num=>word('M',num);
 if(p.start)add('('+p.start+')');
 for(const e of events){
  switch(e.kind){
   case 'begin':
    add(mach&&!auto&&!p.blocks&&!p.start&&!p.end?'(CNC PATHFORGE STUDIO - MACH4 3 AXIS TEST OUTPUT)':'(PATHFORGE '+id.toUpperCase()+' XYZ TEST)');
    add('('+e.job+' / '+e.title+')');
    add('(TOOL T'+e.tool+' '+e.name+' - '+(auto?'ATC REVIEW ONLY':'NO AUTOMATIC TOOL CHANGE')+')');
    break;
   case 'modes':
    if(mach)add('G21 G90 G17 G94 G40 G80');
    else if(win){add('G71');add('G90');add('G17');}
    else if(!simple)for(const cmd of ['G21','G90','G17','G94','G40','G80'])add(cmd);
    break;
   case 'stop': add(m(5));break;
   case 'cancelLength': if(!simple&&id!=='masso')add('G49');break;
   case 'frame':
    if(mach)for(const cmd of ['G50','G69','G15','G52 X0 Y0 Z0','G92.1','G97','G61'])add(cmd);
    if(!simple)add(e.wcs);
    break;
   case 'operation': add('(OP '+e.index+' - '+e.name+')');break;
   case 'verify':
   case 'change': {
    if(auto)add('T'+e.tool+' M6');
    const zero=(simple?'WORK':e.wcs)+' TOOL TIP ZERO'+(mach?' WITH G49':'');
    const note=e.kind==='change'?'MANUAL CHANGE TO TOOL T'+e.tool+' - VERIFY TOOL LENGTH AND WORK OFFSET':
      'VERIFY LOADED TOOL T'+e.tool+' AND '+(e.offset?'LENGTH OFFSET H'+e.offset:zero);
    add(m(0)+' ('+note+')');break;
   }
   case 'spindle': {
    check(!est||e.direction==='M3','Estlcam benötigt M3.','Estlcam requires M3.');
    check(!r.maxRpm||e.rpm<=r.maxRpm,'Drehzahl über Profilgrenze','RPM exceeds profile limit');
    const speed='S'+e.rpm;
    add(r.spindleFirst?m(Number(e.direction.slice(1)))+' '+speed:speed+' '+e.direction);
    feed=null;break;
   }
   case 'dwell':
    check(mach,'Anlaufzeit für dieses Profil auf 0 setzen.','Set spin-up delay to 0 for this profile.');
    add(word('G',4)+' P'+e.seconds);break;
   case 'coolant':
    check(e.mode!=='mist'||(!grbl&&!est),'M7 für dieses Profil gesperrt.','M7 unavailable with this profile.');
    add(m(e.mode==='off'?9:e.mode==='flood'?8:7));break;
   case 'rapid':
   case 'feed': {
    check(!e.offset||mach,'Werkzeuglänge manuell einmessen oder anderes Profil wählen.','Select manual tool length or a different profile.');
    let line=word('G',e.kind==='rapid'?0:1)+(e.offset?' G43 H'+e.offset:'');
    for(let i=0;i<3;i++){
     const x=e.xyz[i];if(x===null)continue;
     line+=' '+'XYZ'[i]+(tnc&&x>=0?'+':'')+x;
    }
    if(e.kind==='feed'){
     check(!r.maxFeed||e.feed<=r.maxFeed,'Vorschub über Profilgrenze','Feed exceeds profile limit');
     if(r.repeatFeed||e.feed!==feed)line+=' F'+e.feed;
     feed=e.feed;
    }
    add(line);break;
   }
   case 'end':
    if(p.end)add('('+p.end+')');
    if(r.end!=='eof')add(r.end);
    break;
   default: throw Error('Unsupported post event: '+e.kind);
  }
 }
 if(r.wrap)lines.push('%');
 const code=lines.join('\r\n')+'\r\n';
 // Replay emitted motion independently against the numeric event sequence.
 const normalized=lines.map(v=>v.replace(/^N\d+ /,'').replace(/ \*$/,'').replace(/([XYZ])\+/g,'$1'))
  .filter(v=>!/^;|^%PF|^O\d+$|^T\d+ M6$/.test(v))
  .map(v=>v==='G71'?'G21':v==='M2'?'M30':v);
 if(est||tnc)normalized.unshift('G21 G90 G17');
 if(est)normalized.push('M30');
 const audit=(root.CPFNCReplay||(typeof require==='function'?require('./nc-replay.js'):null)).inspect(normalized.join('\n'));
 let i=0,stops=0;
 const at=[null,null,null];
 for(const event of events){
  if(['verify','change'].includes(event.kind))stops++;
  if(!event.xyz)continue;
  const actual=audit.moves[i++];
  event.xyz.forEach((v,j)=>{if(v!==null)at[j]=v;});
  check(actual&&actual.motion===event.kind&&actual.to.every((x,j)=>x===at[j])&&
   (event.kind!=='feed'||actual.feed===event.feed),'Abweichende NC-Bewegung','NC movement mismatch');
 }
 check(i===audit.moves.length&&audit.manualStops.length===stops,'NC-Prüfung fehlgeschlagen','NC replay failed');
 const reviewOnly=modified||auto||capability(id,'mill')==='review';
 return {...result,code,lines:lines.length,profile:mach?'mach4-mill-3-axis-v1':id,audit,
  filename:result.filename+'-'+id+'.'+p.ext,...(reviewOnly?{reviewOnly}:{} )};
}
function capability(id,process){
 defaults(id);
 if(process==='mill')return ['winpc','fanuc','siemens','heidenhain','haas'].includes(id)?'review':'test';
 if(process==='turn')return id==='mach4'?'test':'reserved';
 if(process==='laser')return 'reserved';
 throw Error('Unknown post process');
}
function custom(p){return !!p.rules&&JSON.stringify(p.rules)!==JSON.stringify(rules(p.id));}
const api={custom,rules,upgrade,capability,catalog,extensions,tr,validate,defaults,allowATC,library,save,format};
root.CPFPostProfiles=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(globalThis);
