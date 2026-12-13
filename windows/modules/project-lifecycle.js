/* Project replacement and desktop close/save contract. Apache-2.0. */
(function(root){'use strict';
 const studio=root.FertigungsstudioStudio;if(!studio)return;
 let baseline=JSON.stringify(studio.project()),pending=null,approved=false,draft=null;
 const native=root.CPFDesktopProtocol===1?root.chrome?.webview:null,requests=new Map();let sequence=0;
 const en=()=>document.documentElement.lang==='en';
 const text=(de,english)=>en()?english:de;
 const snapshot=()=>JSON.stringify(studio.project());
 // Drawing inputs describe a new part, never changes to the outgoing project.
 const hasDraft=()=>!!draft?.isConnected&&!draft.closest('#drawing-form')&&document.getElementById('studioDialog')?.open;
 const hasChanges=()=>snapshot()!==baseline||hasDraft()||!!root.FertigungsstudioOperationSimulation?.hasUnsavedPaths?.();
 function ask(message,choices){
  return new Promise(resolve=>{const d=document.createElement('dialog');d.id='cpf-project-question';d.style.cssText='max-width:460px;width:calc(100vw - 48px);padding:24px;border:1px solid var(--accent,#69c9ad);border-radius:10px;background:var(--panel,#192b3a);color:var(--text,#e6eff4);box-shadow:0 12px 50px #0007';
   const title=document.createElement('h3');title.textContent=text('Ungespeicherte Änderungen','Unsaved changes');d.append(title);const p=document.createElement('p');p.textContent=message;d.append(p);
   const buttons=document.createElement('div');buttons.style.cssText='display:flex;gap:8px;flex-wrap:wrap;margin-top:20px';d.append(buttons);
   const finish=value=>{d.close();d.remove();resolve(value);};for(const [value,label]of choices){const b=document.createElement('button');b.type='button';b.dataset.choice=value;b.textContent=label;b.style.cssText='padding:10px 14px;cursor:pointer';b.onclick=()=>finish(value);buttons.append(b);}
   d.addEventListener('cancel',e=>{e.preventDefault();finish('cancel');});document.body.append(d);d.showModal();buttons.lastChild.focus();
  });
 }
 document.addEventListener('input',e=>{if(e.target.closest('#studioDialog')&&e.target.matches('input:not([type="file"]),textarea,select'))draft=e.target;},true);
 document.addEventListener('change',e=>{if(e.target.closest('#studioDialog')&&e.target.matches('input:not([type="file"]),textarea,select'))draft=e.target;},true);
 async function confirmReplace(){
  if(pending)return false;
  if(!hasChanges())return true;
  pending=(async()=>{
   const answer=await ask(text('Das aktuelle Projekt wurde geändert. Vor dem Fortfahren speichern?','The current project has changed. Save before continuing?'),[['save',text('Speichern','Save')],['discard',text('Verwerfen','Discard')],['cancel',text('Abbrechen','Cancel')]]);
   if(answer==='discard')return true;if(answer!=='save')return false;
   if(hasDraft()){await ask(text('Im Einstellfenster stehen noch nicht übernommene Eingaben. Bitte zuerst „Parameter speichern“ bzw. „Übernehmen“ verwenden und danach erneut öffnen oder beenden.','The settings contain unapplied inputs. First use Save parameters or Apply, then open another file or close again.'),[['cancel',text('Zurück zu den Eingaben','Back to settings')]]);draft?.focus();return false;}
   return await studio.saveProject();
  })();try{return await pending;}finally{pending=null;}
 }
 async function saveFile(name,content){
  if(hasDraft()){studio.status(text('Bitte zuerst die geänderten Parameter im Einstellfenster speichern/übernehmen.','First save/apply the changed parameters in the settings panel.'));return false;}
  if(native){const requestId=++sequence;return await new Promise(resolve=>{requests.set(requestId,resolve);native.postMessage({type:'cpf-save-project',requestId,name,content});});}
  if(typeof root.showSaveFilePicker==='function'){
   try{const handle=await root.showSaveFilePicker({suggestedName:name.replace(/[\\/:*?"<>|]/g,'_'),types:[{description:'CNC PathForge project',accept:{'application/json':['.fscam']}}]});const writer=await handle.createWritable();try{await writer.write(content);await writer.close();}catch(e){try{await writer.abort();}catch{}throw e;}return true;}
   catch(e){if(e.name!=='AbortError'){const message=text('Projekt nicht gespeichert: ','Project not saved: ')+e.message;studio.status(message);root.FertigungsstudioNotices?.show(message);};return false;}
  }
  const url=URL.createObjectURL(new Blob([content],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download=name.replace(/[\\/:*?"<>|]/g,'_');a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
  return await ask(text('Die Projektdatei wurde zum Download angeboten. Erst bestätigen, wenn die Datei erfolgreich gespeichert wurde.','The project file was offered for download. Confirm only after the file was saved successfully.'),[['saved',text('Datei ist gespeichert','File is saved')],['cancel',text('Abbrechen','Cancel')]])==='saved';
 }
 if(native)native.addEventListener('message',e=>{const m=e.data;if(m?.type==='cpf-save-result'){const resolve=requests.get(m.requestId);if(resolve){requests.delete(m.requestId);if(m.error){const message=text('Projekt nicht gespeichert: ','Project not saved: ')+m.error;studio.status(message);root.FertigungsstudioNotices?.show(message);};resolve(m.ok===true);}}});
 async function requestClose(){if(approved)return true;const allow=await confirmReplace();if(allow)approved=true;return allow;}
 root.addEventListener('beforeunload',e=>{if(!approved&&hasChanges()){e.preventDefault();e.returnValue='';}});
 root.FertigungsstudioLifecycle={hasChanges,confirmReplace,requestClose,saveFile,committed(){draft=null;},markSaved(savedProject=studio.project(),pathRevision){baseline=JSON.stringify(savedProject);root.FertigungsstudioOperationSimulation?.markPathsSaved?.(pathRevision);draft=null;approved=false;}};
})(globalThis);
