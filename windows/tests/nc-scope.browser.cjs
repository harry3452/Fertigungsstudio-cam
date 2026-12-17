const fs=require('fs'),p=require('path');setTimeout(()=>{console.error('Standard strategy browser timeout');process.exit(1)},120000).unref();
(async()=>{const targets=await(await fetch('http://127.0.0.1:'+(process.env.CPF_BROWSER_PORT||9400)+'/json')).json(),ws=new WebSocket(targets.find(x=>x.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let n=0;const jobs=new Map(),errors=[];const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++n;jobs.set(id,m=>m.error?reject(Error(JSON.stringify(m.error))):resolve(m.result));ws.send(JSON.stringify({id,method,params}));});ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){jobs.get(m.id)?.(m);jobs.delete(m.id);}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);};async function run(expression){const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value;}function assert(ok,msg){if(!ok)throw Error(msg);console.log('PASS '+msg);}async function wait(expr){for(let i=0;i<600;i++){if(await run(expr))return;await new Promise(r=>setTimeout(r,50));}throw Error('Timeout '+expr+' / '+await run('document.getElementById("studioInfo")?.textContent'));}
await call('Runtime.enable');await call('Page.enable');await call('Emulation.setDeviceMetricsOverride',{width:1600,height:1000,deviceScaleFactor:1,mobile:false});await call('Page.addScriptToEvaluateOnNewDocument',{source:'localStorage.setItem("cpf-holder-library-v1",JSON.stringify([{id:91,name:"Fixture holder",diameter:25,length:50,fileName:"",libraryId:1}]))'});await call('Page.navigate',{url:process.env.CPF_CAM_URL||'http://127.0.0.1:47645/'});await wait('!document.documentElement.classList.contains("cpf-booting")&&!!window.FertigungsstudioStandardFinishing&&document.getElementById("camRuntimeStatus")?.dataset.live==="true"');await run('FertigungsstudioI18n.setLanguage("de");{const p=FertigungsstudioStudio.project();p.stock={x:60,y:40,z:12,materialId:p.stock.materialId};p.origin={x:0,y:0,z:12,rotation:0,reverseZ:false};p.tools=p.tools.filter(t=>t.id!==100&&t.id!==101);p.tools.push({id:100,category:"mill",type:"Schaftfräser",name:"Rough fixture",diameter:8,shaftDiameter:8,cutLength:20,totalLength:60,teeth:2,profiles:{}},{id:101,category:"mill",type:"Schaftfräser",name:"Finish fixture",diameter:4,shaftDiameter:4,cutLength:20,totalLength:60,stickout:30,teeth:2,profiles:{}});p.operations=[];delete p.nc;FertigungsstudioStudio.render();}');

await run('{const p=FertigungsstudioStudio.project();p.operations=[{id:200,kind:"facing",name:"Facing fixture",visible:true,facing:{toolId:100,depth:4,depthMode:"manual",stepdown:2,stepover:2,clearance:3,strategy:"climb",spindle:"M3",cuttingFeed:400,plungeFeed:100,floorAllowance:.2}}];FertigungsstudioStudio.render();document.querySelector("[data-edit-op]").click();}');await wait('!!document.getElementById("face-calculate")');await wait('!!document.querySelector("[data-tool-value=rpm]")');await run('{const el=document.querySelector("[data-tool-value=rpm]");el.value=4321;el.dispatchEvent(new Event("input",{bubbles:true}));document.getElementById("face-calculate").click()}');await wait('FertigungsstudioOperationSimulation.isCurrent(200)&&!document.getElementById("studioDialog").open');

await run('{const p=FertigungsstudioStudio.project(),op=structuredClone(p.operations[0]);op.id=300;op.name="Second face";op.facing.toolId=101;p.operations.push(op);FertigungsstudioStudio.render();document.querySelectorAll("[data-edit-op]")[1].click();}');
await wait('!!document.getElementById("face-calculate")');
await run('document.getElementById("face-calculate").click()');
await wait('FertigungsstudioOperationSimulation.isCurrent(300)&&!document.getElementById("studioDialog").open');
await run('CNCPathForgePostUI.open();document.getElementById("nc-scope").value="setup";document.getElementById("nc-scope").dispatchEvent(new Event("change",{bubbles:true}));');
await wait('document.getElementById("nc-source-tool").textContent.includes("T100")&&document.getElementById("nc-source-tool").textContent.includes("T101")');
await run('FertigungsstudioStudio.closeDialog()');
await wait('!document.getElementById("studioDialog").open');
await run('CNCPathForgePostUI.open()');
assert(await run('document.getElementById("nc-length-mode").value==="manual-zero"&&document.getElementById("nc-spindle").value==="M3"'),'Default G49 and M3');
assert(await run('FertigungsstudioStudio.project().operations[0].toolSettings?.rpm===4321'),'RPM saved from actual facing editor');
assert(await run('document.getElementById("nc-scope").value==="setup"'),'Setup selection survives reopening');

