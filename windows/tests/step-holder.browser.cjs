const fs=require('fs'),p=require('path');setTimeout(()=>{console.error('Standard strategy browser timeout');process.exit(1)},120000).unref();
(async()=>{const targets=await(await fetch('http://127.0.0.1:'+(process.env.CPF_BROWSER_PORT||9400)+'/json')).json(),ws=new WebSocket(targets.find(x=>x.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let n=0;const jobs=new Map(),errors=[];const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++n;jobs.set(id,m=>m.error?reject(Error(JSON.stringify(m.error))):resolve(m.result));ws.send(JSON.stringify({id,method,params}));});ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){jobs.get(m.id)?.(m);jobs.delete(m.id);}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);};async function run(expression){const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value;}function assert(ok,msg){if(!ok)throw Error(msg);console.log('PASS '+msg);}async function wait(expr){for(let i=0;i<600;i++){if(await run(expr))return;await new Promise(r=>setTimeout(r,50));}throw Error('Timeout '+expr+' / '+await run('document.getElementById("studioInfo")?.textContent'));}
await call('Runtime.enable');await call('Page.enable');await call('Emulation.setDeviceMetricsOverride',{width:1600,height:1000,deviceScaleFactor:1,mobile:false});await call('Page.navigate',{url:process.env.CPF_CAM_URL||'http://127.0.0.1:47645/'});await wait('!document.documentElement.classList.contains("cpf-booting")&&!!window.FertigungsstudioStandardFinishing&&document.getElementById("camRuntimeStatus")?.dataset.live==="true"');
const bytes=fs.readFileSync(process.env.CPF_HOLDER_STEP);

async function seed(encoded){
 const bytes=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0));
 const {preview}=await FertigungsstudioSTEP.convertDetailed(bytes);
 const item={id:577,name:'Fixture',fileName:'Test.step',diameter:80,length:80,hasGeometry:true,libraryId:1};
 localStorage.setItem('cpf-holder-library-v1',JSON.stringify([item]));
 await new Promise((resolve,reject)=>{
  const db=indexedDB.open('cpf-holder-geometry-v1',1);
  db.onupgradeneeded=()=>db.result.createObjectStore('geometry');
  db.onsuccess=()=>{const tx=db.result.transaction('geometry','readwrite');tx.objectStore('geometry').put({preview,bytes,fileName:item.fileName},item.id);tx.oncomplete=()=>{db.result.close();resolve(true)};tx.onerror=reject;};
 });
 return true;
}
await run('('+seed+')("'+bytes.toString("base64")+'")');
await call('Page.reload');await new Promise(r=>setTimeout(r,1200));
await wait('window.FertigungsstudioStudio?.holderById(577)?.stepProfile?.segments.length>1');
const probe=await run('(()=>{const api=FertigungsstudioStudio,t={id:991,holderId:577,type:"Schaftfräser",category:"mill",stickout:30,shaftDiameter:6,cutLength:20,totalLength:60,diameter:6,teeth:2};api.project().tools.push(t);const h=api.holderForTool(t.id),g=CPFAssemblyGeometry;return [h.stepProfile,g.previewMilling(t,h,{},{}).parts.filter(p=>p.kind==="holder"),g.milling(t,h).parts.filter(p=>p.kind==="holder"),CPFToolBodyPreview.svg(t,h).split("data-body-holder").length-1]})()');
console.log(probe[0].axis,probe[0].length,probe[1].length,probe[3]);
assert(probe[1].length===probe[3]&&probe[1].length>1&&probe[2].length===1,'Library and simulation show the same steps, check envelope stays separate');
if(process.env.CPF_ER20_FIXTURE)assert(probe[0].axis==='Y'&&Math.abs(probe[0].length-69.3944)<.001&&Math.abs(probe[1][0].r0-11.1877)<.001&&Math.abs(probe[1].at(-1).r1-40)<.001,'ER20 axis, holder length and orientation');
assert(errors.length===0,'No uncaught browser errors');await call('Browser.close');})().catch(e=>{console.error(e);process.exit(1)});
