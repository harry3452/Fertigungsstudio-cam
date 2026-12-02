/* Shared in-place model selection. Keep the left settings and camera layout visible. */
(function(root){'use strict';const dialog=document.getElementById('studioDialog');
function refresh(){window.dispatchEvent(new Event('resize'));requestAnimationFrame(()=>{if(typeof resize==='function')resize();});}
function isActive(){return document.body.classList.contains('cpf-setup-picking');}
function enter(kind){if(isActive())return;if(dialog?.matches(':modal')){dialog.close();dialog.show();}document.body.classList.add('cpf-setup-picking');document.body.dataset.cpfPickKind=kind;document.activeElement?.blur?.();refresh();}
function exit(){document.body.classList.remove('cpf-setup-picking','cpf-model-picking');delete document.body.dataset.cpfPickKind;refresh();}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&isActive()){e.preventDefault();root.FertigungsstudioSTLPicker?.end();}},true);
root.FertigungsstudioPickingView={enter,exit,isActive};
})(globalThis);
