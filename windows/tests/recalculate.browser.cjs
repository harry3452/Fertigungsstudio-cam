const path=require('path');setTimeout(()=>{console.error('Part Z test timeout');process.exit(1)},60000).unref();
(async()=>{const targets=await(await fetch('http://127.0.0.1:'+(process.env.CPF_BROWSER_PORT||'9352')+'/json')).json(),ws=new WebSocket(targets.find(x=>x.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let n=0;const jobs=new Map(),errors=[];const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++n;jobs.set(id,m=>m.error?reject(Error(JSON.stringify(m.error))):resolve(m.result));ws.send(JSON.stringify({id,method,params}));});ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){jobs.get(m.id)?.(m);jobs.delete(m.id);}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);};async function run(expression){const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value;}function assert(ok,msg){if(!ok)throw Error(msg);console.log('PASS '+msg);}async function wait(expr){for(let i=0;i<100;i++){if(await run(expr))return;await new Promise(r=>setTimeout(r,100));}throw Error('Timeout '+expr);}await call('Runtime.enable');await call('Page.enable');await call('Emulation.setDeviceMetricsOverride',{width:1600,height:1000,deviceScaleFactor:1,mobile:false});await call('Page.navigate',{url:process.env.CPF_CAM_URL});await wait('document.readyState==="complete"&&!!FertigungsstudioPlayback.advance');

await wait('!document.documentElement.classList.contains("cpf-booting")');

