const path=require('path');setTimeout(()=>{console.error('Chamfer rim test timeout');process.exit(1)},60000).unref();
(async()=>{const targets=await(await fetch('http://127.0.0.1:'+(process.env.CPF_BROWSER_PORT||'9352')+'/json')).json(),ws=new WebSocket(targets.find(x=>x.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let n=0;const jobs=new Map(),errors=[];const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++n;jobs.set(id,m=>m.error?reject(Error(JSON.stringify(m.error))):resolve(m.result));ws.send(JSON.stringify({id,method,params}));});ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){jobs.get(m.id)?.(m);jobs.delete(m.id);}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);};async function run(expression){const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value;}function assert(ok,msg){if(!ok)throw Error(msg);console.log('PASS '+msg);}async function wait(expr){for(let i=0;i<100;i++){if(await run(expr))return;await new Promise(r=>setTimeout(r,100));}throw Error('Timeout '+expr);}await call('Runtime.enable');await call('Page.enable');await call('Emulation.setDeviceMetricsOverride',{width:1600,height:1000,deviceScaleFactor:1,mobile:false});await call('Page.navigate',{url:process.env.CPF_LIVE_TEST_URL||require('url').pathToFileURL(path.resolve(__dirname,'../CNC-PathForge-Studio.html')).href});await wait('document.readyState==="complete"&&!!FertigungsstudioPlayback.advance');

await wait('!document.documentElement.classList.contains("cpf-booting")');

await wait('!document.documentElement.classList.contains("cpf-booting")');
await run(String.raw`{
 const faces=[],wires=[],ring=(z,d)=>[[d,d,z],[40-d,d,z],[40-d,20-d,z],[d,20-d,z]];
 const top=ring(8,.1),rim=ring(7.9,0),bottom=ring(0,0);
 function add(points,z=null){
  const id='F'+(faces.length+1),wid=id+'-W1',segments=points.map((_,i)=>({id:'E'+(faces.length*4+i+1),kind:'line'}));
  faces.push({id,surface:'plane',z,normal:z===null?null:[0,0,z?1:-1],triangles:[[points[0],points[1],points[2]],[points[0],points[2],points[3]]],wireIds:[wid]});
  wires.push({id:wid,faceId:id,points,segments,edgeIds:segments.map(s=>s.id),z,horizontal:z!==null});
 }
 add(top,8);add(bottom,0);
 for(let i=0;i<4;i++){const j=(i+1)%4;add([top[i],top[j],rim[j],rim[i]]);add([rim[i],rim[j],bottom[j],bottom[i]]);}
 const text='solid box\n'+faces.flatMap(f=>f.triangles).map(t=>'facet normal 0 0 0\nouter loop\n'+t.map(v=>'vertex '+v.join(' ')).join('\n')+'\nendloop\nendfacet').join('\n')+'\nendsolid';
 const preview=new TextEncoder().encode(text),pick=FertigungsstudioSTLPicker,p=FertigungsstudioStudio.project();
 pick.load(preview.buffer,true);p.stock={...p.stock,x:50,y:30,z:14};p.partPlacement={x:5,y:5,z:1};p.stlInfo={name:'chamfer.step',format:'step',size:[40,20,8]};
 FertigungsstudioSTEP.remember(new Uint8Array([1]),preview,{format:'fertigungsstudio-step-topology-v1',source:'occt-brep',meshMin:[0,0,0],faces,wires});
 pick.invalidatePlacement();FertigungsstudioStudio.render();pick.begin(detail=>window.__rim=detail);
}`);
assert(await run('FertigungsstudioSTLPicker.loops().some(l=>l.id.startsWith("step-level-")&&l.z===8.9&&l.side==="outside")'),'Lower chamfer loop reconstructed from sloped and vertical STEP faces');
assert(await run('CPFContourChain.edges(FertigungsstudioSTLPicker.contourEdgeSource()).filter(e=>e.z===8.9).length===4'),'Four individual lower edges without synthetic diagonals');
const pos=await run('(()=>{const r=document.getElementById("scene").getBoundingClientRect(),q=FertigungsstudioNavigation.project([0,-20,3.8]);return {x:r.left+q.x,y:r.top+q.y}})()');
await call('Input.dispatchMouseEvent',{type:'mouseMoved',...pos});
const hint=()=>run('document.getElementById("studioModelPickHint").textContent');
const before=await hint();
await call('Input.dispatchKeyEvent',{type:'keyDown',key:'Tab',code:'Tab',windowsVirtualKeyCode:9});
const after=await hint();
assert(before!==after,'Tab cycles between close edges');
if(!after.includes('8.9'))await call('Input.dispatchKeyEvent',{type:'keyDown',key:'Tab',code:'Tab',windowsVirtualKeyCode:9});
await call('Input.dispatchMouseEvent',{type:'mousePressed',button:'left',buttons:1,clickCount:1,...pos});
await call('Input.dispatchMouseEvent',{type:'mouseReleased',button:'left',buttons:0,clickCount:1,...pos});
assert(await run('window.__rim?.z===8.9&&FertigungsstudioSTLPicker.resolveLoop(__rim)?.z===8.9'),'Clicked and restored the selected lower contour with placement offset');
assert(errors.length===0,'No uncaught errors');await call('Browser.close');})().catch(e=>{console.error(e);process.exit(1)});
