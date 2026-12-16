const fs=require('fs'),p=require('path');setTimeout(()=>{console.error('Standard strategy browser timeout');process.exit(1)},120000).unref();
(async()=>{const targets=await(await fetch('http://127.0.0.1:'+(process.env.CPF_BROWSER_PORT||9400)+'/json')).json(),ws=new WebSocket(targets.find(x=>x.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let n=0;const jobs=new Map(),errors=[];const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++n;jobs.set(id,m=>m.error?reject(Error(JSON.stringify(m.error))):resolve(m.result));ws.send(JSON.stringify({id,method,params}));});ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){jobs.get(m.id)?.(m);jobs.delete(m.id);}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);};async function run(expression){const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value;}function assert(ok,msg){if(!ok)throw Error(msg);console.log('PASS '+msg);}async function wait(expr){for(let i=0;i<600;i++){if(await run(expr))return;await new Promise(r=>setTimeout(r,50));}throw Error('Timeout '+expr+' / '+await run('document.getElementById("studioInfo")?.textContent'));}
await call('Runtime.enable');await call('Page.enable');await call('Emulation.setDeviceMetricsOverride',{width:1600,height:1000,deviceScaleFactor:1,mobile:false});await call('Page.navigate',{url:process.env.CPF_CAM_URL||'http://127.0.0.1:47645/'});await wait('!document.documentElement.classList.contains("cpf-booting")&&!!window.FertigungsstudioStandardFinishing&&document.getElementById("camRuntimeStatus")?.dataset.live==="true"');await run('FertigungsstudioI18n.setLanguage("de");{const p=FertigungsstudioStudio.project();p.stock={x:60,y:40,z:12,materialId:p.stock.materialId};p.origin={x:0,y:0,z:12,rotation:0,reverseZ:false};p.tools=p.tools.filter(t=>t.id!==100&&t.id!==101);p.tools.push({id:100,category:"mill",type:"Schaftfräser",name:"Rough fixture",diameter:8,shaftDiameter:8,cutLength:20,totalLength:60,stickout:30,teeth:2,profiles:{}},{id:101,category:"mill",type:"Schaftfräser",name:"Finish fixture",diameter:4,shaftDiameter:4,cutLength:20,totalLength:60,stickout:30,teeth:2,profiles:{}});p.operations=[];delete p.nc;FertigungsstudioStudio.render();}');

await run('{const p=FertigungsstudioStudio.project();p.operations=[{id:200,kind:"facing",name:"Facing fixture",visible:true,facing:{toolId:100,depth:4,depthMode:"manual",stepdown:2,stepover:2,clearance:3,strategy:"climb",spindle:"M3",cuttingFeed:400,plungeFeed:100,floorAllowance:.2}}];FertigungsstudioStudio.render();document.querySelector("[data-edit-op]").click();}');await wait('!!document.getElementById("face-calculate")');await run('document.getElementById("face-calculate").click()');await wait('FertigungsstudioOperationSimulation.isCurrent(200)&&!document.getElementById("studioDialog").open');

await run('{const p=FertigungsstudioStudio.project(),op=structuredClone(p.operations[0]);op.id=300;op.name="Second face";op.facing.toolId=101;p.operations.push(op);FertigungsstudioStudio.render();document.querySelectorAll("[data-edit-op]")[1].click();}');
await wait('!!document.getElementById("face-calculate")');
await run('document.getElementById("face-calculate").click()');
await wait('FertigungsstudioOperationSimulation.isCurrent(300)&&!document.getElementById("studioDialog").open');

const clickPost='document.querySelector("[data-studio-menu=Post]").click()';
const pause=ms=>new Promise(r=>setTimeout(r,ms));
for(const scope of ['single','setup']){
 await run(clickPost);
 await run('document.getElementById("nc-scope").value="'+scope+'";document.getElementById("nc-scope").dispatchEvent(new Event("change",{bubbles:true}))');
 await run('document.getElementById("nc-length-mode").value="manual-zero";document.getElementById("nc-rpm").value=5100;document.querySelectorAll("[data-nc-rpm]").forEach(el=>el.value=5100);if(document.getElementById("nc-tool-change"))document.getElementById("nc-tool-change").value="manual"');
 for(let i=0;i<4;i++){
  if(i===1)await run('document.getElementById("nc-close").click()');
  if(i>0)await run(clickPost);
  await pause(250);
  await run('document.getElementById("nc-apply").click()');
  console.log(scope,i,await run('[document.getElementById("nc-scope").value,document.getElementById("nc-message").textContent,document.getElementById("studioDialog").open,FertigungsstudioStudio.currentOperation()?.id]'));
  await run('document.getElementById("nc-generate").click()');
  console.log(await run('document.getElementById("nc-message").textContent'));
  assert(await run('document.getElementById("nc-code").value.includes("T")'),'Preview on reopen');
 }
}

await run('document.getElementById("nc-scope").value="single";document.getElementById("nc-apply").click()');
assert(await run('!document.getElementById("nc-code").value&&document.getElementById("nc-export").disabled&&!document.getElementById("nc-tool-change")'),'Silent scope change refreshes form and clears preview');
await run('FertigungsstudioStudio.restorePostOperation(200);document.getElementById("nc-apply").click()');
assert(await run('document.getElementById("nc-source-tool").textContent.includes("T100")&&!FertigungsstudioStudio.project().nc.byOperation[200]&&document.getElementById("nc-export").disabled'),'Selection change refreshes without applying previous tool settings');
await run('document.getElementById("nc-length-mode").value="manual-zero";document.getElementById("nc-rpm").value=5100;document.getElementById("nc-apply").click();document.getElementById("nc-generate").click()');
assert(await run('document.getElementById("nc-code").value.includes("T100")'),'Updated operation generates without a manual restart');
assert(errors.length===0,'No uncaught browser errors');await call('Browser.close');})().catch(e=>{console.error(e);process.exit(1)});
