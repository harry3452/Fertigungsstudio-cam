/* Compact standard-view controls shared by the model window and material simulation. */
(function(root){'use strict';
const nav=root.FertigungsstudioNavigation,bar=document.querySelector('.viewbuttons');if(!nav||!bar)return;
const choices=[['iso','Isometrisch'],['top','Oben'],['bottom','Unten'],['front','Vorne'],['left','Links'],['right','Rechts'],['back','Hinten']];
const style=document.createElement('style');style.textContent='.viewbuttons{display:flex;align-items:center;justify-content:flex-end;flex-wrap:wrap;gap:4px;max-width:calc(100% - 32px)}.studio-scene .viewbuttons>.cpf-view-button{display:inline-flex!important;align-items:center;justify-content:center}.cpf-view-buttons{display:flex;align-items:center;flex-wrap:wrap;gap:4px}.cpf-view-arrow{min-width:27px!important;padding:5px 7px!important;font-size:12px!important}';document.head.appendChild(style);
function button(name,label){const b=document.createElement('button');b.type='button';b.className='cpf-view-button';b.dataset.viewPreset=name;b.title=label;b.setAttribute('aria-label',label);if(name==='front'||name==='back'){b.classList.add('cpf-view-arrow');b.textContent=name==='front'?'◀':'▶';}else b.textContent=label;return b;}
for(const [name,label]of choices){let b=['iso','top','bottom'].includes(name)?document.getElementById(name):null;if(b){b.classList.add('cpf-view-button');b.dataset.viewPreset=name;b.title=label;b.setAttribute('aria-label',label);}else{b=button(name,label);bar.appendChild(b);b.onclick=()=>nav.setView(name);}}
const material=root.FertigungsstudioMaterialView,select=document.getElementById('studioMaterialCamera');if(material&&select){for(const [name,label]of choices)if(![...select.options].some(o=>o.value===name))select.add(new Option(label,name));const group=document.createElement('div');group.className='cpf-view-buttons';group.setAttribute('aria-label','Ansicht wählen');for(const [name,label]of choices){const b=button(name,label);b.onclick=()=>material.setView(name);group.appendChild(b);}select.closest('label').hidden=true;select.closest('label').style.display='none';select.closest('label').after(group);}
// The free end is at positive axial Z in the turning frame. Resolve that
// direction in model coordinates, including horizontal STEP spindles.
function spindle(){
 const studio=root.FertigungsstudioStudio,op=studio?.currentOperation?.();
 const editor=document.getElementById('lab-stockDiameter');
 if(editor&&editor.closest('#studioDialogBody')?.getClientRects().length){
  if(!root.FertigungsstudioSTLPicker?.hasModel())return 'x';
  return document.getElementById('lab-axis')?.value||op?.strategy?.params?.axis||'z';
 }
 const path=root.CPFTurningSimulation?.active?.()?.path;
 if(path)return 'xyz'[root.FertigungsstudioMaterialCamera.order(path)[0]];
 if(op?.kind!=='turning')return '';
 return root.FertigungsstudioSTLPicker?.hasModel()?op.strategy?.params?.axis||'z':'x';
}
function directions(axis){
 const ends={x:['right','left'],y:['back','front'],z:['top','bottom']}[axis];
 if(!ends)return {};
 const sides=axis==='x'?['front','back']:['left','right'];
 const arrows=axis==='z'?['front','back']:['top','bottom'];
 return {top:ends[0],bottom:ends[1],left:sides[0],right:sides[1],front:arrows[0],back:arrows[1]};
}
const controls=[...document.querySelectorAll('.viewbuttons [data-view-preset],.cpf-view-buttons [data-view-preset]')];
const hint=document.querySelector('.viewtitle span');
let previous;
function refresh(){
 const axis=spindle(),en=root.FertigungsstudioI18n?.getLanguage()==='en',key=axis+en;
 if(key===previous)return;
 previous=key;
 const names=en?['Top','Bottom','Front','Back']:['Oben','Unten','Vorne','Hinten'];
 const labels=axis?[names[2],names[3],axis==='z'?'Y−':'Z+',axis==='z'?'Y+':'Z−']:names;
 const titles=axis?[en?'Front · away from chuck':'Vorne · vom Drehfutter weg',en?'Back · toward chuck':'Hinten · zum Drehfutter hin']:names;
 for(const b of controls){
  const i=['top','bottom','front','back'].indexOf(b.dataset.viewPreset);
  if(i<0)continue;
  b.setAttribute('data-cpf-no-translate','');
  if(i<2)b.textContent=labels[i];
  b.title=i<2?titles[i]:labels[i];b.setAttribute('aria-label',b.title);
 }
 if(hint){
  hint.setAttribute('data-cpf-no-translate','');
  hint.textContent=axis?(en?'Front · away from chuck · Back · toward chuck':'Vorne · vom Drehfutter weg · Hinten · zum Drehfutter hin'):(en?'Drag to rotate · Wheel to zoom · Bottom to select underside':'Ziehen: frei drehen · Mausrad: zoomen · „Unten“: Unterseite wählen');
 }
}
for(const b of controls){
 const name=b.dataset.viewPreset,original=b.onclick;
 if(name==='iso'){
  b.onclick=function(e){
   if(bar.contains(this)&&root.CPFTurningSimulation?.frameTurning?.(true)){
    return;
   }
   return original?.call(this,e);
  };
  continue;
 }
 b.onclick=function(e){
  const target=directions(spindle())[name];
  if(!target)return original?.call(this,e);
  return (bar.contains(this)?nav:material).setView(target);
 };
}
const observer=new MutationObserver(refresh);
for(const id of ['studioDialogBody','opTitle','studioSimulationScope','studioOperationTree']){
 const el=document.getElementById(id);if(el)observer.observe(el,{childList:true,subtree:true,characterData:true});
}
observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
document.addEventListener('change',refresh);
document.addEventListener('click',()=>queueMicrotask(refresh),true);
refresh();
root.FertigungsstudioViewButtons={presets:choices.map(([id])=>id)};
})(globalThis);
