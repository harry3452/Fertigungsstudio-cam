/* One shared model viewport for setup. Draft form values never mutate project data. */
(function(root){'use strict';
const dialog=document.getElementById('studioDialog'),scene=document.getElementById('scene');let picking=false,down=null,modelFrame=false;
const input=id=>document.getElementById(id),number=id=>Number(input(id)?.value);
function isOpen(){return !!(dialog?.open&&dialog.dataset.cpfSetupDock==='true');}
function draft(){if(!isOpen())return null;const p=root.CPFSetupWorkflow?.project()||root.FertigungsstudioStudio.project();let stock=p.stock,partPlacement=p.partPlacement,origin=p.origin,wcs=p.wcs;
 if(input('st-x')){const v=['x','y','z'].map(a=>number('st-'+a));if(v.every(n=>Number.isFinite(n)&&n>0&&n<=100000)){const candidate=root.CPFStockShapeUI&&input('st-shape')?(()=>{try{return root.CPFStockShapeUI.read();}catch{return stock;}})():{...stock,x:v[0],y:v[1],z:v[2]},pos=input('st-pos-x')?Object.fromEntries(['x','y','z'].map(a=>[a,number('st-pos-'+a)])):partPlacement;try{if(root.FertigungsstudioSTLPicker?.hasModel())root.FertigungsstudioMeshGeometry.validatePlacement(root.FertigungsstudioSTLPicker.modelSize(),candidate,pos);if(candidate.shape==='cylinder'&&root.FertigungsstudioSTLPicker?.hasModel())root.CPFStockShape.validateModel(candidate,root.FertigungsstudioSTLPicker.stockTriangles(),pos);stock=candidate;partPlacement=pos;}catch{}}}
 if(input('origin-x')){const values=['x','y','z'].map(a=>number('origin-'+a));if(values.every((n,i)=>input('origin-'+'xyz'[i]).value!==''&&Number.isFinite(n)&&Math.abs(n)<=1000000))origin={x:values[0],y:values[1],z:values[2],rotation:number('origin-angle'),reverseZ:input('origin-reverse').value==='yes'};wcs=input('origin-wcs').value;}
 return {...p,stock,partPlacement,origin,wcs};}
function refresh(){if(!isOpen()||!input('origin-x'))picking=false;requestAnimationFrame(()=>{if(typeof draw==='function')draw();});}
function projectPoint(point,stock){const d=[stock.x,stock.y,stock.z],scale=100/Math.max(...d,1);return root.FertigungsstudioNavigation.project(point.map((v,i)=>(v-d[i]/2)*scale));}
function points(d){
 let size=[d.stock.x,d.stock.y,d.stock.z],offset=[0,0,0];
 if(modelFrame){
  size=root.FertigungsstudioSTLPicker?.modelSize();
  if(!size)return [];
  try{offset=root.FertigungsstudioMeshGeometry.validatePlacement(size,d.stock,d.partPlacement).shifts;}
  catch{return [];}
 }
 const values=[];
 for(let z=0;z<=2;z++)for(let y=0;y<=2;y++)for(let x=0;x<=2;x++)
  values.push([x,y,z].map((step,i)=>offset[i]+size[i]*step/2));
 return values;
}
function drawModelFrame(ctx,grid){
 ctx.save();ctx.strokeStyle='#2878c6';ctx.lineWidth=1.5;ctx.setLineDash([5,4]);ctx.beginPath();
 for(const start of [0,2,6,8,18,20,24,26])for(const stride of [1,3,9]){
  if(Math.floor(start/stride)%3!==0)continue;
  const a=grid[start],b=grid[start+2*stride];ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);
 }
 ctx.stroke();ctx.restore();
}
function setPicking(value){picking=value&&isOpen()&&!!input('origin-x');down=null;input('cpf-origin-pick')?.setAttribute('aria-pressed',String(picking&&!modelFrame));input('cpf-origin-model')?.setAttribute('aria-pressed',String(picking&&modelFrame));scene.style.cursor=picking?'crosshair':'';refresh();}
function bindOrigin(){picking=false;const b=input('cpf-origin-pick'),free=input('cpf-origin-free'),fields=input('cpf-origin-coordinates');
 function manual(on){fields.hidden=!on;free.setAttribute('aria-expanded',String(on));}
 free.onclick=()=>{root.FertigungsstudioSTLPicker?.end();setPicking(false);manual(true);input('origin-x').focus();};
 function choose(model){const active=picking&&modelFrame===model;manual(false);root.FertigungsstudioSTLPicker?.end();modelFrame=model;setPicking(!active);}
 b.onclick=()=>choose(false);
 const model=input('cpf-origin-model');model.disabled=!root.FertigungsstudioSTLPicker?.hasModel();model.onclick=()=>choose(true);}
function drawOverlay(ctx){if(!isOpen()){picking=false;return;}const d=draft();if(!d)return;ctx.save();
 // Without imported geometry, show the editable stock directly in the same main viewport.
 if(!root.FertigungsstudioSTLPicker?.hasModel()&&d.stock.shape==='cylinder'){ctx.strokeStyle='#c69229';ctx.lineWidth=2;for(const [a,b]of root.CPFStockShape.edges(d.stock)){const p=projectPoint(a,d.stock),q=projectPoint(b,d.stock);ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();}}else if(!root.FertigungsstudioSTLPicker?.hasModel()){const {x,y,z}=d.stock,vertices=[[0,0,0],[x,0,0],[x,y,0],[0,y,0],[0,0,z],[x,0,z],[x,y,z],[0,y,z]].map(v=>projectPoint(v,d.stock));ctx.strokeStyle='#c69229';ctx.lineWidth=2;ctx.setLineDash([6,4]);for(const [a,b]of [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]]){ctx.beginPath();ctx.moveTo(vertices[a].x,vertices[a].y);ctx.lineTo(vertices[b].x,vertices[b].y);ctx.stroke();}ctx.setLineDash([]);}
 if(picking){const grid=points(d).map(v=>projectPoint(v,d.stock));if(modelFrame&&grid.length)drawModelFrame(ctx,grid);for(const q of grid){ctx.beginPath();ctx.arc(q.x,q.y,5,0,Math.PI*2);ctx.fillStyle=modelFrame?'#d4edff':'#b8ffe6';ctx.fill();ctx.strokeStyle=modelFrame?'#124e8c':'#125d49';ctx.lineWidth=2;ctx.stroke();}}
 if(root.FertigungsstudioSTLPicker?.hasModel()){ctx.restore();return;}
 // Keep axis directions visible even if the global axes checkbox is off.
 const base=[d.origin.x,d.origin.y,d.origin.z],q=projectPoint(base,d.stock),angle=d.origin.rotation*Math.PI/180,sign=d.origin.reverseZ?-1:1,len=Math.max(d.stock.x,d.stock.y,d.stock.z,1)*.18;
 for(const [v,color,name]of [[[Math.cos(angle),Math.sin(angle),0],'#e44949','X+'],[[-Math.sin(angle)*sign,Math.cos(angle)*sign,0],'#159454','Y+'],[[0,0,sign],'#1269de','Z+']]){const e=projectPoint(base.map((x,i)=>x+v[i]*len),d.stock),dx=e.x-q.x,dy=e.y-q.y,n=Math.hypot(dx,dy);if(n<1)continue;const ux=dx/n,uy=dy/n;ctx.beginPath();ctx.moveTo(q.x,q.y);ctx.lineTo(e.x,e.y);ctx.lineWidth=6;ctx.strokeStyle='#fff';ctx.stroke();ctx.lineWidth=3;ctx.strokeStyle=color;ctx.stroke();ctx.beginPath();ctx.moveTo(e.x,e.y);ctx.lineTo(e.x-ux*9-uy*4,e.y-uy*9+ux*4);ctx.lineTo(e.x-ux*9+uy*4,e.y-uy*9-ux*4);ctx.closePath();ctx.fillStyle=color;ctx.fill();ctx.font='bold 14px sans-serif';ctx.lineWidth=3;ctx.strokeStyle='#fff';ctx.strokeText(name,e.x+ux*12,e.y+uy*12);ctx.fillText(name,e.x+ux*12,e.y+uy*12);}
 ctx.restore();}
