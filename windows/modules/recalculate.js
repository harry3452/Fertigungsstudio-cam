/* Run the existing validated strategy editors serially, never fabricate a path. */
(function(root){
'use strict';
const settings=op=>op.strategy?.params||op.finishing||op.adaptive||op.drilling||op.pocket||op.contour||op.facing;
const tool=op=>Number(settings(op)?.toolId??settings(op)?.tool);
const source=op=>Number(op.finishing?.sourceId??(op.strategy?.id==='3d-rest'?op.strategy.params?.sourceId:0));
function affected(ops,targets){
 const ids=new Set(targets);
 for(const op of ops)if(source(op)&&ids.has(source(op)))ids.add(op.id);
 return ops.filter(op=>ids.has(op.id));
}
if(typeof module==='object'&&module.exports){module.exports={settings,tool,source,affected};return}
const studio=root.FertigungsstudioStudio,$=id=>document.getElementById(id),dialog=$('studioDialog'),body=$('studioDialogBody');
if(!studio||!dialog)return;
const tr=(de,en)=>root.FertigungsstudioI18n?.getLanguage()==='en'?en:de;
let project=null,active=null,watch=null,timer=null,queued=new Set(),batch=0,afterQueue=null;
function reset(){
 watch?.disconnect();watch=null;clearTimeout(timer);timer=null;
 active=null;batch=0;afterQueue=null;queued.clear();project=null;
}
function warn(message){
 studio.status(message);
 if(!root.FertigungsstudioNotices?.isOpen())root.FertigungsstudioNotices?.show(message);
}
function stop(message){
 reset();
 if(message)warn(message);
}
function later(){
 clearTimeout(timer);
 timer=setTimeout(next,60);
}
function request(ids,manual=false){
 const p=studio.project();
 if(project&&project!==p)reset();
 if(manual&&(active||dialog.open||root.CPFEditorWorkflow?.active)){
  warn(tr('Zuerst die offene Bearbeitung abschließen.','Finish the open editor first.'));return;
 }
 project=p;
 for(const op of affected(p.operations,ids))if(!root.CPFEditorWorkflow?.isDraft(op))queued.add(op.id);
 if(!active&&queued.size)later();
}
function accepted(op,before){
 if(active&&active.op===op){
  active.done=true;
  queueMicrotask(()=>{
   if(active?.op!==op)return;
   if(op.kind==='turning'&&dialog.open)studio.closeDialog();
   if(!dialog.open)complete();
  });
  return;
 }
 if(JSON.stringify(settings(op))!==JSON.stringify(settings(before))){
  const p=studio.project();
  request(p.operations.filter(x=>source(x)===op.id).map(x=>x.id));
 }
 if(studio.project()===project)queued.delete(op.id);
}
function complete(){
 if(!active)return;
 const op=active.op,success=active.done&&project===studio.project()&&
   (op.kind==='turning'?root.CPFStrategyLabUI?.isTurningCurrent(op):root.FertigungsstudioOperationSimulation?.isCurrent(op.id));
 if(!success){stop(tr('Neuberechnung unterbrochen. ','Recalculation interrupted. ')+op.name);return;}
 watch?.disconnect();watch=null;active=null;batch++;
 later();
}
function next(){
 if(active)return;
 if(project!==studio.project()){reset();return;}
 if(dialog.open||root.CPFEditorWorkflow?.active||document.querySelector('dialog[open]'))return;
 const op=project.operations.find(x=>queued.has(x.id));
 if(!op){
  if(batch)studio.status(tr('Werkzeugbahnen neu berechnet · ','Toolpaths recalculated · ')+batch);
  const done=afterQueue;reset();if(done)done();return;
 }
 queued.delete(op.id);
 const task=active={op,done:false};
 try{
  studio.leaveSimulation();
  studio.openForRecalculation(op.id);
  if(!dialog.open||studio.currentOperation()!==op)throw Error(tr('Editor nicht verfügbar.','Editor unavailable.'));
  // Let the normal field, tool and geometry handlers finish initialising.
  setTimeout(()=>{
   if(active!==task)return;
   try{
    if(project!==studio.project()||!dialog.open||studio.currentOperation()!==op)throw Error(tr('Auswahl geändert.','Selection changed.'));
    const spec=root.CPFEditorWorkflow.controls();
    const run=spec&&$(spec[2]),choice=spec&&$(spec[0]+'-tool');
    if(!run||run.disabled||(['face','contour','pocket','drill'].includes(spec[0])&&$('camRuntimeStatus')?.dataset.live!=='true'))throw Error(tr('Berechnung nicht verfügbar. Eingaben und lokale CAM-Verbindung prüfen.','Calculation unavailable. Check fields and local CAM connection.'));
    if(!choice||!tool(op)||choice.selectedOptions[0]?.disabled||Number(choice.value)!==tool(op))throw Error(tr('Gespeichertes Werkzeug fehlt oder passt nicht mehr.','Saved tool missing or incompatible.'));
    const failed=()=>body.querySelector('[id$="-message"].studio-error');
    if(failed()){stop(failed().textContent);return;}
    watch=new MutationObserver(()=>{
     if(active!==task||task.done)return;
     const error=failed();
     if(error){stop(error.textContent);return;}
     if(!run.isConnected||!dialog.open||!run.disabled&&task.busy)stop(tr('Neuberechnung unterbrochen.','Recalculation interrupted.'));
     else if(run.disabled)task.busy=true;
    });
    watch.observe(body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','disabled']});
    studio.status(tr('Berechne ','Calculating ')+op.name);
    run.click();
    if(task===active&&!task.done){
     if(failed())stop(failed().textContent);
     else if(root.FertigungsstudioNotices?.isOpen())reset();
     else if(!run.disabled&&!$(spec[0]+'-stop')?.matches(':enabled'))stop(tr('Eingaben prüfen.','Check parameters.'));
    }
   }catch(e){stop(op.name+' · '+e.message);}
  },0);
 }catch(e){stop(op.name+' · '+e.message);}
}
document.addEventListener('close',e=>{
 if(active&&e.target===dialog&&!dialog.open){
  if(active.done)complete();else reset();
 }else if(!active&&queued.size)later();
},true);
document.addEventListener('click',e=>{
 if(active&&!active.done&&e.target.closest('#cpfEditorCancel,#cpfEditorStop,[id$="-stop"],[id$="-close"],#studioDialogClose'))reset();
},true);
root.CPFRecalc={
 request,accepted,tool,source,
 afterPending(done){
  if(active||!queued.size||project!==studio.project()||afterQueue)return false;
  afterQueue=done;later();return true;
 },
 get running(){return !!active},
 all(){request(studio.project().operations.map(x=>x.id))},
 tools(ids){const set=new Set(ids);request(studio.project().operations.filter(op=>set.has(tool(op))).map(op=>op.id));}
};
})(globalThis);
