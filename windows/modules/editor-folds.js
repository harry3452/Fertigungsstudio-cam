/* Compact strategy forms: preserve live controls and fold secondary settings only. */
(function(root){'use strict';const body=document.getElementById('studioDialogBody'),dialog=document.getElementById('studioDialog');if(!body||!dialog)return;const tr=(a,b)=>root.FertigungsstudioI18n?.getLanguage()==='en'?b:a;
const css=document.createElement('style');css.textContent='.cpf-editor-fold{margin:10px 0;border:1px solid var(--studio-line);border-radius:7px;background:var(--studio-panel);min-width:0}.cpf-editor-fold>summary{cursor:pointer;padding:9px 10px;font-weight:600;color:var(--studio-accent)}.cpf-editor-fold>div{padding:0 10px 10px}.cpf-editor-fold .cpf-tool-data{margin:6px 0;padding:0;border:0}.cpf-editor-fold .cpf-tool-data>h3{display:none}.cpf-editor-fold>div>label{display:block;margin:8px 0}';document.head.append(css);
const paneFor=n=>n.closest('[role=tabpanel],[data-lab-pane],[data-adaptive-pane],[data-finish-pane],.studio-op-pane')||body;
function fold(pane,key){let d=[...pane.querySelectorAll('details.cpf-editor-fold')].find(x=>x.dataset.cpfFold===key&&paneFor(x)===pane);if(d)return d;d=document.createElement('details');d.className='cpf-editor-fold';d.dataset.cpfFold=key;d.setAttribute('data-cpf-no-translate','');const summary=document.createElement('summary'),content=document.createElement('div');d.append(summary,content);const footer=pane===body?document.getElementById('cpfEditorFlow'):null;pane.insertBefore(d,footer);return d;}
function move(node,key){if(node.closest('details.cpf-editor-fold'))return;const pane=paneFor(node),d=fold(pane,key);d.lastElementChild.append(node);}
function scan(){if(!dialog.open||!document.getElementById('cpfEditorFlow'))return;
for(const n of body.querySelectorAll('input[id],select[id]')){if(!/^(face|contour|pocket|drill|adaptive|finish|lab)-/.test(n.id))continue;const label=n.closest('label');if(!label||label.closest('#pocket-orbit-options,#lab-orbit-options')||label.closest('details.cpf-editor-fold')||label.querySelectorAll('input,select,textarea').length>1)continue;
 if(/-(feed|cutfeed|plunge|rpm|fn)$/.test(n.id))move(label,'cutting');
 else if(/-(tolerance|arcTolerance|floor-allowance|side-allowance|floorAllowance|sideAllowance|allowance)$/.test(n.id)&&!n.id.startsWith('finish-'))move(label,'advanced');
}
for(const panel of body.querySelectorAll('.cpf-tool-data'))move(panel,'cutting');
for(const d of body.querySelectorAll('details.cpf-editor-fold')){const text=d.dataset.cpfFold==='cutting'?tr('Schnittwerte','Cutting data'):tr('Aufmaß und Genauigkeit','Allowance and accuracy');if(d.firstElementChild.textContent!==text)d.firstElementChild.textContent=text;}
}
let queued=false;new MutationObserver(()=>{if(queued)return;queued=true;queueMicrotask(()=>{queued=false;scan();});}).observe(body,{childList:true,subtree:true});root.addEventListener('cpf-language-change',scan);root.CPFEditorFolds={scan};scan();
})(globalThis);
