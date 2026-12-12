const fs=require('fs'),p=require('path');setTimeout(()=>{console.error('Standard strategy browser timeout');process.exit(1)},120000).unref();
(async()=>{const targets=await(await fetch('http://127.0.0.1:'+(process.env.CPF_BROWSER_PORT||9400)+'/json')).json(),ws=new WebSocket(targets.find(x=>x.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let n=0;const jobs=new Map(),errors=[];const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++n;jobs.set(id,m=>m.error?reject(Error(JSON.stringify(m.error))):resolve(m.result));ws.send(JSON.stringify({id,method,params}));});ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){jobs.get(m.id)?.(m);jobs.delete(m.id);}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);};async function run(expression){const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value;}function assert(ok,msg){if(!ok)throw Error(msg);console.log('PASS '+msg);}async function wait(expr){for(let i=0;i<600;i++){if(await run(expr))return;await new Promise(r=>setTimeout(r,50));}throw Error('Timeout '+expr+' / '+await run('document.getElementById("studioInfo")?.textContent'));}

await call('Runtime.enable');await call('Page.enable');await call('Emulation.setDeviceMetricsOverride',{width:1600,height:1000,deviceScaleFactor:1,mobile:false});if(process.env.CPF_TEST_NO_WEBGL)await call('Page.addScriptToEvaluateOnNewDocument',{source:'const originalContext=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){if(type.startsWith("webgl"))return null;return originalContext.call(this,type,...args);};'});await call('Page.navigate',{url:process.env.CPF_CAM_URL});await wait('document.documentElement&&!document.documentElement.classList.contains("cpf-booting")&&!!window.CPFTurningSimulation&&!!window.CPFStrategyLabUI');
await run('FertigungsstudioI18n.setLanguage("de");FertigungsstudioStudio.project().operations=[];FertigungsstudioStudio.addLocalStrategyTools()');
await run('(()=>{const tri=[[[0,0,0],[8,0,0],[0,8,0]],[[0,0,0],[0,0,8],[8,0,0]],[[0,0,0],[0,8,0],[0,0,8]],[[8,0,0],[0,0,8],[0,8,0]]],nl=String.fromCharCode(10),text=["solid original",...tri.map(t=>["facet normal 0 0 0","outer loop",...t.map(v=>"vertex "+v.join(" ")),"endloop","endfacet"].join(nl)),"endsolid"].join(nl),picker=FertigungsstudioSTLPicker,p=FertigungsstudioStudio.project();picker.load(new TextEncoder().encode(text).buffer,true);p.partPlacement={x:0,y:0,z:0};p.stlInfo={name:"original.stl",format:"stl",size:picker.modelSize()};picker.invalidatePlacement();})()');await wait('document.getElementById("studioSolidMesh")&&getComputedStyle(document.getElementById("studioSolidMesh")).display!=="none"');
await run('('+function(){
 window.st=FertigungsstudioStudio;
 Object.assign(st.project().stock,{x:40,y:40,z:61});
 const picker=FertigungsstudioSTLPicker;
 const rings=[60,45,20].map(z=>({points:Array.from({length:73},(_,i)=>[20+12*Math.cos(i*Math.PI/36),20+12*Math.sin(i*Math.PI/36),z])}));
 picker.materialEdges=()=>rings;
 picker.invalidatePlacement();
 return true;
 }+')()');
for(const id of ['turn-groove','turn-part']){
 await run('CPFStrategyLabUI.create("'+id+'");window.el=k=>document.getElementById("lab-"+k);el("stockDiameter").value=40;el("length").value=61;document.querySelector("[data-lab-tab=geometry]").click();el("stech-start").click();true');
 await wait('!!el("stech-overlay")');
 await new Promise(resolve=>setTimeout(resolve,300));
 assert(await run('(()=>{const a=el("stech-overlay").getBoundingClientRect(),b=document.getElementById("scene").getBoundingClientRect();return ["left","top","width","height"].every(k=>Math.abs(a[k]-b[k])<.1)})()'),'guide matches the model viewport');
 const pts=await run('('+function(){
 const dims=['x','y','z'].map(k=>st.project().stock[k]),r=document.getElementById('scene').getBoundingClientRect();
 const items=[];
 for(const w of FertigungsstudioSTLPicker.materialEdges())for(let i=1;i<w.points.length;i++){
 const a=w.points[i-1],b=w.points[i];if(Math.abs(a[2]-b[2])>.00001)continue;
 const q=FertigungsstudioNavigation.project(a.map((x,j)=>(x-dims[j]/2)*100/Math.max(...dims)));
 if(q.x>50&&q.x<r.width-50&&q.y>80&&q.y<r.height-60&&!items.some(v=>Math.abs(v.z-a[2]+61)<.001))items.push({x:q.x+r.left,y:q.y+r.top,z:a[2]-61});
 }
 return items.sort((a,b)=>b.z-a.z);
 }+')()');
 await call('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape',windowsVirtualKeyCode:27});
await call('Input.dispatchKeyEvent',{type:'keyUp',key:'Escape',code:'Escape',windowsVirtualKeyCode:27});
assert(await run('el("stech-start")?.getAttribute("aria-pressed")==="false"&&!!el("form")'),'Escape cancels picking only');
await run('el("stech-start").click()');
 for(const [i,pt] of (id==='turn-part'?[pts[1],pts[0]]:[pts[0],pts[1]]).entries()){
 if(i)await run('el("stech-end").click()');
 for(const type of ['mouseMoved','mousePressed','mouseReleased'])await call('Input.dispatchMouseEvent',{type,x:pt.x,y:pt.y,button:'left',buttons:type==='mousePressed'?1:0,clickCount:1});
 console.log(await run('el("stech-info")?.textContent'));
 assert(await run('Math.abs(+el("grooveZ").value-'+(i?'(+el("grooveWidth").value)':'0')+'-('+(i?pts[1].z:pt.z)+'))<.001'),id+' position '+i);
 }
 if(id==='turn-groove'){
 await run('el("stech-floor").click()');
 for(const type of ['mouseMoved','mousePressed','mouseReleased'])await call('Input.dispatchMouseEvent',{type,x:pts[0].x,y:pts[0].y,button:'left',buttons:type==='mousePressed'?1:0,clickCount:1});

 assert(await run('el("stech-floor").getAttribute("aria-pressed")==="false"&&+el("radialDepth").value===8'),'groove floor');
 }
 await run('el("run").click()');
 await wait('CPFTurningSimulation.active()||FertigungsstudioNotices.isOpen()');
 assert(await run('!!CPFTurningSimulation.active()'),id+' '+await run('document.getElementById("studioInfo").textContent'));
 await run('document.getElementById("studioReturnEdit").click()');
}
assert(!errors.length,JSON.stringify(errors));await call('Browser.close');
})().catch(e=>{console.error(e);process.exit(1)});
