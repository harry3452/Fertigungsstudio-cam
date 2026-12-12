const fs=require('fs');
﻿const path=require('path');setTimeout(()=>{console.error('Part Z test timeout');process.exit(1)},60000).unref();
(async()=>{const targets=await(await fetch('http://127.0.0.1:'+(process.env.CPF_BROWSER_PORT||'9352')+'/json')).json(),ws=new WebSocket(targets.find(x=>x.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let n=0;const jobs=new Map(),errors=[];const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++n;jobs.set(id,m=>m.error?reject(Error(JSON.stringify(m.error))):resolve(m.result));ws.send(JSON.stringify({id,method,params}));});ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){jobs.get(m.id)?.(m);jobs.delete(m.id);}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);};async function run(expression){const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value;}function assert(ok,msg){if(!ok)throw Error(msg);console.log('PASS '+msg);}async function wait(expr){for(let i=0;i<100;i++){if(await run(expr))return;await new Promise(r=>setTimeout(r,100));}throw Error('Timeout '+expr);}await call('Runtime.enable');await call('Page.enable');await call('Emulation.setDeviceMetricsOverride',{width:1600,height:1000,deviceScaleFactor:1,mobile:false});await call('Page.navigate',{url:process.env.CPF_CAM_URL});await wait('document.readyState==="complete"&&!!FertigungsstudioPlayback.advance');

await wait('!document.documentElement.classList.contains("cpf-booting")');

await wait('!document.documentElement.classList.contains("cpf-booting")');



const bytes=fs.readFileSync(process.env.CPF_STEP_SOURCE),preview=fs.readFileSync(process.env.CPF_STEP_PREVIEW),topology=JSON.parse(fs.readFileSync(process.env.CPF_STEP_TOPOLOGY,'utf8'));
await run('window.__bytes=Uint8Array.from(atob('+JSON.stringify(bytes.toString('base64'))+'),c=>c.charCodeAt(0));window.__preview=Uint8Array.from(atob('+JSON.stringify(preview.toString('base64'))+'),c=>c.charCodeAt(0));window.__topology='+JSON.stringify(topology)+';FertigungsstudioI18n.setLanguage("de");{const p=FertigungsstudioStudio.project(),pick=FertigungsstudioSTLPicker;pick.load(__preview.buffer,true);p.stock={...p.stock,x:160,y:110,z:25};p.partPlacement={x:0,y:0,z:0};p.stlInfo={name:"PathForge-Bohrtest.step",format:"step",size:[160,110,25]};p.origin={...p.origin,x:0,y:0,z:25};FertigungsstudioSTEP.remember(__bytes,__preview,__topology);pick.invalidatePlacement();p.tools.push({id:990,name:"Test drill",type:"Bohrer",category:"mill",diameter:6,cutLength:40,pointAngle:118});p.operations=[{id:990,name:"Drilling",kind:"drilling",visible:true}];FertigungsstudioStudio.render();document.querySelector("[data-edit-op]").click();}');
await wait('!!document.getElementById("drill-pick")');
assert(await run('FertigungsstudioSTLPicker.loops({drilling:true}).filter(w=>String(w.id).startsWith("step-bore-rim-")).length===2'),'Two cone seams, no cylindrical false positives');
await run('document.querySelector("[data-drill-tab=holes]").click();document.getElementById("drill-pick").click()');
async function clickAt(z){
 const p=await run('(()=>{const r=document.getElementById("scene").getBoundingClientRect(),q=project({x:23*.625,y:15*.625,z:('+z+'-12.5)*.625});return {x:r.left+q.x,y:r.top+q.y}})()');
 for(const type of ['mouseMoved','mousePressed','mouseReleased'])await call('Input.dispatchMouseEvent',{type,...p,button:'left',clickCount:1});
}
await clickAt(22);
await wait('FertigungsstudioDrillingUI.markedIds().length===1');
assert(await run('(()=>{const ref=FertigungsstudioStudio.currentOperation().drilling.holes[0].ref,h=CamDrillingModel.fromLoop(FertigungsstudioSTLPicker.resolveLoop(ref));return Math.abs(h.z-22)<.001&&Math.abs(h.diameter-6)<.001})()'),'Mouse picks Ø6 at Z22, saved ring resolves');
await run('document.getElementById("drill-same").click()');
await wait('FertigungsstudioDrillingUI.markedIds().length===2');
await run('document.querySelector("[data-drill-tab=params]").click();document.getElementById("drill-pick-bottom-edge").click()');
await clickAt(0);
await wait('Number(document.getElementById("drill-depth").value)===22');
assert(await run('FertigungsstudioDrillingUI.markedIds().length===4'),'Both pilot holes selected with bottom rims and 22 mm depth');
await run('document.getElementById("drill-tool").value="990";document.getElementById("drill-mode").value="chipbreak";document.getElementById("cpfEditorApply").click()');
await wait('FertigungsstudioOperationSimulation.isCurrent(990)');
await run('document.getElementById("studioViewMaterial").click();window.__before=FertigungsstudioStudio.project();window.__moves=JSON.stringify(FertigungsstudioToolpath.get().moves);window.showSaveFilePicker=async()=>({createWritable:async()=>({write:async text=>{window.__saved=text},close:async()=>{}})})');
const saved=await run('FertigungsstudioStudio.saveProject()');
if(!saved)console.log(await run('document.body.innerText.slice(-1200)'));
assert(saved,'Save drilling from material mode');
console.log(await run('FertigungsstudioOperationSimulation.saveReport()'));
assert(await run('FertigungsstudioOperationSimulation.saveReport().paths===1'),'Drill toolpath included');
await run('{const input=[...document.querySelectorAll("input")].find(x=>x.accept===".json,.fscam"),dt=new DataTransfer();dt.items.add(new File([__saved],"drilling.fscam"));input.files=dt.files;input.dispatchEvent(new Event("change",{bubbles:true}))}');
await wait('FertigungsstudioStudio.project()!==__before&&FertigungsstudioOperationSimulation.isCurrent(990)');
assert(await run('JSON.stringify(FertigungsstudioStudio.project().operations[0].drilling)===JSON.stringify(__before.operations[0].drilling)&&JSON.stringify(FertigungsstudioToolpath.get().moves)===__moves'),'Reopen preserves selected rims, cycle, tool and moves');
assert(errors.length===0,'No uncaught errors');await call('Browser.close');})().catch(e=>{console.error(e);process.exit(1)});