scene.addEventListener('pointerdown',e=>{if(picking&&e.button===0)down={x:e.clientX,y:e.clientY};},true);
scene.addEventListener('pointerup',e=>{if(!picking||!down||e.button!==0)return;if(!isOpen()||!input('origin-x')){setPicking(false);return;}const start=down;down=null;if(Math.hypot(start.x-e.clientX,start.y-e.clientY)>6)return;const d=draft(),r=scene.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;if(!d)return;let chosen=null,closest=12,depth=-Infinity;for(const v of points(d)){const q=projectPoint(v,d.stock),distance=Math.hypot(q.x-x,q.y-y);if(distance<closest-.5||(distance<=closest+.5&&distance<12&&q.depth>depth)){chosen=v;closest=distance;depth=q.depth;}}
 if(!chosen)chosen=root.FertigungsstudioSTLPicker?.pickSurfacePoint(x,y);
 if(!chosen)return;const dims=[d.stock.x,d.stock.y,d.stock.z];if(!chosen.every((v,i)=>Number.isFinite(v)&&v>=-.001&&v<=dims[i]+.001))return;['x','y','z'].forEach((a,i)=>input('origin-'+a).value=Number(Math.max(0,Math.min(dims[i],chosen[i])).toFixed(3)));input('origin-x').dispatchEvent(new Event('input',{bubbles:true}));setPicking(false);},true);
scene.addEventListener('pointercancel',()=>{down=null;},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&picking){e.preventDefault();e.stopImmediatePropagation();setPicking(false);}},true);
dialog.addEventListener('close',()=>{if(!dialog.open)setPicking(false);});
root.FertigungsstudioSetupViewport={draft,refresh,isOpen,bindOrigin,draw:drawOverlay,isPicking:()=>picking,projectPoint};
})(globalThis);
