/* Original strategy pictograms: workpiece, cutter and indicative tool motion. Display only. */
(function(root){'use strict';
const colors={edge:'#526b7a',body:'#c9d4db',side:'#9cabb7',cut:'#149b78',tool:'#e9ba43',blue:'#4a82bb',warn:'#e19a43',laser:'#ce5678'},path=(d,stroke=colors.cut,width=2,fill='none',dash='')=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>';
const rect=(x,y,w,h,fill=colors.body,rx=1)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+fill+'" stroke="'+colors.edge+'" stroke-width="1"/>';
const ellipse=(x,y,rx,ry,fill=colors.body)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="'+colors.edge+'" stroke-width="1"/>';
const arrow=(x,y,dir='down',color=colors.cut)=>{const a=dir==='down'?'M'+x+' '+(y-10)+'v10m-3-4 3 4 3-4':dir==='right'?'M'+(x-10)+' '+y+'h10m-4-3 4 3-4 3':'M'+(x+10)+' '+y+'h-10m4-3-4 3 4 3';return path(a,color,1.8);};
const block=()=>path('M6 22 40 14 59 23 25 32Z',colors.edge,1,colors.body)+path('M6 22v12l19 9V32M25 43l34-9V23',colors.edge,1,colors.side);
const plate=()=>rect(7,21,50,21)+path('M7 25h50',colors.edge,1);
const drill=()=>rect(27,3,9,13,colors.blue)+path('M27 16v9l4.5 5 4.5-5v-9',colors.edge,1,colors.tool)+path('M28 22l7-4m-7 8 7-4',colors.edge,1);
const turnStock=()=>path('M8 16h35v22H8Z',colors.edge,1,colors.body)+ellipse(8,27,4,11)+path('M8 27h39',colors.edge,.8,'none','3 2');
const turnTool=(x=44,y=14)=>path('M'+x+' '+y+'l8-5 5 7-8 5Z',colors.edge,1,colors.tool)+rect(x+7,y-12,9,7,colors.blue);
const surface=()=>block()+path('M11 23q9-15 19-9t23 8',colors.edge,1.4);
const bodies={};
bodies.facing=block()+path('M12 23l25-6m-20 9 25-6m-20 9 25-6')+rect(40,2,10,9,colors.blue)+path('M37 11h16v6H37z',colors.edge,1,colors.tool)+arrow(50,22);
bodies.roughing=block()+rect(28,16,12,10,colors.side)+path('M11 25l12-3m-8 6 29-7m-23 10 29-7')+arrow(54,22,'down');
bodies.trochoidal=block()+path('M12 26c-5-8 8-11 8-4s-11 5-7-2 12-4 10 3-10 4-6-3 13-4 11 3-9 4-5-3 13-4 11 3-8 4-4-3')+arrow(53,25,'right');
bodies.finishing=block()+path('M11 23 39 17 52 23 25 35Z',colors.cut,2.1)+path('M13 21 39 15 55 23',colors.warn,1.2,'none','2 2')+arrow(44,34,'left');
bodies['contour-outside']=block()+path('M3 22 40 11 62 23 25 45 3 35Z',colors.cut,2)+arrow(17,44,'right');
bodies['contour-inside']=block()+path('M20 24 39 20 47 24 28 30Z',colors.edge,1,'#78929f')+path('M23 24 39 21 44 24 28 28Z',colors.cut,1.7)+arrow(38,28,'left');
bodies.pocket=block()+path('M16 23 38 18 50 23 28 32Z',colors.edge,1,'#7e94a1')+path('M20 23 38 20 45 23 28 29 24 27 37 23 34 22')+arrow(35,33,'right');
bodies.drilling=plate()+path('M25 25v13h14V25',colors.edge,1,'#8eacbb')+drill()+arrow(44,28);
bodies.spot=plate()+path('M24 25l8 6 8-6',colors.edge,1,'#8eacbb')+rect(28,3,8,13,colors.blue)+path('M27 16l5 8 5-8Z',colors.edge,1,colors.tool)+arrow(46,27);
bodies['drill-deep']=plate()+path('M26 24v16h12V24',colors.edge,1,'#8eacbb')+drill()+path('M46 11v5m0 4v5m0 4v6',colors.cut,2)+arrow(47,10,'down',colors.warn)+path('M52 34V8m-3 4 3-4 3 4',colors.warn,1.6);
bodies['drill-chip']=plate()+path('M26 24v16h12V24',colors.edge,1,'#8eacbb')+drill()+path('M46 8v7l4-3v10l-4-3v10l4-3v10',colors.cut,1.9)+arrow(50,40);
bodies.ream=plate()+path('M24 25v16h16V25',colors.edge,1,'#8eacbb')+rect(27,2,10,23,colors.blue)+path('M28 14v13m3-13v13m3-13v13',colors.tool,2)+arrow(48,30)+path('M53 32V16m-3 4 3-4 3 4',colors.cut,1.5);
bodies.countersink=plate()+path('M19 24l9 9v9h8v-9l9-9',colors.edge,1,'#8eacbb')+rect(28,2,8,12,colors.blue)+path('M22 14l10 14 10-14Z',colors.edge,1,colors.tool)+arrow(52,25);
bodies.bore=plate()+path('M22 25v16h20V25',colors.edge,1,'#8eacbb')+rect(29,2,7,27,colors.blue)+path('M29 26h13l-4 5h-9Z',colors.edge,1,colors.tool)+arrow(49,33)+path('M22 40V26',colors.cut,2);
bodies.tap=plate()+path('M24 25v16h15V25',colors.edge,1,'#8eacbb')+rect(28,2,8,25,colors.blue)+path('M25 15l14 3-14 3 14 3-14 3',colors.tool,1.8)+path('M17 7c-10 0-11 13-2 15m-4-5 4 5-6 1')+arrow(47,34);
bodies['bore-helix']=block()+ellipse(32,23,12,6,'#7e94a1')+path('M21 21c-1-8 23-8 23 0s-23 8-23 2 23-7 23 1-23 8-23 2 23-7 23 1',colors.cut,1.6)+rect(29,1,7,13,colors.blue)+arrow(51,30);
bodies['thread-mill']=plate()+path('M20 24v18m25-18v18',colors.edge,1.5)+path('M21 25l4 2-4 2 4 2-4 2 4 2-4 2m23-12-4 2 4 2-4 2 4 2-4 2 4 2',colors.cut,1.5)+rect(29,1,7,24,colors.blue)+path('M26 20h13v6H26z',colors.edge,1,colors.tool)+path('M15 13c-10 0-10 11-2 12m-5-4 5 4-5 1',colors.cut,1.5);
bodies.slot=block()+path('M15 24l22-5 8 4-22 6Z',colors.edge,1,'#7e94a1')+path('M19 25l22-5',colors.cut,2.8)+rect(41,2,7,14,colors.blue)+path('M41 16h7v7h-7z',colors.edge,1,colors.tool);
bodies.chamfer=block()+path('M7 22 40 14 58 23 25 33Z',colors.tool,3,'none')+path('M9 24 25 32 56 24',colors.cut,1.7)+rect(37,1,7,10,colors.blue)+path('M32 11l9 12 9-12Z',colors.edge,1,colors.tool);
bodies.engrave=block()+path('M18 29l8-9 3 7 11-9',colors.cut,1.9)+rect(40,1,6,12,colors.blue)+path('M40 13l3 13 3-13Z',colors.edge,1,colors.tool);
bodies['3d-parallel']=surface()+path('M13 23q7-11 13-5t20 4m-30 5q9-9 15-3t17 1m-28 5q9-8 15-3t15 0',colors.cut,1.5);
bodies['3d-cross']=surface()+path('M13 23q7-11 13-5t20 4m-30 5q9-9 15-3t17 1m-26 6q8-11 2-13m14 14q-1-8-7-15m18 11q-5-4-10-6',colors.cut,1.4);
bodies['3d-radial']=surface()+path('M31 24 12 23m19 1-9-9m9 9 9-9m-9 9 22-1m-22 1 11 10m-11-10-7 13',colors.cut,1.6);
bodies['3d-spiral']=surface()+path('M31 24c-7-5-13 3-4 6 15 5 23-10 5-13-24-4-30 17-3 20 24 2 34-17 13-22',colors.cut,1.6);
bodies['3d-rough']=surface()+path('M10 26h9v-6h10v3h10v-3h12m-39 9h12v-4h13v3h12m-32 5h24',colors.cut,1.8)+arrow(52,40);
bodies['3d-waterline']=surface()+path('M12 25q0-12 17-11t22 9q-1 12-25 12-14 0-14-10Zm7-1q2-7 11-6t13 6q-1 6-14 6-10 0-10-6Zm7 0q1-3 5-2t5 2q-3 3-10 0',colors.cut,1.5);
bodies['3d-rest']=surface()+path('M11 26q1-15 20-12t22 10',colors.side,5,'none','2 3')+path('M10 27q1-8 7-10m28 7q1 7-9 9',colors.warn,4)+path('M9 28q1-8 8-11m30 7q1 8-10 11',colors.cut,1.8)+rect(46,1,5,11,colors.blue)+path('M46 12v5a2.5 2.5 0 0 0 5 0v-5',colors.edge,1,colors.tool);
bodies['turn-face']=turnStock()+turnTool()+path('M45 17v22',colors.cut,2.5)+arrow(49,36);
bodies['turn-rough']=turnStock()+turnTool()+path('M10 12h31m-31 6h31m-31 6h31',colors.cut,1.8)+arrow(20,12,'left');
bodies['turn-finish']=turnStock()+turnTool()+path('M8 15h15v6h12v5h8',colors.cut,2.5)+path('M8 12h18v6h12v5h6',colors.warn,1,'none','2 2');
bodies['turn-bore']=turnStock()+rect(7,23,36,9,'#eff3f5')+path('M10 23h34',colors.cut,2.5)+rect(34,24,24,4,colors.blue)+path('M34 22l-5 5h8Z',colors.edge,1,colors.tool)+arrow(23,19,'left');
bodies['turn-groove']=turnStock()+path('M28 15v9h8v-9',colors.edge,1,'#eff3f5')+path('M29 15v9h6v-9',colors.cut,2)+rect(29,2,6,10,colors.blue)+rect(29,12,6,4,colors.tool)+arrow(47,20);
bodies['turn-part']=turnStock()+path('M30 14v27',colors.cut,3)+rect(27,2,6,13,colors.blue)+rect(27,15,6,5,colors.tool)+path('M45 22l7 5-7 5',colors.warn,2);
bodies['turn-thread']=turnStock()+turnTool()+path('M10 15l5-5 5 5 5-5 5 5 5-5 5 5m-30 2 5 5 5-5 5 5 5-5 5 5 5-5',colors.cut,1.5)+arrow(24,7,'left');
bodies['laser-cut']=block()+rect(28,1,10,9,colors.blue)+path('M33 10v12',colors.laser,2)+path('M16 24 36 19 46 24 26 30Z',colors.cut,1.8);
bodies['laser-engrave']=block()+rect(28,1,10,9,colors.blue)+path('M33 10v12',colors.laser,2)+path('M17 25l8-7 3 10 11-11',colors.cut,1.8);
bodies['laser-mark']=block()+rect(28,1,10,9,colors.blue)+path('M33 10v12',colors.laser,2)+path('M21 24h18m-9-5v10',colors.cut,1.8);
// Editor pictograms use the same workpiece, cutter and motion palette as strategy menus.
bodies['tab-tool']=block()+drill()+arrow(46,27);
bodies['tab-geometry']=block()+path('M12 23 37 17 51 24 26 31Z',colors.cut,2.4)+path('M23 23 35 20 41 24 29 27Z',colors.edge,1,colors.side);
bodies['tab-heights']=block()+path('M8 12 41 4 57 12',colors.blue,1,'none','3 2')+path('M48 13v23m-4-18 4-5 4 5m-8 13 4 5 4-5',colors.cut,2);
bodies['tab-passes']=bodies.facing;
bodies['tab-strategy']=block()+path('M13 23 38 17l-5-2m5 2-4 4M50 24 25 30l4-4m-4 4 5 2',colors.cut,2.4)+path('M18 18Q25 5 39 9l-4-4m4 4-6 2',colors.blue,2.2);
bodies['tab-entry']=block()+rect(28,1,9,10,colors.blue)+path('M32 11v9q-17 0-17 5t17 5 17-5-17-5q-11 0-11 4t11 4',colors.cut,1.8)+arrow(53,30);
bodies['tab-tabs']=block()+path('M12 23 37 17 51 24 26 31Z',colors.cut,2)+path('M18 25v6l7 3v-6Zm21-7v6l7 3v-6Z',colors.edge,1,colors.tool);
bodies['tab-stock']=block()+path('M4 20 40 11 62 22 25 35ZM4 20v17l21 9 37-9V22M25 35v11',colors.warn,1.3,'none','3 2');
bodies['tab-origin']=block()+path('M24 28V4m-4 5 4-5 4 5',colors.blue,2)+path('M24 28 51 20m-6-2 6 2-4 5',colors.cut,2)+path('M24 28 7 19m2 5-2-5 6 0',colors.warn,2)+ellipse(24,28,2.5,2.5,'#fff');
bodies['tab-setup']=block()+rect(12,32,12,8,colors.blue)+rect(43,24,12,8,colors.blue)+path('M17 31v-6l12-3m20 1v-6l-9-3',colors.edge,2);
bodies['tab-machine']=path('M10 40V7h44v33M10 12h44',colors.edge,2,colors.side)+rect(15,14,34,25,'#eff3f5')+rect(28,14,9,10,colors.blue)+path('M32 24v7',colors.tool,3)+path('M17 36h29',colors.cut,3)+rect(6,40,52,5,colors.blue);
bodies['tab-material']=block()+path('M12 25 34 19m-16 9 22-6m-15 9 22-6',colors.blue,1.4)+path('M8 34 20 39m10-1 24-7',colors.edge,1);
function key(action,caption=''){if(action?.startsWith('lab-'))return Object.hasOwn(bodies,action.slice(4))?action.slice(4):null;const native={facing:'facing',adaptive:'roughing',trochoidal:'trochoidal',finishing:'finishing',pocket:'pocket',drilling:'drilling'};if(action==='contour')return /Innen|Inside/i.test(caption)?'contour-inside':'contour-outside';if(['laser-cut','laser-engrave','laser-mark'].includes(action))return action;if(action==='future'){if(caption==='Konturschnitt')return 'laser-cut';if(caption==='Gravieren')return 'laser-engrave';if(caption==='Markieren')return 'laser-mark';}return native[action]||null;}
function forOperation(op){if(!op)return null;if(op.strategy)return key('lab-'+op.strategy.id);if(op.finishing)return 'finishing';if(op.adaptive)return op.adaptive.method==='trochoidal'?'trochoidal':'roughing';if(op.kind==='contour')return op.contour?.side==='inside'||/Innen|Inside/i.test(op.name)?'contour-inside':'contour-outside';return key(op.kind);}
function svg(id,place='menu'){if(!Object.hasOwn(bodies,id))return '';const size=place==='tree'?[24,20]:place==='header'?[42,34]:[44,34];return '<svg xmlns="http://www.w3.org/2000/svg" data-cpf-strategy-icon="'+id+'" viewBox="0 0 64 48" width="'+size[0]+'" height="'+size[1]+'" aria-hidden="true" focusable="false">'+bodies[id]+'</svg>';}
const api={key,forOperation,svg,keys:()=>Object.keys(bodies),drawing:id=>bodies[id]||''};root.CPFStrategyIcons=api;if(typeof module==='object'&&module.exports)module.exports=api;if(!root.document)return;
const style=document.createElement('style');style.textContent='#studioMenuPopup button.cpf-strategy-menu-row{display:flex;align-items:center;gap:9px;padding:6px 10px;min-height:44px}.cpf-strategy-menu-picture{display:inline-flex;flex:0 0 44px;align-items:center;justify-content:center}.cpf-strategy-menu-caption{min-width:0;flex:1}.cpf-strategy-tree-picture{display:inline-flex;vertical-align:middle;margin:0 4px 0 1px;width:24px;height:20px}.cpf-strategy-tree-picture svg{flex:none}.cpf-strategy-title-picture{display:inline-flex;vertical-align:middle;margin-right:8px;flex:none}#studioDialogTitle:has(.cpf-strategy-title-picture){display:flex;align-items:center}';document.head.appendChild(style);
function decorateButton(button,action,caption){const id=key(action,caption);if(!id)return;button.dataset.cpfStrategyAction=action;button.dataset.cpfStrategyCaption=caption;button.classList.add('cpf-strategy-menu-row');const picture=document.createElement('span'),label=document.createElement('span');picture.className='cpf-strategy-menu-picture';picture.innerHTML=svg(id);label.className='cpf-strategy-menu-caption';label.textContent=caption;button.replaceChildren(picture,label);}
api.decorateButton=decorateButton;
function decorate(){const studio=root.FertigungsstudioStudio;if(!studio)return;const ops=studio.project().operations;for(const button of document.querySelectorAll('#studioOperations .studio-op')){const op=ops.find(o=>o.id===Number(button.dataset.opId)),id=forOperation(op);let pic=button.querySelector('.cpf-strategy-tree-picture');if(!id){pic?.remove();continue;}if(pic?.dataset.key===id)continue;if(!pic){pic=document.createElement('span');pic.className='cpf-strategy-tree-picture';const num=button.querySelector('small');if(num)num.after(pic);else button.prepend(pic);}pic.dataset.key=id;pic.innerHTML=svg(id,'tree');}const title=document.getElementById('studioDialogTitle'),body=document.getElementById('studioDialogBody');if(!title||!body)return;const editorId=document.getElementById('studioDialog')?.dataset.cpfEditorOperationId,editOp=editorId?ops.find(o=>o.id===Number(editorId)):studio.currentOperation();let pic=title.querySelector('.cpf-strategy-title-picture'),id=body.querySelector('#lab-form,#adaptive-form,#finishing-form,#face-tool,#contour-tool,#pocket-tool,#drill-tool')?forOperation(editOp):null;if(id&&body.querySelector('#contour-side')&&!editOp?.strategy&&!editOp?.finishing)id=body.querySelector('#contour-side').value==='inside'?'contour-inside':'contour-outside';if(!id){pic?.remove();return;}if(pic?.dataset.key===id)return;if(!pic){pic=document.createElement('span');pic.className='cpf-strategy-title-picture';title.prepend(pic);}pic.dataset.key=id;pic.innerHTML=svg(id,'header');}
let queued=false;const queue=()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;decorate();});};new MutationObserver(queue).observe(document.body,{childList:true,subtree:true});document.getElementById('studioDialogBody')?.addEventListener('change',queue);decorate();
})(globalThis);
