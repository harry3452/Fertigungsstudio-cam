/* CNC PathForge Studio: material-specific tool data in editable operation forms. */
(function(root){'use strict';
 const positive=v=>{if(v===''||v==null)return null;const n=Number(v);return Number.isFinite(n)&&n>0&&n<=1000000?n:null;};
 const round=n=>Math.round(n*1000)/1000;
 const math=root.CPFCuttingMath||(typeof require==='function'?require('./cutting-math.js'):null);
 function propose(tool,materialId,workDiameter=null){const p=tool?.profiles?.[materialId]||{},diameter=positive(tool?.category==='turn'?workDiameter:tool?.diameter),teeth=positive(tool?.teeth),vc=positive(p.vc),value=math.profileFeed(tool,p),unit=math.unit(tool),factor=math.factor(tool),rpm=math.rpm(vc,diameter,p.maxRpm),feed=math.tableFeed(rpm,value,factor);return {vc,fz:unit==='tooth'?value:null,fn:unit==='rev'?value:null,feedUnit:unit,rpm:rpm?round(rpm):null,feed:feed?round(feed):null,ap:positive(p.ap),ae:positive(p.ae),coolant:['Trocken','KSS','MMS'].includes(p.coolant)?p.coolant:'',diameter,teeth,cutLength:positive(tool?.cutLength),hasProfile:!!tool?.profiles?.[materialId]};}
 root.FertigungsstudioToolRecommendations={propose};
 if(typeof module==='object'&&module.exports)module.exports={propose};
 if(!root.document)return;
 const studio=root.FertigungsstudioStudio,body=document.getElementById('studioDialogBody');if(!studio||!body)return;
 const configs={
  facing:{select:'face-tool',feed:'face-cutfeed',ap:'face-stepdown',ae:'face-stepover',save:['face-save','face-calculate'],key:'facing'},
  contour:{select:'contour-tool',feed:'contour-feed',ap:'contour-stepdown',save:['contour-save','contour-run'],key:'contour'},
  pocket:{select:'pocket-tool',feed:'pocket-feed',ap:'pocket-step',ae:'pocket-ae',save:['pocket-save','pocket-run'],key:'pocket'},
  drilling:{select:'drill-tool',feed:'drill-feed',ap:'drill-step',save:['drill-save','drill-run'],key:'drilling'}
 };
 const initialized=new WeakSet(),sessions=new WeakMap();let state=null,internal=false;
 const $=id=>document.getElementById(id),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function active(){return state&&state.select.isConnected&&state.op===studio.currentOperation()?state:null;}
 function cache(s){let map=sessions.get(s.op);if(!map){map=new Map();sessions.set(s.op,map);}const key=s.kind+':'+s.select.value+':'+studio.project().stock.materialId;if(!map.has(key))map.set(key,{});return map.get(key);}
 function field(s,key){return key==='feed'||key==='ap'||key==='ae'?$(s.config[key]):s.panel.querySelector('[data-tool-value="'+key+'"]');}
 function read(s){const result={toolId:Number(s.select.value),materialId:studio.project().stock.materialId};for(const k of ['vc','fz','rpm','coolant']){const el=field(s,k);result[k]=k==='coolant'?el.value:el.value===''?null:Number(el.value);}if(s.kind==='drilling'){result.fn=result.fz;delete result.fz;result.feedUnit='rev';}else result.feedUnit='tooth';return result;}
 function write(s,key,value){const el=field(s,key);if(!el)return;internal=true;try{el.value=value==null?'':value;el.dispatchEvent(new Event('input',{bubbles:true}));}finally{internal=false;}}
 function apply(s,force=false){
  const project=studio.project(),tool=project.tools.find(t=>t.id===Number(s.select.value)),rec=propose(tool,project.stock.materialId),overrides=cache(s),saved=s.op[s.config.key]||{},meta=s.op.toolSettings;
  const savedTool=Number(saved.toolId??saved.tool),sameSaved=savedTool===Number(s.select.value),sameMaterial=!meta||meta.materialId===project.stock.materialId;
  if(force){for(const k of Object.keys(overrides))delete overrides[k];}
  const nativeKeys={feed:s.kind==='drilling'?'feed':'cuttingFeed',ap:s.kind==='drilling'?'step':'stepdown',ae:'stepover'};
  for(const k of ['feed','ap','ae','vc','fz','rpm','coolant']){
   if(!field(s,k))continue;
   if(!force&&Object.hasOwn(overrides,k)){write(s,k,overrides[k]);continue;}
   if(!force&&sameSaved&&sameMaterial){
    if(nativeKeys[k]&&Object.hasOwn(saved,nativeKeys[k])&&saved[nativeKeys[k]]!=null)continue;
    const metaKey=k==='fz'&&s.kind==='drilling'?'fn':k;if(meta&&meta.toolId===Number(s.select.value)&&Object.hasOwn(meta,metaKey)){write(s,k,meta[metaKey]);continue;}
   }
   const flat=s.kind==='drilling'&&root.CamDrillingModel?.flatMill?.(tool);
   // A lateral cutting feed must never become the axial plunge feed.
   const recommended=flat&&k==='feed'?positive(tool.profiles?.[project.stock.materialId]?.plungeFeed):k==='fz'&&s.kind==='drilling'?rec.fn:rec[k];if(recommended!=null&&(recommended!==''||k==='coolant'))write(s,k,recommended);else if(force&&['feed','vc','fz','rpm'].includes(k))write(s,k,'');
  }
  const material=project.materials.find(m=>m.id===project.stock.materialId),missing=[];if(!rec.vc)missing.push('Vc');if(!(s.kind==='drilling'?rec.fn:rec.fz))missing.push(s.kind==='drilling'?'f':'fz');if(s.kind!=='drilling'&&!rec.teeth)missing.push('Schneidenzahl');
  s.panel.querySelector('[data-tool-profile-note]').textContent='T'+(tool?.id??'—')+' · '+(material?.name||'Material nicht gewählt')+' · '+(rec.hasProfile?'Materialprofil aus der Werkzeugbibliothek.':'Kein Materialprofil für diese Kombination hinterlegt.')+(missing.length?' Nicht hinterlegt: '+missing.join(', ')+'.':'')+' Werte sind für diese Bearbeitung änderbar; die Werkzeugbibliothek bleibt erhalten.';
 }
 function attach(){
  for(const [kind,config] of Object.entries(configs)){
   const select=$(config.select);if(!select||initialized.has(select))continue;initialized.add(select);
   const op=studio.currentOperation();if(!op||op.kind!==kind)continue;
   const panel=document.createElement('div');panel.className='cpf-tool-data';panel.innerHTML='<h3>Werkzeug-Schnittwerte</h3><p data-tool-profile-note></p><div class="studio-modal-grid">'+[['vc','Schnittgeschwindigkeit Vc (m/min)'],['fz','Zahnvorschub fz (mm/Zahn)'],['rpm','Drehzahl n (1/min)']].map(([id,label])=>'<label>'+esc(id==='fz'&&kind==='drilling'?'Vorschub f (mm/U)':label)+'<input type="number" min="0.001" max="1000000" step="any" data-tool-value="'+id+'"></label>').join('')+'<label>Kühlung<select data-tool-value="coolant"><option value="">Nicht festgelegt</option><option value="Trocken">Trocken</option><option value="KSS">Kühlschmierstoff</option><option value="MMS">Minimalmengenschmierung</option></select></label></div><div class="studio-modal-actions"><button type="button" data-reload-tool-values>Werkzeugwerte übernehmen</button></div><small>Vc oder fz ändern berechnet n und Schnittvorschub neu. Der Eintauchvorschub wird separat festgelegt.</small>';
   (select.closest('.studio-modal-grid')||select.closest('label')||select).insertAdjacentElement('afterend',panel);
   state={kind,config,select,panel,op};const s=state;
   select.addEventListener('change',()=>apply(s,true));panel.querySelector('[data-reload-tool-values]').onclick=()=>apply(s,true);
   apply(s,false);
  }
 }
 function mark(s,key){const el=field(s,key);if(el)cache(s)[key]=el.value;}
 body.addEventListener('input',event=>{
  if(internal)return;const s=active();if(!s)return;
  const extra=event.target.dataset.toolValue;
  if(extra){mark(s,extra);if(['vc','fz','rpm'].includes(extra)){
   const t=studio.project().tools.find(t=>t.id===Number(s.select.value)),d=positive(t?.diameter),z=s.kind==='drilling'?1:positive(t?.teeth),vc=positive(field(s,'vc').value),fz=positive(field(s,'fz').value);
   if(extra==='vc'&&vc&&d){write(s,'rpm',round(math.rpm(vc,d,t?.profiles?.[studio.project().stock.materialId]?.maxRpm)));mark(s,'rpm');}
   let rpm=positive(field(s,'rpm').value);const cap=positive(t?.profiles?.[studio.project().stock.materialId]?.maxRpm);if(rpm&&cap&&rpm>cap){rpm=cap;write(s,'rpm',cap);mark(s,'rpm');}if(rpm&&fz&&z){write(s,'feed',round(rpm*fz*z));mark(s,'feed');}
  }}else for(const key of ['feed','ap','ae'])if(s.config[key]===event.target.id){mark(s,key);if(key==='feed'){const t=studio.project().tools.find(t=>t.id===Number(s.select.value)),n=positive(field(s,'rpm').value),z=s.kind==='drilling'?1:positive(t?.teeth),value=math.chipLoad(event.target.value,n,z);if(value){write(s,'fz',math.round(value));mark(s,'fz');}}}
 });
 body.addEventListener('change',event=>{if(internal)return;const s=active();if(s&&event.target.dataset.toolValue)mark(s,event.target.dataset.toolValue);});
 // Persist extra spindle/coolant values only when the native operation actually saves.
 const originalTouch=studio.touch;studio.touch=function(...args){const s=active();if(s){const record=s.op[s.config.key];if(record&&Number(record.toolId??record.tool)===Number(s.select.value))s.op.toolSettings=read(s);}return originalTouch.apply(this,args);};
 document.addEventListener('click',event=>{const s=active();if(!s||!s.config.save.includes(event.target.closest('button')?.id))return;for(const input of s.panel.querySelectorAll('input'))if(!input.checkValidity()){event.preventDefault();event.stopImmediatePropagation();input.reportValidity();return;}},true);
 new MutationObserver(attach).observe(body,{childList:true,subtree:true});attach();
})(globalThis);