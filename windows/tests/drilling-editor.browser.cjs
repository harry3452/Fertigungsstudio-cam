const path=require('path');setTimeout(()=>{console.error('Part Z test timeout');process.exit(1)},60000).unref();
(async()=>{const targets=await(await fetch('http://127.0.0.1:'+(process.env.CPF_BROWSER_PORT||'9352')+'/json')).json(),ws=new WebSocket(targets.find(x=>x.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let n=0;const jobs=new Map(),errors=[];const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++n;jobs.set(id,m=>m.error?reject(Error(JSON.stringify(m.error))):resolve(m.result));ws.send(JSON.stringify({id,method,params}));});ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){jobs.get(m.id)?.(m);jobs.delete(m.id);}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);};async function run(expression){const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value;}function assert(ok,msg){if(!ok)throw Error(msg);console.log('PASS '+msg);}async function wait(expr){for(let i=0;i<100;i++){if(await run(expr))return;await new Promise(r=>setTimeout(r,100));}throw Error('Timeout '+expr);}await call('Runtime.enable');await call('Page.enable');await call('Emulation.setDeviceMetricsOverride',{width:1600,height:1000,deviceScaleFactor:1,mobile:false});await call('Page.navigate',{url:process.env.CPF_CAM_URL});await wait('document.readyState==="complete"&&!!FertigungsstudioPlayback.advance');

await wait('!document.documentElement.classList.contains("cpf-booting")');

await wait('!document.documentElement.classList.contains("cpf-booting")');

await run("{const p=FertigungsstudioStudio.project();p.tools.push({id:990,name:'Test drill',type:'Bohrer',category:'mill',diameter:8,cutLength:30});p.stock={...p.stock,x:40,y:30,z:12};p.origin={...p.origin,x:0,y:0,z:12};p.operations=[{id:990,name:'Drilling',kind:'drilling',visible:true}];FertigungsstudioStudio.render();document.querySelector('[data-edit-op]').click();}");
await wait('!!document.getElementById("drill-heightReference")');
assert(await run('document.getElementById("drill-heightReference").value==="model"'),'New drilling uses model top');
assert(await run('document.querySelector("[data-drill-tab=tool]").getAttribute("aria-selected")==="true"'),'Tool tab opens first');
assert(await run('document.getElementById("drill-feed").closest("#drill-pane-tool")!==null'),'Feed belongs to Tool');
assert(await run('document.getElementById("drill-step").disabled'),'Simple drilling hides peck step');
assert(await run('!!document.getElementById("cpfEditorApply")'),'Apply available on first tab');
await run('document.querySelector("[data-drill-tab=params]").click();document.getElementById("drill-depth").value="4.5";document.querySelector("[data-drill-tab=cycle]").click();document.getElementById("drill-mode").value="peck";document.getElementById("drill-mode").dispatchEvent(new Event("change"));');
assert(await run('!document.getElementById("drill-step").disabled&&document.getElementById("drill-depth").value==="4.5"'),'Tab switches preserve fields and peck enables step');
await run('document.getElementById("cpfEditorCancel").click();FertigungsstudioStudio.currentOperation().drilling={version:1,depth:"4",mode:"simple"};document.querySelector("[data-edit-op]").click();');
await wait('!!document.getElementById("drill-heightReference")');
assert(await run('document.getElementById("drill-heightReference").value==="stock"'),'Existing drilling retains stock reference');
await run('FertigungsstudioI18n.setLanguage("en")');await wait('document.getElementById("drill-heightReference").options[0].textContent==="Selected model top edge"');
assert(true,'English height controls translated');

await run('document.getElementById("cpfEditorCancel").click();FertigungsstudioI18n.setLanguage("de");{const p=FertigungsstudioStudio.project(),pick=FertigungsstudioSTLPicker;window.__drillLoop={id:"test-hole",side:"inside",z:10,points:Array.from({length:64},(_,i)=>[10+4*Math.cos(i*Math.PI/32),10+4*Math.sin(i*Math.PI/32)])};pick.hasModel=()=>true;pick.resolveLoop=()=>__drillLoop;FertigungsstudioStudio.currentOperation().drilling={version:2,heightReference:"model",tool:"990",depth:"4",feed:"100",clearance:"5",step:"2",mode:"simple",holes:[{ref:{id:"test-hole"}}]};document.querySelector("[data-edit-op]").click();}');
await wait('!!document.getElementById("cpfEditorApply")');await run('document.getElementById("cpfEditorApply").click()');await wait('!document.getElementById("studioDialog").open||FertigungsstudioNotices.isOpen()');
assert(await run('!document.getElementById("studioDialog").open&&FertigungsstudioOperationSimulation.isCurrent(990)&&FertigungsstudioStudio.currentOperation().drilling.heightReference==="model"'),'Actual Apply calculates and caches model-based drilling from isolated hole fixture');
assert(errors.length===0,'No uncaught errors');await call('Browser.close');})().catch(e=>{console.error(e);process.exit(1)});
