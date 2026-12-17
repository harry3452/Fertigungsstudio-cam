/* Local profile library. Imported profiles are data only. */
(function(root){'use strict';
const api=root.CPFPostProfiles,{tr,validate,defaults,allowATC}=api;
const el=id=>document.getElementById(id);
function fill(select,db){
 select.replaceChildren();
 for(const [key,p] of Object.entries(db.list))select.add(new Option(p.name,key));
 select.value=db.selected;
}
function note(p){
 let text=tr('3 Achsen · Fräsen und Bohren · Testprofil','3 axes · milling and drilling · test profile');
 if(p.id==='estlcam'||p.id==='winpc')text+=tr(' · mm, mm/min und Werkstücknullpunkt in der Steuerung prüfen.',' · Check mm, mm/min and work zero on the controller.');
 if(p.id==='estlcam')text+=tr(' Drehzahl extern prüfen.',' Verify spindle speed externally.');
 if(p.id!=='mach4')text+=tr(' · Manuelle Länge, Anlaufzeit 0 s.',' · Manual length, spin-up 0 s.');
 if(api.custom(p)||p.change==='auto'||api.capability(p.id,'mill')==='review')text+=tr(' · Nur Textvorschau',' · Text preview only');
 return text;
}
const prefKey=id=>'cpf-post-basics-v1:'+id;
function configured(id){try{return localStorage.getItem(prefKey(id))!==null}catch{return false}}
function basics(id){
 let v={};try{v=JSON.parse(localStorage.getItem(prefKey(id)))||{};}catch{}
 return {rpm:Number.isInteger(v.rpm)&&v.rpm>0&&v.rpm<=1000000?v.rpm:'',
  lengthMode:['table','manual-zero'].includes(v.lengthMode)?v.lengthMode:'',
  spindle:['M3','M4'].includes(v.spindle)?v.spindle:'',
  spinup:Number.isFinite(v.spinup)&&v.spinup>=0&&v.spinup<=600?v.spinup:0,
  precision:[3,4,5,6].includes(v.precision)?v.precision:4};
}
function basicFields(){
 return '<h3>'+tr('Lokale Grundeinstellungen','Local defaults')+'</h3><div class="ppgrid">'+
 '<label>'+tr('Ersatzdrehzahl (1/min)','Fallback RPM')+'<input id="pp-rpm" type="number" min="1" max="1000000" step="1"></label>'+
 '<label>'+tr('Werkzeuglängenbezug','Tool length mode')+'<select id="pp-lengthMode"><option value="">–</option><option value="manual-zero">'+tr('Werkzeugspitze · G49','Tool tip · G49')+'</option><option value="table">'+tr('Längentabelle · G43 H','Length table · G43 H')+'</option></select></label>'+
 '<label>'+tr('Spindelrichtung ohne Vorgabe','Fallback spindle direction')+'<select id="pp-spindle"><option value="">–</option><option>M3</option><option>M4</option></select></label>'+
 '<label>'+tr('Spindel-Anlaufzeit (s)','Spin-up (s)')+'<input id="pp-spinup" type="number" min="0" max="600" step="0.001"></label>'+
 '<label>'+tr('Nachkommastellen','Decimal places')+'<select id="pp-precision"><option>3</option><option>4</option><option>5</option><option>6</option></select></label></div>';
}
function current(){
 const db=api.library(),k=el('cpf-post-active')?.value||db.selected;
 if(!Object.hasOwn(db.list,k))throw Error(tr('Profil erneut wählen','Reselect profile'));
 return validate(db.list[k]);
}
function attach(){
 const select=el('cpf-post-active');
 if(!select)return;
 const db=api.library();
 fill(select,db);
 function refresh(changed){
  const p=current(),tool=el('nc-tool-change');
  el('cpf-post-note').textContent=note(p);
  if(tool){
   tool.querySelector('option[value=auto]')?.remove();
   if(allowATC(p.id))tool.add(new Option(tr('Automatisch · nur Vorschau','Automatic · preview only'),'auto'));
   if(changed||p.change!=='same-tool')tool.value=p.change;
  }
  if(p.coolant!=='inherit')el('nc-coolant').value=p.coolant;

  if(changed){el('nc-code').value='';el('nc-export').disabled=true;el('nc-summary').textContent='';}
 }
 select.onchange=()=>{
  const data=api.library();data.selected=select.value;
  try{api.save(data);refresh(true);}catch(e){select.value=db.selected;root.FertigungsstudioNotices?.show(e.message);}
 };
 refresh(false);
}
function layoutProperties(dialog){
 const head=dialog.querySelector('.studio-modal-head'),bar=dialog.querySelector('.pprow');
 const scroller=document.createElement('section');scroller.className='pp-properties';
 const header=document.createElement('div');header.className='pp-heading';
 header.innerHTML='<span>'+tr('Eigenschaft','Property')+'</span><span>'+tr('Wert','Value')+'</span>';
 scroller.append(header);
 for(const item of [...dialog.children]){
  if(item===el('pp-status'))break;
  if(item===head||item===bar||item.tagName==='STYLE'||item.contains(el('pp-select')))continue;
  if(item.tagName==='DETAILS')item.open=true;
  scroller.append(item);
 }
 bar.after(scroller);
 const style=document.createElement('style');
 style.textContent=`
 #cpf-post-library{display:flex;flex-direction:column;overflow:hidden!important;max-height:90vh!important;box-sizing:border-box}
 #cpf-post-library:not([open]){display:none}
 #cpf-post-library .pp-properties{flex:1 1 auto;min-height:0;overflow:auto;scrollbar-gutter:stable;border:1px solid var(--studio-line);border-radius:6px;padding:0 10px 8px}
 #cpf-post-library .pp-properties .ppgrid{display:block;margin:0!important}
 #cpf-post-library .pp-properties label,#cpf-post-library .pp-heading{display:grid;grid-template-columns: minmax(0,1.3fr) minmax(0,1fr);align-items:center;gap:8px;min-height:34px;padding:3px 4px;border-bottom:1px solid var(--studio-line)}
 #cpf-post-library .pp-heading{position:sticky;top:0;z-index:2;background:var(--studio-panel,#243447);font-weight:bold;font-size:13px}
 #cpf-post-library .pp-properties :is(select,input:not([type=checkbox])){width:100%;padding:5px;box-sizing:border-box}
 #cpf-post-library .pp-properties input[type=checkbox]{justify-self:start}
 #cpf-post-library .pprow{margin:6px 0;gap:5px}
 #cpf-post-library #pp-status{margin:3px 0;max-height:4em;overflow:auto}
 #cpf-post-library .pp-properties :is(summary,h3){font-size:13px;margin:9px 0}
 #nc-form .nc-source{font-size:12px}
 #nc-form details>summary{cursor:pointer;padding:6px 4px;font-weight:600}
 `;
 dialog.append(style);
}
function open(){
 const db=api.library(),dialog=document.createElement('dialog');
 dialog.id='cpf-post-library';
 dialog.style.cssText='max-width:min(94vw,620px);width:590px;max-height:88vh;overflow:auto;background:var(--studio-bg,#fff);color:var(--studio-ink,#182635);border:1px solid var(--studio-line);border-radius:10px;padding:18px';
 dialog.innerHTML='<style>#cpf-post-library label{display:grid;gap:4px;font-size:13px}#cpf-post-library :is(input,select,button){min-width:0;max-width:100%;padding:8px;border:1px solid var(--studio-line);border-radius:5px;background:var(--studio-card,var(--studio-bg,#fff));color:inherit}#cpf-post-library option{color:CanvasText;background:Canvas}#cpf-post-library button{cursor:pointer}#cpf-post-library .pprow{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}#cpf-post-library .ppgrid{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(190px,1fr))}</style>'+
 '<div class="studio-modal-head"><h2>'+tr('Postprozessoren','Post processors')+'</h2><button id="pp-close">✕</button></div>'+
 '<label>'+tr('Steuerung · Fräsen und Bohren','Controller · milling and drilling')+'<select id="pp-select"></select></label>'+
 '<div class="pprow"><button id="pp-copy">'+tr('Kopieren','Copy')+'</button><button id="pp-delete">'+tr('Kopie entfernen','Remove copy')+'</button><button id="pp-import">'+tr('Importieren','Import')+'</button><input id="pp-file" hidden type="file" accept=".json"><button id="pp-export">'+tr('Profil exportieren','Export profile')+'</button></div>'+
 '<div class="ppgrid"><label>Name<input id="pp-name" maxlength="64"></label><label>'+tr('Dateiendung','Extension')+'<select id="pp-ext"></select></label>'+
 '<label>'+tr('Werkzeugwechsel im Setup','Setup tool changes')+'<select id="pp-change"></select></label><label>'+tr('Kühlmittel','Coolant')+'<select id="pp-coolant"></select></label>'+
 '<label>'+tr('Programmstart · Kommentar','Start comment')+'<input id="pp-start" maxlength="48"></label><label>'+tr('Programmende · Kommentar','End comment')+'<input id="pp-end" maxlength="48"></label>'+
 '<label>'+tr('Programmnummer','Program number')+'<input type="number" min="1" max="9999" id="pp-number"></label><label>'+tr('Satznummern','Block numbers')+'<input type="checkbox" id="pp-blocks"></label></div>'+
 '<details style="margin-top:12px"><summary style="cursor:pointer">'+tr('Ausgaberegeln und Grenzen','Output rules and limits')+'</summary><div class="ppgrid" style="margin:12px 0">'+
 '<label>'+tr('G- und M-Befehle','G and M codes')+'<select id="pp-digits"><option value="1">G1 / M3</option><option value="2">G01 / M03</option></select></label>'+
 '<label>'+tr('Satznummernschritt','Block increment')+'<select id="pp-step">'+[1,5,10,20,100].map(v=>'<option>'+v+'</option>').join('')+'</select></label>'+
 '<label>'+tr('Spindel vor Drehzahl','Spindle before speed')+'<input id="pp-spindleFirst" type="checkbox"></label>'+
 '<label>'+tr('Vorschub in jedem Schnittsatz','Feed on every cutting block')+'<input id="pp-repeatFeed" type="checkbox"></label>'+
 '<label>'+tr('Programmabschluss','Program end')+'<select id="pp-termination"></select></label>'+
 '<label>'+tr('Prozentzeichen am Anfang und Ende','Percent delimiters')+'<input id="pp-wrap" type="checkbox"></label>'+
 '<label>'+tr('Max. Drehzahl (U/min)','Max. speed (rpm)')+'<input id="pp-maxRpm" type="number" min="0" max="1000000"></label>'+
 '<label>'+tr('Max. Vorschub (mm/min)','Max. feed (mm/min)')+'<input id="pp-maxFeed" type="number" min="0" max="1000000"></label></div>'+
 '<small>'+tr('0 bedeutet keine zusätzliche Profilgrenze. Abweichende Regeln sind nur für Textvorschauen freigegeben.','0 means no extra profile limit. Modified rules are for text previews only.')+'</small></details>'+
 '<div class="pprow"><button id="pp-test">'+tr('Profil prüfen','Check profile')+'</button></div>'+
 '<pre data-cpf-no-translate id="pp-result" hidden style="max-height:180px;overflow:auto;font-size:12px"></pre>'+
 basicFields()+'<p id="pp-note"></p><small>'+tr('Änderungen an Standardprofilen werden als Kopie gespeichert. Kommentare nur ASCII ohne Klammern. Drehen hat einen eigenen Mach4-Post. Laser ist vorbereitet, ohne Ausgabe.','Changes to presets are saved as copies. ASCII comments without parentheses only. Turning uses its own Mach4 post. Laser is reserved, with no output.')+'</small>'+
 '<p id="pp-status" role="alert"></p><div class="pprow"><button id="pp-cancel">'+tr('Abbrechen','Cancel')+'</button><button id="pp-save" style="background:#08775e;color:white">'+tr('Übernehmen','Apply')+'</button></div>';
 document.body.append(dialog);layoutProperties(dialog);
 dialog.onclose=()=>dialog.remove();
 const select=el('pp-select'),status=el('pp-status'),fields=['name','ext','change','coolant','start','end','number','blocks'];
 const field=k=>el('pp-'+k);
 for(const ext of api.extensions)field('ext').add(new Option('.'+ext,ext));
 for(const [v,a,b] of [['inherit','Aus Bearbeitung','From operation'],['off','Aus','Off'],['mist','Nebel','Mist'],['flood','Flut','Flood']])field('coolant').add(new Option(tr(a,b),v));
 const controls=['digits','step','spindleFirst','repeatFeed','termination','wrap','maxRpm','maxFeed'];
 const prop=k=>k==='termination'?'end':k;
 function clearTest(){el('pp-result').hidden=true;el('pp-result').textContent='';status.textContent='';}
 dialog.addEventListener('input',clearTest);
 function show(){
  clearTest();
  for(const [k,v] of Object.entries(basics(db.selected)))field(k).value=v||({lengthMode:'manual-zero',spindle:'M3'}[k]??v);
  fill(select,db);status.textContent='';
  const p=db.list[db.selected],change=field('change');
  change.replaceChildren(new Option(tr('Nur ein Werkzeug','Single tool only'),'same-tool'),new Option(tr('Manuell','Manual'),'manual'));
  if(allowATC(p.id))change.add(new Option(tr('Automatisch · nur Vorschau','Automatic · preview only'),'auto'));
  for(const k of fields)field(k)[k==='blocks'?'checked':'value']=p[k];
  field('number').disabled=!['haas','fanuc','heidenhain'].includes(p.id);
  field('blocks').disabled=['heidenhain','estlcam','grbl','grblhal','fluidnc'].includes(p.id);
  const r=api.upgrade(p).rules;
  const endings=p.id==='estlcam'?['eof']:['M2','M30'];
  field('termination').replaceChildren(...endings.map(x=>new Option(x,x)));
  for(const k of controls){
   const el=field(k);
   el[el.type==='checkbox'?'checked':'value']=r[prop(k)];
   el.disabled=(['estlcam','heidenhain'].includes(p.id)&&['wrap','digits','termination','spindleFirst'].includes(k))
    ||(k==='step'&&['estlcam','grbl','grblhal','fluidnc'].includes(p.id));
  }
  el('pp-delete').disabled=!db.selected.startsWith('copy-');
  const state=v=>v==='reserved'?tr('vorbereitet','reserved'):v==='review'?tr('nur Vorschau','preview only'):tr('Testpost','test post');
  el('pp-note').textContent=note(p)+' · '+tr('Drehen','Turning')+' '+state(api.capability(p.id,'turn'))+' · Laser '+state(api.capability(p.id,'laser'));
  field('change').onchange=()=>{el('pp-note').textContent=note({...p,change:change.value});};
 }
 function read(){
  const p={...db.list[db.selected]};
  for(const k of fields)p[k]=k==='blocks'?field(k).checked:k==='number'?field(k).valueAsNumber:field(k).value.trim();
  const r=api.rules(p.id);
  for(const k of controls){
   const el=field(k);
   r[prop(k)]=el.type==='checkbox'?el.checked:k==='termination'?el.value:el.value===''?NaN:Number(el.value);
  }
  if(p.version===2||api.custom({id:p.id,rules:r})){p.version=2;p.rules=r;}
  return validate(p);
 }
 function copy(p){
  db.selected='copy-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,8);
  db.list[db.selected]=p;show();
 }
 const guard=fn=>async()=>{try{await fn();}catch(e){status.textContent=e.message;}};
 select.onchange=()=>{db.selected=select.value;show();};
 el('pp-copy').onclick=guard(()=>{const p=read();copy({...p,name:p.name.slice(0,51)+tr(' · Kopie',' · Copy')});});
 el('pp-delete').onclick=()=>{if(db.selected.startsWith('copy-')){delete db.list[db.selected];db.selected='mach4';show();}};
 el('pp-import').onclick=()=>el('pp-file').click();
 el('pp-file').onchange=guard(async()=>{
  const file=el('pp-file').files[0];if(!file)return;
  if(file.size>8192)throw Error(tr('Profil zu groß','Profile too large'));
  const p=validate(JSON.parse(await file.text()));
  if(dialog.open){copy(p);status.textContent=tr('Import geprüft. Zum Speichern übernehmen.','Import checked. Apply to save.');}
 });
 el('pp-test').onclick=guard(()=>{
  clearTest();
  const report=root.CPFPostCheck.inspect(read());
  status.textContent=tr('Beispiel geprüft · Einzelbahn / Setup · Bewegungen ','Sample checked · single / setup · moves ')+report.single+' / '+report.setup+tr(' · Keine Maschinenfreigabe',' · No machine approval');
  const box=el('pp-result');box.textContent=report.preview;box.hidden=false;
 });
 el('pp-export').onclick=guard(()=>{
  const p=api.upgrade(read()),a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([JSON.stringify(p,null,2)],{type:'application/json'}));
  a.download='PathForge-'+p.name.replace(/[^a-zA-Z0-9_-]+/g,'-')+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000);
 });
 el('pp-close').onclick=el('pp-cancel').onclick=()=>dialog.close();
 el('pp-save').onclick=guard(()=>{
  const values={};
  for(const k of Object.keys(basics(db.selected))){
   const input=field(k);
   if(!input.reportValidity()){input.scrollIntoView({block:'center'});return;}
   values[k]=['rpm','spinup','precision'].includes(k)&&input.value!==''?Number(input.value):input.value;
  }
  const p=read();
  if(!db.selected.startsWith('copy-')&&JSON.stringify(p)!==JSON.stringify(defaults(p.id))){
   if(p.name===defaults(p.id).name)p.name+=' · '+tr('Eigene','Custom');
   copy(p);
  }else db.list[db.selected]=p;
  api.save(db);localStorage.setItem(prefKey(db.selected),JSON.stringify(values));dialog.close();
  if(el('cpf-post-active')){attach();el('cpf-post-active').dispatchEvent(new Event('change',{bubbles:true}));}
 });
 show();dialog.showModal();
}
document.addEventListener('click',e=>{if(e.target.closest('#cpf-post-manage,#cpf-post-edit'))open();});
root.CPFPostLibrary={open,attach,current,basics,configured};
})(globalThis);
