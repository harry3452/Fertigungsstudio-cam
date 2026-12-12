const path=require('path');setTimeout(()=>{console.error('Part Z test timeout');process.exit(1)},60000).unref();
(async()=>{const targets=await(await fetch('http://127.0.0.1:'+(process.env.CPF_BROWSER_PORT||'9352')+'/json')).json(),ws=new WebSocket(targets.find(x=>x.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let n=0;const jobs=new Map(),errors=[];const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++n;jobs.set(id,m=>m.error?reject(Error(JSON.stringify(m.error))):resolve(m.result));ws.send(JSON.stringify({id,method,params}));});ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){jobs.get(m.id)?.(m);jobs.delete(m.id);}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);};async function run(expression){const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value;}function assert(ok,msg){if(!ok)throw Error(msg);console.log('PASS '+msg);}async function wait(expr){for(let i=0;i<100;i++){if(await run(expr))return;await new Promise(r=>setTimeout(r,100));}throw Error('Timeout '+expr);}await call('Runtime.enable');await call('Page.enable');await call('Emulation.setDeviceMetricsOverride',{width:1600,height:1000,deviceScaleFactor:1,mobile:false});if(process.env.CPF_SOFTWARE_ONLY)await call('Page.addScriptToEvaluateOnNewDocument',{source:"const originalContext=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){return type==='webgl2'?null:originalContext.call(this,type,...args);};"});await call('Page.navigate',{url:require('url').pathToFileURL(path.resolve(process.env.CPF_HTML_PATH||path.resolve(__dirname,'../CNC-PathForge-Studio.html'))).href});await wait('document.readyState==="complete"&&!!FertigungsstudioPlayback.advance');


await wait('!document.documentElement.classList.contains("cpf-booting")');
await run(String.raw`{const moves=[],start=[41,32,25];let previous=start;for(let r=9;r<=23;r+=2){const a=[32+r,32,7];moves.push({motion:'feed',to:a});for(let i=1;i<=128;i++){const t=i*2*Math.PI/128;moves.push({motion:'feed',to:i===128?a:[32+r*Math.cos(t),32+r*Math.sin(t),7]});}moves.push({motion:'rapid',to:[32+r,32,25]});if(r<23)moves.push({motion:'rapid',to:[32+r+2,32,25]});}const p=FertigungsstudioStudio.project();p.stock={x:64,y:64,z:12,materialId:p.stock.materialId};p.tools=[{id:1,name:'Test cutter',category:'mill',type:'Schaftfräser',diameter:4,cutLength:12,totalLength:30,shaftDiameter:6}];p.operations=[{id:1,name:'Surface test',kind:'pocket',visible:true}];FertigungsstudioStudio.render();loadCore({format:'fertigungsstudio-toolpath-v1',operation:'pocket',units:'mm',stock:{min:[0,0,0],max:[64,64,12]},tool_number:1,tool_diameter:4,cutting_length:12,bottom_z:7,clearance_z:25,cutting_feed:600,plunge_feed:100,start,moves});FertigungsstudioPlayback.seek(.8);window.__materialPathBefore=JSON.stringify(FertigungsstudioToolpath.get());FertigungsstudioMaterialView.open();}`);
await wait('!document.getElementById("studioMaterialPanel").hidden&&!!FertigungsstudioMaterialView.stats()');
if(!process.env.CPF_SOFTWARE_ONLY)assert(await run('!!document.getElementById("studioMaterialGLCanvas").getContext("webgl2")&&document.getElementById("studioMaterialGLCanvas").style.display!=="none"'),'WebGL material surface renders without fallback');
assert(await run('FertigungsstudioMaterialView.stats().removedMm3>0'),'Actual removal calculated');
const before=await run('JSON.stringify(FertigungsstudioMaterialView.stats())');
await run('document.getElementById("studioMaterialTool").click();document.getElementById("studioMaterialHolder").click()');assert(await run('!document.getElementById("studioMaterialTool").checked&&!document.getElementById("studioMaterialHolder").checked'),'Cutter and holder independently hide');
assert(before===await run('JSON.stringify(FertigungsstudioMaterialView.stats())'),'Display switches do not alter removal metrics');
await run('document.getElementById("studioMaterialHolder").click()');assert(await run('document.getElementById("studioMaterialHolder").checked&&!document.getElementById("studioMaterialTool").checked'),'Holder can be shown separately');
await run('document.getElementById("studioMaterialTool").click();FertigungsstudioPlayback.seek(.4);FertigungsstudioPlayback.start();FertigungsstudioPlayback.advance(.04);FertigungsstudioPlayback.pause();document.getElementById("studioMaterialCamera").dispatchEvent(new Event("change"))');
assert(await run('JSON.stringify(FertigungsstudioToolpath.get())===__materialPathBefore'),'Rendering and playback preserve original toolpath');
await run('FertigungsstudioPlayback.seek(.95);document.getElementById("studioMaterialCamera").dispatchEvent(new Event("change"))');
if(process.env.CPF_MATERIAL_SCREENSHOT){const shot=await call('Page.captureScreenshot',{format:'png'});require('fs').writeFileSync(process.env.CPF_MATERIAL_SCREENSHOT,Buffer.from(shot.data,'base64'));}
await run('FertigungsstudioI18n.setLanguage("en")');assert(await run('document.getElementById("studioMaterialTool").parentElement.textContent.includes("Tool")'),'English cutter control translated');

