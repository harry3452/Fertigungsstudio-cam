/* DXF extrusion workbench: draft preview is isolated from the current project. */
(function(root){'use strict';const studio=root.FertigungsstudioStudio,$=id=>document.getElementById(id);if(!studio)return;let active=null;const style=document.createElement('style');style.textContent='#drawing-form>label{display:block;margin:10px 0}#drawing-form input:not([type=checkbox]),#drawing-form select{display:block;box-sizing:border-box;width:100%;margin-top:5px;padding:8px;border:1px solid var(--studio-line);border-radius:6px;background:var(--studio-panel);color:var(--studio-ink)}#drawing-form input[type=checkbox]{margin-right:7px}#drawing-summary{display:grid;grid-template-columns:1fr auto;gap:7px;font-size:12px}#drawing-summary dd{margin:0;font-variant-numeric:tabular-nums}';document.head.appendChild(style);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function base64(bytes){let text='';for(let i=0;i<bytes.length;i+=16000)text+=String.fromCharCode(...bytes.subarray(i,i+16000));return btoa(text);}
function decode(value){if(typeof value!=='string'||value.length>10666672)throw Error('Ungültige CAD-Antwort.');return Uint8Array.from(atob(value),c=>c.charCodeAt(0));}
function removePreview(s){s.canvas?.remove();s.flip?.remove();s.canvas=null;s.preview=null;s.result=null;if($('drawing-apply'))$('drawing-apply').disabled=true;if($('drawing-confirm'))$('drawing-confirm').checked=false;}
function stop(){if(!active)return;const s=active;active=null;s.rev++;s.controller?.abort();removePreview(s);root.FertigungsstudioNotices?.close();}
function current(s){return active===s&&$('drawing-form')&&$('studioDialog').open;}
function message(text,error=false){const node=$('drawing-message');if(!node)return;node.textContent=text;if(error)root.FertigungsstudioNotices?.show(text,node);}
function busy(s,value){s.busy=value;$('drawing-flange').disabled=value;for(const id of ['drawing-file','drawing-layer','drawing-thickness','drawing-mm','drawing-build','drawing-apply','drawing-confirm'])if($(id))$(id).disabled=value||id==='drawing-apply'&&(!s.result||!$('drawing-confirm').checked);}
async function request(s,action){const revision=++s.rev;s.controller?.abort();const controller=new AbortController();s.controller=controller;busy(s,true);message(action==='inspect'?'DXF wird gelesen …':'3D-Modell wird berechnet …');try{const response=await fetch('/api/drawing-convert',{method:'POST',headers:{'Content-Type':'application/x-fertigungsstudio'},body:JSON.stringify({action,...(action==='build'&&s.flange?{flange:s.flange}:{}),base64:s.encoded,layer:s.flange?'':$('drawing-layer').value,thickness:Number($('drawing-thickness').value.replace(',','.')),assumeMm:$('drawing-mm').checked}),signal:controller.signal});if(!response.ok)throw Error((await response.text()).slice(0,500)||'Zeichnung konnte nicht verarbeitet werden.');const result=await response.json();if(!current(s)||revision!==s.rev)return null;if(result.version!==1)throw Error('Ungültige CAD-Antwort.');return result;}catch(e){if(current(s)&&revision===s.rev&&e.name!=='AbortError')message(e.message,true);return null;}finally{if(current(s)&&revision===s.rev)busy(s,false);}}
function preview(s,bytes){const geometry=root.FertigungsstudioMeshGeometry.parse(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength));if(geometry.triangles.length>30000)throw Error('3D-Vorschau zu komplex (mehr als 30000 Dreiecke).');const scene=$('scene'),view=scene.closest('.view'),canvas=document.createElement('canvas');canvas.id='drawing-preview';canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:4';view.appendChild(canvas);s.canvas=canvas;
let below=!!s.flange;
const flip=document.createElement('button');s.flip=flip;
flip.type='button';flip.id='drawing-flip';flip.dataset.cpfNoTranslate='';
flip.style.cssText='position:absolute;right:14px;top:44px;z-index:5';
function flipLabel(){flip.textContent=below?trDrawing('Oberseite zeigen','Show top'):trDrawing('Unterseite zeigen','Show underside');}
flip.onclick=()=>{below=!below;flipLabel();};flipLabel();view.appendChild(flip);
const nav0=root.FertigungsstudioNavigation.state();
const ctx=canvas.getContext('2d');let last='';function draw(){if(!current(s)||s.canvas!==canvas)return;const w=scene.clientWidth,h=scene.clientHeight,nav=root.FertigungsstudioNavigation,key=JSON.stringify([w,h,below,nav.state()]);if(last!==key&&w>0&&h>0){last=key;canvas.width=w;canvas.height=h;ctx.fillStyle=getComputedStyle(view).backgroundColor;ctx.fillStyle='#9ab9ca';ctx.fillRect(0,0,w,h);const state=nav.state(),center=nav.project([0,0,0]),factor=nav.viewport(scene).k*nav0.zoom;
const scale=100/Math.max(...geometry.size)/factor,triangles=geometry.triangles.map(tri=>{const points=tri.map(p=>{
 const q=nav.project(p.map((v,i)=>(v-geometry.size[i]/2)*scale*(below&&i>0?-1:1)));
 return {x:q.x-center.x+w/2+state.panX-nav0.panX,y:q.y-center.y+h*.52+state.panY-nav0.panY,depth:q.depth};
}),a=tri[1].map((v,i)=>v-tri[0][i]),b=tri[2].map((v,i)=>v-tri[0][i]),n=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],length=Math.hypot(...n)||1,light=Math.abs((n[0]*.3+n[1]*.4+n[2]*.8)/length),shade=Math.round(115+70*light);return {points,depth:points.reduce((sum,p)=>sum+p.depth,0),shade};});triangles.sort((a,b)=>a.depth-b.depth);for(const face of triangles){ctx.beginPath();face.points.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.closePath();ctx.fillStyle='rgb('+face.shade+','+(face.shade+14)+','+(face.shade+21)+')';ctx.fill();ctx.strokeStyle=ctx.fillStyle;ctx.lineWidth=.5;ctx.stroke();}ctx.fillStyle='#123443';ctx.font='bold 14px Segoe UI';ctx.fillText(root.FertigungsstudioI18n?.translate('Zeichnungsvorschau · noch nicht übernommen')||'Zeichnungsvorschau · noch nicht übernommen',16,28);}root.requestAnimationFrame(draw);}draw();}
const trDrawing=(de,en)=>root.FertigungsstudioI18n?.getLanguage()==='en'?en:de;
const flangeFields={
 diameter:['Außen-Ø','Outer Ø'],bore:['Mittelbohrung Ø','Center bore Ø'],
 bolt:['Lochkreis Ø','Bolt circle Ø'],drill:['Bohrung Ø','Hole Ø'],
 plate:['Deckplatte','Top plate'],middle:['Konturstufe','Relief height'],
 hub:['Bund Ø','Boss Ø'],boss:['Bundhöhe','Boss height'],
 notch:['Teilkreis Ø','Notch circle Ø'],cut:['Ausnehmung R','Notch R'],
 blend:['Übergang R','Blend R'],rounding:['Unterkante R','Bottom edge R'],bevel:['Fase 45°','Chamfer 45°']
};
function invalidate(s){
 removePreview(s);$('drawing-summary').replaceChildren();$('drawing-save').hidden=true;
}
function showFlange(s,d){
 const host=$('drawing-flange'),t=trDrawing;
 host.replaceChildren();s.flange=null;$('drawing-plain').hidden=false;
 if(!d||!Number.isInteger(d.count)||!Number.isInteger(d.inferred)||!d.raw||!Object.keys(flangeFields).every(k=>Number.isFinite(d.raw[k])))return;
 const fields=Object.keys(flangeFields);
 host.innerHTML='<label><input id="drawing-auto" type="checkbox" checked> <strong>'+t('Flansch aus drei Ansichten','Flange from three views')+'</strong></label>'+
 '<section id="drawing-params"><p>'+d.count+' × '+t('Bohrung und Ausnehmung','hole and notch')+' · '+t('Versatz','Offset')+' '+(180/d.count).toFixed(2)+'°</p>'+
 '<small>'+t('Vorschlag aus Geometrie, ohne Textauswertung. Maßstab prüfen.','Geometry estimate without text recognition. Check scale.')+
 (d.inferred?' '+d.inferred+t(' Übergänge aus Symmetrie ergänzt.',' blends inferred by symmetry.'):'')+'</small>'+
 '<label style="display:block;margin:10px 0">'+t('Zeichnungsmaßstab','Drawing scale')+' <select id="drawing-scale">'+(d.ambiguous?'<option value="">'+t('Maßstab auswählen','Select scale')+'</option>':'')+[.1,.2,.5,1,2,3,4,5,10].map(k=>'<option value="'+k+'" '+(!d.ambiguous&&d.scale===k?'selected':'')+'>'+(k>=1?k+' : 1':'1 : '+1/k)+'</option>').join('')+'</select></label>'+
 '<div id="drawing-totals" style="color:var(--studio-accent);margin:8px 0"></div>'+
 [0,4,8].map((start,i)=>'<details '+(!i?'open':'')+'><summary>'+[t('Durchmesser und Lochkreis','Diameters and bolt circle'),t('Stufen und Bund','Steps and boss'),t('Ausnehmungen und Kanten','Notches and edges')][i]+' (mm)</summary><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px">'+fields.slice(start,i===2?undefined:start+4).map(k=>'<label>'+t(...flangeFields[k])+'<input id="drawing-dim-'+k+'" inputmode="decimal"></label>').join('')+'</div></details>').join('')+
 '<button type="button" id="drawing-revert">'+t('Erkannte Maße wiederherstellen','Restore detected dimensions')+'</button></section>';
 const field=k=>$('drawing-dim-'+k),num=k=>Number(field(k).value.replace(',','.'));
 function update(){
  invalidate(s);
  const on=$('drawing-auto').checked;
  $('drawing-plain').hidden=on;$('drawing-params').hidden=!on;
  s.flange=on?Object.fromEntries(fields.map(k=>[k,num(k)])):null;
  const height=num('plate')+num('middle')+num('boss');
  $('drawing-totals').textContent=Number.isFinite(height+num('diameter'))?'Ø '+num('diameter')+' × '+Number(height.toFixed(5))+' mm':'–';
  message(on?t('Maße prüfen und Vorschau berechnen.','Check dimensions and build preview.'):t('Layer und Dicke wählen.','Select layer and thickness.'));
 }
 function restore(){
  const pending=!$('drawing-scale').value;
  for(const k of fields)field(k).disabled=pending;
  if(pending){invalidate(s);s.flange={};$('drawing-plain').hidden=true;$('drawing-params').hidden=false;$('drawing-totals').textContent=t('Maßstab nicht eindeutig','Ambiguous scale');message(t('Maßstab aus der Zeichnung wählen.','Select the scale shown on the drawing.'));return;}
  for(const k of fields)field(k).value=Number((d.raw[k]/Number($('drawing-scale').value)).toFixed(6));
  update();
 }
 $('drawing-auto').onchange=()=>{if($('drawing-auto').checked&&!$('drawing-scale').value)restore();else update();};$('drawing-scale').onchange=restore;
 $('drawing-revert').onclick=restore;for(const k of fields)field(k).oninput=update;
 restore();
}
function open(){stop();studio.leaveSimulation?.();studio.showDialog('Aus DXF erstellen','<div id="drawing-form"><button id="drawing-open-laser" type="button">DXF für Laser öffnen</button><p>'+trDrawing('Einzelkontur oder bemaßte Flanschzeichnung öffnen.','Open a single outline or a dimensioned flange drawing.')+'</p><button id="drawing-file" type="button">DXF öffnen</button><p id="drawing-name" data-cpf-no-translate></p><fieldset id="drawing-flange" data-cpf-no-translate style="border:0;padding:0;margin:0;min-width:0"></fieldset><div id="drawing-plain"><label>Geometrie-Layer<select id="drawing-layer"></select></label><label>Dicke (mm)<input id="drawing-thickness" inputmode="decimal" value="12"></label><label><input id="drawing-mm" type="checkbox"> Einheitenlose DXF ausdrücklich als mm</label><p>Maßtexte werden nicht ausgewertet. Maße und Durchbrüche kontrollieren.</p></div><button id="drawing-build" type="button">Modell prüfen und anzeigen</button><p id="drawing-message" role="status"></p><dl id="drawing-summary"></dl><label><input id="drawing-confirm" type="checkbox"> Abmessungen und Durchbrüche geprüft</label><button id="drawing-save" type="button" hidden disabled>STEP '+trDrawing('speichern','save')+'</button><div class="studio-modal-actions"><button id="drawing-apply" type="button" disabled>Als Bauteil übernehmen</button><button id="drawing-cancel" type="button">Abbrechen</button></div></div>');const s={rev:0,encoded:null,result:null,canvas:null,busy:false};active=s;const picker=document.createElement('input');picker.type='file';picker.accept='.dxf';picker.id='drawing-file-input';picker.hidden=true;$('drawing-form').appendChild(picker);
$('drawing-open-laser').onclick=()=>{stop();root.CPFLaserDrawingUI.open();};$('drawing-file').onclick=()=>picker.click();picker.onchange=async()=>{const f=picker.files?.[0];picker.value='';if(!f||!current(s))return;invalidate(s);showFlange(s,null);s.encoded=null;$('drawing-layer').replaceChildren();$('drawing-summary').replaceChildren();try{if(!/\.dxf$/i.test(f.name)||!f.size||f.size>8000000)throw Error('Nur DXF-Dateien bis 8 MB sind zugelassen.');s.name=f.name;$('drawing-name').textContent=f.name;const bytes=await f.arrayBuffer();if(!current(s))return;s.encoded=base64(new Uint8Array(bytes));const result=await request(s,'inspect');if(!result)return;if(!Array.isArray(result.layers)||result.layers.length>512||result.layers.some(l=>typeof l!=='string'))throw Error('Ungültige CAD-Antwort.');for(const name of result.layers)$('drawing-layer').add(new Option(name,name));$('drawing-mm').disabled=result.units!==0;message(result.units===0?'Einheiten fehlen: Millimeter bestätigen.':'Layer und Dicke wählen.');showFlange(s,result.flange);}catch(e){if(current(s))message(e.message,true);}};
for(const id of ['drawing-layer','drawing-thickness','drawing-mm'])$(id).addEventListener('input',()=>invalidate(s));
$('drawing-build').onclick=async()=>{invalidate(s);if(!s.encoded){message('Zuerst eine DXF öffnen.',true);return;}const thickness=Number($('drawing-thickness').value.replace(',','.'));if(s.flange&&!$('drawing-scale').value){$('drawing-scale').focus();message(trDrawing('Maßstab wählen.','Select scale.'),true);return;}if(s.flange){for(const [k,v] of Object.entries(s.flange))if(!Number.isFinite(v)||v<.001||v>10000){const e=$('drawing-dim-'+k);e.closest('details').open=true;e.focus();e.select();message(trDrawing('Maß prüfen.','Check dimension.'),true);return;}}if(!s.flange&&(!Number.isFinite(thickness)||thickness<=0||thickness>100000)){message('Dicke muss größer als 0 und höchstens 100000 mm sein.',true);return;}const result=await request(s,'build');if(!result)return;busy(s,true);try{if(result.format!=='step'||!Array.isArray(result.size)||result.size.length!==3||!result.size.every(n=>Number.isFinite(n)&&n>0)||!Number.isInteger(result.holes)||!Number.isFinite(result.volume))throw Error('Ungültige CAD-Antwort.');const bytes=decode(result.base64);if(bytes.length!==result.byteLength)throw Error('Ungültige CAD-Antwort.');const prepared=await root.FertigungsstudioSTEP.convertDetailed(bytes);if(!current(s))return;preview(s,prepared.preview);s.result={bytes,prepared};$('drawing-save').hidden=false;$('drawing-save').disabled=true;const summary=$('drawing-summary');for(const [label,value]of [['Abmessungen (mm)',result.size.map(n=>n.toFixed(3)).join(' × ')],['Durchbrüche',result.holes],['Volumen (mm³)',result.volume.toFixed(3)],['Ignorierte Beschriftungen',result.ignoredAnnotations]]){if(s.flange&&label==='Ignorierte Beschriftungen')continue;const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=label;dd.textContent=String(value);dd.dataset.cpfNoTranslate='';summary.append(dt,dd);}message('Vorschau bereit. Prüfen und bestätigen.');}catch(e){if(current(s)){removePreview(s);message(e.message,true);}}finally{if(current(s))busy(s,false);}};
$('drawing-save').onclick=()=>{
 if(!s.result||!$('drawing-confirm').checked||s.busy)return;
 const a=document.createElement('a'),url=URL.createObjectURL(new Blob([s.result.bytes],{type:'application/step'}));
 a.href=url;a.download=s.name.replace(/\.dxf$/i,'')+'-PathForge.step';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
};
$('drawing-confirm').onchange=()=>{$('drawing-save').disabled=!s.result||!$('drawing-confirm').checked;$('drawing-apply').disabled=!s.result||!$('drawing-confirm').checked;};$('drawing-apply').onclick=async()=>{if(!s.result||!$('drawing-confirm').checked)return;const result=s.result;busy(s,true);try{const imported=await studio.importGeneratedStep(result.bytes,result.prepared,s.name.replace(/\.dxf$/i,'')+'.step');if(imported===false){if(current(s))busy(s,false);return;}stop();studio.closeDialog();}catch(e){if(current(s)){message(e.message,true);busy(s,false);}}};$('drawing-cancel').onclick=()=>{stop();studio.closeDialog();};
}
$('studioDialog').addEventListener('close',()=>{if(!$('studioDialog').open)stop();});new MutationObserver(()=>{if(active&&!$('drawing-form'))stop();}).observe($('studioDialogBody'),{childList:true});root.FertigungsstudioDrawing={open,close:stop};
})(globalThis);
