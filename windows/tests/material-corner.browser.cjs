const path=require('path');setTimeout(()=>{console.error('Material corner timeout');process.exit(1)},60000).unref();
(async()=>{const targets=await(await fetch('http://127.0.0.1:'+(process.env.CPF_BROWSER_PORT||'9352')+'/json')).json(),ws=new WebSocket(targets.find(x=>x.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let n=0;const jobs=new Map(),errors=[];const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++n;jobs.set(id,m=>m.error?reject(Error(JSON.stringify(m.error))):resolve(m.result));ws.send(JSON.stringify({id,method,params}));});ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){jobs.get(m.id)?.(m);jobs.delete(m.id);}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);};async function run(expression){const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value;}function assert(ok,msg){if(!ok)throw Error(msg);console.log('PASS '+msg);}async function wait(expr){for(let i=0;i<100;i++){if(await run(expr))return;await new Promise(r=>setTimeout(r,100));}throw Error('Timeout '+expr);}await call('Runtime.enable');await call('Page.enable');await call('Emulation.setDeviceMetricsOverride',{width:1600,height:1000,deviceScaleFactor:1,mobile:false});if(process.env.CPF_FORCE_CANVAS)await call('Page.addScriptToEvaluateOnNewDocument',{source:"const cpfTestContext=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...args){return this.id==='studioMaterialGLCanvas'&&t==='webgl2'?null:cpfTestContext.call(this,t,...args)}"});
await call('Page.navigate',{url:require('url').pathToFileURL(path.resolve(process.env.CPF_HTML_PATH||path.resolve(__dirname,'../CNC-PathForge-Studio.html'))).href});await wait('document.readyState==="complete"&&!!FertigungsstudioPlayback.advance');


await wait('!document.documentElement.classList.contains("cpf-booting")');
await run('window.__buildCount=0;{const surface=FertigungsstudioMaterialSurface,mesh=surface.mesh;surface.mesh=(...args)=>{__buildCount++;return mesh(...args)}}');
await run(`{
 const moves=[],start=[68,36,25];
 function add(x,y,z){moves.push({motion:'feed',to:[x,y,z]});}
 add(68,36,7);add(68,54,7);
 for(let i=1;i<=128;i++){
  const t=i*Math.PI/256;
  add(54+14*Math.cos(t),54+14*Math.sin(t),7-i/256);
 }
 add(36,68,6.5);moves.push({motion:'rapid',to:[36,68,25]});
 const p=FertigungsstudioStudio.project();
 p.stock={x:64,y:64,z:12,materialId:p.stock.materialId};
 p.tools=[{id:1,name:'Test cutter',category:'mill',type:'Schaftfräser',diameter:8,cutLength:12,totalLength:30,shaftDiameter:8}];
 p.operations=[{id:1,name:'Corner test',kind:'contour',visible:true}];FertigungsstudioStudio.render();
 loadCore({format:'fertigungsstudio-toolpath-v1',operation:'contour',units:'mm',stock:{min:[0,0,0],max:[64,64,12]},tool_number:1,tool_diameter:8,cutting_length:12,bottom_z:6.5,clearance_z:25,cutting_feed:600,plunge_feed:100,start,moves});
 FertigungsstudioPlayback.seek(1);FertigungsstudioMaterialView.open();
 for(const id of ['studioMaterialTool','studioMaterialHolder'])if(document.getElementById(id).checked)document.getElementById(id).click();
 const stage=document.querySelector('.studio-material-stage'),r=stage.getBoundingClientRect();
 const sim=FertigungsstudioMaterialView.get(),tool=FertigungsstudioMaterialSurface.assembly(sim.path,moves.length,p.tools);
 const view=FertigungsstudioMaterialCamera.create().frame(sim,r.width,r.height,25+tool.length+tool.holderLength);
 const q=view.project([62,62,7]);
 for(let i=0;i<5;i++)stage.dispatchEvent(new WheelEvent('wheel',{deltaY:-300,clientX:r.left+r.width/2,clientY:r.top+r.height/2+(q.y-r.height/2)*1.12,bubbles:true}));
}`);
await run('new Promise(r=>setTimeout(r,350))');
assert(await run('FertigungsstudioMaterialView.stats().removedMm3>0'),'Cut at external corner');
const bounds=await run(`(()=>{
 const sim=FertigungsstudioMaterialView.get(),edges=[];
 const data=FertigungsstudioMaterialSurface.mesh(sim,edges,true);
 const errors=[];
 for(let i=0;i<edges.length;i+=3){
  const x=edges[i]-54,y=edges[i+1]-54;
  if(x>1&&y>1&&edges[i+2]===12)errors.push(Math.abs(Math.hypot(x,y)-10));
 }
 return {count:errors.length,max:Math.max(...errors),finite:data.every(Number.isFinite)};
})()`);
console.log(bounds);
assert(bounds.finite&&bounds.count>100&&bounds.max<.025,'Rounded ramp follows 10 mm radius within 0.025 mm at wall vertices');
if(process.env.CPF_MATERIAL_SCREENSHOT){const shot=await call('Page.captureScreenshot',{format:'png'});require('fs').writeFileSync(process.env.CPF_MATERIAL_SCREENSHOT,Buffer.from(shot.data,'base64'));}
await run('FertigungsstudioI18n.setLanguage("en")');assert(await run('document.getElementById("studioMaterialTool").parentElement.textContent.includes("Tool")'),'English cutter control translated');
assert(errors.length===0,'No uncaught browser errors');await call('Browser.close');})().catch(e=>{console.error(e);process.exit(1)});
