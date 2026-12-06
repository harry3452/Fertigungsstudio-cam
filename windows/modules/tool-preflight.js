/* Conservative dimensional NC preflight; not a collision detector. Apache-2.0. */
(function(root){'use strict';
const en=()=>root.FertigungsstudioI18n?.getLanguage?.()==='en'||root.document?.documentElement?.lang==='en';
function check(input){const t=input.tool||{},d=input.path,p=input.project,errors=[],warnings=[],text=(de,english)=>en()?english:de,valid=v=>typeof v==='number'&&Number.isFinite(v)&&v>0&&v<=100000;
for(const [key,de,english]of [['diameter','Schneidendurchmesser','Cutting diameter'],['shaftDiameter','Schaftdurchmesser','Shank diameter'],['cutLength','Schneidenlänge','Cutting length'],['totalLength','Gesamtlänge','Overall length'],['stickout','Auskragung ab Halter','Stickout from holder']])if(!valid(t[key]))errors.push(text(de,english)+text(': positive Maßangabe in mm fehlt.',': positive dimension in mm required.'));
if(valid(t.cutLength)&&valid(t.totalLength)&&t.cutLength>t.totalLength)errors.push(text('Schneidenlänge ist größer als Gesamtlänge.','Cutting length exceeds overall length.'));
if(valid(t.stickout)&&valid(t.totalLength)&&t.stickout>=t.totalLength)errors.push(text('Auskragung muss kleiner als Gesamtlänge sein; Einspannlänge fehlt.','Stickout must be less than overall length; no clamping length remains.'));
if(valid(t.stickout)&&valid(t.cutLength)&&t.stickout<t.cutLength)errors.push(text('Auskragung ist kürzer als Schneidenlänge.','Stickout is shorter than cutting length.'));
let depth=0;if(d?.moves&&p?.stock){let z=Infinity;for(const m of d.moves)if(m.motion==='feed')z=Math.min(z,m.to[2]);depth=Math.max(0,p.stock.z-z);if(valid(t.cutLength)&&depth>t.cutLength+1e-7)errors.push(text('Bearbeitungstiefe ab Rohteiloberseite überschreitet Schneidenlänge: ','Depth from stock top exceeds cutting length: ')+Number(depth.toFixed(4))+' > '+t.cutLength+' mm.');if(valid(t.stickout)&&depth>=t.stickout-1e-7)errors.push(text('Auskragung reicht nicht über die Bearbeitungstiefe hinaus.','Stickout does not extend beyond machining depth.'));}
const h=input.holder;if(t.holderId!=null&&t.holderId!==''&&!h)errors.push(text('Zugeordneter Halter fehlt. Halterzuordnung prüfen.','Assigned holder is missing. Check holder assignment.'));
if(h){for(const [key,de,english]of [['diameter','Halterdurchmesser','Holder diameter'],['length','Halterlänge','Holder length']])if(!valid(h[key]))errors.push(text(de,english)+text(': positive Maßangabe in mm fehlt.',': positive dimension in mm required.'));}else warnings.push(text('Kein Halter zugeordnet: Haltermaße nicht geprüft.','No holder assigned: holder dimensions not checked.'));
warnings.push(text('Maßprüfung ab Rohteiloberseite; keine geometrische Kollisionsprüfung.','Dimensional check from stock top; no geometric collision check.'));
return {errors,warnings,depth};}
function assert(input){const result=check(input);if(result.errors.length){const e=new Error((en()?'Tool check: ':'Werkzeugprüfung: ')+result.errors.join(' '));e.code='CPF_TOOL_PREFLIGHT';throw e;}return result;}
const api={check,assert};root.CPFToolPreflight=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(globalThis);
