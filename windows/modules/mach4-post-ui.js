/* Mach4 post editor, shared left sidebar. No connection to a controller. */
(function(root){'use strict';const studio=root.FertigungsstudioStudio,core=root.CNCPathForgeMach4Post;if(!studio||!core)return;let active=null;const scopes=new WeakMap();const $=id=>document.getElementById(id),esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function message(text,error=false){const n=$('nc-message');if(!n)return;n.textContent=text;n.classList.toggle('studio-error',error);if(error)root.FertigungsstudioNotices?.show(text,n);}
function liveForm(s){
 return !!s&&s.form.isConnected&&$('nc-form')===s.form&&$('studioDialog').open&&$('studioDialog').contains(s.form);
}
function validSession(s){
 return liveForm(s)&&$('nc-scope')?.value===s.scope&&studio.project()===s.project&&
  (s.scope==='setup'||studio.currentOperation()?.id===s.id);
}
function ready(s){
 if(!liveForm(s))return false;
 if(validSession(s))return true;
 const tr=root.CPFPostProfiles.tr,p=studio.project(),scope=$('nc-scope')?.value;
 const projectChanged=p!==s.project;
 const reason=projectChanged?tr('Projekt geändert.','Project changed.'):
  scope!==s.scope?tr('Ausgabeumfang geändert.','Output scope changed.'):
  tr('Aktive Bearbeitung geändert.','Active operation changed.');
 invalidate(s);
 root.CNCPathForgePostUI.open(projectChanged?undefined:scope==='setup'?'setup':'single');
 if($('nc-message')&&$('nc-form')!==s.form){
  message(reason+' '+tr('Auswahl aktualisiert. Bitte Einstellungen prüfen und erneut bestätigen.','Selection refreshed. Review the settings and confirm again.'));
  $('nc-output-scope')?.scrollIntoView({block:'nearest'});
 }
 return false;
}
function invalidate(s){s.generated=null;if($('nc-code'))$('nc-code').value='';if($('nc-export'))$('nc-export').disabled=true;if($('nc-summary'))$('nc-summary').textContent='';}
const tr=(a,b)=>root.CPFPostProfiles.tr(a,b);
function rpmValue(v){
 const n=Math.round(Number(v));return Number.isFinite(n)&&n>0&&n<=1000000?n:null;
}
function speeds(s,pref){
 const p=s.project,ops=s.scope==='setup'?p.operations:p.operations.filter(op=>op.id===s.id);
 s.speeds=ops.map(op=>{
  const id=root.CNCPathForgeMach4Strategies.config(op)?.toolId,t=p.tools.find(t=>t.id===id);
  const ts=op.toolSettings,cfg=root.CNCPathForgeMach4Strategies.config(op);
  const fromOp=rpmValue(op.strategy?.params?.rpm)??rpmValue(cfg?.rpm)??(ts&&(ts.toolId==null||ts.toolId===id)&&(ts.materialId==null||ts.materialId===p.stock.materialId)?rpmValue(ts.rpm):null);
  const toolRpm=t&&root.FertigungsstudioToolRecommendations?.propose(t,p.stock.materialId)?.rpm;
  const rpm=fromOp??rpmValue(pref.rpm)??rpmValue(toolRpm);
  return {op:op.id,toolId:id,rpm};
 });
 const field=$('nc-rpm'),all=new Set(s.speeds.map(v=>v.rpm));
 field.value=all.size===1?s.speeds[0]?.rpm??'':'';
 s.initialRpm=field.value;field.placeholder=all.has(null)?tr('Drehzahl eingeben','Enter RPM'):tr('Je Bearbeitung','Per operation');
 $('nc-speed-note').textContent=s.scope==='setup'?tr('Leer = je Strategie · Eingabe für alle','Blank = per operation · enter to override all'):'';
}
function options(){
 const num=id=>{const text=$(id).value.trim().replace(',','.');return text===''?NaN:Number(text);};
 const s=active,setup=s.scope==='setup',field=$('nc-rpm');
 const override=field.value!==''||field.validity.badInput;
 const rpm=override?num('nc-rpm'):setup?s.speeds[0]?.rpm:null;
 if(!Number.isInteger(rpm)||rpm<1||rpm>1000000||(!override&&s.speeds.some(x=>!x.rpm))){
  field.focus();throw Error(tr('Positive ganze Drehzahl eingeben. Die Eingabe gilt für die gesamte Auswahl.','Enter a positive integer RPM for the setup.'));
 }
 const table=$('nc-length-mode').value==='table';
 const byOperation={},toolOffsets={};
 if(setup)for(const x of s.speeds){
  const row=$('nc-multi-tools').querySelector('[data-nc-setup-tool="'+x.toolId+'"]');
  const offset=Number(row?.querySelector('[data-nc-h]')?.value);
  if(table){
   if(!Number.isInteger(offset)||offset<1||offset>9999){row?.querySelector('[data-nc-h]')?.focus();throw Error(tr('H-Nummer prüfen für T','Check H offset for T')+x.toolId);}
   toolOffsets[x.toolId]=offset;
  }
  byOperation[x.op]={toolId:x.toolId,rpm:override?rpm:x.rpm,...(table?{offset}:{})};
 }
 if(!$('nc-length-mode').value){$('nc-length-mode').closest('details').open=true;$('nc-length-mode').focus();}
 const base=core.validateOptions({rpm,lengthMode:$('nc-length-mode').value,offset:setup&&table?toolOffsets[s.speeds[0].toolId]:num('nc-offset'),coolant:$('nc-coolant').value,spinup:num('nc-spinup'),precision:num('nc-precision'),spindle:$('nc-spindle').value});
 const post=root.CPFPostLibrary.current();
 if(!setup)return {...base,post:{...post,change:'same-tool'}};
 const change=$('nc-tool-change').value;
 return {...base,post:{...post,change},toolChangeMode:change==='auto'?'manual':change,byOperation,toolOffsets};
}
function compact(s,saved,length){
 const form=s.form,setup=s.scope==='setup',grid=$('nc-rpm').closest('.studio-modal-grid');
 const details=document.createElement('details'),summary=document.createElement('summary');
 summary.textContent=tr('Bearbeitungen und Prüfhinweise','Operations and checks');details.append(summary);
 const actions=$('nc-generate').parentElement;
 form.insertBefore(details,actions);
 const overview=form.querySelector('dl.nc-source');
 if(overview.previousElementSibling?.tagName==='P')overview.previousElementSibling.remove();
 details.append(overview,$('nc-machine-limits'));
 for(const note of form.querySelectorAll('p.nc-note'))if(note.id!=='cpf-post-note')details.append(note);
 const basic=document.createElement('details');
 basic.innerHTML='<summary>'+tr('Postwerte für diese Ausgabe','Settings for this output')+'</summary>';
 grid.after(basic);
 for(const id of ['nc-length-mode','nc-coolant','nc-spinup','nc-precision'])basic.append($(id).closest('label'));
 const note=document.createElement('small');note.id='nc-speed-note';$('nc-rpm').closest('label').append(note);
 if(setup){
  const extra=$('nc-multi-tools');
  grid.insertBefore(extra.querySelector('label'),$('nc-offset-row'));
  basic.after(extra);
 }
 const top=document.createElement('div');top.className='studio-modal-grid';
 form.insertBefore(top,$('cpf-post-active').closest('label'));top.append($('cpf-post-active').closest('label'),$('cpf-post-edit'));
 $('nc-code').rows=6;
 const refresh=initial=>{
  const pref=root.CPFPostLibrary.basics($('cpf-post-active').value);
  const post=root.CPFPostLibrary.current();
  const old=initial?saved:{},configured=root.CPFPostLibrary.configured($('cpf-post-active').value);
  $('nc-length-mode').value=pref.lengthMode||old.lengthMode||'manual-zero';
  $('nc-spindle').value=pref.spindle||old.spindle||'M3';
  $('nc-spinup').value=configured?pref.spinup:old.spinup??pref.spinup;
  $('nc-precision').value=String(configured?pref.precision:old.precision??pref.precision);
  if(post.coolant==='inherit'&&!initial)$('nc-coolant').value=old.coolant||'off';
  basic.open=!$('nc-length-mode').value;
  speeds(s,pref);length();
 };
 $('cpf-post-active').addEventListener('change',()=>refresh(false));
 refresh(true);
}
function source(s){const api=root.FertigungsstudioOperationSimulation;return s.scope==='setup'?api.getPostSetupSources():api.getPostSource(s.id);}
function sourceStamp(data){return JSON.stringify((Array.isArray(data)?data:[data]).map(x=>[x.operation.id,x.stamp,x.project?.machine??null,x.tool,x.holder??null]));}
function apply(s,{post,...o}){if(post.change==='auto')o.toolChangeMode='same-tool';if(!validSession(s))throw Error(root.CPFPostProfiles.tr('Auswahl während der Berechnung geändert.','Selection changed during calculation.'));const p=s.project,op=s.scope==='setup'?p.operations[0]:p.operations.find(x=>x.id===s.id),toolId=root.CNCPathForgeMach4Strategies.config(op)?.toolId;if(!p.nc||p.nc.version!==1||p.nc.profile!==core.PROFILE||!p.nc.byOperation||Array.isArray(p.nc.byOperation)||typeof p.nc.byOperation!=='object')p.nc={version:1,profile:core.PROFILE,byOperation:{}};if(s.scope==='setup')p.nc.setup={toolId,materialId:p.stock.materialId,...o};else p.nc.byOperation[s.id]={toolId,materialId:p.stock.materialId,...o};studio.touch();}
function failure(s,e){invalidate(s);message((e.operationName?e.operationName+': ':'')+(root.FertigungsstudioI18n?.translate('NC nicht erzeugt: '+e.message)||'NC nicht erzeugt: '+e.message),true);}
function generate(s){try{if(!ready(s))return;if(resumeAfterToolEdit(s))return;
if(s.scope==='setup'&&$('nc-tool-change').value==='same-tool'&&new Set(s.project.operations.map(op=>root.CNCPathForgeMach4Strategies.config(op)?.toolId).filter(id=>id!=null)).size>1){
 $('nc-tool-change').focus();
 throw Error(root.CPFPostProfiles.tr('Mehrere Werkzeuge im Setup. Für manuellen Wechsel „Manuell mit M0“ wählen.','Multiple tools in setup. For manual changes select Manual change with M0.'));
}
const o=options(),data=source(s),result=s.scope==='setup'?core.generateSetup(data,o):core.generate(data,o);apply(s,o);if(s.scope==='setup'){$('nc-source-operations').innerHTML=data.map((x,i)=>esc((i+1)+'. '+x.operation.name)).join('<br>');$('nc-source-spindles').innerHTML=data.map((x,i)=>esc((i+1)+'. '+(root.CNCPathForgeMach4Strategies.config(x.operation)?.spindle||o.spindle))).join('<br>');}s.generated={result,stamp:sourceStamp(data),options:JSON.stringify(o)};$('nc-code').value=result.code;$('nc-export').disabled=false;$('nc-summary').textContent=describeScope(s)+' · '+result.lines+' Zeilen · '+result.moves+' Bahnbewegungen';if(result.reviewOnly){$('nc-export').disabled=true;message(root.CPFPostProfiles.tr('Entwurf · ausschließlich Textvorschau','Draft · text preview only'));return;}message(tr('NC-Vorschau erstellt. Vor dem Export prüfen.','NC preview ready. Check before export.'));}catch(e){failure(s,e);}}
function download(s){try{if(!validSession(s)||!s.generated||s.generated.result.reviewOnly)throw Error('NC-Vorschau zuerst erzeugen.');const data=source(s),o=options();if(sourceStamp(data)!==s.generated.stamp||JSON.stringify(o)!==s.generated.options)throw Error('Bahn, Maschine oder Post-Einstellungen geändert. NC-Vorschau neu erzeugen.');const fresh=s.scope==='setup'?core.generateSetup(data,o):core.generate(data,o);
 if(fresh.reviewOnly||fresh.code!==s.generated.result.code||fresh.filename!==s.generated.result.filename||$('nc-code').value!==fresh.code.replaceAll('\r\n','\n'))throw Error(tr('NC-Vorschau neu erzeugen.','Regenerate NC preview.'));
 const url=URL.createObjectURL(new Blob([fresh.code],{type:'text/plain;charset=us-ascii'})),a=document.createElement('a');a.href=url;a.download=s.generated.result.filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);message('NC-Datei zum Speichern übergeben.');}catch(e){failure(s,e);}}
function machineInfo(p){const machine=p.machine,api=root.CPFMachineProfiles,tr=s=>root.FertigungsstudioI18n?.translate(s)||s;return '<div id="nc-machine-limits"><strong>'+tr('Maschine')+': '+esc(machine?.name||tr('Ohne Maschine'))+'</strong><p class="nc-note">'+(machine&&api?api.limitRows(machine).map(r=>esc(r.label)+': '+(r.value==null?tr('Nicht festgelegt'):esc(r.value)+' '+r.unit)).join('<br>'):tr('Keine Maschinengrenzen hinterlegt.'))+'</p></div>';}
// Strategy editors share the post sidebar. Release it while recalculating,
// then restore only inputs for the same project, operations and tools.
function resumeAfterToolEdit(s){
 const tr=root.CPFPostProfiles.tr,p=s.project,selected=studio.currentOperation()?.id;
 const fields=['nc-length-mode','nc-offset',...($('nc-rpm').value!==s.initialRpm?['nc-rpm']:[]),'nc-spindle','nc-coolant','nc-spinup','nc-precision','nc-tool-change'];
 const values=fields.filter(id=>$(id)).map(id=>[id,$(id).value]);
 const rows=new Map([...s.form.querySelectorAll('[data-nc-setup-tool]')].map(row=>[row.dataset.ncSetupTool,row.querySelector('[data-nc-h]').value]));
  const controller=$('cpf-post-active').value;
 const resume=()=>{
  if(studio.project()!==p||$('studioDialog').open||document.querySelector('dialog[open]'))return;
  if(selected!=null&&!studio.restorePostOperation(selected))return;
  open(s.scope);
  if(!active||!validSession(active)||$('cpf-post-active').value!==controller)return;
  for(const [id,value] of values){
   const el=$(id);
   if(el&&(el.tagName!=='SELECT'||[...el.options].some(o=>o.value===value)))el.value=value;
  }
  for(const row of active.form.querySelectorAll('[data-nc-setup-tool]')){
   if(rows.has(row.dataset.ncSetupTool))row.querySelector('[data-nc-h]').value=rows.get(row.dataset.ncSetupTool);
  }
  $('nc-length-mode').dispatchEvent(new Event('change',{bubbles:true}));
  invalidate(active);
  message(tr('Bahnen neu berechnet. Einstellungen prüfen und NC-Vorschau neu erzeugen.','Toolpaths recalculated. Review settings and regenerate the NC preview.'));
 };
 if(!root.CPFRecalc?.afterPending(resume))return false;
 invalidate(s);studio.closeDialog();return true;
}
function stickoutPanel(s){
 const p=s.project,tr=root.CPFPostProfiles.tr,seen=new Set(),box=$('nc-stickout');
 box.replaceChildren();
 for(const op of p.operations){
  if(s.scope!=='setup'&&op.id!==s.id)continue;
  const id=root.CNCPathForgeMach4Strategies.config(op)?.toolId,t=p.tools.find(x=>x.id===id);
  if(!t||seen.has(id)||!root.CPFToolPreflight.needsStickout(t))continue;
  seen.add(id);
  const b=document.createElement('button');
  b.type='button';b.textContent='T'+id+' · '+t.name+' · '+tr('Auskragung prüfen','Check stickout');
  b.onclick=()=>{
   if(!ready(s))return;
   invalidate(s);
   studio.editInOperation(id,()=>{
    if(!validSession(s))return;
    invalidate(s);if(resumeAfterToolEdit(s))return;stickoutPanel(s);
    message(tr('Werkzeug gespeichert. Nach der Bahnberechnung NC-Vorschau neu erzeugen.','Tool saved. Regenerate the NC preview after recalculation.'));
   });
   const dialog=$('cpfOperationTool');
   queueMicrotask(()=>{
    if(!dialog?.open)return;
    dialog.querySelector('[data-tool-tab="holder"]')?.click();
    const field=dialog.querySelector('#tool-stickout');
    field?.focus();field?.select();field?.scrollIntoView({block:'center'});
   });
  };
  if(!box.childElementCount){
   const note=document.createElement('p');note.className='studio-error';
   note.textContent=tr('Unter Halter die gemessene Auskragung von der Halterstirn bis zur Werkzeugspitze in mm eintragen.','Under Holder enter the measured distance from the holder face to the tool tip in mm.');
   box.append(note);
  }
  box.append(b);
 }
}
function describeScope(s){
 const tr=root.CPFPostProfiles.tr,p=s.project,setup=s.scope==='setup';
 const ops=setup?p.operations:p.operations.filter(x=>x.id===s.id);
 const ids=ops.map(op=>root.CNCPathForgeMach4Strategies.config(op)?.toolId);
 const changes=ids.filter((id,i)=>i&&id!==ids[i-1]).length;
 const tools=[...new Set(ids)];
 $('nc-source-tool').textContent=tools.map(id=>'T'+(id??'–')+' · '+(p.tools.find(t=>t.id===id)?.name??'–')).join(' / ');
 const label=setup?tr('Gesamtes Setup','Entire setup'):tr('Einzelbearbeitung','Single operation');
 const description=label+' · '+ops.length+'/'+p.operations.length+tr(' Bearbeitungen',' operations')+' · '+tr('Werkzeugwechsel ','Tool changes ')+(ids.includes(undefined)?'–':changes);
 $('nc-output-scope').textContent=description;
 return description;
}
function open(scope){const p=studio.project();
 if(scope===undefined)scope=scopes.get(p)||'single';
 if(scope!=='setup'&&scope!=='single')throw Error('Invalid output scope');
 scopes.set(p,scope);
 const op=scope==='setup'?p.operations[0]:studio.currentOperation();if(!op){studio.showDialog(root.CPFPostProfiles.tr('Postprozessor · 3 Achsen','Post processor · 3 axes'),'<p>'+esc(core.ERR.source)+'</p><div class="studio-modal-actions">'+(scope==='single'?'<button type="button" id="nc-setup-open">Gesamtes Setup</button>':'')+'<button type="button" id="nc-close">Schließen</button></div>');$('nc-close').onclick=()=>studio.closeDialog();if($('nc-setup-open'))$('nc-setup-open').onclick=()=>open('setup');return;}const stored=scope==='setup'?p.nc?.setup:p.nc?.byOperation?.[op.id];const cfg=root.CNCPathForgeMach4Strategies.config(op)||{},tool=p.tools.find(t=>t.id===cfg.toolId),saved=p.nc?.version===1&&p.nc?.profile===core.PROFILE&&stored?.toolId===cfg.toolId&&stored.materialId===p.stock.materialId?stored:{},rpm='';
studio.showDialog(root.CPFPostProfiles.tr('Postprozessor · 3 Achsen','Post processor · 3 axes'),`<div id="nc-form"><div id="nc-stickout"></div><label class="nc-scope">${root.CPFPostProfiles.tr('Steuerung','Controller')}<select id="cpf-post-active" data-cpf-no-translate></select></label><button id="cpf-post-edit" type="button">${root.CPFPostProfiles.tr('Postprozessor bearbeiten','Edit post processor')}</button><p class="nc-note" id="cpf-post-note"></p><label>Ausgabeumfang<select id="nc-scope"><option value="single">${root.CPFPostProfiles.tr('Ausgewählte Bearbeitung','Selected operation')}</option><option value="setup">${root.CPFPostProfiles.tr('Gesamtes Setup','Entire setup')}</option></select></label><strong id="nc-output-scope" data-cpf-no-translate></strong>${scope==='setup'?'<p></p>':''}<dl class="nc-source"><dt>Bearbeitung</dt><dd id="nc-source-operations" data-cpf-no-translate>${scope==='setup'?p.operations.map((x,i)=>esc((i+1)+'. '+x.name)).join('<br>'):esc(op.name)}</dd><dt>Werkzeug</dt><dd id="nc-source-tool" data-cpf-no-translate>T${esc(tool?.id??'–')} · ${esc(tool?.name??'–')}</dd><dt>Nullpunktsystem</dt><dd>${esc(p.wcs)}</dd><dt>Spindelrichtung aus Strategie</dt><dd id="nc-source-spindles" data-cpf-no-translate>${scope==='setup'?p.operations.map((x,i)=>esc((i+1)+'. '+(root.CNCPathForgeMach4Strategies.config(x)?.spindle||'–'))).join('<br>'):esc(cfg.spindle||'–')}</dd></dl><div class="studio-modal-grid"><label id="nc-spindle-row">Drehrichtung ohne Strategievorgabe<select id="nc-spindle"><option value="">Bitte wählen</option><option value="M3">Rechtslauf · M3</option><option value="M4">Linkslauf · M4</option></select></label><label>Spindeldrehzahl (1/min)<input id="nc-rpm" type="number" min="1" max="1000000" step="1" value="${esc(rpm)}"></label><label>Werkzeuglängenbezug<select id="nc-length-mode"><option value="">Bitte wählen</option><option value="manual-zero">Werkzeugspitze auf Nullpunkt · G49</option><option value="table">Mach4-Längentabelle · G43 H</option></select></label><label id="nc-offset-row" hidden>H-Nummer<input id="nc-offset" type="number" min="1" max="9999" step="1" value="${esc(saved.offset??'')}"></label><label>Kühlungsausgabe<select id="nc-coolant"><option value="off">Aus · M9</option><option value="flood">Flut · M8</option><option value="mist">Nebel · M7</option></select></label><label>Spindel-Anlaufzeit (s)<input id="nc-spinup" type="number" min="0" max="600" step="0.1" value="${esc(saved.spinup??0)}"></label><label>Nachkommastellen<select id="nc-precision">${[3,4,5,6].map(n=>'<option value="'+n+'">'+n+'</option>').join('')}</select></label></div>${machineInfo(p)}<p class="nc-note">${esc((scope==='setup'?source({scope,id:op.id}):[source({scope,id:op.id})]).flatMap(x=>root.CPFToolPreflight.check(x).warnings).filter((v,i,a)=>a.indexOf(v)===i).join(' '))}</p><p class="nc-note">${root.CPFPostProfiles.tr('Automatischer Wechsel nur als Textvorschau.','Automatic tool changes are preview only.')}</p><div class="studio-modal-actions"><button type="button" id="nc-apply">Parameter übernehmen</button><button type="button" class="primary" id="nc-generate">NC-Vorschau erzeugen</button></div><label class="nc-code-label">NC-Vorschau<textarea id="nc-code" rows="6" readonly spellcheck="false" wrap="off" data-cpf-no-translate></textarea></label><p id="nc-summary" aria-live="polite"></p><p id="nc-message" aria-live="polite"></p><div class="studio-modal-actions"><button type="button" id="nc-export" disabled>NC-Datei exportieren</button><button type="button" id="nc-close">Schließen</button></div></div>`);
if(scope==='setup'){const extra=document.createElement('section');extra.id='nc-multi-tools';extra.innerHTML='<label>'+((root.FertigungsstudioI18n?.getLanguage()==='en')?'Tool changes':'Werkzeugwechsel')+'<select id="nc-tool-change"><option value="same-tool">'+((root.FertigungsstudioI18n?.getLanguage()==='en')?'Same tool only':'Nur gleiches Werkzeug')+'</option><option value="manual">'+((root.FertigungsstudioI18n?.getLanguage()==='en')?'Manual change with M0':'Manuell mit M0')+'</option></select></label>'+[...new Set(p.operations.map(o=>root.CNCPathForgeMach4Strategies.config(o)?.toolId).filter(Number.isInteger))].map(id=>{
 const prior=p.operations.map(o=>root.CNCPathForgeMach4Strategies.config(o)?.toolId===id?saved.byOperation?.[o.id]:null).find(r=>r?.toolId===id);
 return '<div data-nc-setup-tool="'+id+'"><label>T'+id+' · H<input type="number" min="1" max="9999" step="1" data-nc-h value="'+esc(prior?.offset??'')+'"></label></div>';
}).join('');$('nc-form').insertBefore(extra,$('nc-generate').parentElement);$('nc-tool-change').value=['manual','same-tool'].includes(saved.toolChangeMode)?saved.toolChangeMode:'same-tool';}
const s={project:p,id:op.id,scope,form:$('nc-form'),generated:null};active=s;describeScope(s);stickoutPanel(s);root.CPFPostLibrary.attach();$('nc-spindle-row').hidden=!(scope==='setup'?p.operations.some(x=>{const c=root.CNCPathForgeMach4Strategies.config(x);return c?.allowPostSpindle&&!c.spindle;}):cfg.allowPostSpindle&&!cfg.spindle);$('nc-spindle').value=saved.spindle||'';$('nc-scope').value=scope;$('nc-scope').onchange=event=>{invalidate(s);open(event.target.value);};$('nc-length-mode').value=saved.lengthMode||'';$('nc-coolant').value=saved.coolant||(op.toolSettings?.coolant==='KSS'?'flood':'off');$('nc-precision').value=String(saved.precision??4);const length=()=>{if($('nc-multi-tools'))$('nc-multi-tools').hidden=$('nc-length-mode').value!=='table';$('nc-offset-row').hidden=scope==='setup'||$('nc-length-mode').value!=='table';$('nc-offset').disabled=$('nc-length-mode').value!=='table';};length();if(root.CPFPostLibrary.current().coolant!=='inherit')$('nc-coolant').value=root.CPFPostLibrary.current().coolant;compact(s,saved,length);s.form.addEventListener('input',()=>{invalidate(s);message('Post-Einstellungen geändert. NC-Vorschau neu erzeugen.');});s.form.addEventListener('change',event=>{if(event.target.id==='nc-scope')return;length();root.FertigungsstudioFieldHelp?.close();invalidate(s);message('Post-Einstellungen geändert. NC-Vorschau neu erzeugen.');});$('nc-generate').onclick=()=>generate(s);$('nc-export').onclick=()=>download(s);$('nc-apply').onclick=()=>{try{if(!ready(s)||resumeAfterToolEdit(s))return;apply(s,options());invalidate(s);message('Post-Einstellungen übernommen.');}catch(e){failure(s,e);}};$('nc-close').onclick=()=>studio.closeDialog();}
const style=document.createElement('style');style.textContent='#nc-form details>summary{cursor:pointer;padding:6px 4px;font-weight:600}#nc-form #nc-speed-note{font-size:11px;color:var(--studio-muted)}#nc-form #nc-speed-note:empty{display:none}#nc-form details{margin:5px 0}#nc-form #nc-code{height:110px}#nc-form .studio-modal-grid{margin:5px 0}.nc-source{display:grid;grid-template-columns:1fr 1.3fr;gap:6px;margin:12px 0}.nc-source dt{color:var(--studio-muted)}.nc-source dd{margin:0;overflow-wrap:anywhere}.nc-scope{font-weight:600}.nc-note{font-size:11px;color:var(--studio-muted)}.nc-code-label{display:block;margin-top:12px}#nc-code{display:block;box-sizing:border-box;width:100%;margin-top:5px;border:1px solid var(--studio-line);border-radius:6px;padding:8px;background:var(--studio-bg);color:var(--studio-ink);font:12px/1.5 Consolas,monospace;white-space:pre;overflow:auto;resize:vertical}#nc-summary{font-size:11px;color:var(--studio-muted)}';document.head.appendChild(style);$('studioDialog').addEventListener('close',()=>{if(!$('studioDialog').open)active=null;});root.CNCPathForgePostUI={open};
})(globalThis);
