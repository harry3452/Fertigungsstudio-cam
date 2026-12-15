const fs=require('fs'),p=require('path');setTimeout(()=>{console.error('Standard strategy browser timeout');process.exit(1)},120000).unref();
(async()=>{const targets=await(await fetch('http://127.0.0.1:'+(process.env.CPF_BROWSER_PORT||9400)+'/json')).json(),ws=new WebSocket(targets.find(x=>x.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let n=0;const jobs=new Map(),errors=[];const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++n;jobs.set(id,m=>m.error?reject(Error(JSON.stringify(m.error))):resolve(m.result));ws.send(JSON.stringify({id,method,params}));});ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){jobs.get(m.id)?.(m);jobs.delete(m.id);}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);};async function run(expression){const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value;}function assert(ok,msg){if(!ok)throw Error(msg);console.log('PASS '+msg);}async function wait(expr){for(let i=0;i<600;i++){if(await run(expr))return;await new Promise(r=>setTimeout(r,50));}throw Error('Timeout '+expr+' / '+await run('document.getElementById("studioInfo")?.textContent'));}

await call('Runtime.enable');await call('Page.enable');await call('Emulation.setDeviceMetricsOverride',{width:1600,height:1000,deviceScaleFactor:1,mobile:false});await call('Page.navigate',{url:process.env.CPF_CAM_URL||require('url').pathToFileURL(p.resolve(__dirname,'../CNC-PathForge-Studio.html')).href});await wait('document.documentElement&&!document.documentElement.classList.contains("cpf-booting")&&!!window.CPFStrategyIcons&&!!window.CPFStrategyLabUI');await run('FertigungsstudioI18n.setLanguage("de");FertigungsstudioStudio.project().operations=[];FertigungsstudioStudio.render()');
const menu=name=>run('[...document.querySelectorAll("[data-studio-menu]")].find(b=>b.dataset.studioMenu==='+JSON.stringify(name)+').click()');

await wait('!!window.CPFToolLibraryPicker');await run('FertigungsstudioStudio.addLocalStrategyTools()');
async function openNative(caption,id){await menu(caption==='Bohren'?'Bohren':'Fräsen');await run('[...document.querySelectorAll("#studioMenuPopup button")].find(b=>b.textContent==='+JSON.stringify(caption)+').click()');await wait('!!document.querySelector("[data-cpf-tool-picker-for='+id+']")');assert(await run('document.getElementById('+JSON.stringify(id)+').hidden'),'Dropdown replaced by library button '+caption);}
await openNative('Planfräsen','face-tool');await run('window.__face=document.getElementById("face-tool");window.__oldTool=__face.value;window.__oldTools=JSON.stringify(FertigungsstudioStudio.project().tools);document.getElementById("face-cutfeed").value=777;window.__draft=[...document.querySelectorAll("#studioDialogBody input,#studioDialogBody select")].map(n=>[n.id,n.value,n.checked]);document.querySelector("[data-cpf-tool-picker-for=face-tool]").click()');await wait('document.getElementById("cpfToolPicker").open');
const click=sel=>run('document.querySelector('+JSON.stringify(sel)+').click()');
await click('#cpfToolPickerEdit');
await wait('!!document.querySelector("#cpfOperationTool .cpf-live-tool-layout")');
await run('document.getElementById("tool-name").value="Discard me"');
await click('#cpfOperationToolBody [data-studio-action=tools]');
assert(await run('JSON.stringify(FertigungsstudioStudio.project().tools)===__oldTools&&__face.isConnected&&document.getElementById("face-cutfeed").value==777'),'Cancel preserves library and strategy');
await click('#cpfToolPickerEdit');
await wait('!!document.querySelector("#cpfOperationTool .cpf-live-tool-layout")');
await run('document.getElementById("tool-name").value="Edited in picker"');
await click('#cpfOperationTool [data-studio-action=save-tool]');
await wait('!document.getElementById("cpfOperationTool")');
assert(await run('document.getElementById("cpfToolPickerPreview").textContent.includes("Edited in picker")&&__face.isConnected'),'Save updates picker in place');
await click('#cpfToolPickerUse');
await run('FertigungsstudioStudio.closeDialog();FertigungsstudioStudio.openToolLibrary()');
await click('[data-studio-action=step-tool]');
await wait('!!document.getElementById("cpfStepTool")');
// Native fixture: coaxial cylinders, D6 x 20 and D10 x 40 along +Z.
const step=fs.readFileSync(process.env.CPF_TOOL_STEP).toString('base64');
await run('window.__n=FertigungsstudioStudio.project().tools.length;const dt=new DataTransfer();dt.items.add(new File([Uint8Array.from(atob("'+step+'"),c=>c.charCodeAt(0))],"Imported.step"));const inp=document.querySelector("#cpfStepTool input");inp.files=dt.files;inp.dispatchEvent(new Event("change"))');
await wait('!!document.querySelector("#cpfStepTool svg")');
await click('#cpfStepTool button.primary');
await wait('!!document.getElementById("tool-name")');
assert(await run('FertigungsstudioStudio.project().tools.length===__n&&document.getElementById("tool-name").value==="Imported"'),'Import creates editable draft only');
assert(await run('[...["tool-diameter","tool-shaftdiameter","tool-cutlength","tool-length"]].map(id=>document.getElementById(id).value).join(",")==="6,10,20,60"'),'Measured D6 / D10, 20 / 60 mm');
await click('[data-studio-action=save-tool]');
await wait('FertigungsstudioStudio.project().tools.length===__n+1');
assert(await run('FertigungsstudioStudio.project().tools.at(-1).name==="Imported"'),'Imported tool stored');
await wait('!!document.querySelector("#cpfLibraryPreview svg[data-cpf-live-tool]")');
assert(await run('document.querySelector("#cpfLibraryPreview").textContent.includes("Imported")&&document.querySelector("#cpfLibraryPreview svg").getBoundingClientRect().width>100'),'Imported tool appears in full-size library preview');
await run('window.otherRow=document.querySelector("tr[data-cpf-tool][aria-selected=false]");otherRow.dispatchEvent(new MouseEvent("mouseenter"))');
assert(await run('document.querySelector("#cpfLibraryPreview").dataset.tool===otherRow.dataset.cpfTool'),'Hover previews another tool');
await run('document.querySelector(".cpf-tool-table").dispatchEvent(new MouseEvent("mouseleave"))');
assert(await run('document.querySelector("#cpfLibraryPreview").textContent.includes("Imported")'),'Leaving table restores selected tool');
await run('window.nextId=otherRow.dataset.cpfTool;otherRow.click()');
await wait('document.querySelector("#cpfLibraryPreview")?.dataset.tool===nextId');
assert(await run('document.querySelector("#cpfLibraryPreview svg").getBoundingClientRect().height>100'),'Click keeps new preview visible');
if(errors.length)console.error(errors);
assert(errors.length===0,'No uncaught browser errors');await call('Browser.close');})().catch(e=>{console.error(e);process.exit(1)});
