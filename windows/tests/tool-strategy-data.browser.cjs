const fs=require('fs'),path=require('path');
(async()=>{
 const targets=await(await fetch('http://127.0.0.1:'+(process.env.CPF_BROWSER_PORT||9341)+'/json')).json(),ws=new WebSocket(targets.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let n=0;const jobs=new Map(),errors=[];
 const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++n;jobs.set(id,m=>m.error?reject(Error(JSON.stringify(m.error))):resolve(m.result));ws.send(JSON.stringify({id,method,params}));});
 ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){jobs.get(m.id)?.(m);jobs.delete(m.id);}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.text);};
 async function run(expression){const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value;}
 function assert(ok,msg){if(!ok)throw Error(msg);console.log('PASS '+msg);}
 async function wait(expr){for(let i=0;i<60;i++){if(await run(expr))return;await new Promise(r=>setTimeout(r,100));}throw Error('Timeout '+expr);}
 const value=(id,v)=>run(`{const el=document.getElementById(${JSON.stringify(id)});el.value=${JSON.stringify(v)};el.dispatchEvent(new Event('input',{bubbles:true}));}`);
 const extra=(key,v)=>run(`{const el=document.querySelector('[data-tool-value="${key}"]');el.value=${JSON.stringify(v)};el.dispatchEvent(new Event('input',{bubbles:true}));}`);
 const open=async id=>{await run(`FertigungsstudioStudio.render();document.querySelector('[data-edit-op="${id}"]').click()`);await wait(`!!document.querySelector('.cpf-tool-data')`);};
 await call('Runtime.enable');await call('Page.enable');await call('Emulation.setDeviceMetricsOverride',{width:1440,height:1000,deviceScaleFactor:1,mobile:false});
 await call('Page.navigate',{url:require('url').pathToFileURL(path.resolve(__dirname,'../CNC-PathForge-Studio.html')).href});await wait('!!globalThis.FertigungsstudioToolRecommendations');
 await run(`{const p=FertigungsstudioStudio.project();p.tools=[{id:11,name:'Profilfraeser',category:'mill',type:'Schaftfräser',diameter:10,shaftDiameter:10,cutLength:25,totalLength:70,teeth:4,profiles:{1:{vc:100,feed:.05,ap:2,ae:4,coolant:'KSS'},2:{vc:50,feed:.02,ap:1,ae:2,coolant:'MMS'}}},{id:12,name:'Zweiter Fraeser',category:'mill',type:'Schaftfräser',diameter:8,shaftDiameter:8,cutLength:25,totalLength:70,teeth:2,profiles:{1:{vc:80,feed:.04,ap:1,ae:3,coolant:'Trocken'}}},{id:13,name:'Profilbohrer',category:'mill',type:'Bohrer',diameter:6,shaftDiameter:6,cutLength:30,totalLength:70,teeth:2,profiles:{1:{vc:60,feed:.05,ap:1.5,coolant:'KSS'}}}];p.stock.materialId=1;p.operations=[{id:1,kind:'facing',name:'Planen',visible:true},{id:2,kind:'contour',name:'Kontur',visible:true},{id:3,kind:'pocket',name:'Tasche',visible:true},{id:4,kind:'drilling',name:'Bohren',visible:true,drilling:{version:1,holes:[]}}];}`);
 const lib=await run('JSON.stringify(FertigungsstudioStudio.project().tools)');
 for(const [id,feed,ap,ae,save] of [[1,'face-cutfeed','face-stepdown','face-stepover','face-save'],[2,'contour-feed','contour-stepdown',null,'contour-save'],[3,'pocket-feed','pocket-step','pocket-ae','pocket-save'],[4,'drill-feed','drill-step',null,'drill-save']]){
  await open(id);const expected=id===4?318.31:636.62;
  assert(Math.abs(Number(await run(`document.getElementById('${feed}').value`))-expected)<.002,'Strategy '+id+' gets material feed');
  assert(Number(await run(`document.getElementById('${ap}').value`))===(id===4?1.5:2),'Strategy '+id+' gets ap');if(ae)assert(Number(await run(`document.getElementById('${ae}').value`))===4,'Strategy '+id+' gets ae');
  await value(feed,222);await extra('rpm',1234);await value(feed,222);await value(ap,.75);
  if(id===3)await value('pocket-plunge',100);
  await run(`document.getElementById('${save}').click()`);
  assert(await run(`FertigungsstudioStudio.currentOperation().toolSettings?.rpm===1234`),'Strategy '+id+' persists edited spindle speed');
  const key=['','facing','contour','pocket','drilling'][id],feedKey=id===4?'feed':'cuttingFeed';
  assert(Number(await run(`FertigungsstudioStudio.currentOperation().${key}.${feedKey}`))===222,'Strategy '+id+' saves manual feed');
  await run('FertigungsstudioStudio.closeDialog()');await open(id);assert(Number(await run(`document.getElementById('${feed}').value`))===222,'Strategy '+id+' preserves manual feed on reopen');assert(Number(await run(`document.querySelector('[data-tool-value="rpm"]').value`))===1234,'Strategy '+id+' restores edited rpm');
  await run(`document.querySelector('[data-reload-tool-values]').click()`);assert(Math.abs(Number(await run(`document.getElementById('${feed}').value`))-expected)<.002,'Strategy '+id+' reloads tool profile');await run('FertigungsstudioStudio.closeDialog()');
 }
 assert(lib===await run('JSON.stringify(FertigungsstudioStudio.project().tools)'),'Operation overrides do not change library');
 await open(1);await run(`{const el=document.getElementById('face-tool');el.value='12';el.dispatchEvent(new Event('change',{bubbles:true}));}`);
 assert(Number(await run(`document.getElementById('face-stepover').value`))===3,'Switch tool reloads correct ae');assert(Math.abs(Number(await run(`document.getElementById('face-cutfeed').value`))-254.648)<.002,'Switch tool recalculates feed');
 await run('FertigungsstudioStudio.closeDialog();FertigungsstudioStudio.project().stock.materialId=2');await open(1);assert(Math.abs(Number(await run(`document.getElementById('face-cutfeed').value`))-127.324)<.002,'Changed material uses matching profile');
 await extra('vc',80);assert(Math.abs(Number(await run(`document.querySelector('[data-tool-value="rpm"]').value`))-2546.479)<.002,'Editable Vc recalculates rpm');
 await run('FertigungsstudioStudio.closeDialog();FertigungsstudioStudio.project().stock.materialId=3');await open(1);assert(await run(`document.querySelector('[data-tool-profile-note]').textContent.includes('Kein Materialprofil')`),'Missing material profile is explicit');
 assert(errors.length===0,'No uncaught JavaScript errors');const shot=await call('Page.captureScreenshot',{format:'png'});fs.writeFileSync(path.join(require('os').tmpdir(),'CNC-PathForge-Werkzeugdaten-Vorschau.png'),Buffer.from(shot.data,'base64'));await call('Browser.close');
})().catch(e=>{console.error(e);process.exit(1)});