const stage=await run('(()=>{const r=document.querySelector(".studio-material-stage").getBoundingClientRect();return {x:r.left+r.width*.5,y:r.top+r.height*.5};})()'),snapshot=await run('JSON.stringify(FertigungsstudioMaterialView.stats())'),initial=await run('FertigungsstudioMaterialView.cameraState()');
async function drag(button,buttons,dx,dy){await call('Input.dispatchMouseEvent',{type:'mousePressed',button,buttons,clickCount:1,...stage});await call('Input.dispatchMouseEvent',{type:'mouseMoved',button,buttons,x:stage.x+dx,y:stage.y+dy});await call('Input.dispatchMouseEvent',{type:'mouseReleased',button,buttons:0,clickCount:1,x:stage.x+dx,y:stage.y+dy});}
await drag('right',2,75,-25);assert(await run('FertigungsstudioMaterialView.cameraState().yaw')!==initial.yaw,'Right drag rotates material assembly');
await call('Input.dispatchMouseEvent',{type:'mouseWheel',x:stage.x,y:stage.y,deltaY:-150,deltaX:0});await wait('FertigungsstudioMaterialView.cameraState().zoom>1');assert(await run('FertigungsstudioMaterialView.cameraState().zoom')>1,'Wheel zooms material surface');
const pan=await run('FertigungsstudioMaterialView.cameraState()');await drag('middle',4,40,20);assert(Math.abs((await run('FertigungsstudioMaterialView.cameraState().panX'))-pan.panX-40)<.01,'Middle drag pans material surface');

async function chordAt(point,leftFirst,dx,dy){const first=leftFirst?'left':'right',second=leftFirst?'right':'left';await call('Input.dispatchMouseEvent',{type:'mousePressed',button:first,buttons:leftFirst?1:2,clickCount:1,...point});await call('Input.dispatchMouseEvent',{type:'mousePressed',button:second,buttons:3,clickCount:1,...point});await call('Input.dispatchMouseEvent',{type:'mouseMoved',button:second,buttons:3,x:point.x+dx,y:point.y+dy});await call('Input.dispatchMouseEvent',{type:'mouseReleased',button:second,buttons:leftFirst?1:2,clickCount:1,x:point.x+dx,y:point.y+dy});await call('Input.dispatchMouseEvent',{type:'mouseReleased',button:first,buttons:0,clickCount:1,x:point.x+dx,y:point.y+dy});}
for(const leftFirst of [true,false]){const before=await run('FertigungsstudioMaterialView.cameraState()');await chordAt(stage,leftFirst,45,-15);const after=await run('FertigungsstudioMaterialView.cameraState()');assert(Math.abs(after.panX-before.panX-45)<.01&&Math.abs(after.panY-before.panY+15)<.01&&after.yaw===before.yaw&&after.pitch===before.pitch,'Both buttons pan material view without orbit, '+(leftFirst?'left':'right')+' pressed first');}

const retained=await run('JSON.stringify(FertigungsstudioMaterialView.cameraState())');await run('FertigungsstudioPlayback.seek(.8);FertigungsstudioPlayback.start();FertigungsstudioPlayback.advance(.02);FertigungsstudioPlayback.pause()');assert(retained===await run('JSON.stringify(FertigungsstudioMaterialView.cameraState())'),'Simulation progress preserves chosen camera');
// The same physical points must stay at the same screen pixels, including toolbar offsets.
const pixels=async material=>{
 await new Promise(resolve=>setTimeout(resolve,200));
 return run('('+function(material){
  const nav=FertigungsstudioNavigation,el=document.querySelector(material?'.studio-material-stage':'#scene'),r=el.getBoundingClientRect();
  const view=material?FertigungsstudioMaterialCamera.shared(nav,el).frame(FertigungsstudioMaterialView.get(),el.clientWidth,el.clientHeight,60):null;
  return [[32,32,6],[9,20,7],[45,38,12]].flatMap(p=>{
   const pt=material?view.project(p):nav.project(p.map((v,i)=>(v-[32,32,6][i])*100/64));
   return [pt.x+r.left,pt.y+r.top];
  });
 }+')('+material+')');
};
const materialPoints=await pixels(true);
await run('document.getElementById("studioView2D").click()');
await run('document.getElementById("studioView3D").click()');
const pathPoints=await pixels(false);
assert(pathPoints.every((x,i)=>Math.abs(x-materialPoints[i])<1),'Material to paths via 2D preserves screen coordinates');
await run('FertigungsstudioMaterialView.open()');
assert((await pixels(true)).every((x,i)=>Math.abs(x-pathPoints[i])<1),'Returning to material preserves screen coordinates');
await run('document.getElementById("studioMaterialFit").click()');assert(await run('FertigungsstudioMaterialView.cameraState().zoom===1&&FertigungsstudioMaterialView.cameraState().panX===0'),'Fit restores framing');
await run('document.getElementById("studioMaterialCamera").value="top";document.getElementById("studioMaterialCamera").dispatchEvent(new Event("change"))');assert(await run('FertigungsstudioMaterialView.cameraState().pitch===Math.PI/2'),'Top preset restores top view');
assert(await run('JSON.stringify(FertigungsstudioToolpath.get())===__materialPathBefore'),'Camera does not change machining coordinates');

await run('FertigungsstudioMaterialView.close();FertigungsstudioNavigation.reset()');const modelScene=await run('(()=>{const r=document.getElementById("scene").getBoundingClientRect();return {x:r.left+r.width*.5,y:r.top+r.height*.5}})()');for(const leftFirst of [true,false]){const before=await run('FertigungsstudioNavigation.state()');await chordAt(modelScene,leftFirst,40,20);const after=await run('FertigungsstudioNavigation.state()');assert(Math.abs(after.panX-before.panX-40)<.01&&Math.abs(after.panY-before.panY-20)<.01&&after.yaw===before.yaw&&after.pitch===before.pitch,'Both buttons pan model/toolpath view, '+(leftFirst?'left':'right')+' pressed first');}
assert(errors.length===0,'No uncaught browser errors');await call('Browser.close');})().catch(e=>{console.error(e);process.exit(1)});
