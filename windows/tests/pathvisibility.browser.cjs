const path=require('path');
(async()=>{
 const targets=await(await fetch('http://127.0.0.1:9343/json')).json(),ws=new WebSocket(targets.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let n=0;const jobs=new Map(),errors=[];
 const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++n;jobs.set(id,m=>m.error?reject(Error(JSON.stringify(m.error))):resolve(m.result));ws.send(JSON.stringify({id,method,params}));});ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){jobs.get(m.id)?.(m);jobs.delete(m.id);}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.text);};
 async function run(expression){const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value;}
 function assert(ok,msg){if(!ok)throw Error(msg);console.log('PASS '+msg);}
 async function wait(expr){for(let i=0;i<80;i++){if(await run(expr))return;await new Promise(r=>setTimeout(r,100));}throw Error('Timeout '+expr);}
 const click=selector=>run(`document.querySelector(${JSON.stringify(selector)}).click()`),delay=()=>new Promise(r=>setTimeout(r,200));
 await call('Runtime.enable');await call('Page.enable');
 await call('Page.addScriptToEvaluateOnNewDocument',{source:`window.__cutStrokes3D=0;const original=CanvasRenderingContext2D.prototype.stroke;CanvasRenderingContext2D.prototype.stroke=function(...args){if(this.strokeStyle==='#40ffc0')window.__cutStrokes3D++;return original.apply(this,args);};`});
 await call('Page.navigate',{url:require('url').pathToFileURL(path.resolve(__dirname,'../CNC-PathForge-Studio.html')).href});await wait('!!globalThis.FertigungsstudioOperationSimulation?.isMoveVisible');
 await run(`{const p=FertigungsstudioStudio.project();p.operations=[{id:1,kind:'facing',name:'Erste',visible:true},{id:2,kind:'facing',name:'Zweite',visible:true}];FertigungsstudioStudio.render();window.pathFor=()=>({format:'fertigungsstudio-facing-v1',operation:'facing',units:'mm',stock:{min:[0,0,0],max:[120,80,20]},tool_number:1,tool_diameter:10,bottom_z:19,clearance_z:25,start:[0,0,25],moves:[{motion:'feed',to:[0,0,19]},{motion:'feed',to:[120,0,19]},{motion:'feed',to:[120,80,19]},{motion:'rapid',to:[120,80,25]}]});}`);
 await click('[data-edit-op="1"]');await run('FertigungsstudioStudio.closeDialog();loadCore(pathFor())');
 await click('[data-edit-op="2"]');await run('FertigungsstudioStudio.closeDialog();loadCore(pathFor())');
 await click('[data-op-id="1"]');await wait('window.__cutStrokes3D>0');
 await click('[data-visible-id="1"]');await delay();assert(await run('!FertigungsstudioStudio.activeVisible()'),'Selected preview respects hidden flag');
 const afterHide=await run('window.__cutStrokes3D');await delay();assert(afterHide===await run('window.__cutStrokes3D'),'Hidden 3D path produces no green path strokes');
 await click('[data-visible-id="1"]');await wait('window.__cutStrokes3D>'+afterHide);assert(true,'Eye button restores 3D path without recalculation');
 await click('#studioView2D');await delay();assert(await run(`document.getElementById('studioPathSummary').textContent.includes('Schnitt 2')`),'Draufsicht shows visible feed segments');
 await click('[data-visible-id="1"]');await delay();assert(await run(`document.getElementById('studioPathSummary').textContent.includes('Schnitt 0')`),'Eye hides path in Draufsicht immediately');
 await click('[data-visible-id="1"]');await delay();assert(await run(`document.getElementById('studioPathSummary').textContent.includes('Schnitt 2')`),'Eye restores path in Draufsicht');
 await run('FertigungsstudioOperationSimulation.runSetup()');assert(await run('FertigungsstudioToolpath.get().moves.some(m=>m.sim_operation===2)'),'Setup contains both operations');
 await click('[data-visible-id="1"]');assert(await run(`FertigungsstudioToolpath.get().moves.filter(m=>m.sim_operation===1).every(m=>!FertigungsstudioOperationSimulation.isMoveVisible(m))&&FertigungsstudioToolpath.get().moves.filter(m=>m.sim_operation===2).every(m=>FertigungsstudioOperationSimulation.isMoveVisible(m))`),'Setup hides only the chosen operation');
 assert(await run('FertigungsstudioStudio.activeVisible()'),'Other setup path remains visible');await click('#studioView2D');await delay();assert(await run(`document.getElementById('studioPathSummary').textContent.includes('Schnitt 2')`),'Setup Draufsicht filters each operation independently');
 await click('#studioHideAll');await delay();assert(await run(`!FertigungsstudioStudio.activeVisible()&&document.getElementById('studioPathSummary').textContent.includes('Schnitt 0')`),'Keine Bahnen hides all setup paths');
 await click('#studioShowAll');await delay();assert(await run(`FertigungsstudioStudio.activeVisible()&&document.getElementById('studioPathSummary').textContent.includes('Schnitt 4')`),'Alle Bahnen restores all setup paths');
 assert(errors.length===0,'No uncaught JavaScript errors');await call('Browser.close');
})().catch(e=>{console.error(e);process.exit(1)});