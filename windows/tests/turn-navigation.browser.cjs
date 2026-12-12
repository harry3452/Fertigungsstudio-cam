const fs=require('fs'),p=require('path');setTimeout(()=>{console.error('Standard strategy browser timeout');process.exit(1)},120000).unref();
(async()=>{const targets=await(await fetch('http://127.0.0.1:'+(process.env.CPF_BROWSER_PORT||9400)+'/json')).json(),ws=new WebSocket(targets.find(x=>x.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let n=0;const jobs=new Map(),errors=[];const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++n;jobs.set(id,m=>m.error?reject(Error(JSON.stringify(m.error))):resolve(m.result));ws.send(JSON.stringify({id,method,params}));});ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){jobs.get(m.id)?.(m);jobs.delete(m.id);}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);};async function run(expression){const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value;}function assert(ok,msg){if(!ok)throw Error(msg);console.log('PASS '+msg);}async function wait(expr){for(let i=0;i<600;i++){if(await run(expr))return;await new Promise(r=>setTimeout(r,50));}throw Error('Timeout '+expr+' / '+await run('document.getElementById("studioInfo")?.textContent'));}

await call('Runtime.enable');await call('Page.enable');await call('Emulation.setDeviceMetricsOverride',{width:1600,height:1000,deviceScaleFactor:1,mobile:false});if(process.env.CPF_TEST_NO_WEBGL)await call('Page.addScriptToEvaluateOnNewDocument',{source:'const originalContext=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){if(type.startsWith("webgl"))return null;return originalContext.call(this,type,...args);};'});await call('Page.navigate',{url:process.env.CPF_CAM_URL});await wait('!!window.CPFTurningSimulation&&!!window.CPFStrategyLabUI');
await run('FertigungsstudioI18n.setLanguage("de");FertigungsstudioStudio.project().operations=[];FertigungsstudioStudio.addLocalStrategyTools()');
// Reproduce with an imported original model whose separate renderer is already visible.
await run('(()=>{const tri=[[[0,0,0],[8,0,0],[0,8,0]],[[0,0,0],[0,0,8],[8,0,0]],[[0,0,0],[0,8,0],[0,0,8]],[[8,0,0],[0,0,8],[0,8,0]]],nl=String.fromCharCode(10),text=["solid original",...tri.map(t=>["facet normal 0 0 0","outer loop",...t.map(v=>"vertex "+v.join(" ")),"endloop","endfacet"].join(nl)),"endsolid"].join(nl),picker=FertigungsstudioSTLPicker,p=FertigungsstudioStudio.project();picker.load(new TextEncoder().encode(text).buffer,true);p.partPlacement={x:0,y:0,z:0};p.stlInfo={name:"original.stl",format:"stl",size:picker.modelSize()};picker.invalidatePlacement();})()');await wait('document.getElementById("studioSolidMesh")&&getComputedStyle(document.getElementById("studioSolidMesh")).display!=="none"');
for(const id of ['turn-rough','turn-face','turn-finish','turn-bore','turn-groove','turn-part','turn-thread']){
 await run('CPFStrategyLabUI.create('+JSON.stringify(id)+');document.getElementById("lab-run").click()');await wait('!!CPFTurningSimulation.active()||FertigungsstudioNotices.isOpen()');
 assert(await run('FertigungsstudioToolpath.get()?.operation==="turning"'),id+' enters shared simulation');assert(await run('getComputedStyle(document.getElementById("studioSolidMesh")).display==="none"&&FertigungsstudioSTLPicker.hasModel()'),id+' hides original renderer and retains model');
 assert(await run('!document.getElementById("studioSim").hidden&&!document.getElementById("studioViewSwitch").hidden&&!document.getElementById("cpfTurningViewport")'),id+' uses common controls without old overlay');
await wait('!document.documentElement.classList.contains("cpf-booting")');for(const mode of ['studioView3D','studioViewMaterial','studioView2D']){
 await run('document.getElementById("'+mode+'").click()');await new Promise(r=>setTimeout(r,300));
 const get=()=>run('JSON.stringify([document.elementsFromPoint(830,490).slice(0,5).map(x=>x.id||x.tagName),FertigungsstudioNavigation.state(),FertigungsstudioMaterialView.cameraState?.()])');
 const shot=async()=> (await call('Page.captureScreenshot',{clip:{x:515,y:296,width:575,height:330,scale:1}})).data;const before=await shot();
 const send=(type,x,buttons,button='right')=>call('Input.dispatchMouseEvent',{type,button,x,y:490,buttons,clickCount:1});
 await send('mousePressed',830,2);await send('mouseMoved',895,2);await send('mouseReleased',895,0);
 await new Promise(r=>setTimeout(r,160));const after=await shot();
 await send('mousePressed',830,1,'left');await send('mousePressed',830,3);await send('mouseMoved',890,3);await send('mouseReleased',890,1);await send('mouseReleased',890,0,'left');
 await new Promise(r=>setTimeout(r,150));const moved=await shot();assert(before!==after&&after!==moved,mode+' drag and two-button pan');
 await call('Input.dispatchMouseEvent',{type:'mouseWheel',x:830,y:490,deltaX:0,deltaY:-150});
 await new Promise(r=>setTimeout(r,220));assert(moved!==await shot(),mode+' zoom');
 if(mode==='studioView2D'){
 for(const type of ['mousePressed','mouseReleased'])await call('Input.dispatchMouseEvent',{type,button:'left',x:830,y:490,buttons:type==='mousePressed'?1:0,clickCount:2});
 await new Promise(r=>setTimeout(r,180));assert(before===await shot(),'XZ reset');
 }
 assert(!errors.length,mode+' no browser errors');
}
break;}ws.close();process.exit(0)})().catch(e=>{console.error(e);process.exit(1)})
