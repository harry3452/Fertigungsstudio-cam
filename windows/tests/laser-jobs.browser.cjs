const fs=require('fs'),p=require('path');setTimeout(()=>{console.error('Standard strategy browser timeout');process.exit(1)},120000).unref();
(async()=>{const targets=await(await fetch('http://127.0.0.1:'+(process.env.CPF_BROWSER_PORT||9400)+'/json')).json(),ws=new WebSocket(targets.find(x=>x.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let n=0;const jobs=new Map(),errors=[];const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++n;jobs.set(id,m=>m.error?reject(Error(JSON.stringify(m.error))):resolve(m.result));ws.send(JSON.stringify({id,method,params}));});ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){jobs.get(m.id)?.(m);jobs.delete(m.id);}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);};async function run(expression){const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value;}function assert(ok,msg){if(!ok)throw Error(msg);console.log('PASS '+msg);}async function wait(expr){for(let i=0;i<600;i++){if(await run(expr))return;await new Promise(r=>setTimeout(r,50));}throw Error('Timeout '+expr+' / '+await run('document.getElementById("studioInfo")?.textContent'));}

await call('Runtime.enable');await call('Page.enable');await call('Emulation.setDeviceMetricsOverride',{width:1600,height:1000,deviceScaleFactor:1,mobile:false});await call('Page.navigate',{url:process.env.CPF_CAM_URL||'http://127.0.0.1:47645/'});await wait('document.documentElement&&!document.documentElement.classList.contains("cpf-booting")&&!!window.CPFStrategyIcons&&!!window.CPFStrategyLabUI');await run('FertigungsstudioI18n.setLanguage("de");FertigungsstudioStudio.project().operations=[];FertigungsstudioStudio.render()');
const menu=name=>run('[...document.querySelectorAll("[data-studio-menu]")].find(b=>b.dataset.studioMenu==='+JSON.stringify(name)+').click()');

