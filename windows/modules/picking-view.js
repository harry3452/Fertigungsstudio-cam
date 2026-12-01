/* Shared expanded model-picking workspace. No project or machining changes. */
(function(root){'use strict';
const dialog=document.getElementById('studioDialog');let saved=null;
const style=document.createElement('style');style.id='cpf-model-picking-style';style.textContent=`
body.cpf-model-picking #studioScene{position:fixed!important;inset:64px 10px 10px!important;z-index:1100;background:var(--studio-panel,#152330);border:1px solid var(--studio-line,#738493);border-radius:8px;min-width:0!important;width:auto!important;height:auto!important}
body.cpf-model-picking #studioDialog,body.cpf-model-picking #studioOperationSidebar,body.cpf-model-picking .studio-tree{display:none!important}
body.cpf-model-picking .studio-model-pick-hint{z-index:1120;max-width:calc(100% - 30px);background:#102a3a;color:#f3faff;border:2px solid #ffd477;box-shadow:0 4px 18px #0007}
body.cpf-model-picking .studio-model-pick-hint strong{color:#ffd477}
`;document.head.appendChild(style);
function refresh(){window.dispatchEvent(new Event('resize'));requestAnimationFrame(()=>{if(typeof resize==='function')resize();});}
function enter(kind){if(isActive())return;if(dialog?.dataset.cpfSetupDock==='true'){saved=null;document.body.classList.add('cpf-setup-picking');document.body.dataset.cpfPickKind=kind;document.activeElement?.blur?.();refresh();return;}saved=dialog?.open?{modal:dialog.matches(':modal'),body:document.getElementById('studioDialogBody')?.firstChild}:null;if(saved?.modal)dialog.close();document.body.classList.add('cpf-model-picking');document.body.dataset.cpfPickKind=kind;document.activeElement?.blur?.();refresh();}
function exit(){if(document.body.classList.contains('cpf-setup-picking')){document.body.classList.remove('cpf-setup-picking');delete document.body.dataset.cpfPickKind;refresh();return;}if(!document.body.classList.contains('cpf-model-picking'))return;document.body.classList.remove('cpf-model-picking');delete document.body.dataset.cpfPickKind;const state=saved;saved=null;if(state&&dialog&&!dialog.open&&state.body===document.getElementById('studioDialogBody')?.firstChild){if(state.modal)dialog.showModal();else dialog.show();}refresh();}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&isActive()){e.preventDefault();root.FertigungsstudioSTLPicker?.end();}},true);
function isActive(){return document.body.classList.contains('cpf-model-picking')||document.body.classList.contains('cpf-setup-picking');}
root.FertigungsstudioPickingView={enter,exit,isActive};
})(globalThis);
