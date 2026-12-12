const fs=require('fs');
﻿const path=require('path');setTimeout(()=>{console.error('Part Z test timeout');process.exit(1)},60000).unref();
(async()=>{const targets=await(await fetch('http://127.0.0.1:'+(process.env.CPF_BROWSER_PORT||'9352')+'/json')).json(),ws=new WebSocket(targets.find(x=>x.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let n=0;const jobs=new Map(),errors=[];const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++n;jobs.set(id,m=>m.error?reject(Error(JSON.stringify(m.error))):resolve(m.result));ws.send(JSON.stringify({id,method,params}));});ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){jobs.get(m.id)?.(m);jobs.delete(m.id);}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);};async function run(expression){const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value;}function assert(ok,msg){if(!ok)throw Error(msg);console.log('PASS '+msg);}async function wait(expr){for(let i=0;i<100;i++){if(await run(expr))return;await new Promise(r=>setTimeout(r,100));}throw Error('Timeout '+expr);}await call('Runtime.enable');await call('Page.enable');await call('Emulation.setDeviceMetricsOverride',{width:1600,height:1000,deviceScaleFactor:1,mobile:false});await call('Page.navigate',{url:process.env.CPF_CAM_URL});await wait('document.readyState==="complete"&&!!FertigungsstudioPlayback.advance');

await wait('!document.documentElement.classList.contains("cpf-booting")');

await wait('!document.documentElement.classList.contains("cpf-booting")');



await run('document.querySelector("[data-studio-menu=Bohren]").click()');
assert(await run('(()=>{const t=document.getElementById("studioMenuPopup").innerText;return t.includes("Senken")&&t.includes("Bohren")&&!/Zentrierbohren|Tieflochbohren|Spanbrechen/.test(t)})()'),'Drilling menu excludes redundant cycles');
await run('document.getElementById("scene").click()');
const bytes=fs.readFileSync(process.env.CPF_STEP_SOURCE),preview=fs.readFileSync(process.env.CPF_STEP_PREVIEW),topology=JSON.parse(fs.readFileSync(process.env.CPF_STEP_TOPOLOGY,'utf8'));
await run('window.__bytes=Uint8Array.from(atob('+JSON.stringify(bytes.toString('base64'))+'),c=>c.charCodeAt(0));window.__preview=Uint8Array.from(atob('+JSON.stringify(preview.toString('base64'))+'),c=>c.charCodeAt(0));window.__topology='+JSON.stringify(topology)+';FertigungsstudioI18n.setLanguage("de");{const p=FertigungsstudioStudio.project(),pick=FertigungsstudioSTLPicker;pick.load(__preview.buffer,true);p.stock={...p.stock,x:160,y:110,z:25};p.partPlacement={x:0,y:0,z:0};p.stlInfo={name:"PathForge-Bohrtest.step",format:"step",size:[160,110,25]};p.origin={...p.origin,x:0,y:0,z:25};FertigungsstudioSTEP.remember(__bytes,__preview,__topology);pick.invalidatePlacement();p.tools.push({id:990,name:"Test flat mill",type:"Schaftfräser",category:"mill",diameter:8,cutLength:40,pointAngle:118});p.operations=[{id:990,name:"Drilling",kind:"drilling",visible:true}];FertigungsstudioStudio.render();document.querySelector("[data-edit-op]").click();}');
await wait('!!document.getElementById("drill-pick")');
await run('document.getElementById("drill-tool").value="990";document.getElementById("drill-tool").dispatchEvent(new Event("change",{bubbles:true}))');
assert(await run('!document.getElementById("drill-flat-note").hidden&&document.getElementById("drill-through").disabled'),'Flat mill available without breakthrough');
assert(await run('(()=>{const t=document.getElementById("drill-tool"),drill=FertigungsstudioStudio.project().tools.find(v=>v.type==="Bohrer");t.value=String(drill.id);t.dispatchEvent(new Event("change",{bubbles:true}));const ok=!document.getElementById("drill-through").disabled;t.value="990";t.dispatchEvent(new Event("change",{bubbles:true}));return ok&&document.getElementById("drill-feed").value===""})()'),'Switching restores drill controls and clears unrelated feed');
await run('document.getElementById("drill-feed").value="65";document.getElementById("drill-feed").dispatchEvent(new Event("input",{bubbles:true}));document.querySelector("[data-drill-tab=holes]").click();document.getElementById("drill-pick").click()');
async function clickAt(z){
 const p=await run('(()=>{const r=document.getElementById("scene").getBoundingClientRect(),q=project({x:-56*.625,y:-10*.625,z:('+z+'-12.5)*.625});return {x:r.left+q.x,y:r.top+q.y}})()');
 for(const type of ['mouseMoved','mousePressed','mouseReleased'])await call('Input.dispatchMouseEvent',{type,...p,button:'left',clickCount:1});
}

