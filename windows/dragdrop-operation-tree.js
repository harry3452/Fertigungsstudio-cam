// CNC PathForge Studio: tested Windows operation-tree drag & drop.
// Source change from the Windows update accepted by the user on 2026-11-29.
// This module is intended to be inserted into the original inline Studio script
// immediately before its existing studioOperations click handler.
const dragTree=$('studioOperations');
let draggedOp=null;
function clearDragIndicators(){
 dragTree.querySelectorAll('.dragging,.drop-before,.drop-after').forEach(row=>row.classList.remove('dragging','drop-before','drop-after'));
}
dragTree.addEventListener('dragstart',event=>{
 const row=event.target.closest('.studio-tree-row[data-row-id]');
 if(!row){event.preventDefault();return;}
 const id=Number(row.dataset.rowId);
 if(!project.operations.some(op=>op.id===id)){event.preventDefault();return;}
 draggedOp=id;
 event.dataTransfer.effectAllowed='move';
 event.dataTransfer.setData('text/plain',String(id));
 row.classList.add('dragging');
});
dragTree.addEventListener('dragover',event=>{
 if(draggedOp===null)return;
 const row=event.target.closest('.studio-tree-row[data-row-id]');
 if(!row||Number(row.dataset.rowId)===draggedOp){
  dragTree.querySelectorAll('.drop-before,.drop-after').forEach(el=>el.classList.remove('drop-before','drop-after'));
  return;
 }
 event.preventDefault();
 event.dataTransfer.dropEffect='move';
 const before=event.clientY<row.getBoundingClientRect().top+row.getBoundingClientRect().height/2;
 dragTree.querySelectorAll('.drop-before,.drop-after').forEach(el=>el.classList.remove('drop-before','drop-after'));
 row.classList.add(before?'drop-before':'drop-after');
});
dragTree.addEventListener('drop',event=>{
 if(draggedOp===null)return;
 const row=event.target.closest('.studio-tree-row[data-row-id]');
 if(!row)return;
 event.preventDefault();
 const target=Number(row.dataset.rowId);
 const sourceIndex=project.operations.findIndex(op=>op.id===draggedOp);
 const targetIndex=project.operations.findIndex(op=>op.id===target);
 const before=event.clientY<row.getBoundingClientRect().top+row.getBoundingClientRect().height/2;
 if(sourceIndex>=0&&targetIndex>=0&&sourceIndex!==targetIndex){
  const [moving]=project.operations.splice(sourceIndex,1);
  let insertion=project.operations.findIndex(op=>op.id===target);
  if(!before)insertion++;
  project.operations.splice(insertion,0,moving);
  changed();
  render();
  status('Reihenfolge geändert. Zum dauerhaften Speichern die Projektdatei sichern.');
 }
 draggedOp=null;
 clearDragIndicators();
});
dragTree.addEventListener('dragend',()=>{draggedOp=null;clearDragIndicators();});
dragTree.addEventListener('dragleave',event=>{if(!dragTree.contains(event.relatedTarget))clearDragIndicators();});
