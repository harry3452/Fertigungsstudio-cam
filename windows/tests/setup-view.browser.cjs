const path=require('path');setTimeout(()=>{console.error('Part Z test timeout');process.exit(1)},60000).unref();
(async()=>{const targets=await(await fetch('http://127.0.0.1:'+(process.env.CPF_BROWSER_PORT||'9352')+'/json')).json(),ws=new WebSocket(targets.find(x=>x.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let n=0;const jobs=new Map(),errors=[];const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++n;jobs.set(id,m=>m.error?reject(Error(JSON.stringify(m.error))):resolve(m.result));ws.send(JSON.stringify({id,method,params}));});ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){jobs.get(m.id)?.(m);jobs.delete(m.id);}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);};async function run(expression){const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value;}function assert(ok,msg){if(!ok)throw Error(msg);console.log('PASS '+msg);}async function wait(expr){for(let i=0;i<100;i++){if(await run(expr))return;await new Promise(r=>setTimeout(r,100));}throw Error('Timeout '+expr);}await call('Runtime.enable');await call('Page.enable');await call('Emulation.setDeviceMetricsOverride',{width:1600,height:1000,deviceScaleFactor:1,mobile:false});await call('Page.navigate',{url:process.env.CPF_CAM_URL||require('url').pathToFileURL(path.resolve(__dirname,'../CNC-PathForge-Studio.html')).href});await wait('document.readyState==="complete"&&!!FertigungsstudioPlayback.advance');

await wait('!document.documentElement.classList.contains("cpf-booting")');

await wait('!document.documentElement.classList.contains("cpf-booting")');

await run('window.pTest=FertigungsstudioStudio.project();pTest.operations=[];pTest.stock=CPFStockShape.cylinder(80,30,pTest.stock.materialId);pTest.origin={...pTest.origin,x:0,y:0,z:30,rotation:0,reverseZ:false};delete pTest.machine;FertigungsstudioStudio.render();window.elTest=id=>document.getElementById(id);window.zDir=()=>{const nav=FertigungsstudioNavigation,a=nav.project([0,0,0]),b=nav.project([0,0,1]);return [b.x-a.x,b.y-a.y]}');
async function openSection(name){
 await run('camV3OpenSetupSection('+JSON.stringify(name)+')');
 await wait('!!elTest("su-view")');
}
async function applyView(mode){
 await run('elTest("su-view").value='+JSON.stringify(mode)+';elTest("cpfSetupApply").click()');
 await wait('!CPFSetupWorkflow.active');
}
await openSection('Aufspannung');
assert(await run('elTest("su-view").value==="auto"'),'Legacy setup defaults to automatic');
await run('elTest("su-view").value="mill";elTest("cpfSetupNext").click()');
await wait('!!elTest("st-shape")&&!!elTest("su-view")');
assert(await run('elTest("su-view").value==="mill"&&elTest("st-shape").value==="cylinder"'),'Draft follows setup tabs');
await applyView('mill');
assert(await run('zDir()[1]<0&&pTest.setupView==="mill"&&pTest.stock.shape==="cylinder"'),'Mill round stock with Z up');
assert(await run('(()=>{const c=FertigungsstudioProjectCodec;return c.unpack(c.pack(pTest,null,null,null)).project.setupView==="mill"})()'),'Project round trip');
await openSection('Rohteil und Material');
await run('elTest("su-view").value="turn";elTest("cpfSetupCancel").click()');
assert(await run('pTest.setupView==="mill"&&zDir()[1]<0'),'Cancel preserves view');
await openSection('Aufspannung');
await applyView('turn');
assert(await run('zDir()[0]>0&&Math.abs(zDir()[1])<1e-6&&pTest.setupView==="turn"'),'Turn same cylinder with Z right');
await openSection('Aufspannung');
await run('elTest("su-machine").value=JSON.stringify(CPFMachineProfiles.seeds().find(p=>p.typeId==="lathe-2"))');
await applyView('mill');
assert(await run('zDir()[1]<0&&pTest.machine.typeId==="lathe-2"'),'Manual camera choice keeps machine profile');
await openSection('Aufspannung');
await applyView('auto');
assert(await run('!pTest.setupView&&Math.abs(zDir()[1])<1e-6'),'Automatic restores lathe view');
assert(errors.length===0,'No uncaught errors');await call('Browser.close');})().catch(e=>{console.error(e);process.exit(1)});
