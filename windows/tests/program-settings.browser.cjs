const fs=require('fs'),path=require('path');
(async()=>{
 const targets=await(await fetch('http://127.0.0.1:9340/json')).json();const ws=new WebSocket(targets.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;const jobs=new Map(),errors=[];
 function call(method,params={}){return new Promise((resolve,reject)=>{const n=++id;jobs.set(n,m=>m.error?reject(Error(JSON.stringify(m.error))):resolve(m.result));ws.send(JSON.stringify({id:n,method,params}));});}
 ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){jobs.get(m.id)?.(m);jobs.delete(m.id);}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.text);};
 async function run(expression){const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value;}
 function assert(ok,msg){if(!ok)throw Error(msg);console.log('PASS '+msg);}
 async function wait(expr){for(let i=0;i<60;i++){if(await run(expr))return;await new Promise(r=>setTimeout(r,100));}throw Error('Timeout '+expr);}
 const open=()=>run(`document.querySelector('[data-studio-menu="Einstellungen"]').click()`),click=a=>run(`document.querySelector('[data-cpf-setting="${a}"]').click()`),set=(id,v)=>run(`document.getElementById(${JSON.stringify(id)}).value=${JSON.stringify(v)}`);
 await call('Runtime.enable');await call('Page.enable');await call('Emulation.setDeviceMetricsOverride',{width:1440,height:1000,deviceScaleFactor:1,mobile:false});
 const file=path.resolve(__dirname,'../CNC-PathForge-Studio.html');await call('Page.navigate',{url:require('url').pathToFileURL(file).href});await wait(`!!document.querySelector('[data-studio-menu="Einstellungen"]')`);
 const before=await run(`JSON.stringify({tools:FertigungsstudioStudio.project().tools,operations:FertigungsstudioStudio.project().operations,stock:FertigungsstudioStudio.project().stock})`);
 await open();assert(await run(`document.getElementById('cpfSettingsDialog').open`),'Settings tile opens dialog');
 await set('cpf-pref-theme','dark');await set('cpf-pref-scale',110);await set('cpf-pref-density','compact');await set('cpf-pref-tree',300);await set('cpf-pref-accent','purple');await click('save');
 assert(await run(`document.documentElement.dataset.fsTheme==='dark'&&document.body.dataset.cpfDensity==='compact'&&document.body.style.getPropertyValue('--cpf-tree-width')==='300px'&&document.body.style.getPropertyValue('--cpf-interface-scale')==='1.1'&&document.body.style.getPropertyValue('--studio-accent')==='#865dcc'`),'All appearance options applied');
 const stored=await run(`localStorage.getItem('cpf-program-settings-v1')`);
 assert(before===await run(`JSON.stringify({tools:FertigungsstudioStudio.project().tools,operations:FertigungsstudioStudio.project().operations,stock:FertigungsstudioStudio.project().stock})`),'Machining data unchanged');
 await open();await set('cpf-pref-theme','light');await click('cancel');assert(stored===await run(`localStorage.getItem('cpf-program-settings-v1')`),'Cancel discards changes');
 await call('Page.reload');await wait(`!!document.querySelector('[data-studio-menu="Einstellungen"]')`);await open();assert(await run(`document.getElementById('cpf-pref-theme').value==='dark'&&document.getElementById('cpf-pref-tree').value==='300'&&document.getElementById('cpf-pref-scale').value==='110'`),'Settings persist across restart');
 await click('reset');await click('cancel');assert(stored===await run(`localStorage.getItem('cpf-program-settings-v1')`),'Reset requires saving');
 await open();await click('reset');await click('save');assert(await run(`document.documentElement.dataset.fsTheme==='light'&&document.body.dataset.cpfDensity==='normal'&&document.body.style.getPropertyValue('--studio-accent')===''`),'Defaults restored');
 await open();await set('cpf-pref-theme','system');await click('save');await call('Emulation.setEmulatedMedia',{features:[{name:'prefers-color-scheme',value:'dark'}]});await wait(`document.documentElement.dataset.fsTheme==='dark'`);assert(true,'System design follows Windows/browser preference');
 await run(`document.querySelector('[data-theme="light"]').click()`);assert(await run(`JSON.parse(localStorage.getItem('cpf-program-settings-v1')).theme==='light'`),'Existing quick theme selection stays synchronized');
 await open();const shot=await call('Page.captureScreenshot',{format:'png'});fs.writeFileSync(path.join(require('os').tmpdir(),'CNC-PathForge-Einstellungen-Vorschau.png'),Buffer.from(shot.data,'base64'));
 assert(errors.length===0,'No uncaught JavaScript errors');await call('Browser.close');
})().catch(e=>{console.error(e);process.exit(1)});