await run('document.getElementById("nc-length-mode").value="manual-zero";document.getElementById("nc-rpm").value=5201;document.getElementById("nc-tool-change").value="manual";document.querySelector("#nc-stickout button").click()');
await wait('document.activeElement.id==="tool-stickout"');
await run('document.getElementById("tool-holder-id").value="91";document.getElementById("tool-stickout").value="32";document.getElementById("tool-stickout").dispatchEvent(new Event("input",{bubbles:true}));document.querySelector("#cpfOperationTool [data-studio-action=save-tool]").click()');
await wait('FertigungsstudioStudio.project().tools.find(t=>t.id===100).stickout===32&&FertigungsstudioOperationSimulation.isCurrent(200)&&document.getElementById("nc-scope")?.value==="setup"&&!document.querySelector("#nc-stickout button")');
assert(await run('document.getElementById("nc-rpm").value==="5201"&&document.getElementById("nc-tool-change").value==="manual"&&document.getElementById("nc-export").disabled'),'Setup inputs and change mode restored after tool edit');
await run('document.getElementById("nc-length-mode").value="manual-zero";document.getElementById("nc-rpm").value=5000;document.getElementById("nc-tool-change").value="same-tool";document.getElementById("nc-generate").click()');
assert(await run('!document.getElementById("nc-code").value&&document.getElementById("nc-export").disabled'),'Single tool restriction enforced');
await run('FertigungsstudioNotices.close();document.getElementById("nc-tool-change").value="manual";document.getElementById("nc-generate").click()');
console.log(await run('document.getElementById("nc-message").textContent'));
assert(await run('document.getElementById("nc-code").value.includes("SETUP - 2 OPERATIONS")&&document.getElementById("nc-code").value.includes("MANUAL CHANGE TO TOOL T101")&&document.getElementById("nc-summary").textContent.includes("2/2")'),'Two operations and explicit manual change in preview');
await run('document.getElementById("nc-scope").value="single";document.getElementById("nc-scope").dispatchEvent(new Event("change",{bubbles:true}))');
assert(await run('!document.getElementById("nc-code").value&&document.getElementById("nc-export").disabled'),'Switching mode invalidates setup');
await run('document.getElementById("cpf-post-edit").click()');
await wait('!!document.getElementById("pp-rpm")');
for(const [width,height] of [[1366,768],[1920,1080]]){
 await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:false});
 await run('new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(true))))');
 console.log(await run('(()=>{const list=document.querySelector(".pp-properties");return [innerHeight,list.scrollHeight,list.clientHeight,document.getElementById("pp-save").getBoundingClientRect().bottom]})()'));
  assert(await run('(()=>{const list=document.querySelector(".pp-properties");return list.scrollHeight>list.clientHeight&&document.getElementById("pp-save").getBoundingClientRect().bottom<=innerHeight})()'),"Profile settings scroll separately with save button in view");
}
await call("Emulation.clearDeviceMetricsOverride",{});
await run('document.getElementById("pp-rpm").value=4777;document.getElementById("pp-lengthMode").value="manual-zero";document.getElementById("pp-spinup").value=1.5;document.getElementById("pp-precision").value=5;document.getElementById("pp-change").value="manual";document.getElementById("pp-save").click()');
await wait('!document.getElementById("cpf-post-library")?.open');
await run('CNCPathForgePostUI.open("setup")');
assert(await run('document.getElementById("nc-length-mode").value==="manual-zero"&&document.getElementById("nc-spinup").value==="1.5"&&document.getElementById("nc-precision").value==="5"&&document.getElementById("nc-tool-change").value==="manual"&&document.getElementById("nc-multi-tools").hidden'),'Profile basics restored, H fields hidden');
await run('document.getElementById("nc-rpm").value=4567;document.getElementById("nc-generate").click()');
assert(await run('document.getElementById("nc-code").value.split("S4567").length===3'),'One override for both tools');
await run('FertigungsstudioStudio.closeDialog();window.showSaveFilePicker=async()=>({createWritable:async()=>({write:async data=>window.__mount=data,close:async()=>{}})})');
assert(await run('FertigungsstudioStudio.saveProject()'),'Project with tool assembly saved');
const assembly=JSON.parse(await run('window.__mount'));
const cutter=assembly.project.tools.find(t=>t.id===100);
assert(cutter.holderId===91&&cutter.stickout===32,'Project contains both holder and stickout');
await call('Page.reload',{});
await wait('document.readyState==="complete"&&!!window.FertigungsstudioStudio&&!window.__mount&&!!window.CPFToolPreflight');
const mounted='FertigungsstudioStudio.project().tools.find(t=>t.id===100)';
assert(await run(mounted+'.holderId===91&&'+mounted+'.stickout===32'),'Library survives browser reload');
const openFile=async()=>{
 await run('window.__prev=FertigungsstudioStudio.project();{const picker=[...document.querySelectorAll("input[type=file]")].find(x=>x.accept.includes("fscam")),data=new DataTransfer();data.items.add(new File(['+JSON.stringify(JSON.stringify(assembly))+'],"Assembly.fscam",{type:"application/json"}));picker.files=data.files;picker.dispatchEvent(new Event("change",{bubbles:true}));}');
 await wait('FertigungsstudioStudio.project()!==window.__prev');
};
cutter.stickout=31;
await openFile();
assert(await run(mounted+'.stickout===31&&JSON.parse(localStorage.getItem("fertigungsstudio-studio-library-v1")).tools.find(t=>t.id===100).stickout===32'),'Explicit project value preserved without changing library');
delete cutter.stickout;delete cutter.holderId;delete cutter.holder;delete cutter.holderCad;
const originalLength=cutter.totalLength;cutter.totalLength+=5;
await openFile();
assert(await run(mounted+'.stickout==null&&'+mounted+'.holderId==null'),'Same tool number with other geometry stays unassigned');
cutter.totalLength=originalLength;
await openFile();
assert(await run(mounted+'.holderId===91&&'+mounted+'.stickout===32&&!CPFToolPreflight.needsStickout('+mounted+')'),'Old file recovers matching assembly');
assert(errors.length===0,'No uncaught browser errors');await call('Browser.close');})().catch(e=>{console.error(e);process.exit(1)});
