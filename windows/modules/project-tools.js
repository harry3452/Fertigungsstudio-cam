/* Project-scoped usage order. Never write temporary UI state into CAM data. */
(function(root){
'use strict';
const recent=new WeakMap();
function toolId(op){
 const settings=op.strategy?.params||op.finishing||op.adaptive||op.drilling||op.pocket||op.contour||op.facing;
 return Number(settings?.toolId??settings?.tool);
}
function used(project,eligible,workflow=root.CPFEditorWorkflow){
 const allowed=new Map(eligible.map(t=>[Number(t.id),t]));
 const ops=project.operations||[],live=new Set(ops);
 const order=recent.get(project)||[];
 const out=[];
 for(const op of [...order,...ops.slice().reverse()]){
  if(!live.has(op)||workflow?.isDraft?.(op))continue;
  const id=toolId(workflow?.committed?.(op)||op);
  if(allowed.has(id)){out.push(allowed.get(id));allowed.delete(id);}
 }
 return out;
}
function remember(project,op){
 const live=new Set(project.operations);
 if(!live.has(op)||!toolId(op))return;
 recent.set(project,[op,...(recent.get(project)||[]).filter(o=>live.has(o)&&o!==op)]);
}
function preferred(eligible){
 const project=root.FertigungsstudioStudio.project();
 return used(project,eligible)[0];
}
const api={used,remember,preferred};
if(typeof module==='object'&&module.exports)module.exports=api;
else root.CPFProjectTools=api;
})(globalThis);
