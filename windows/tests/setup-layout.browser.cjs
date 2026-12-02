const path=require('path');setTimeout(()=>{console.error('Part Z test timeout');process.exit(1)},60000).unref();
(async()=>{const targets=await(await fetch('http://127.0.0.1:'+(process.env.CPF_BROWSER_PORT||'9352')+'/json')).json(),ws=new WebSocket(targets.find(x=>x.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let n=0;const jobs=new Map(),errors=[];const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++n;jobs.set(id,m=>m.error?reject(Error(JSON.stringify(m.error))):resolve(m.result));ws.send(JSON.stringify({id,method,params}));});ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){jobs.get(m.id)?.(m);jobs.delete(m.id);}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.text);};async function run(expression){const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value;}function assert(ok,msg){if(!ok)throw Error(msg);console.log('PASS '+msg);}async function wait(expr){for(let i=0;i<100;i++){if(await run(expr))return;await new Promise(r=>setTimeout(r,100));}throw Error('Timeout '+expr);}await call('Runtime.enable');await call('Page.enable');await call('Emulation.setDeviceMetricsOverride',{width:1600,height:1000,deviceScaleFactor:1,mobile:false});await call('Page.navigate',{url:require('url').pathToFileURL(path.resolve(__dirname,'../CNC-PathForge-Studio.html')).href});await wait('document.readyState==="complete"&&!!FertigungsstudioPlayback.advance');

await wait('!document.documentElement.classList.contains("cpf-booting")');

await wait('!document.documentElement.classList.contains("cpf-booting")');
for(const lang of ['de','en']){
 await run('FertigungsstudioI18n.setLanguage('+JSON.stringify(lang)+')');
 await run('document.querySelector(\'[data-studio-menu="Setup"]\').click();[...document.querySelectorAll("#studioMenuPopup button")].find(b=>FertigungsstudioI18n.sourceText(b).includes("Nullpunkt")).click()');
 await wait('!!document.querySelector(".cam-v3-setup-tabs")&&!!document.getElementById("origin-level")');
 assert(await run('document.getElementById("origin-level").closest(".studio-origin-level").previousElementSibling.classList.contains("cam-v3-setup-tabs")'),'Plane selection directly below origin tabs ('+lang+')');
 assert(await run('document.querySelectorAll(".cam-v3-setup-tabs button").length===4&&![...document.querySelectorAll(".cam-v3-setup-tabs button")].some(b=>b.textContent.trim()==="Post")'),'Four setup tabs without Post ('+lang+')');
 assert(await run('!!document.getElementById("cpf-origin-pick")&&!document.querySelector("#studioDialog canvas,#studioDialog svg")&&!document.getElementById("studioDialog").matches(":modal")'),'Direct main-model setup preserved ('+lang+')');
 for(const [level,factor]of [['top',1],['middle',.5],['bottom',0]]){await run('document.getElementById("origin-level").value='+JSON.stringify(level)+';document.getElementById("origin-level").dispatchEvent(new Event("change",{bubbles:true}))');assert(await run('Number(document.getElementById("origin-z").value)===FertigungsstudioStudio.project().stock.z*'+factor),'Plane '+level+' updates Z ('+lang+')');}
 await run('document.getElementById("origin-z").value="3.25";document.getElementById("origin-level").value="custom";document.getElementById("origin-level").dispatchEvent(new Event("change",{bubbles:true}))');assert(await run('Number(document.getElementById("origin-z").value)===3.25'),'Custom plane retains entered Z ('+lang+')');

 await run('[...document.querySelectorAll(".cam-v3-setup-tabs button")].find(b=>FertigungsstudioI18n.sourceText(b).trim()==="Material").click()');
 await wait('FertigungsstudioI18n.sourceText(document.getElementById("studioDialogTitle")).includes("Materialverwaltung")');
 assert(await run('document.getElementById("studioDialog").closest("#studioOperationSidebar")&&!document.getElementById("studioDialog").matches(":modal")&&FertigungsstudioOperationSidebar.isOpen()'),'Material management stays in left setup sidebar ('+lang+')');
 assert(await run('document.querySelectorAll(".cam-v3-setup-tabs button").length===4'),'Material view retains setup tabs ('+lang+')');
 await run('document.querySelector(\'[data-studio-action^="edit-material-"]\').click()');assert(await run('document.getElementById("mat-name")&&document.getElementById("studioDialog").closest("#studioOperationSidebar")&&!document.getElementById("studioDialog").matches(":modal")'),'Material editor stays in sidebar ('+lang+')');
 await run('document.querySelector(\'[data-studio-action="materials"]\').click();document.querySelector(\'[data-studio-action="add-material"]\').click()');assert(await run('document.getElementById("mat-name").value===""&&document.getElementById("studioDialog").closest("#studioOperationSidebar")&&!document.getElementById("studioDialog").matches(":modal")'),'New material stays in sidebar ('+lang+')');


 await run('FertigungsstudioStudio.closeDialog();document.querySelector(\'[data-studio-menu="Post"]\').click()');
 await wait('document.getElementById("studioDialog").open');assert(await run('FertigungsstudioI18n.sourceText(document.getElementById("studioDialogTitle")).includes("Postprozessor")'),'Post ribbon tile still opens postprocessor ('+lang+')');await run('FertigungsstudioStudio.closeDialog()');
}
assert(errors.length===0,'No uncaught JS errors');await call('Browser.close');})().catch(e=>{console.error(e);process.exit(1)});
