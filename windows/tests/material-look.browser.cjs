const path=require('path');setTimeout(()=>{console.error('Part Z test timeout');process.exit(1)},60000).unref();
(async()=>{const targets=await(await fetch('http://127.0.0.1:'+(process.env.CPF_BROWSER_PORT||'9352')+'/json')).json(),ws=new WebSocket(targets.find(x=>x.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let n=0;const jobs=new Map(),errors=[];const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++n;jobs.set(id,m=>m.error?reject(Error(JSON.stringify(m.error))):resolve(m.result));ws.send(JSON.stringify({id,method,params}));});ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){jobs.get(m.id)?.(m);jobs.delete(m.id);}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);};async function run(expression){const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value;}function assert(ok,msg){if(!ok)throw Error(msg);console.log('PASS '+msg);}async function wait(expr){for(let i=0;i<100;i++){if(await run(expr))return;await new Promise(r=>setTimeout(r,100));}throw Error('Timeout '+expr);}await call('Runtime.enable');await call('Page.enable');await call('Emulation.setDeviceMetricsOverride',{width:1600,height:1000,deviceScaleFactor:1,mobile:false});await call('Page.navigate',{url:require('url').pathToFileURL(path.resolve(process.env.CPF_HTML_PATH||path.resolve(__dirname,'../CNC-PathForge-Studio.html'))).href});await wait('document.readyState==="complete"&&!!FertigungsstudioPlayback.advance');


await wait('!document.documentElement.classList.contains("cpf-booting")');
await run('window.__buildCount=0;{const surface=FertigungsstudioMaterialSurface,mesh=surface.mesh;surface.mesh=(...args)=>{__buildCount++;return mesh(...args)}}');
await run(String.raw`{const moves=[],start=[41,32,25];let previous=start;for(let r=9;r<=23;r+=2){const a=[32+r,32,7];moves.push({motion:'feed',to:a});for(let i=1;i<=128;i++){const t=i*2*Math.PI/128;moves.push({motion:'feed',to:i===128?a:[32+r*Math.cos(t),32+r*Math.sin(t),7]});}moves.push({motion:'rapid',to:[32+r,32,25]});if(r<23)moves.push({motion:'rapid',to:[32+r+2,32,25]});}const p=FertigungsstudioStudio.project();p.stock={x:64,y:64,z:12,materialId:p.stock.materialId};p.tools=[{id:1,name:'Test cutter',category:'mill',type:'Schaftfräser',diameter:4,cutLength:12,totalLength:30,shaftDiameter:6}];p.operations=[{id:1,name:'Surface test',kind:'pocket',visible:true}];FertigungsstudioStudio.render();loadCore({format:'fertigungsstudio-toolpath-v1',operation:'pocket',units:'mm',stock:{min:[0,0,0],max:[64,64,12]},tool_number:1,tool_diameter:4,cutting_length:12,bottom_z:7,clearance_z:25,cutting_feed:600,plunge_feed:100,start,moves});FertigungsstudioPlayback.seek(.8);window.__materialPathBefore=JSON.stringify(FertigungsstudioToolpath.get());FertigungsstudioMaterialView.open();}`);
await wait('!document.getElementById("studioMaterialPanel").hidden&&!!FertigungsstudioMaterialView.stats()');
assert(await run('!!document.getElementById("studioMaterialGLCanvas").getContext("webgl2")&&document.getElementById("studioMaterialGLCanvas").style.display!=="none"'),'WebGL material surface renders without fallback');
assert(await run('FertigungsstudioMaterialView.stats().removedMm3>0'),'Actual removal calculated');
const before=await run('JSON.stringify(FertigungsstudioMaterialView.stats())');
await run('document.getElementById("studioMaterialTool").click();document.getElementById("studioMaterialHolder").click()');assert(await run('!document.getElementById("studioMaterialTool").checked&&!document.getElementById("studioMaterialHolder").checked'),'Cutter and holder independently hide');
assert(before===await run('JSON.stringify(FertigungsstudioMaterialView.stats())'),'Display switches do not alter removal metrics');
await run('document.getElementById("studioMaterialHolder").click()');assert(await run('document.getElementById("studioMaterialHolder").checked&&!document.getElementById("studioMaterialTool").checked'),'Holder can be shown separately');
await run('document.getElementById("studioMaterialTool").click();FertigungsstudioPlayback.seek(.4);FertigungsstudioPlayback.start();FertigungsstudioPlayback.advance(.04);FertigungsstudioPlayback.pause();document.getElementById("studioMaterialCamera").dispatchEvent(new Event("change"))');
assert(await run('JSON.stringify(FertigungsstudioToolpath.get())===__materialPathBefore'),'Rendering and playback preserve original toolpath');
await run('FertigungsstudioPlayback.seek(.95);document.getElementById("studioMaterialCamera").dispatchEvent(new Event("change"))');
const rapid=await run('(()=>{const n=__buildCount,t=performance.now();for(let i=0;i<8;i++){FertigungsstudioPlayback.seek((129.05+i*.1)/FertigungsstudioToolpath.get().moves.length);document.getElementById("studioMaterialFinish").dispatchEvent(new Event("change"))}return {ms:performance.now()-t,builds:__buildCount-n}})()');console.log(rapid);assert(rapid.builds<=1,'Rapid moves reuse the stock mesh');
await run('FertigungsstudioPlayback.seek(.95);document.getElementById("studioMaterialCamera").dispatchEvent(new Event("change"))');

