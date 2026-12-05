/* Preserve text-selection drags; only deliberate real backdrop clicks dismiss a modal. */
(function(root){'use strict';
 const dialog=document.getElementById('studioDialog'),studio=root.FertigungsstudioStudio;
 if(!dialog||!studio||dialog.dataset.cpfInputGuard)return;dialog.dataset.cpfInputGuard='true';
 let press=null;
 const outside=(x,y)=>{const r=dialog.getBoundingClientRect();return x<r.left||x>r.right||y<r.top||y>r.bottom;};
 const editable=target=>{const node=target?.closest?.('input,textarea,[contenteditable]');if(!node||!dialog.contains(node))return null;if(node.tagName==='INPUT'&&['button','submit','reset','checkbox','radio','range','color','file','hidden'].includes(node.type))return null;if(node.hasAttribute('contenteditable')&&!node.isContentEditable)return null;return node;};
 root.addEventListener('pointerdown',event=>{
  if(!dialog.open||event.button!==0){press=null;return;}
  press={id:event.pointerId,x:event.clientX,y:event.clientY,moved:false,released:false,input:editable(event.target),backdrop:dialog.matches(':modal')&&event.target===dialog&&outside(event.clientX,event.clientY)};
 },true);
 root.addEventListener('pointermove',event=>{if(press&&event.pointerId===press.id&&Math.hypot(event.clientX-press.x,event.clientY-press.y)>4)press.moved=true;},true);
 root.addEventListener('pointerup',event=>{if(press&&event.pointerId===press.id){press.released=true;if(Math.hypot(event.clientX-press.x,event.clientY-press.y)>4)press.moved=true;}},true);
 root.addEventListener('pointercancel',()=>{press=null;},true);root.addEventListener('blur',()=>{press=null;});
 // Window capture runs before the existing document-level menu/sidebar handlers.
 root.addEventListener('click',event=>{
  const start=press;press=null;if(!dialog.open||!start||event.button!==0||event.detail===0)return;
  const dragged=start.moved||Math.hypot(event.clientX-start.x,event.clientY-start.y)>4;
  if(start.input&&dragged&&!start.input.contains(event.target)){event.preventDefault();event.stopImmediatePropagation();return;}
  if(start.released&&start.backdrop&&!dragged&&dialog.matches(':modal')&&event.target===dialog&&outside(event.clientX,event.clientY)){
   event.preventDefault();event.stopImmediatePropagation();studio.closeDialog();
  }
 },true);
 dialog.addEventListener('close',()=>{if(!dialog.open)press=null;});
})(globalThis);
