const fs=require('fs'),p=require('path');setTimeout(()=>{console.error('Standard strategy browser timeout');process.exit(1)},120000).unref();
(async()=>{const targets=await(await fetch('http://127.0.0.1:'+(process.env.CPF_BROWSER_PORT||9400)+'/json')).json(),ws=new WebSocket(targets.find(x=>x.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let n=0;const jobs=new Map(),errors=[];const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++n;jobs.set(id,m=>m.error?reject(Error(JSON.stringify(m.error))):resolve(m.result));ws.send(JSON.stringify({id,method,params}));});ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){jobs.get(m.id)?.(m);jobs.delete(m.id);}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);};async function run(expression){const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value;}function assert(ok,msg){if(!ok)throw Error(msg);console.log('PASS '+msg);}async function wait(expr){for(let i=0;i<600;i++){if(await run(expr))return;await new Promise(r=>setTimeout(r,50));}throw Error('Timeout '+expr+' / '+await run('document.getElementById("studioInfo")?.textContent'));}
await call('Runtime.enable');await call('Page.enable');await call('Emulation.setDeviceMetricsOverride',{width:1600,height:1000,deviceScaleFactor:1,mobile:false});await call('Page.navigate',{url:process.env.CPF_CAM_URL||'http://127.0.0.1:47645/'});await wait('document.documentElement&&!document.documentElement.classList.contains("cpf-booting")&&!!window.CPFStandardToolCatalog&&!!window.CPFStandardToolSketch');



await wait('!!window.CPFStrategyLabUI&&!!window.CPFMillingRegion');await run('FertigungsstudioI18n.setLanguage("de");FertigungsstudioStudio.closeDialog();FertigungsstudioStudio.project().operations=[];FertigungsstudioStudio.addLocalStrategyTools()');
await run(String.raw`{CPFStrategyLabUI.hideTurn();FertigungsstudioStudio.closeDialog();const xs=[0,12,22,40],ys=[0,8,18,30],height=(i,j)=>i===1&&j===1?8:3,tri=[],quad=(a,b,c,d)=>tri.push([a,b,c],[a,c,d]);for(let i=0;i<xs.length-1;i++)for(let j=0;j<ys.length-1;j++){const x=xs[i],X=xs[i+1],y=ys[j],Y=ys[j+1],z=height(i,j);quad([x,y,z],[X,y,z],[X,Y,z],[x,Y,z]);quad([x,Y,0],[X,Y,0],[X,y,0],[x,y,0]);const a=i?height(i-1,j):0,b=i<xs.length-2?height(i+1,j):0,c=j?height(i,j-1):0,d=j<ys.length-2?height(i,j+1):0;if(z>a)quad([x,y,a],[x,y,z],[x,Y,z],[x,Y,a]);if(z>b)quad([X,y,b],[X,Y,b],[X,Y,z],[X,y,z]);if(z>c)quad([x,y,c],[X,y,c],[X,y,z],[x,y,z]);if(z>d)quad([x,Y,d],[x,Y,z],[X,Y,z],[X,Y,d]);}const nl=String.fromCharCode(10),text=['solid lab',...tri.map(t=>['facet normal 0 0 0','outer loop',...t.map(v=>'vertex '+v.join(' ')),'endloop','endfacet'].join(nl)),'endsolid'].join(nl);window.__labBytes=new TextEncoder().encode(text);const p=FertigungsstudioStudio.project(),picker=FertigungsstudioSTLPicker;picker.load(__labBytes.buffer,true);p.stock={x:44,y:34,z:12,materialId:p.stock.materialId};p.partPlacement={x:2,y:2,z:2};p.stlInfo={name:'lab-generated.stl',format:'stl',size:picker.modelSize()};p.origin={...p.origin,x:0,y:0,z:12};picker.invalidatePlacement();FertigungsstudioStudio.render();CPFStrategyLabUI.create('3d-parallel');const t=p.tools.find(t=>t.type==='Kugelfräser'&&t.diameter===8);Object.assign(FertigungsstudioStudio.currentOperation().strategy.params,{toolId:t.id,topZ:12,bottomZ:5,resolution:1,engagement:2,clearance:5});CPFStrategyLabUI.open();}`);
await run('window.st=FertigungsstudioStudio');
for(const [id,type,D] of [['parallel','Kugelfräser',8],['cross','Torusfräser',6],['radial','Kugelfräser',6],['spiral','Kugelfräser',6],['rough','Schaftfräser',8],['waterline','Kugelfräser',4],['rest','Schaftfräser',4]]){
 await run('('+function(id,type,D){
  if(id!=='parallel')CPFStrategyLabUI.create('3d-'+id);
  const t=st.project().tools.find(t=>t.type===type&&t.diameter===D&&t.catalogKey);
  const a=st.currentOperation().strategy.params;
  Object.assign(a,{toolId:t.id,topZ:12,bottomZ:5,resolution:1,engagement:2,clearance:5,stepdown:2});
  if(id==='rest')a.sourceId=window.roughSource;
  if(id==='rough')window.roughSource=st.currentOperation().id;
  CPFStrategyLabUI.open();
  const el=k=>document.getElementById('lab-'+k);
  for(const key of ['inward','keepLow','reverseLayers','reverseWaterline','customCenter'])if(el(key))el(key).click();
  if(el('centerX'))el('centerX').value=20;
  if(el('crossAngle'))el('crossAngle').value=60;
  el('run').click();
 }+')(...'+JSON.stringify([id,type,D])+')');
 await wait('!document.getElementById("studioDialog").open||FertigungsstudioNotices.isOpen()');
 assert(await run('FertigungsstudioToolpath.get()?.strategy_lab?.id==="3d-'+id+'"'),id+' '+await run('document.getElementById("studioInfo").textContent'));
 await run('FertigungsstudioPlayback.seek(1);document.getElementById("studioViewMaterial").click()');
 await wait('!document.getElementById("studioMaterialPanel").hidden&&!!FertigungsstudioMaterialView.stats()');
 assert(await run('FertigungsstudioMaterialView.stats().removedMm3>0'),id+' material');
 await run('FertigungsstudioMaterialView.close();document.getElementById("studioReturnEdit").click()');
}
await run('window.showSaveFilePicker=async()=>({createWritable:async()=>({write:async data=>window.__saved=data,close:async()=>{}})})');
assert(await run('st.saveProject()'),'save');
assert(await run('FertigungsstudioProjectCodec.unpack(JSON.parse(__saved)).project.operations.filter(o=>o.kind==="surface3d").length===7'),'restore');
assert(await run('FertigungsstudioOperationSimulation.runSetup()'),'setup');
await run('FertigungsstudioPlayback.seek(1);document.getElementById("studioViewMaterial").click()');
await wait('!document.getElementById("studioMaterialPanel").hidden&&!!FertigungsstudioMaterialView.stats()');
assert(await run('FertigungsstudioMaterialView.stats().removedMm3>0&&Object.keys(FertigungsstudioToolpath.get().surface_tools).length===7'),'setup material and cutter snapshots');
assert(!errors.length,JSON.stringify(errors));await call('Browser.close');
})().catch(e=>{console.error(e);process.exit(1)});
