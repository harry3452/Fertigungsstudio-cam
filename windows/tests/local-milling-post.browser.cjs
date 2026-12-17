const fs=require('fs'),p=require('path');setTimeout(()=>{console.error('Standard strategy browser timeout');process.exit(1)},120000).unref();
(async()=>{const targets=await(await fetch('http://127.0.0.1:'+(process.env.CPF_BROWSER_PORT||9400)+'/json')).json(),ws=new WebSocket(targets.find(x=>x.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let n=0;const jobs=new Map(),errors=[];const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++n;jobs.set(id,m=>m.error?reject(Error(JSON.stringify(m.error))):resolve(m.result));ws.send(JSON.stringify({id,method,params}));});ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){jobs.get(m.id)?.(m);jobs.delete(m.id);}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);};async function run(expression){const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value;}function assert(ok,msg){if(!ok)throw Error(msg);console.log('PASS '+msg);}async function wait(expr){for(let i=0;i<600;i++){if(await run(expr))return;await new Promise(r=>setTimeout(r,50));}throw Error('Timeout '+expr+' / '+await run('document.getElementById("studioInfo")?.textContent'));}
await call('Runtime.enable');await call('Page.enable');await call('Emulation.setDeviceMetricsOverride',{width:1600,height:1000,deviceScaleFactor:1,mobile:false});await call('Page.navigate',{url:process.env.CPF_CAM_URL||'http://127.0.0.1:47645/'});await wait('!document.documentElement.classList.contains("cpf-booting")&&!!window.FertigungsstudioStandardFinishing&&document.getElementById("camRuntimeStatus")?.dataset.live==="true"');
function setup(){
 const studio=FertigungsstudioStudio,p=studio.project();
 FertigungsstudioI18n.setLanguage('de');p.operations=[];p.stock={x:24,y:18,z:14,materialId:p.stock.materialId};p.origin={x:0,y:0,z:14,rotation:0,reverseZ:false};p.wcs='G54';
 const pt=(x,y)=>[x,y,3+.2*x+.1*y];
 FertigungsstudioSTLPicker.planningTriangles=()=>[[pt(0,0),pt(24,0),pt(24,18)],[pt(0,0),pt(24,18),pt(0,18)]];
 const a={id:981,name:'Chamfer',type:'Fasenfräser',diameter:8,cutLength:10,category:'mill',shaftDiameter:8,totalLength:60,stickout:30,tipDiameter:0,coneAngle:90,teeth:2,profiles:{}};
 p.tools.push(a,{...a,id:982,name:'Ball',type:'Kugelfräser',diameter:4,radius:2,cutLength:20,shaftDiameter:4});
 studio.render();
}
await run('('+setup+')()');
function start(id){
 const studio=FertigungsstudioStudio;
 studio.leaveSimulation();CPFStrategyLabUI.create(id);
 const params=studio.currentOperation().strategy.params;
 Object.assign(params,{toolId:id==='chamfer'?981:982,topZ:14,bottomZ:2,clearance:4,stepdown:1,engagement:2,resolution:1,feed:500,plunge:100,rpm:4000,precision:true,holes:[]},id==='chamfer'?{chamferWidth:.5,contour:[[3,3],[8,3],[8,8],[3,8]]}:{allowance:.2,rollEdge:false,contour:[]});
 CPFStrategyLabUI.open();document.getElementById('lab-run').click();
}
for(const id of ['chamfer','3d-waterline']){
 await run('('+start+')('+JSON.stringify(id)+')');
 await wait('!document.getElementById("studioDialog").open||FertigungsstudioNotices.isOpen()');
 console.log(id,await run('[document.getElementById("studioInfo").textContent,document.getElementById("lab-message")?.textContent]'));
 assert(await run('FertigungsstudioOperationSimulation.isCurrent(FertigungsstudioStudio.currentOperation().id)'),id+' calculated');
}
await run('CNCPathForgePostUI.open("setup");document.getElementById("nc-length-mode").value="manual-zero";document.getElementById("nc-spindle").value="M3";document.getElementById("nc-tool-change").value="manual";document.querySelectorAll("[data-nc-rpm]").forEach(el=>el.value=4000);document.getElementById("nc-generate").click()');
console.log(await run('document.getElementById("nc-message").textContent'));
assert(await run('document.getElementById("nc-code").value.includes("SETUP - 2 OPERATIONS")&&document.getElementById("nc-code").value.includes("MANUAL CHANGE TO TOOL T982")'),'Preview includes both operations and manual change');
assert(errors.length===0,'No uncaught browser errors');await call('Browser.close');})().catch(e=>{console.error(e);process.exit(1)});
