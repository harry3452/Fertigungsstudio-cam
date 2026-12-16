// Requires an isolated live CAM bridge (CPF_CAM_URL), private CDP browser and CPF_WORKFLOW_RESULTS output directory.
﻿const fs=require('fs'),p=require('path');setTimeout(()=>{console.error('Standard strategy browser timeout');process.exit(1)},120000).unref();
(async()=>{const targets=await(await fetch('http://127.0.0.1:'+(process.env.CPF_BROWSER_PORT||9400)+'/json')).json(),ws=new WebSocket(targets.find(x=>x.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let n=0;const jobs=new Map(),errors=[];const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++n;jobs.set(id,m=>m.error?reject(Error(JSON.stringify(m.error))):resolve(m.result));ws.send(JSON.stringify({id,method,params}));});ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){jobs.get(m.id)?.(m);jobs.delete(m.id);}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);};async function run(expression){const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value;}function assert(ok,msg){if(!ok)throw Error(msg);console.log('PASS '+msg);}async function wait(expr){for(let i=0;i<600;i++){if(await run(expr))return;await new Promise(r=>setTimeout(r,50));}throw Error('Timeout '+expr+' / '+await run('document.getElementById("studioInfo")?.textContent'));}

await call('Runtime.enable');await call('Page.enable');await call('Page.navigate',{url:process.env.CPF_CAM_URL});await wait('!!window.CPFToolLibraryPicker&&document.getElementById("camRuntimeStatus")?.dataset.live==="true"');
await run('FertigungsstudioI18n.setLanguage("de");var p=FertigungsstudioStudio.project();delete p.machine;p.stock={x:100,y:70,z:12,materialId:1};p.origin={x:0,y:0,z:12,rotation:0,reverseZ:false};p.tools=[{id:2,name:"Short flute",category:"mill",type:"Schaftfräser",diameter:4,shaftDiameter:4,cutLength:24,totalLength:60,stickout:30,teeth:2,profiles:{}}];p.operations=[{id:1,name:"Entry test",kind:"pocket",visible:true,pocket:{toolId:2,source:"manual",startX:5,startY:5,sizeX:30,sizeY:20,depth:12.5,stepdown:4,stepover:1,clearance:5,cuttingFeed:400,plungeFeed:100,orbitRadius:1,entry:"helix",entryAngle:2,helixRadius:3,linkMode:"retract"}}];FertigungsstudioStudio.render();document.querySelector("[data-edit-op]").click()');await wait('!!document.getElementById("pocket-entry")');
for(const method of ['default','parallel-long','trochoidal']){
 if(method!=='default'){
 await run('document.querySelector("[data-edit-op]").click()');
 await wait('!!document.getElementById("pocket-entry")');
 await run('document.getElementById("pocket-method").value='+JSON.stringify(method));
 }
 await run('document.getElementById("pocket-entry").value="plunge";document.getElementById("pocket-run").click()');
 await wait('!document.getElementById("studioDialog").open||FertigungsstudioNotices.isOpen()');
 assert(await run('!document.getElementById("studioDialog").open'),method+' pocket: '+await run('document.getElementById("pocket-message")?.textContent'));
 const data=await run('(()=>{const d=FertigungsstudioToolpath.get();CamPathData.validate(d);return [d.bottom_z,d.stock.max[2],d.clearance_z,Math.min(...d.work_coordinates.moves.map(m=>m.to[2])),d.geometry_source]})()');
 console.log(data);
 assert(data[0]===-.5&&data[1]===12&&data[2]===17&&data[3]===-12.5,method+' direct through Z and G54');
 if(method!=='default')assert(data[4].includes(method.split('-')[0]),'Requested method used');
}
assert(errors.length===0,'No uncaught errors');await call('Browser.close');})().catch(e=>{console.error(e);process.exit(1)});
