/* Generic machine architectures and validated project snapshots. Apache-2.0. */
(function(root){'use strict';
const types=[
{id:'portal-3',label:'Portalfräse',en:'Gantry mill',group:'milling',axes:'3 Achsen · XYZ',axesEn:'3 axes · XYZ',post3:true,shape:'gantry'},
{id:'vertical-3',label:'Vertikalfräse',en:'Vertical machining centre',group:'milling',axes:'3 Achsen · XYZ',axesEn:'3 axes · XYZ',post3:true,shape:'vertical'},
{id:'horizontal-3',label:'Horizontalfräse',en:'Horizontal machining centre',group:'milling',axes:'3 Achsen · XYZ',axesEn:'3 axes · XYZ',post3:true,shape:'horizontal'},
{id:'mill-4',label:'Fräse mit Rundachse',en:'Mill with rotary axis',group:'milling',axes:'4 Achsen · XYZ + Rundachse',axesEn:'4 axes · XYZ + rotary axis',post3:false,shape:'four'},
{id:'five-table-table',label:'5 Achsen · Tisch / Tisch',en:'5 axes · table / table',group:'milling',axes:'Dreh- und Schwenktisch',axesEn:'Rotary and tilting table',post3:false,shape:'table-table'},
{id:'five-head-table',label:'5 Achsen · Kopf / Tisch',en:'5 axes · head / table',group:'milling',axes:'Schwenkkopf und Drehtisch',axesEn:'Swivelling head and rotary table',post3:false,shape:'head-table'},
{id:'five-head-head',label:'5 Achsen · Kopf / Kopf',en:'5 axes · head / head',group:'milling',axes:'Zwei Rundachsen im Fräskopf',axesEn:'Two rotary axes in the milling head',post3:false,shape:'head-head'},
{id:'lathe-2',label:'Drehmaschine',en:'Lathe',group:'turning',axes:'2 Achsen · XZ',axesEn:'2 axes · XZ',post3:false,shape:'lathe'},
{id:'mill-turn',label:'Dreh-Fräszentrum',en:'Mill-turn centre',group:'turning',axes:'Drehen und angetriebene Werkzeuge',axesEn:'Turning and live tooling',post3:false,shape:'mill-turn'},
{id:'laser-2',label:'Laserschneider',en:'Laser cutter',group:'laser',axes:'2D · XY',axesEn:'2D · XY',post3:false,shape:'laser'}];
function def(id){return types.find(t=>t.id===id)||null;}

const limitKeys=['maxRpm','maxCuttingFeed','maxPlungeFeed'];
const en=()=>root.FertigungsstudioI18n?.getLanguage?.()==='en'||root.document?.documentElement?.lang==='en';
const labels={maxRpm:['Maximale Drehzahl','Maximum spindle speed'],maxCuttingFeed:['Maximaler Schnittvorschub','Maximum cutting feed'],maxPlungeFeed:['Maximaler Eintauchvorschub','Maximum plunge feed']};
function validateLimits(limits){if(limits===undefined)return;if(!limits||typeof limits!=='object'||Array.isArray(limits)||Object.keys(limits).some(k=>!limitKeys.includes(k)))throw Error('Ungültige Maschinengrenzen / Invalid machine limits.');for(const key of limitKeys){const v=limits[key];if(v==null)continue;if(typeof v!=='number'||!Number.isFinite(v)||v<=0||v>1000000||key==='maxRpm'&&!Number.isInteger(v))throw Error(labels[key][en()?1:0]+(en()?': enter a positive number (RPM must be an integer).':': positive Zahl eingeben (Drehzahl ganzzahlig).'));}}
function hasLimits(p){return !!p?.limits&&limitKeys.some(k=>p.limits[k]!=null);}
function limitRows(p){return limitKeys.map(key=>({key,label:labels[key][en()?1:0],value:p?.limits?.[key]??null,unit:key==='maxRpm'?'1/min':'mm/min'}));}
function assertLimits(p,options,path){if(p==null)return;validate(p);if(!hasLimits(p))return;const values={maxRpm:options.rpm,maxCuttingFeed:path.cutting_feed,maxPlungeFeed:path.plunge_feed},violations=[];for(const row of limitRows(p)){const value=values[row.key];if(row.value==null||!Number.isFinite(value))continue;const emitted=row.key==='maxRpm'?value:Number(value.toFixed(options.precision)),checked=Math.max(value,emitted);if(checked>row.value){const format=n=>Number(n).toLocaleString(en()?'en':'de',{maximumFractionDigits:8});violations.push(row.label+': '+format(checked)+' > '+format(row.value)+' '+row.unit);}}if(violations.length){const error=new Error((en()?'Machine limits exceeded: ':'Maschinengrenzen überschritten: ')+violations.join(' · '));error.code='CPF_MACHINE_LIMIT';error.violations=violations;throw error;}}

function validate(p){if(!p||typeof p!=='object'||Array.isArray(p)||p.version!==1||typeof p.id!=='string'||!/^[a-zA-Z0-9_-]{1,90}$/.test(p.id)||!def(p.typeId)||typeof p.name!=='string'||!p.name.trim()||p.name.length>120||typeof p.notes!=='string'||p.notes.length>1500)throw Error('Ungültiges Maschinenprofil / Invalid machine profile.');validateLimits(p.limits);return p;}
const clone=p=>JSON.parse(JSON.stringify(validate(p)));
function seeds(){return types.map(t=>({version:1,id:'standard-'+t.id,typeId:t.id,name:t.label,notes:'',standard:true}));}
const KEY='cpf-machine-library-v1';
function load(){try{const v=JSON.parse(root.localStorage?.getItem(KEY)||'null');if(v?.version===1&&Array.isArray(v.profiles)&&v.profiles.length<=100){const ids=new Set();for(const p of v.profiles){validate(p);if(ids.has(p.id))throw Error();ids.add(p.id);}return {version:1,profiles:v.profiles.map(clone),lastId:ids.has(v.lastId)?v.lastId:null};}}catch{}return {version:1,profiles:seeds(),lastId:null};}
function save(v){if(v.version!==1||!Array.isArray(v.profiles)||v.profiles.length>100)throw Error('Maximal 100 Maschinen / Maximum 100 machines.');const ids=new Set();for(const p of v.profiles){validate(p);if(ids.has(p.id))throw Error('Doppelte Maschine / Duplicate machine.');ids.add(p.id);}if(v.lastId!==null&&!ids.has(v.lastId))throw Error('Unbekannte Vorgabe / Unknown default.');root.localStorage.setItem(KEY,JSON.stringify(v));}
function defaultMachine(){const v=load(),p=v.profiles.find(p=>p.id===v.lastId);return p?clone(p):null;}
function assertPost(p){if(p===undefined||p===null)return;validate(p);if(!def(p.typeId).post3)throw Error('Für diese Maschinenbauart ist noch kein passender NC-Post verfügbar. / No NC post is available for this machine architecture yet.');}
const api={types,def,validate,clone,seeds,load,save,defaultMachine,assertPost,validateLimits,hasLimits,limitRows,assertLimits,initialProject(){const p=defaultMachine();return p?{machine:p}:{};}};root.CPFMachineProfiles=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(globalThis);
