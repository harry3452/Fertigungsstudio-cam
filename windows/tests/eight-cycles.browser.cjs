const fs=require('fs'),p=require('path');setTimeout(()=>{console.error('Standard strategy browser timeout');process.exit(1)},120000).unref();
(async()=>{const targets=await(await fetch('http://127.0.0.1:'+(process.env.CPF_BROWSER_PORT||9400)+'/json')).json(),ws=new WebSocket(targets.find(x=>x.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let n=0;const jobs=new Map(),errors=[];const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++n;jobs.set(id,m=>m.error?reject(Error(JSON.stringify(m.error))):resolve(m.result));ws.send(JSON.stringify({id,method,params}));});ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){jobs.get(m.id)?.(m);jobs.delete(m.id);}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);};async function run(expression){const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value;}function assert(ok,msg){if(!ok)throw Error(msg);console.log('PASS '+msg);}async function wait(expr){for(let i=0;i<600;i++){if(await run(expr))return;await new Promise(r=>setTimeout(r,50));}throw Error('Timeout '+expr+' / '+await run('document.getElementById("studioInfo")?.textContent'));}
await call('Runtime.enable');await call('Page.enable');await call('Emulation.setDeviceMetricsOverride',{width:1600,height:1000,deviceScaleFactor:1,mobile:false});await call('Page.navigate',{url:process.env.CPF_CAM_URL||'http://127.0.0.1:47645/'});await wait('document.documentElement&&!document.documentElement.classList.contains("cpf-booting")&&!!window.CPFStandardToolCatalog&&!!window.CPFStandardToolSketch');


await wait('!!window.CPFStrategyLabUI');
await run('window.st=FertigungsstudioStudio;st.closeDialog();st.project().operations=[];FertigungsstudioI18n.setLanguage("de");st.project().stock={...st.project().stock,x:60,y:40,z:12};Object.assign(st.project().origin,{x:0,y:0,z:12})');
for(const [id,type,D] of [['ream','Reibahle',8],['bore','Ausdrehwerkzeug',8],['tap','Gewindebohrer',8],['bore-helix','Schaftfräser',3],['slot','Schaftfräser',4],['thread-mill','Gewindefräser',5.2],['chamfer','Fasenfräser',6],['engrave','Gravierstichel',3]]){
 await run('('+function(id,type,D){
  FertigungsstudioMaterialView.close();
  CPFStrategyLabUI.create(id);
  const t=st.project().tools.find(t=>t.type===type&&t.diameter===D&&t.catalogKey);
  if(!t)throw Error('Missing tool '+type);
  Object.assign(st.currentOperation().strategy.params,{toolId:t.id,holes:[{x:10,y:12,diameter:8},{x:30,y:12,diameter:8}],contour:[[5,5],[40,5],[40,15],[5,15]],topZ:12,bottomZ:id==='engrave'?11.8:10,engagement:1,stepdown:1,pitch:1.25,nominalDiameter:8});
  CPFStrategyLabUI.open();document.getElementById('lab-run').click();
 }+')(...'+JSON.stringify([id,type,D])+')');
 await wait('!document.getElementById("studioDialog").open||FertigungsstudioNotices.isOpen()');
 const status=await run('[FertigungsstudioToolpath.get()?.strategy_lab?.id,document.getElementById("lab-message")?.textContent,document.getElementById("studioInfo")?.textContent]');
 assert(status[0]===id,id+' worker '+JSON.stringify(status));
 await run('FertigungsstudioPlayback.seek(1);document.getElementById("studioViewMaterial").click()');
 await wait('!document.getElementById("studioMaterialPanel").hidden&&!!FertigungsstudioMaterialView.stats()');
 assert(await run('FertigungsstudioMaterialView.stats().removedMm3>0'),id+' material');
}
await run('FertigungsstudioMaterialView.close();window.showSaveFilePicker=async()=>({createWritable:async()=>({write:async data=>window.__labSaved=data,close:async()=>{}})})');
assert(await run('st.saveProject()'),'save');
assert(await run('FertigungsstudioProjectCodec.unpack(JSON.parse(__labSaved)).project.operations.filter(o=>o.strategy?.params.precision).length===8'),'reload');

assert(await run('FertigungsstudioOperationSimulation.available().length===8'),'eight cached paths');
assert(await run('FertigungsstudioOperationSimulation.runSetup()'),'setup');
await run('FertigungsstudioPlayback.seek(1);document.getElementById("studioViewMaterial").click()');
await wait('!document.getElementById("studioMaterialPanel").hidden&&!!FertigungsstudioMaterialView.stats()');
assert(await run('FertigungsstudioMaterialView.stats().removedMm3>0&&new Set(FertigungsstudioToolpath.get().moves.map(m=>m.sim_operation)).size>=8'),'mixed material');
assert(!errors.length,JSON.stringify(errors));await call('Browser.close');
})().catch(e=>{console.error(e);process.exit(1)});
