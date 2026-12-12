/* Laser vector import and persistent main-viewport drawing display. */
(function(root){'use strict';const studio=root.FertigungsstudioStudio,$=id=>document.getElementById(id);if(!studio)return;const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),tr=s=>root.FertigungsstudioI18n?.translate(s)||s;let run=0,controller=null,active=false;
const style=document.createElement('style');style.textContent='#laser-import-form label{display:block;margin:10px 0}#laser-import-form input:not([type=checkbox]),#laser-import-form select{box-sizing:border-box;width:100%;padding:7px;margin-top:4px;background:var(--studio-panel);color:var(--studio-ink);border:1px solid var(--studio-line);border-radius:5px}#laser-layer-list>div{border-top:1px solid var(--studio-line);padding:7px 0}#laser-layer-list label{overflow-wrap:anywhere}#laser-layer-list small{display:block;color:var(--studio-muted)}body.cpf-laser-view .viewtitle,body.cpf-laser-view .legend{visibility:hidden}body.cpf-laser-view .viewbuttons{z-index:6}#laser-drawing-canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1}';document.head.appendChild(style);
const view=$('scene').closest('.view'),canvas=document.createElement('canvas');canvas.id='laser-drawing-canvas';canvas.hidden=true;view.appendChild(canvas);let previous=null,last='';
const laser=root.CPFLaserDrawing,lang=(de,en)=>root.FertigungsstudioI18n?.getLanguage?.()==='en'?en:de;
const title=k=>({cut:lang('Konturschnitt','Contour cutting'),engrave:lang('Gravieren','Engraving'),mark:lang('Markieren','Marking')})[k];
const icon=k=>root.CPFStrategyIcons?.svg('laser-'+k,'tree')||'';
let draft=null,sim=null,projected=null,treeKey='',selected=-1;
const panel=document.createElement('div'),bar=document.createElement('div'),trace=document.createElement('canvas');
panel.id='laser-jobs';$('studioOperations').after(panel);
bar.id='laser-transport';bar.hidden=true;view.appendChild(bar);
style.textContent+='#laser-transport:not([hidden]){display:flex;flex-wrap:wrap;align-items:center;gap:6px;position:absolute;bottom:32px;left:2%;right:2%;padding:8px;z-index:8;background:var(--studio-panel);color:var(--studio-ink);border:1px solid var(--studio-line);border-radius:8px;font-size:12px}#laser-transport input{flex:1;min-width:80px}#laser-jobs .studio-tree-row{display:flex;align-items:center}#laser-jobs .studio-op{flex:1;display:flex;align-items:center;gap:4px}#laser-form label{display:block;margin:10px 0}#laser-form input:not([type=checkbox]),#laser-form select{display:block;width:100%;padding:8px;box-sizing:border-box;background:var(--studio-panel);color:var(--studio-ink);border:1px solid var(--studio-line);border-radius:6px}#laser-form [hidden]{display:none}#laser-form small{display:block;color:var(--studio-muted);margin:8px 0}#laser-form svg{width:32px;height:26px}#laser-form button{margin:2px}#laser-form button[aria-selected=true]{border-color:var(--studio-accent);color:var(--studio-accent)}';
function alertLaser(e){const msg=e.message||String(e);studio.status(msg);root.FertigungsstudioNotices?.show(msg,$('laser-form')||panel);}
function reset(){draft=null;sim=null;bar.hidden=true;last='';}
function tree(d){
 const jobs=d?.jobs||[],key=[!!d,jobs.length,selected,document.documentElement.lang].join('|');
 if(treeKey===key)return;
 treeKey=key;panel.hidden=!d;
 panel.innerHTML=jobs.map((j,i)=>'<div class="studio-tree-row '+(selected===i?'current':'')+'"><button class="studio-op" data-job="edit">'+icon(j.kind)+(i+1)+' · '+title(j.kind)+'</button><span class="studio-op-controls">'+[['run','▶'],['up','↑'],['down','↓'],['delete','×']].map(([a,b])=>'<button data-job="'+a+'" title="'+({run:'Sim',up:lang('Hoch','Up'),down:lang('Runter','Down'),delete:lang('Löschen','Delete')})[a]+'">'+b+'</button>').join('')+'</span></div>').join('');
 for(const [i,row] of [...panel.children].entries())row.onclick=e=>{
  const action=e.target.closest('button')?.dataset.job;if(!action)return;
  if(action==='edit')return edit(jobs[i].kind,i);
  if(action==='run')return play(i);
  if(action==='delete'&&!confirm(lang('Bearbeitung löschen?','Delete operation?')))return;
  const to=i+(action==='up'?-1:1);
  if(action!=='delete'&&!jobs[to])return;
  studio.closeDialog();reset();
  if(action==='delete')jobs.splice(i,1);else [jobs[i],jobs[to]]=[jobs[to],jobs[i]];
  selected=-1;treeKey='';studio.touch();tree(d);
 };
}
function edit(kind,index=-1){
 const d=studio.project().laserDrawing;
 if(!d){open();notice(lang('Zuerst eine DXF-Zeichnung laden.','Load a DXF drawing first.'));return;}
 reset();studio.leaveSimulation?.();
 const jobs=d.jobs||[],j=jobs[index]||{kind,width:.2,power:kind==='cut'?80:kind==='engrave'?35:15,speed:kind==='cut'?800:2000,passes:1,spacing:.2,angle:0,fill:false};
 const valid=d.layers.filter(l=>l.visible&&l.role!=='reference'),allowed=new Set(valid.map(l=>l.name));
 const paths=d.paths.filter(p=>allowed.has(p.layer)),ids=new Set(j.ids||paths.filter(p=>valid.find(l=>l.name===p.layer).role===kind&&(kind!=='cut'||p.closed)).map(p=>p.id));
 const field=(k,name)=>'<label>'+name+'<input id="beam-'+k+'" type="number" step="any" value="'+(k==='repeats'?j.passes:j[k])+'"></label>';
 const btn=(k,label)=>'<button type="button" id="beam-'+k+'">'+label+'</button>';
 selected=index;draft={d,ids,paths};
 studio.showDialog('Strategie · '+title(kind),'<div id="laser-form"><nav id="lab-tabs">'+['geometry','beam','passes'].map((k,i)=>btn(k,[lang('Geometrie','Geometry'),lang('Laserstrahl','Laser beam'),lang('Bahnen','Paths')][i])).join('')+'</nav><section><small>'+lang('Konturen direkt anklicken. Türkis zeigt die Auswahl.','Click paths directly. Selected paths are turquoise.')+'</small><select id="beam-layer"><option value="">'+lang('Alle sichtbaren Ebenen','All visible layers')+'</option>'+valid.map((l,i)=>'<option value="'+i+'">'+esc(l.name)+'</option>').join('')+'</select>'+btn('all',lang('Hinzufügen','Add'))+btn('none',lang('Abwählen','Deselect'))+'<small id="beam-count"></small></section><section><label>'+lang('Strahlprofil','Beam profile')+'<select id="beam-preset"><option value="">'+lang('Eigene Breite','Custom width')+'</option>'+laser.profiles.map(p=>'<option value="'+p.width+'">'+lang(p.de,p.en)+' · '+p.width+' mm</option>').join('')+'</select></label>'+field('width',lang('Strahlbreite (mm)','Beam width (mm)'))+field('power',lang('Leistung (%)','Power (%)'))+field('speed',lang('Geschwindigkeit (mm/min)','Speed (mm/min)'))+'</section><section>'+field('repeats',lang('Durchgänge','Passes'))+(kind==='engrave'?'<label><input id="beam-fill" type="checkbox" '+(j.fill?'checked':'')+'> '+lang('Fläche schraffieren','Hatch fill')+'</label><div id="beam-hatch">'+field('spacing',lang('Zeilenabstand (mm)','Line spacing (mm)'))+field('angle',lang('Winkel (°)','Angle (°)'))+'</div>':'')+'<small>'+({cut:lang('Geschlossene Konturen von klein nach groß. Schnitt auf der Linie.','Closed contours, smallest first. Centerline cut.'),engrave:lang('Linien oder geschlossene Flächen mit Inseln.','Lines or closed areas with islands.'),mark:lang('Offene und geschlossene Linien.','Open and closed lines.')})[kind]+'</small></section><small>'+lang('Optische Simulation · keine Maschinenwerte','Visual simulation · no machine settings')+'</small><div class="studio-modal-actions">'+btn('accept',lang('Übernehmen & berechnen','Apply & calculate'))+btn('cancel',lang('Abbrechen','Cancel'))+'</div></div>');
 const el=k=>$('beam-'+k),tabs=['geometry','beam','passes'];
 function tab(i){[...$('laser-form').querySelectorAll('section')].forEach((s,n)=>{s.hidden=n!==i;el(tabs[n]).setAttribute('aria-selected',String(n===i));});}
 tabs.forEach((k,i)=>el(k).onclick=()=>tab(i));tab(0);
 draft.refresh=()=>{el('count').textContent=ids.size+' '+lang('Konturen gewählt','paths selected');last='';};draft.refresh();
 for(const k of ['all','none'])el(k).onclick=()=>{
  const l=el('layer').value;
  if(l===''&&k==='none')ids.clear();
  else for(const p of paths)if(l===''||p.layer===valid[+l].name){
   if(k==='none')ids.delete(p.id);else if(kind!=='cut'||p.closed)ids.add(p.id);
  }
  draft.refresh();
 };
 el('preset').value=laser.profiles.some(p=>p.width===j.width)?String(j.width):'';el('preset').onchange=()=>{if(el('preset').value)el('width').value=el('preset').value;};
 el('width').oninput=()=>el('preset').value='';
 if(el('fill')){el('fill').onchange=()=>el('hatch').hidden=!el('fill').checked;el('fill').onchange();}
 el('cancel').onclick=()=>{reset();studio.closeDialog();};
 el('accept').onclick=()=>{
  if(d!==studio.project().laserDrawing)return;
  const job={kind,ids:[...ids],fill:!!el('fill')?.checked};
  for(const key of ['speed','width','power','passes','angle','spacing']){
   const input=el(key==='passes'?'repeats':key);
   job[key]=input&&(job.fill||!['angle','spacing'].includes(key))?input.valueAsNumber:j[key];
  }
  try{
   if(index<0&&jobs.length>=100)throw Error(lang('Maximal 100 Bearbeitungen.','Maximum 100 operations.'));
   laser.plan(d,job);
   selected=index<0?jobs.length:index;jobs[selected]=job;d.jobs=jobs;
   studio.touch();studio.closeDialog();treeKey='';play(selected,false);
  }catch(e){
   const f=e.field==='passes'?'repeats':e.field;
   tab(!f?0:['speed','width','power'].includes(f)?1:2);
   alertLaser(e);if(f){el(f).focus();el(f).select();}
  }
 };
}
function play(i=-1,playing=true){
 const d=studio.project().laserDrawing,jobs=d?.jobs;
 try{
  if(!jobs?.length)throw Error(lang('Zuerst eine Laserbearbeitung übernehmen.','Apply a laser operation first.'));
  const p=laser.combine(d,i<0?jobs:[jobs[i]]);
  studio.closeDialog();reset();selected=i;
  sim={...p,d,material:false,edges:true,at:playing?0:p.time,playing,stamp:performance.now(),done:0};
  bar.innerHTML='<button id="beam-start">▶</button><button id="beam-pause">Ⅱ</button><button id="beam-stop">■</button><button id="beam-step">▷|</button><input id="beam-seek" aria-label="Simulation" type="range" min="0" max="10000" value="0"><select id="beam-rate">'+[1,2,5,10,20,50].map(n=>'<option>'+n+'×</option>').join('')+'</select><button id="beam-material">'+lang('Material','Material')+'</button><label><input id="beam-edges" type="checkbox" checked> '+lang('Kanten','Edges')+'</label><span id="beam-status"></span><button id="beam-exit">×</button>';
  bar.hidden=false;
  $('beam-start').onclick=()=>{if(sim.at>=sim.time)sim.at=0;sim.stamp=performance.now();sim.playing=true;};
  $('beam-pause').onclick=()=>sim.playing=false;
  $('beam-stop').onclick=()=>{sim.playing=false;sim.at=0;};
  $('beam-step').onclick=()=>{sim.playing=false;sim.at=sim.moves.find(m=>m.time>sim.at)?.time??sim.time;};
  $('beam-seek').oninput=e=>{sim.playing=false;sim.at=sim.time*e.target.value/10000;};
  $('beam-material').onclick=()=>{sim.material=!sim.material;$('beam-material').textContent=sim.material?lang('Bahnen','Paths'):'Material';last='';};
  $('beam-edges').onchange=e=>{sim.edges=e.target.checked;last='';};
  $('beam-exit').onclick=reset;
 }catch(e){alertLaser(e);}
}
function animate(){
 if(!sim||!projected)return;
 const now=performance.now();
 if(sim.playing)sim.at=Math.min(sim.time,sim.at+(now-sim.stamp)*.001*parseInt($('beam-rate').value));
 sim.stamp=now;if(sim.at>=sim.time)sim.playing=false;
 if(sim.drawn===sim.at)return;
 const c=canvas.getContext('2d'),g=trace.getContext('2d');
 if(sim.at<sim.drawn){g.clearRect(0,0,trace.width,trace.height);sim.done=0;}
 sim.drawn=sim.at;
 function stroke(ctx,m,f){
  const a=projected(m.a),b=projected(m.b),x=a.x+(b.x-a.x)*f,y=a.y+(b.y-a.y)*f;
  if(sim.material&&!m.on)return {x,y};
  ctx.strokeStyle=sim.material?({cut:'#172534',engrave:'#593526',mark:'#435064'})[m.kind]:m.on?({cut:'#172530',engrave:'#945017',mark:'#11654b'})[m.kind]:'#fff1b7';
  ctx.globalAlpha=m.on?(sim.material&&m.kind!=='cut'?.12+.0088*m.power:.45+.0055*m.power):.8;ctx.lineCap='round';
  ctx.lineWidth=m.on?Math.max(sim.material?.65:1.5,m.width*projected.ppm):1;
  ctx.setLineDash(m.on?[]:[4,4]);ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(x,y);ctx.stroke();ctx.globalAlpha=1;
  return {x,y};
 }
 while(sim.done<sim.moves.length&&sim.moves[sim.done].time<=sim.at)stroke(g,sim.moves[sim.done++],1);
 if(sim.material){
  const [x,y]=sim.d.bounds.min,[X,Y]=sim.d.bounds.max;
  c.fillStyle='#192837';c.fillRect(0,0,canvas.width,canvas.height);
  const grad=c.createLinearGradient(0,0,canvas.width,canvas.height);
  grad.addColorStop(0,'#8e9da7');grad.addColorStop(.48,'#dbe1e6');grad.addColorStop(1,'#8796a2');
  c.fillStyle=grad;c.beginPath();
  for(const v of [[x,y],[X,y],[X,Y],[x,Y]]){const p=projected(v);c.lineTo(p.x,p.y);}
  c.closePath();c.fill();
  c.fillStyle='#f0f5fa';c.font='12px Segoe UI';c.fillText(lang('2D-Oberfläche · optische Vorschau','2D surface · visual preview'),16,22);
 }else{c.fillStyle='#9ab9ca';c.fillRect(0,0,canvas.width,canvas.height);}
 if(sim.edges)c.drawImage(back,0,0);
 c.drawImage(trace,0,0);
 const m=sim.moves[sim.done]||sim.moves.at(-1),q=sim.done===sim.moves.length?projected(m.b):stroke(c,m,Math.min(1,Math.max(0,(sim.at-m.start)/(m.time-m.start))));
 if(!sim.material||sim.at<sim.time){c.setLineDash([]);c.fillStyle=m.on&&sim.at<sim.time?'#ff481a':'#fff';c.beginPath();c.arc(q.x,q.y,4,0,Math.PI*2);c.fill();}
 $('beam-seek').value=sim.at/sim.time*10000;
 $('beam-status').textContent=(sim.at>=sim.time?lang('Ende','End'):m.on?title(m.kind)+' '+m.power+'%':lang('Leerfahrt','Travel'))+' · '+sim.at.toFixed(1)+' / '+sim.time.toFixed(1)+' s';
}
const back=document.createElement('canvas');
document.addEventListener('click',e=>{if(studio.project().laserDrawing&&e.target.closest('[data-sim-setup]')){e.stopImmediatePropagation();play();}},true);
let down=null;
view.addEventListener('pointerdown',e=>{down=draft&&e.button===0&&e.target.tagName==='CANVAS'?[e.clientX,e.clientY]:null;},true);
view.addEventListener('pointerup',e=>{
 if(!draft||!down||!projected||Math.hypot(e.clientX-down[0],e.clientY-down[1])>4)return;
 down=null;const r=canvas.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
 let best=9,id;
 for(const p of draft.paths){
  let a=projected(p.points[0]);
  for(let i=1;i<p.points.length;i++){
   const b=projected(p.points[i]),u=b.x-a.x,v=b.y-a.y,t=Math.max(0,Math.min(1,((x-a.x)*u+(y-a.y)*v)/(u*u+v*v||1)));
   const dist=Math.hypot(x-a.x-t*u,y-a.y-t*v);
   if(dist<best){best=dist;id=p.id;}a=b;
  }
 }
 if(id!==undefined){if(draft.ids.has(id))draft.ids.delete(id);else draft.ids.add(id);draft.refresh();}
},true);
function repaint(){const d=studio.project().laserDrawing;if(previous!==d){reset();selected=-1;treeKey='';}
if(draft&&(!$('studioDialog').open||!$('laser-form'))){draft=null;last='';}
tree(d);canvas.hidden=!d;document.body.classList.toggle('cpf-laser-view',!!d);if(d){const nav=root.FertigungsstudioNavigation,w=view.clientWidth,h=view.clientHeight,key=JSON.stringify([nav.state(),w,h,d.layers.map(l=>[l.visible,l.role]),document.documentElement.lang,document.body.dataset.cpfTheme]);if(d!==previous||key!==last){previous=d;last=key;canvas.width=w;canvas.height=h;const c=canvas.getContext('2d');if(!sim){c.fillStyle='#9ab9ca';c.fillRect(0,0,w,h);}const mid=d.bounds.min.map((v,i)=>(v+d.bounds.max[i])/2),scale=100/Math.max(...d.bounds.max.map((v,i)=>v-d.bounds.min[i]),.001),colors={cut:'#144c8d',engrave:'#9b4c00',mark:'#166044',reference:'#4c6170'},layers=new Map(d.layers.map(l=>[l.name,l]));c.lineWidth=1.5;for(const path of d.paths){const layer=layers.get(path.layer);if(!layer?.visible)continue;c.strokeStyle=draft?.ids.has(path.id)?'#00ffe0':colors[layer.role];c.lineWidth=draft?.ids.has(path.id)?3:1.5;c.globalAlpha=sim ? .48 : 1;c.beginPath();for(let i=0;i<path.points.length;i++){const p=path.points[i],q=nav.project([(p[0]-mid[0])*scale,(p[1]-mid[1])*scale,0]);if(i)c.lineTo(q.x,q.y);else c.moveTo(q.x,q.y);}c.stroke();}c.globalAlpha=1;
projected=p=>nav.project([(p[0]-mid[0])*scale,(p[1]-mid[1])*scale,0]);
const a=projected([0,0]),b=projected([1,0]);projected.ppm=Math.hypot(a.x-b.x,a.y-b.y);
if(!sim||!sim.material){c.fillStyle='#17354b';c.font='600 13px Segoe UI';c.fillText(tr('Laserzeichnung · 2D-Konturen'),16,26);c.font='12px Segoe UI';c.fillText(d.name+' · '+d.bounds.max.map((v,i)=>(v-d.bounds.min[i]).toFixed(3)).join(' × ')+' mm',16,h-18);}
if(sim){back.width=trace.width=w;back.height=trace.height=h;back.getContext('2d').drawImage(canvas,0,0);sim.done=0;sim.drawn=-1;}
}animate();}else{previous=null;last='';}root.requestAnimationFrame(repaint);}repaint();
function stop(){active=false;run++;controller?.abort();controller=null;}
function notice(text,error=false){const n=$('laser-import-message');if(!n)return;n.textContent=text;if(error)root.FertigungsstudioNotices?.show(text,n);}
function layers(){const d=studio.project().laserDrawing,host=$('laser-layer-list');if(!host||!d)return;host.replaceChildren();for(const layer of d.layers){const row=document.createElement('div'),label=document.createElement('label'),check=document.createElement('input'),name=document.createElement('span'),select=document.createElement('select'),small=document.createElement('small');check.type='checkbox';check.checked=layer.visible;check.onchange=()=>{layer.visible=check.checked;studio.touch();};name.textContent=layer.name;name.dataset.cpfNoTranslate='';label.append(check,' ',name);for(const [value,text]of [['cut','Schneiden'],['engrave','Gravieren'],['mark','Markieren'],['reference','Referenz']])select.add(new Option(tr(text),value,false,value===layer.role));select.value=layer.role;select.onchange=()=>{layer.role=select.value;studio.touch();};const paths=d.paths.filter(p=>p.layer===layer.name);small.textContent=tr('Geschlossen')+': '+paths.filter(p=>p.closed).length+' · '+tr('Offen')+': '+paths.filter(p=>!p.closed).length;row.append(label,select,small);host.append(row);}}
function open(){reset();stop();studio.leaveSimulation?.();studio.showDialog('Laserzeichnung importieren','<div id="laser-import-form"><p>DXF als flache Konturen öffnen. Danach im Lasermenü die Bearbeitung wählen.</p><button id="laser-import-file" type="button">DXF öffnen</button><input id="laser-import-input" type="file" accept=".dxf" hidden><p id="laser-import-filename" data-cpf-no-translate></p><label>Konturtoleranz (mm)<input id="laser-import-tolerance" type="number" min="0.001" max="1" step="0.001" value="0.02"></label><label><input id="laser-import-mm" type="checkbox"> Einheitenlose DXF ausdrücklich als mm</label><button id="laser-import-read" type="button" disabled>Zeichnung laden</button><p id="laser-import-message" role="status"></p><h3>Ebenen</h3><div id="laser-layer-list"></div><button id="laser-import-fit" type="button">Oben · Einpassen</button><button id="laser-import-close" type="button">Schließen</button></div>');active=true;let file=null;const existing=studio.project().laserDrawing;if(existing){$('laser-import-filename').textContent=existing.name;notice(existing.warnings.join(' '));layers();}
root.FertigungsstudioFieldHelp?.register({'laser-import-tolerance':['Konturtoleranz (mm)','Bögen und Splines werden innerhalb dieser Näherung in Liniensegmente umgewandelt. Kleinere Werte benötigen mehr Punkte.','contour'],'laser-import-mm':['Einheitenlose DXF ausdrücklich als mm','Nur bestätigen, wenn die Zeichnung tatsächlich in Millimetern angelegt wurde. Vorhandene DXF-Einheiten werden automatisch umgerechnet.',null]});$('laser-import-file').onclick=()=>$('laser-import-input').click();$('laser-import-input').onchange=e=>{file=e.target.files?.[0]||null;e.target.value='';$('laser-import-filename').textContent=file?.name||existing?.name||'';$('laser-import-read').disabled=!file;};
$('laser-import-read').onclick=async()=>{if(!file)return;const mine=++run;controller?.abort();controller=new AbortController();const button=$('laser-import-read');button.disabled=true;notice('DXF-Konturen werden gelesen …');try{if(!/\.dxf$/i.test(file.name)||!file.size||file.size>8000000)throw Error('Nur DXF-Dateien bis 8 MB sind zugelassen.');const tolerance=Number($('laser-import-tolerance').value);if(!Number.isFinite(tolerance)||tolerance<.001||tolerance>1)throw Error('Konturtoleranz 0.001 bis 1 mm wählen.');const bytes=new Uint8Array(await file.arrayBuffer());let binary='';for(let i=0;i<bytes.length;i+=16000)binary+=String.fromCharCode(...bytes.subarray(i,i+16000));const encoded=btoa(binary),response=await fetch('/api/drawing-convert',{method:'POST',headers:{'Content-Type':'application/x-fertigungsstudio'},body:JSON.stringify({action:'laser',base64:encoded,assumeMm:$('laser-import-mm').checked,tolerance}),signal:controller.signal});if(!response.ok)throw Error((await response.text()).slice(0,600)||'DXF-Import fehlgeschlagen.');const result=await response.json();if(!active||mine!==run)return;if(result.version!==1)throw Error('Ungültige CAD-Antwort.');const drawing=root.CPFLaserDrawing.validate({...result.drawing,name:file.name,sourceBase64:encoded});root.FertigungsstudioLifecycle?.committed();if(await studio.importLaserDrawing(drawing)){root.FertigungsstudioNavigation.reset();root.FertigungsstudioNavigation.setView('top');open();studio.status('Laserzeichnung geladen: '+drawing.paths.length+' Konturen.');}}catch(e){if(active&&mine===run&&e.name!=='AbortError')notice(e.message,true);}finally{if(button.isConnected)button.disabled=!file;}};
$('laser-import-fit').onclick=()=>{root.FertigungsstudioNavigation.reset();root.FertigungsstudioNavigation.setView('top');};$('laser-import-close').onclick=()=>{stop();studio.closeDialog();};}
$('studioDialog').addEventListener('close',()=>{if(!$('studioDialog').open)stop();});new MutationObserver(()=>{if(active&&!$('laser-import-form'))stop();}).observe($('studioDialogBody'),{childList:true});root.CPFLaserDrawingUI={open,edit,play,close:stop};
})(globalThis);