await run(`{
 const p=FertigungsstudioStudio.project(),d=structuredClone(FertigungsstudioToolpath.get());
 p.tools.push({id:2,type:'Bohrer',name:'Drill',diameter:8,pointAngle:118,cutLength:20,category:'mill'});
 d.operation='facing';d.format='fertigungsstudio-facing-v1';d.simulation_drill_ids=[2];d.bottom_z=1;
 for(const r of [12,14,16]){
  const move=(x,y,z,motion)=>d.moves.push({motion,to:[x,y,z],sim_tool_number:1,sim_operation:3,sim_tool_diameter:4});
  move(32+r,32,25,'rapid');move(32+r,32,4,'feed');
  for(let i=1;i<=128;i++)move(32+r*Math.cos(i*Math.PI/64),i===128?32:32+r*Math.sin(i*Math.PI/64),4,'feed');
  move(32+r,32,25,'rapid');
 }
 for(const [x,y] of [[32,32],[9,9],[55,55],[9,55],[55,9]]){
  for(const z of [25,1,25])d.moves.push({motion:z===1?'feed':'rapid',to:[x,y,z],sim_tool_number:2,sim_operation:2,sim_tool_diameter:8});
 }
 loadCore(d);FertigungsstudioPlayback.seek(1);FertigungsstudioMaterialView.open();
 for(const id of ['studioMaterialTool','studioMaterialHolder'])if(document.getElementById(id).checked)document.getElementById(id).click();
 const stage=document.querySelector('.studio-material-stage'),r=stage.getBoundingClientRect();
 stage.dispatchEvent(new WheelEvent('wheel',{deltaY:-240,clientX:r.left+r.width/2,clientY:r.top+r.height*.88,bubbles:true}));
}`);
await wait('FertigungsstudioMaterialView.get().finishMap.includes(255)');
assert(await run('FertigungsstudioMaterialView.get().finishMap.some((v,i)=>i%4===0&&v===128)'),'Milled and drilled areas coexist');
assert(await run('FertigungsstudioMaterialView.get().finishMap.some((v,i)=>i%4===0&&v===176)'),'Deeper milled ring has separate finish');
await run('new Promise(r=>setTimeout(r,350))');
if(process.env.CPF_MATERIAL_SCREENSHOT){const shot=await call('Page.captureScreenshot',{format:'png'});require('fs').writeFileSync(process.env.CPF_MATERIAL_SCREENSHOT,Buffer.from(shot.data,'base64'));}
await run('FertigungsstudioI18n.setLanguage("en")');assert(await run('document.getElementById("studioMaterialTool").parentElement.textContent.includes("Tool")'),'English cutter control translated');
assert(errors.length===0,'No uncaught browser errors');await call('Browser.close');})().catch(e=>{console.error(e);process.exit(1)});
