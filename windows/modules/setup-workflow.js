/* Transactional setup: navigate draft sections, apply once at the end. */
(function(root){'use strict';const studio=root.FertigungsstudioStudio,dialog=document.getElementById('studioDialog'),body=document.getElementById('studioDialogBody');if(!studio)return;const keys=['setupView','setup','wcs','stock','origin','machine','partPlacement','partOrientation','stlInfo','sharedGeometry'],copy=v=>v===undefined?undefined:structuredClone(v),$=id=>document.getElementById(id),tr=(a,b)=>root.FertigungsstudioI18n?.getLanguage()==='en'?b:a;let session=null,transition=false;
function begin(){const base=studio.project();if(session?.base===base){session.draft.materials=base.materials;session.draft.tools=base.tools;return session.draft;}const draft={...base};for(const k of keys)if(k in base)draft[k]=copy(base[k]);session={base,draft,orientation:JSON.stringify(base.partOrientation),bytes:null};return draft;}
function project(){return session?.base===studio.project()?session.draft:studio.project();}
function error(e){root.FertigungsstudioNotices?.show(String(e.message||e));}
function number(id){const raw=$(id)?.value;if(raw===''||raw==null||!Number.isFinite(Number(raw)))throw root.CPFFieldErrors.fail(tr('Ungültige Eingabe: ','Invalid input: ')+id,[id]);return Number(raw);}
function validate(d){root.CPFStockShape.valid(d.stock);if(!studio.project().materials.some(m=>m.id===d.stock.materialId))throw Error(tr('Werkstückmaterial fehlt.','Workpiece material is missing.'));root.FertigungsstudioFacingModel.workFrame(d);const picker=root.FertigungsstudioSTLPicker;if(picker?.hasModel()){root.FertigungsstudioMeshGeometry.validatePlacement(picker.modelSize(),d.stock,d.partPlacement);root.CPFStockShape.validateModel(d.stock,picker.stockTriangles(),d.partPlacement);}}
function capture(){if(!session)return true;try{const d=session.draft,next={...d};
 const view=$('su-view')?.value;
 if(view==='mill'||view==='turn')next.setupView=view;
 else if(view==='auto')delete next.setupView;
 if($('su-name')){next.setup=$('su-name').value.trim()||'Setup';next.wcs=$('su-wcs').value;const value=$('su-machine')?.value;if(value)next.machine=root.CPFMachineProfiles.clone(JSON.parse(value));else delete next.machine;}
 if($('st-x')){if(body.querySelector('[data-studio-action=save-stock]')?.disabled)throw Error($('st-stock-info')?.textContent||tr('Rohteil prüfen.','Check stock.'));next.stock=root.CPFStockShapeUI.read();if($('st-pos-z'))next.partPlacement=Object.fromEntries(['x','y','z'].map(a=>[a,number('st-pos-'+a)]));if(['x','y'].every(k=>d.origin[k]>=0&&d.origin[k]<=d.stock[k])&&Math.abs(d.origin.z-d.stock.z)<1e-7)next.origin={...d.origin,z:next.stock.z};}
 if($('origin-x')){for(const axis of ['x','y','z']){
 const id='origin-'+axis;
 if(Math.abs(number(id))>1000000)throw root.CPFFieldErrors.fail(tr('Nullpunkt außerhalb des Koordinatenbereichs (±1 000 000 mm).','Origin exceeds coordinate range (±1,000,000 mm).'),[id]);
 }next.origin={x:number('origin-x'),y:number('origin-y'),z:number('origin-z'),rotation:number('origin-angle'),reverseZ:$('origin-reverse').value==='yes'};next.wcs=$('origin-wcs').value;}
 validate(next);session.draft=next;return true;}catch(e){error(e);return false;}}
function cancel(){if(!session)return;const old=session;session=null;const picker=root.FertigungsstudioSTLPicker;if(old.base===studio.project()&&JSON.stringify(old.draft.partOrientation)!==old.orientation&&old.bytes){try{picker.load(old.bytes.buffer.slice(old.bytes.byteOffset,old.bytes.byteOffset+old.bytes.byteLength));}catch(e){error(e);}}root.FertigungsstudioSetupViewport?.refresh();}
function alignAfterApply(project){
 const group=root.CPFMachineProfiles.def(project.machine?.typeId)?.group;
 const op=studio.currentOperation?.()||project.operations?.[0];
 const automatic=group?group==='turning':op?op.kind==='turning':project.stock.shape==='cylinder';
 const turning=project.setupView==='turn'||(project.setupView!=='mill'&&automatic);
 const axis=turning?(op?.kind==='turning'&&op.strategy?.params?.axis||'z'):null;
 if(root.CPFTurningSimulation?.frameSetup?.(project,axis))return;
 const flat=project.setupView!=='mill'&&(project.stlInfo?.format==='dxf'||group==='laser'||op?.kind==='laser');
 root.FertigungsstudioNavigation.frameSetup(project.origin,flat,project.stock);
}
function apply(){if(!capture())return false;try{const s=session,d=s.draft;validate(d);const viewChanged=s.base.setupView!==d.setupView;
 const changed=keys.some(k=>k!=='setupView'&&JSON.stringify(s.base[k])!==JSON.stringify(d[k]));if(d.machine){const core=root.CPFMachineProfiles,v=core.load();v.lastId=v.profiles.some(p=>p.id===d.machine.id)?d.machine.id:null;core.save(v);}else{const core=root.CPFMachineProfiles,v=core.load();v.lastId=null;core.save(v);}for(const k of keys){if(k in d)s.base[k]=copy(d[k]);else delete s.base[k];}session=null;if(changed){root.FertigungsstudioToolpath?.clear();root.FertigungsstudioSTLPicker?.invalidatePlacement();}if(changed||viewChanged)studio.touch();root.FertigungsstudioLifecycle?.committed();studio.closeDialog();studio.render();alignAfterApply(s.base);if(changed)root.CPFRecalc?.all();studio.status(!changed&&viewChanged?tr('Ansicht übernommen. Werkzeugbahnen unverändert.','View applied. Toolpaths unchanged.'):tr('Setup übernommen. Geänderte Werkzeugbahnen neu berechnen; Projekt über Datei speichern.','Setup applied. Recalculate affected paths; save the project under File.'));return true;}catch(e){error(e);return false;}}
const originalClose=studio.closeDialog;studio.closeDialog=function(){if(!transition)cancel();return originalClose.apply(this,arguments);};
const originalSection=root.camV3OpenSetupSection;root.camV3OpenSetupSection=function(label){if(session&&!capture())return false;transition=true;try{return originalSection(label);}finally{transition=false;}};
const css=document.createElement('style');css.textContent='#cpfSetupFlow{position:sticky;bottom:0;padding:12px 0 2px;background:var(--studio-panel);border-top:1px solid var(--studio-line);display:flex;gap:6px;flex-wrap:wrap}#cpfSetupFlow button{flex:1;min-width:110px}#studioDialogBody [data-cpf-setup-old-action]{display:none!important}';document.head.append(css);
function viewSelector(){
 let select=$('su-view');
 if(!select){
  const label=document.createElement('label');
  label.dataset.cpfNoTranslate='';
  label.append(document.createElement('span'));
  select=document.createElement('select');
  select.id='su-view';
  for(const key of ['auto','mill','turn'])select.add(new Option('',key));
  select.value=['mill','turn'].includes(session.draft.setupView)?session.draft.setupView:'auto';
  label.append(select);
  const shape=$('st-shape')?.closest('label');
  if(shape)shape.after(label);else body.prepend(label);
 }
 const caption=select.previousElementSibling;
 const title=tr('Ansicht nach Übernahme','View after applying setup');
 if(caption.textContent!==title)caption.textContent=title;
 const labels=[tr('Automatisch','Automatic'),tr('Fräsen · Z+ nach oben','Milling · Z+ up'),tr('Drehen · Z+ nach rechts','Turning · Z+ right')];
 for(const [i,option] of Array.from(select.options).entries())if(option.textContent!==labels[i])option.textContent=labels[i];
}
function decorate(){if(!dialog.open)return;if(dialog.dataset.cpfSetupDock!=='true'){cancel();return;}const main=$('su-name')?'setup':$('st-x')?'stock':$('origin-x')?'origin':null;if(!main)return;begin();viewSelector();for(const b of body.querySelectorAll('[data-studio-action=save-setup],[data-studio-action=save-stock],[data-studio-action=save-origin]'))b.setAttribute('data-cpf-setup-old-action','');for(const p of body.querySelectorAll('.cam-v3-tip'))p.remove();let footer=$('cpfSetupFlow');if(!footer){footer=document.createElement('div');footer.id='cpfSetupFlow';footer.setAttribute('data-cpf-no-translate','');const next=document.createElement('button');next.id='cpfSetupNext';next.type='button';const cancelButton=document.createElement('button');cancelButton.id='cpfSetupCancel';cancelButton.type='button';cancelButton.onclick=()=>{cancel();studio.closeDialog();};const finish=document.createElement('button');finish.id='cpfSetupApply';finish.type='button';finish.className='primary';finish.onclick=apply;footer.append(next,finish,cancelButton);body.append(footer);}const finish=$('cpfSetupApply');finish.hidden=main==='origin';const finishCaption=tr('Setup übernehmen','Apply setup');if(finish.textContent!==finishCaption)finish.textContent=finishCaption;const next=$('cpfSetupNext');const caption=main==='origin'?tr('Setup übernehmen','Apply setup'):tr('Weiter','Next');if(next.textContent!==caption)next.textContent=caption;next.classList.toggle('primary',main==='origin');next.onclick=()=>main==='origin'?apply():root.camV3OpenSetupSection(main==='setup'?'Rohteil und Material':'Nullpunkt und Achsausrichtung');if($('cpfSetupCancel').textContent!==tr('Abbrechen','Cancel'))$('cpfSetupCancel').textContent=tr('Abbrechen','Cancel');}
let queued=false;new MutationObserver(()=>{if(queued)return;queued=true;queueMicrotask(()=>{queued=false;decorate();});}).observe(body,{childList:true,subtree:true});root.addEventListener('cpf-language-change',()=>{if($('cpfSetupFlow')){if(session)viewSelector();const b=$('cpfSetupNext');b.textContent=$('origin-x')?tr('Setup übernehmen','Apply setup'):tr('Weiter','Next');$('cpfSetupCancel').textContent=tr('Abbrechen','Cancel');if($('cpfSetupApply'))$('cpfSetupApply').textContent=tr('Setup übernehmen','Apply setup');}});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!session)return;if(b.matches('[data-cpf-setup-old-action]')){e.preventDefault();e.stopImmediatePropagation();apply();return;}if(b.matches('[data-studio-action=materials],.studio-menu-tile[data-studio-menu=Setup]')&&!capture()){e.preventDefault();e.stopImmediatePropagation();}},true);
dialog.addEventListener('close',()=>{if(!dialog.open&&!transition)cancel();});root.CPFSetupWorkflow={begin,project,capture,apply,cancel,get active(){return !!session},touch(){if(session&&!session.bytes)session.bytes=root.FertigungsstudioSTLPicker?.modelBytes();}};
})(globalThis);