await run('window.__originalProject=JSON.stringify(FertigungsstudioStudio.project());document.querySelector("[data-studio-menu=Laser]").click();[...document.querySelectorAll("#studioMenuPopup button")].find(b=>b.textContent.includes("DXF")).click()');await wait('!!document.getElementById("laser-import-form")');assert(await run('FertigungsstudioOperationSidebar.isOpen()'),'Laser DXF opens left sidebar');
async function select(file){const doc=await call('DOM.getDocument'),q=await call('DOM.querySelector',{nodeId:doc.root.nodeId,selector:'#laser-import-input'});await call('DOM.setFileInputFiles',{nodeId:q.nodeId,files:[file]});await wait('!document.getElementById("laser-import-read").disabled');}
await select(process.env.CPF_LASER_FIXTURE||p.resolve(__dirname,'../drawing/Testplatte.dxf'));assert(await run('JSON.stringify(FertigungsstudioStudio.project())===__originalProject'),'File selection does not replace project prematurely');await run('document.getElementById("laser-import-read").click()');await wait('!!FertigungsstudioStudio.project().laserDrawing||FertigungsstudioNotices.isOpen()');assert(await run('!!FertigungsstudioStudio.project().laserDrawing'),'Real DXF endpoint loads flat drawing: '+await run('document.getElementById("laser-import-message")?.textContent'));assert(await run('!FertigungsstudioSTLPicker.hasModel()&&!FertigungsstudioStudio.project().stlInfo&&FertigungsstudioStudio.project().operations.length===0'),'Laser drawing has no solid or fake operations');assert(await run('FertigungsstudioStudio.project().laserDrawing.stats.closed>0'),'Closed outlines and circles retained');await wait('!document.getElementById("laser-drawing-canvas").hidden');assert(await run('document.querySelectorAll("#laser-layer-list>div").length===1'),'Layer controls displayed');await run('document.querySelector("#laser-layer-list input").click()');assert(await run('FertigungsstudioStudio.project().laserDrawing.layers[0].visible===false'),'Layer visibility editable');await run('document.querySelector("#laser-layer-list input").click();const s=document.querySelector("#laser-layer-list select");s.value="engrave";s.dispatchEvent(new Event("change",{bubbles:true}))');assert(await run('FertigungsstudioStudio.project().laserDrawing.layers[0].role==="engrave"'),'Layer use editable');assert(await run('(()=>{const s=FertigungsstudioStudio,p=s.project(),codec=FertigungsstudioProjectCodec,r=codec.unpack(codec.pack(p,null,null,s.selectedTool().id));return r.meshBytes===null&&r.project.laserDrawing.paths.length===p.laserDrawing.paths.length&&r.project.laserDrawing.layers[0].role==="engrave";})()'),'Project round trip retains flat paths, original DXF and layer settings');
await run('window.st=FertigungsstudioStudio;st.closeDialog()');
for(const [i,kind] of ['cut','engrave','mark'].entries()){
 async function openJob(){await run('document.querySelector("[data-studio-menu=Laser]").click();document.querySelectorAll("#studioMenuPopup button")['+(i+1)+'].click()');await wait('!!document.getElementById("laser-form")');}
 await openJob();
 assert(await run('FertigungsstudioOperationSidebar.isOpen()'),'docked '+kind);
 await run('document.getElementById("beam-cancel").click()');
 assert(await run('(st.project().laserDrawing.jobs||[]).length==='+i),'cancel '+kind);
 await openJob();
 if(!i){
  await run('document.getElementById("beam-none").click()');
  await new Promise(resolve=>setTimeout(resolve,300));
  const xy=await run('(()=>{const d=st.project().laserDrawing,r=document.getElementById("laser-drawing-canvas").getBoundingClientRect(),m=d.bounds.min.map((x,i)=>(x+d.bounds.max[i])/2),s=100/Math.max(...d.bounds.max.map((x,i)=>x-d.bounds.min[i])),p=d.paths[0].points[0],q=FertigungsstudioNavigation.project([(p[0]-m[0])*s,(p[1]-m[1])*s,0]);return {x:r.left+q.x,y:r.top+q.y}})()');
  for(const type of ['mousePressed','mouseReleased'])await call('Input.dispatchMouseEvent',{type,...xy,button:'left',clickCount:1});
  assert(await run('document.getElementById("beam-count").textContent.startsWith("1 ")'),'pick one contour with the mouse');
 }
 await run('document.getElementById("beam-all").click();if(document.getElementById("beam-fill"))document.getElementById("beam-fill").click();document.getElementById("beam-accept").click()');
 await wait('!document.getElementById("laser-transport").hidden||FertigungsstudioNotices.isOpen()');
 assert(await run('st.project().laserDrawing.jobs?.at(-1)?.kind==="'+kind+'"'),kind+' '+await run('document.getElementById("studioInfo").textContent'));
 await run('document.getElementById("beam-material").click()');
 await wait('document.getElementById("beam-material").textContent==="Bahnen"');
 await run('document.getElementById("beam-stop").click();document.getElementById("beam-step").click()');
 await wait('document.getElementById("beam-status").textContent.length>0');

 await run('document.getElementById("beam-stop").click()');
 const frame=()=>run('new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(document.getElementById("laser-drawing-canvas").toDataURL()))))');
 const outlined=await frame();
 await run('document.getElementById("beam-edges").click()');
 assert(outlined!==await frame(),kind+' material reference edges');
 await run('document.getElementById("beam-edges").click()');
 assert(outlined===await frame(),kind+' restore reference edges');
 await run('document.getElementById("beam-exit").click()');
}
await wait('document.querySelectorAll("#laser-jobs .studio-tree-row").length===3');
await run('document.querySelector("[data-sim-setup]").click();document.getElementById("beam-pause").click()');
assert(await run('!document.getElementById("laser-transport").hidden'),'setup playback');
await run('window.showSaveFilePicker=async()=>({createWritable:async()=>({write:async data=>window.__saved=data,close:async()=>{}})})');
assert(await run('st.saveProject()'),'save');
assert(await run('(()=>{const d=FertigungsstudioProjectCodec.unpack(JSON.parse(__saved)).project.laserDrawing;return d.jobs.length===3&&CPFLaserDrawing.combine(d,d.jobs).moves.length>0})()'),'restore all three');
assert(!errors.length,JSON.stringify(errors));await call('Browser.close');
})().catch(e=>{console.error(e);process.exit(1)});
