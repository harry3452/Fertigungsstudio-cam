const fs=require('fs'),p=require('path');setTimeout(()=>{console.error('Standard strategy browser timeout');process.exit(1)},120000).unref();
(async()=>{const targets=await(await fetch('http://127.0.0.1:'+(process.env.CPF_BROWSER_PORT||9400)+'/json')).json(),ws=new WebSocket(targets.find(x=>x.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let n=0;const jobs=new Map(),errors=[];const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++n;jobs.set(id,m=>m.error?reject(Error(JSON.stringify(m.error))):resolve(m.result));ws.send(JSON.stringify({id,method,params}));});ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){jobs.get(m.id)?.(m);jobs.delete(m.id);}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);};async function run(expression){const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value;}function assert(ok,msg){if(!ok)throw Error(msg);console.log('PASS '+msg);}async function wait(expr){for(let i=0;i<600;i++){if(await run(expr))return;await new Promise(r=>setTimeout(r,50));}throw Error('Timeout '+expr+' / '+await run('document.getElementById("studioInfo")?.textContent'));}
await call('Runtime.enable');await call('Page.enable');await call('Emulation.setDeviceMetricsOverride',{width:1600,height:1000,deviceScaleFactor:1,mobile:false});await call('Page.navigate',{url:process.env.CPF_CAM_URL||'http://127.0.0.1:47645/'});await wait('document.documentElement&&!document.documentElement.classList.contains("cpf-booting")&&!!window.CPFStandardToolCatalog&&!!window.CPFStandardToolSketch');


await wait('!!window.CPFStrategyLabUI');
await run('window.st=FertigungsstudioStudio;st.closeDialog();st.project().operations=[];FertigungsstudioI18n.setLanguage("de");st.project().stock=CPFStockShape.cylinder(40,60,st.project().stock.materialId)');
for(const id of ['turn-face','turn-rough','turn-finish','turn-bore','turn-groove','turn-thread','turn-part']){
 await run('('+function(id){
  CPFStrategyLabUI.create(id);
  const el=k=>document.getElementById('lab-'+k);
  if(id==='turn-rough'){
   el('stockDiameter').value=42;
   el('sync-turn-stock').click();
   if(+el('stockDiameter').value!==40)throw Error('restore first stock');
   el('stockDiameter').value=40.00000173319241;
  }
  if(id==='turn-face')el('initialBore').value=12;
  if(el('initialBore').value!=='12')throw Error('Missing bore '+id);
  if(id==='turn-rough'||id==='turn-bore'){
   el('manualFront').value=id==='turn-rough'?32:15;
   el('manualRear').value=id==='turn-rough'?34:16;
   el('make-profile').click();
   if(!el('turn-sketch').querySelector('svg'))throw Error(el('turn-sketch').textContent);
   el('traceProfile').checked=true;el('allowance').value=.4;
  }
  if(id==='turn-finish'){
   if(!el('profile').value.includes('32')||Number(el('finishStock').value)!==.4)throw Error('rough transfer');
   el('stepdown').value=.2;el('stepdown').dispatchEvent(new Event('input',{bubbles:true}));if(el('finishPasses').value!=='2'||!el('finishByStep').checked)throw Error('automatic pass count');el('springPass').checked=true;
  }
  if(el('referenceDiameter'))el('referenceDiameter').value=32;
  if(id==='turn-groove'||id==='turn-part'){
   const t=st.project().tools.find(t=>t.catalogKey==='slot-width-1.5');
   el('tool').value=t.id;el('tool').dispatchEvent(new Event('change'));
   if(Number(el('insertWidth').value)!==1.5)throw Error('insert width');
   el('grooveZ').value=id==='turn-part'?-55:-32;
  }
  document.querySelector('[data-lab-tab=passes]').click();
  if(!el('stepdown').offsetWidth||!el('step-info').textContent)throw Error('No step control '+id);
  if(id==='turn-face'&&!el('stepdown').parentElement.textContent.includes('Axiale'))throw Error('Facing step label');
  el('run').click();
 }+')('+JSON.stringify(id)+')');
 await wait('CPFTurningSimulation.active()||FertigungsstudioNotices.isOpen()');
 assert(await run('CPFTurningSimulation.active()?.path.turning_source.strategy==='+JSON.stringify(id)),id+' '+await run('document.getElementById("studioInfo").textContent'));
 if(id==='turn-face'){
  assert(await run('('+function(){
   const nav=FertigungsstudioNavigation,canvas=document.getElementById('scene');
   const c=nav.project([0,0,0]),z=nav.project([50,0,0]),tip=nav.project([50,34,0]);
   return c.y<canvas.clientHeight*.41&&z.x>c.x&&z.y>c.y&&tip.x<z.x&&tip.y>z.y&&tip.y<canvas.clientHeight*.8;
  }+')()'),'free end right, insert below and clear of playback controls');
  await run('FertigungsstudioNavigation.pan(15,25);window.__turnPose=JSON.stringify(FertigungsstudioNavigation.state())');
 }
 if(id==='turn-rough')assert(await run('__turnPose===JSON.stringify(FertigungsstudioNavigation.state())'),'preserve custom framing between operations');
 await run('document.getElementById("studioReturnEdit").click()');
}
await run('FertigungsstudioOperationSimulation.runSetup()');
assert(await run('new Set(CPFTurningSimulation.active().path.moves.map(m=>m.sim_operation)).size===7'),'all seven in one hollow stock setup');
await run('document.getElementById("studioViewMaterial").click();FertigungsstudioPlayback.seek(1)');
await wait('FertigungsstudioMaterialView.stats()?.progress===1');
assert(await run('FertigungsstudioMaterialView.stats().removedMm3>0'),'setup removal');
await run('document.querySelector(".cpf-view-buttons [data-view-preset=iso]").click()');
assert(await run('FertigungsstudioNavigation.state().panY<0&&FertigungsstudioNavigation.state().zoom<=.9'),'turning preset restored in material view');
await wait('FertigungsstudioMaterialView.edgeStats()?.materialSegments>0');
console.log(await run('JSON.stringify(FertigungsstudioMaterialView.edgeStats())'));
const snapEdges=async()=> (await call('Page.captureScreenshot',{clip:{x:420,y:240,width:760,height:480,scale:1}})).data;
const outlined=await snapEdges();
await run('document.getElementById("studioMaterialEdges").click()');
assert(outlined!==await snapEdges(),'edges change image');
await run('document.getElementById("studioMaterialEdges").click()');
assert(errors.length===0,JSON.stringify(errors));await call('Browser.close');
})().catch(e=>{console.error(e);process.exit(1)});