await clickAt(25);
await wait('FertigungsstudioDrillingUI.markedIds().length===1');
console.log(await run('["drill-tool","drill-feed","drill-depth"].map(id=>document.getElementById(id).value)'));
assert(await run('Number(document.getElementById("drill-depth").value)===8'),'STEP blind floor depth');
await run('document.getElementById("cpfEditorApply").click()');
await wait('FertigungsstudioOperationSimulation.isCurrent(990)');
assert(await run('(()=>{const p=FertigungsstudioToolpath.get();return p.preview_only&&p.drill_flat_mill&&p.bottom_z===17&&p.plunge_feed===65})()'),'Flat floor, manual feed and preview-only flag');
await run('document.getElementById("studioViewMaterial").click();window.__before=FertigungsstudioStudio.project();window.__moves=JSON.stringify(FertigungsstudioToolpath.get().moves);window.showSaveFilePicker=async()=>({createWritable:async()=>({write:async text=>{window.__saved=text},close:async()=>{}})})');
const saved=await run('FertigungsstudioStudio.saveProject()');
if(!saved)console.log(await run('document.body.innerText.slice(-1200)'));
assert(saved,'Save drilling from material mode');
console.log(await run('FertigungsstudioOperationSimulation.saveReport()'));
assert(await run('FertigungsstudioOperationSimulation.saveReport().paths===1'),'Drill toolpath included');
await run('{const input=[...document.querySelectorAll("input")].find(x=>x.accept===".json,.fscam"),dt=new DataTransfer();dt.items.add(new File([__saved],"drilling.fscam"));input.files=dt.files;input.dispatchEvent(new Event("change",{bubbles:true}))}');
await wait('FertigungsstudioStudio.project()!==__before&&FertigungsstudioOperationSimulation.isCurrent(990)');
assert(await run('JSON.stringify(FertigungsstudioStudio.project().operations[0].drilling)===JSON.stringify(__before.operations[0].drilling)&&JSON.stringify(FertigungsstudioToolpath.get().moves)===__moves'),'Reopen preserves blind floor, tool and moves');
await run('FertigungsstudioStudio.leaveSimulation();document.querySelector("[data-edit-op]").click()');
await wait('!!document.getElementById("drill-mode")');
await run('document.getElementById("drill-mode").value="spot";document.getElementById("drill-mode").dispatchEvent(new Event("change",{bubbles:true}))');
assert(await run('FertigungsstudioStudio.project().tools.some(t=>t.id===Number(document.getElementById("drill-tool").value)&&t.type==="Zentrierbohrer")&&document.getElementById("drill-depth").value===""&&document.getElementById("drill-through").disabled'),'Spot cycle selects a center drill without inheriting full depth');
await run('document.getElementById("drill-depth").value="0.5";document.getElementById("drill-feed").value="70";document.getElementById("cpfEditorApply").click()');
await wait('FertigungsstudioToolpath.get()?.drill_mode==="spot"');
assert(await run('FertigungsstudioToolpath.get().bottom_z===24.5&&FertigungsstudioToolpath.get().preview_only===true'),'Spotting uses independent tip depth');
assert(await run('FertigungsstudioStudio.saveProject()'),'Spot cycle saves');
assert(errors.length===0,'No uncaught errors');await call('Browser.close');})().catch(e=>{console.error(e);process.exit(1)});