await wait('!document.documentElement.classList.contains("cpf-booting")');
await run(String.raw`{const vertices=[[0,0,0],[40,0,0],[40,20,0],[0,20,0],[0,0,8],[40,0,8],[40,20,8],[0,20,8]],faces=[[0,2,1],[0,3,2],[4,5,6],[4,6,7],[0,1,5],[0,5,4],[1,2,6],[1,6,5],[2,3,7],[2,7,6],[3,0,4],[3,4,7]],text='solid box\n'+faces.map(f=>'facet normal 0 0 0\nouter loop\n'+f.map(i=>'vertex '+vertices[i].join(' ')).join('\n')+'\nendloop\nendfacet').join('\n')+'\nendsolid';const picker=FertigungsstudioSTLPicker,p=FertigungsstudioStudio.project();picker.load(new TextEncoder().encode(text).buffer,true);p.stock={x:40,y:20,z:12,materialId:p.stock.materialId};p.partPlacement={x:0,y:0,z:1};p.stlInfo={name:'public-test-box.stl',format:'stl',size:[40,20,8]};p.origin={...p.origin,x:0,y:0,z:12};p.operations=[{id:100,name:'Facing test',kind:'facing',visible:true}];picker.invalidatePlacement();for(const t of p.tools){t.cutLength=35;t.shaftDiameter=t.diameter;t.stickout=40;t.totalLength=80;}FertigungsstudioStudio.render();document.querySelector('[data-edit-op="100"]').click();}`);
await wait('!!document.getElementById("cpfEditorNext")');assert(await run('[...document.querySelectorAll("[data-cpf-editor-old-action]")].every(b=>getComputedStyle(b).display==="none")'),'Old save/calculate/close controls are hidden');async function input(id,value){await run(`{const n=document.getElementById(${JSON.stringify(id)});n.value=${JSON.stringify(String(value))};n.dispatchEvent(new Event('input',{bubbles:true}));}`);}
async function last(){for(let i=0;i<16;i++){if(await run('document.getElementById("cpfEditorNext").textContent!=="Weiter"&&document.getElementById("cpfEditorNext").textContent!=="Next"'))return;await run('document.getElementById("cpfEditorNext").click()');await new Promise(r=>setTimeout(r,25));}throw Error('Next failed to reach final tab');}
await input('face-cutfeed',400);await input('face-plunge',100);await last();assert(await run('document.getElementById("cpfEditorNext").textContent==="Übernehmen & berechnen"'),'Next reaches one final facing Apply & calculate');await run('document.getElementById("cpfEditorBack").click()');await new Promise(r=>setTimeout(r,30));assert(await run('Number(document.getElementById("face-cutfeed").value)===400'),'Back retains edited values');await last();await run('document.getElementById("cpfEditorNext").click()');await wait('!document.getElementById("studioDialog").open||FertigungsstudioNotices.isOpen()');assert(await run('!document.getElementById("studioDialog").open&&FertigungsstudioOperationSimulation.isCurrent(100)&&FertigungsstudioStudio.currentOperation().facing.depth===3'),'Single visible final action saves actual parameters and calculates Rust path');
const waitForDone=async delta=>{
 await wait('FertigungsstudioOperationSimulation.revision()>=__rev+'+delta+'&&!CPFRecalc.running&&!document.getElementById("studioDialog").open||FertigungsstudioNotices.isOpen()');
 assert(await run('!FertigungsstudioNotices.isOpen()&&FertigungsstudioOperationSimulation.isCurrent(100)'),await run('document.getElementById("studioInfo").textContent'));
};
await run('window.__rev=FertigungsstudioOperationSimulation.revision();document.querySelector("[data-recalc-op]").click()');
await waitForDone(1);
assert(await run('FertigungsstudioStudio.project().operations.length===1&&FertigungsstudioStudio.currentOperation().facing.cuttingFeed===400'),'Manual recalc preserves feeds without duplicate operations');
await run('window.__rev=FertigungsstudioOperationSimulation.revision();const p=FertigungsstudioStudio.project();window.toolId=p.operations[0].facing.toolId;p.operations.push({...structuredClone(p.operations[0]),id:101});FertigungsstudioStudio.openToolLibrary()');
await run('[...document.querySelectorAll("[data-cpf-tool]")].find(r=>+r.dataset.cpfTool===toolId).click();document.querySelector("[data-studio-action^=edit-tool-]").click()');
await wait('!!document.getElementById("tool-name")');
await input('tool-length',82);
await run('document.querySelector("[data-studio-action=save-tool]").click()');
await wait('!!document.querySelector(".cpf-tool-explorer")');
assert(await run('!CPFRecalc.running&&!FertigungsstudioOperationSimulation.isCurrent(100)'),'Tool saved, old path stale while library open');
await run('FertigungsstudioStudio.closeDialog()');
await waitForDone(2);
assert(await run('FertigungsstudioOperationSimulation.isCurrent(101)'),'Auto recalc both tool users');
await run('window.__rev=FertigungsstudioOperationSimulation.revision();document.getElementById("cpfRecalculateAll").click()');
await waitForDone(2);
assert(await run('__rev+2===FertigungsstudioOperationSimulation.revision()'),'All recalculates both exactly once');
await run('window.__rev=FertigungsstudioOperationSimulation.revision();CPFSetupWorkflow.begin().origin.x=1;CPFSetupWorkflow.apply()');
await waitForDone(2);
assert(await run('FertigungsstudioOperationSimulation.isCurrent(101)&&FertigungsstudioStudio.project().origin.x===1'),'Applied setup updates both paths');
await run('FertigungsstudioStudio.addLocalStrategyTools();CPFStrategyLabUI.create("turn-rough")');await wait('!!document.getElementById("cpfEditorNext")');await input('lab-rpm',3456);await last();await run('document.getElementById("cpfEditorNext").click()');await wait('!document.getElementById("studioDialog").open||FertigungsstudioNotices.isOpen()');assert(await run('!!FertigungsstudioStudio.currentOperation().turningPreview&&FertigungsstudioStudio.currentOperation().strategy.params.rpm===3456'),'Visible final action retains turning parameters and calculated preview');
await run('window.__turn=FertigungsstudioStudio.currentOperation();window.__before=__turn.turningPreview;document.querySelectorAll("[data-recalc-op]")[2].click()');
await wait('!CPFRecalc.running&&__turn.turningPreview!==__before&&!!__turn.turningPreview||FertigungsstudioNotices.isOpen()');
assert(await run('!FertigungsstudioNotices.isOpen()&&CPFStrategyLabUI.isTurningCurrent(__turn)'),'Turn recalc creates new current preview');
await run('window.__rev=FertigungsstudioOperationSimulation.revision();FertigungsstudioStudio.project().operations[0].facing.toolId=99999;document.querySelector("[data-recalc-op]").click()');
await wait('FertigungsstudioNotices.isOpen()');
assert(await run('!CPFRecalc.running&&__rev===FertigungsstudioOperationSimulation.revision()'),'Missing tool stops recalc without substitution');
if(errors.length)console.error(errors);assert(errors.length===0,'No uncaught errors');await call('Browser.close');})().catch(e=>{console.error(e);process.exit(1)});
