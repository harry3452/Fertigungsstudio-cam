/* Shared library browser for operation tool selection; keeps original forms and change handlers alive. */
(function(root){'use strict';
const studio=root.FertigungsstudioStudio,body=root.document?.getElementById('studioDialogBody');if(!studio||!body)return;
const ids=['face-tool','contour-tool','pocket-tool','drill-tool','adaptive-tool','finish-tool','lab-tool'];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),tr=s=>root.FertigungsstudioI18n?.translate(s)||s,fold=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const records=new WeakMap();let session=null,queued=false;
const style=document.createElement('style');style.textContent=`
.studio-modal:has(#cpfLibraryPreview){width:min(1380px,97vw)}
.cpf-tool-explorer:has(#cpfLibraryPreview){grid-template-columns:clamp(195px,18vw,250px) minmax(0,1fr) clamp(220px,21vw,290px)}
.cpf-tool-explorer>section{min-width:0}
#cpfLibraryPreview{box-sizing:border-box;height:60vh;overflow:auto;scrollbar-gutter:stable;align-self:start;padding:12px;border:1px solid var(--studio-line);border-radius:8px;background:var(--studio-bg);overflow-wrap:anywhere;min-width:0}
#cpfLibraryPreview svg{display:block;width:100%;height:auto;max-height:47vh;pointer-events:none;border-radius:6px}
#cpfLibraryPreview p{font-size:13px;margin:10px 0 0;color:var(--studio-muted)}
.cpf-tool-table tbody tr:hover{background:color-mix(in srgb,var(--studio-accent) 12%,var(--studio-bg))}
@media(max-width:980px){.cpf-tool-explorer:has(#cpfLibraryPreview){grid-template-columns:minmax(0,1fr) 205px}.cpf-tool-explorer:has(#cpfLibraryPreview)>aside{grid-column:1/-1;border-right:none}.cpf-tool-explorer:has(#cpfLibraryPreview) .cpf-library-list{max-height:120px}}
@media(max-width:570px){.cpf-tool-explorer:has(#cpfLibraryPreview){grid-template-columns:minmax(0,1fr)}#cpfLibraryPreview svg{max-height:28vh}}

.cpf-tool-pick-thumb{flex:0 0 74px}.cpf-tool-pick-thumb:empty{display:none}.cpf-tool-pick-thumb svg,#cpfToolPickerPreview svg{display:block;width:100%;height:auto;max-height:34vh;border-radius:6px;pointer-events:none}.cpf-tool-pick-thumb svg{max-height:102px}.cpf-tool-pick-summary{flex:1 1 120px}#cpfToolPickerRows tr:hover{background:var(--studio-bg)}
.cpf-tool-pick-control{display:flex;align-items:center;gap:8px;margin:6px 0;flex-wrap:wrap}.cpf-tool-pick-control button{padding:9px 12px}.cpf-tool-pick-summary{font-size:12px;color:var(--studio-muted);overflow-wrap:anywhere}
#cpfToolPicker{box-sizing:border-box;width:min(1240px,96vw);max-width:96vw;max-height:92vh;padding:18px;border:1px solid var(--studio-line);border-radius:10px;background:var(--studio-panel);color:var(--studio-ink)}#cpfToolPicker::backdrop{background:#07142399}#cpfToolPicker header,#cpfToolPicker footer{display:flex;align-items:center;justify-content:space-between;gap:12px}#cpfToolPicker h2{margin:0;font-size:18px}#cpfToolPicker h3{margin:10px 0;font-size:14px}#cpfToolPicker footer{margin-top:14px;justify-content:flex-end}#cpfToolPicker button{padding:8px 11px;background:var(--studio-bg);color:var(--studio-ink);border:1px solid var(--studio-line);border-radius:6px;cursor:pointer}#cpfToolPicker button:disabled{opacity:.45;cursor:default}#cpfToolPicker [aria-pressed=true],#cpfToolPicker tr[aria-selected=true]{background:color-mix(in srgb,var(--studio-accent) 18%,var(--studio-panel));outline:1px solid var(--studio-accent)}#cpfToolPickerUse{background:color-mix(in srgb,var(--studio-accent) 20%,var(--studio-panel))!important;border-color:var(--studio-accent)!important}
.cpf-tool-pick-layout{display:grid;grid-template-columns:210px minmax(0,1fr) 260px;gap:15px;margin-top:12px}.cpf-tool-pick-libraries{max-height:60vh;overflow:auto;border-right:1px solid var(--studio-line);padding-right:10px}.cpf-tool-pick-libraries button{display:block;width:100%;text-align:left;margin-bottom:5px;overflow-wrap:anywhere}.cpf-tool-pick-categories{padding-left:14px;margin-bottom:10px}.cpf-tool-pick-categories button{font-size:12px}.cpf-tool-pick-table{max-height:53vh;overflow:auto}#cpfToolPicker table{width:100%;border-collapse:collapse;font-size:12px}#cpfToolPicker th,#cpfToolPicker td{padding:7px;border-bottom:1px solid var(--studio-line);text-align:left}#cpfToolPicker th{position:sticky;top:0;background:var(--studio-panel)}#cpfToolPicker td small{display:block;color:var(--studio-muted)}#cpfToolPicker tbody tr{cursor:pointer}#cpfToolPickerSearch{box-sizing:border-box;width:100%;padding:9px;border:1px solid var(--studio-line);border-radius:5px;background:var(--studio-bg);color:var(--studio-ink)}#cpfToolPickerPreview{height:60vh;scrollbar-gutter:stable;overflow:auto;max-height:65vh;overflow-wrap:anywhere}#cpfToolPickerPreview dl{display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:12px}#cpfToolPickerPreview dd{margin:0;text-align:right}.cpf-tool-pick-pages{display:flex;align-items:center;gap:9px;margin-top:8px}@media(max-width:900px){.cpf-tool-pick-layout{grid-template-columns:175px minmax(0,1fr)}#cpfToolPickerPreview{grid-column:1/-1;max-height:220px}#cpfToolPickerPreview svg{max-height:140px!important}}@media(max-width:600px){.cpf-tool-pick-layout{grid-template-columns:1fr}.cpf-tool-pick-libraries{max-height:150px;border-right:0}}
`;document.head.appendChild(style);
const modal=document.createElement('dialog');modal.id='cpfToolPicker';modal.setAttribute('aria-labelledby','cpfToolPickerTitle');document.body.appendChild(modal);
function allowed(select){const set=new Set();for(const o of select.options)if(!o.disabled&&!o.closest('optgroup')?.disabled&&Number(o.value)>0)set.add(Number(o.value));return set;}
function candidates(s){const set=allowed(s.select);return studio.project().tools.filter(t=>set.has(Number(t.id)));}
function drawing(t,slot){
 if(!t)return '';
 const h=studio.holderForTool?.(t.id);
 let svg='';
 try{
  if(t.category==='turn'||(t.totalLength>0&&t.diameter>0&&t.cutLength>0))
   svg=root.CPFToolBodyPreview?.svg({...t,shaftDiameter:t.shaftDiameter||t.diameter,teeth:t.teeth||2},h)||'';
 }catch{}
 if(!svg||/NaN|Infinity|undefined/.test(svg))return root.CPFStandardToolSketch?.svg(t,false)||'';
 return svg.replaceAll('id="cpf-', 'id="'+slot+'-cpf-').replaceAll('url(#cpf-', 'url(#'+slot+'-cpf-')
  .replaceAll('role="button" tabindex="0"','').replaceAll('data-live-dimension=', 'data-preview-dimension=');
}
function refresh(record){const {select,button,summary}=record;const disabled=select.matches(':disabled');if(button.disabled!==disabled)button.disabled=disabled;const t=studio.project().tools.find(t=>t.id===Number(select.value));const text=t?'T'+t.id+' · '+t.name+' · '+tr(t.type)+(Number(t.diameter)>0?' · Ø '+t.diameter+' mm':''):tr('Kein passendes Werkzeug gewählt');const key=JSON.stringify([t,t&&studio.holderForTool?.(t.id),tr('Werkzeug')]);
if(record.key!==key){record.key=key;record.thumb.innerHTML=drawing(t,'mini-'+select.id);}
if(summary.textContent!==text)summary.textContent=text;}
function close(){if(!session)return;const s=session;session=null;if(modal.open)modal.close();if(s.button.isConnected)s.button.focus();}
const projectList=-1;
function usedTools(tools){return root.CPFProjectTools.used(studio.project(),tools)}
function inLibrary(tools,library){
 return library===projectList?usedTools(tools):tools.filter(t=>(Number(t.libraryId)||0)===library);
}
function open(select){root.FertigungsstudioFieldHelp?.close();const record=records.get(select);if(!record||select.matches(':disabled'))return;close();const tools=candidates({select}),chosen=tools.find(t=>t.id===Number(select.value));session={select,button:record.button,project:studio.project(),selected:chosen?.id??null,library:chosen&&usedTools(tools).includes(chosen)?projectList:Number(chosen?.libraryId??tools[0]?.libraryId)||0,category:'',search:'',page:0};
modal.innerHTML='<header><h2 id="cpfToolPickerTitle">'+tr('Werkzeug aus Bibliothek wählen')+'</h2><button type="button" id="cpfToolPickerClose" aria-label="'+tr('Abbrechen')+'">✕</button></header><p>'+tr('Werkzeug markieren und mit „Werkzeug benutzen“ übernehmen.')+'</p><div class="cpf-tool-pick-layout"><nav id="cpfToolPickerLibraries" class="cpf-tool-pick-libraries" aria-label="'+tr('Bibliotheken')+'"></nav><section><label>'+tr('Werkzeuge suchen')+'<input type="search" id="cpfToolPickerSearch" placeholder="'+tr('Name, Typ, Nummer oder Durchmesser')+'"></label><p id="cpfToolPickerCount"></p><div class="cpf-tool-pick-table"><table><thead><tr><th>'+tr('Nr.')+'</th><th>'+tr('Grafik')+'</th><th>'+tr('Werkzeug')+'</th><th>Ø mm</th></tr></thead><tbody id="cpfToolPickerRows"></tbody></table></div><div class="cpf-tool-pick-pages"><button type="button" id="cpfToolPickerPrev">◀</button><span id="cpfToolPickerPage"></span><button type="button" id="cpfToolPickerNext">▶</button></div></section><aside id="cpfToolPickerPreview"></aside></div><footer><button type="button" id="cpfToolPickerCancel">'+tr('Abbrechen')+'</button><button type="button" id="cpfToolPickerUse">'+tr('Werkzeug benutzen')+'</button></footer>';
for(const id of ['cpfToolPickerClose','cpfToolPickerCancel'])document.getElementById(id).onclick=close;
document.getElementById('cpfToolPickerSearch').oninput=e=>{if(!session)return;session.search=e.target.value;session.page=0;renderRows();};
document.getElementById('cpfToolPickerPrev').onclick=()=>{session.page--;renderRows();};document.getElementById('cpfToolPickerNext').onclick=()=>{session.page++;renderRows();};
const edit=document.createElement('button');edit.type='button';edit.id='cpfToolPickerEdit';
edit.textContent=root.FertigungsstudioI18n?.getLanguage()==='en'?'Edit tool':'Werkzeug bearbeiten';
document.getElementById('cpfToolPickerUse').before(edit);
edit.onclick=()=>{
 const state=session;if(!state||!state.select.isConnected||state.project!==studio.project())return;
 studio.editInOperation(state.selected,t=>{
  if(state!==session||!state.select.isConnected)return;
  const opt=Array.from(select.options).find(o=>Number(o.value)===t.id);
  if(opt)opt.textContent='T'+t.id+' · '+t.name+' · Ø '+t.diameter+' mm';
  if(state.library!==projectList)state.library=Number(t.libraryId)||0;state.category='';state.page=0;state.search='';
  document.getElementById('cpfToolPickerSearch').value='';
  if(Number(select.value)===t.id)state.edited=true;
  renderLibraries();renderRows();refresh(record);
 });
};
document.getElementById('cpfToolPickerUse').onclick=()=>{const s=session;if(!s)return;const t=candidates(s).find(t=>t.id===s.selected);if(!s.select.isConnected||s.project!==studio.project()||!t){close();return;}const changed=String(s.select.value)!==String(t.id);s.select.value=String(t.id);close();if(changed||s.edited)s.select.dispatchEvent(new Event('change',{bubbles:true}));refresh(record);};renderLibraries();renderRows();modal.showModal();document.getElementById('cpfToolPickerSearch').focus();}
function renderLibraries(){const s=session;if(!s)return;const all=candidates(s),libs=studio.toolLibraries?.()||[],known=new Set(libs.map(l=>Number(l.id)));for(const t of all){const id=Number(t.libraryId)||0;if(!known.has(id)){libs.push({id,name:tr('Ohne Bibliothek')});known.add(id);}}
const nav=document.getElementById('cpfToolPickerLibraries');nav.replaceChildren();const heading=document.createElement('h3');heading.textContent=tr('Bibliotheken');nav.appendChild(heading);
const label=root.FertigungsstudioI18n?.getLanguage()==='en'?'Used in project':'Im Projekt verwendet';
for(const lib of [{id:projectList,name:label},...libs]){const items=inLibrary(all,Number(lib.id)),b=document.createElement('button');b.type='button';b.dataset.pickerLibrary=lib.id;if(lib.id===projectList){b.dataset.projectTools='';b.disabled=!items.length;b.style.fontWeight='600';}b.setAttribute('aria-pressed',String(s.library===Number(lib.id)&&!s.category));b.textContent=lib.name+' ('+items.length+')';b.dataset.cpfNoTranslate='';b.onclick=()=>{s.library=Number(lib.id);s.category='';s.page=0;renderLibraries();renderRows();};nav.appendChild(b);if(Number(lib.id)===s.library){const group=document.createElement('div');group.className='cpf-tool-pick-categories';for(const cat of root.CPFToolCategories?.groups(items)||[]){const c=document.createElement('button');c.type='button';c.dataset.pickerCategory=cat.key;c.setAttribute('aria-pressed',String(s.category===cat.key));c.textContent=tr(cat.label)+' ('+cat.count+')';c.onclick=()=>{s.category=cat.key;s.page=0;renderLibraries();renderRows();};group.appendChild(c);}nav.appendChild(group);}}}
function renderRows(){const s=session;if(!s)return;let tools=inLibrary(candidates(s),s.library);if(s.category)tools=root.CPFToolCategories.filter(tools,s.category);const query=fold(s.search);if(query)tools=tools.filter(t=>fold(['T'+t.id,t.name,t.type,t.diameter,t.holder].join(' ')).includes(query));if(!tools.some(t=>t.id===s.selected))s.selected=null;const pages=Math.max(1,Math.ceil(tools.length/80));s.page=Math.max(0,Math.min(pages-1,s.page));document.getElementById('cpfToolPickerCount').textContent=tr('Passende Werkzeuge')+': '+tools.length;document.getElementById('cpfToolPickerRows').innerHTML=tools.slice(s.page*80,s.page*80+80).map(t=>'<tr tabindex="0" data-picker-tool="'+t.id+'" aria-selected="'+(s.selected===t.id)+'"><td>T'+t.id+'</td><td>'+(root.CPFStandardToolSketch?.svg(t,true)||'')+'</td><td><span data-cpf-no-translate>'+esc(t.name)+'</span><small>'+esc(tr(t.type))+'</small></td><td>'+esc(t.diameter??'—')+'</td></tr>').join('');for(const row of document.querySelectorAll('#cpfToolPickerRows tr')){const choose=()=>{s.selected=Number(row.dataset.pickerTool);for(const r of document.querySelectorAll('#cpfToolPickerRows tr'))r.setAttribute('aria-selected',String(r===row));preview();};row.onmouseenter=row.onfocus=()=>preview(Number(row.dataset.pickerTool));
row.onmouseleave=row.onblur=e=>{
 // Moving to a sibling row must not render the selected tool in between.
 if(e?.relatedTarget?.closest?.('#cpfToolPickerRows tr'))return;
 preview();
};row.onclick=choose;row.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();choose();}};}document.getElementById('cpfToolPickerPage').textContent=(s.page+1)+' / '+pages;document.getElementById('cpfToolPickerPrev').disabled=s.page===0;document.getElementById('cpfToolPickerNext').disabled=s.page===pages-1;delete s.previewId;preview();}
function preview(id){const s=session;if(!s)return;const tools=candidates(s),t=tools.find(t=>t.id===(id??s.selected)),host=document.getElementById('cpfToolPickerPreview');document.getElementById('cpfToolPickerUse').disabled=!tools.some(x=>x.id===s.selected);
const use=document.getElementById('cpfToolPickerUse');document.getElementById('cpfToolPickerEdit').disabled=use.disabled;
let chosen=use.parentElement.querySelector('.cpf-pick-chosen');
if(!chosen){chosen=document.createElement('strong');chosen.className='cpf-pick-chosen';use.before(chosen);}
const label=s.selected==null?'':'T'+s.selected;
if(chosen.textContent!==label)chosen.textContent=label;
if(t&&s.previewId===t.id)return;
s.previewId=t?.id;
if(!t){host.textContent=tr('Kein passendes Werkzeug gewählt');return;}host.scrollTop=0;host.innerHTML='<h3 data-cpf-no-translate>'+esc(t.name)+'</h3>'+drawing(t,'picker')+'<dl>'+[[tr('Werkzeug'),'T'+t.id],[tr('Typ'),tr(t.type)],['Ø',t.diameter===undefined?'—':t.diameter+' mm'],[tr('Schneidenlänge'),t.cutLength===undefined?'—':t.cutLength+' mm'],[tr('Gesamtlänge'),t.totalLength===undefined?'—':t.totalLength+' mm'],[tr('Schneiden'),t.teeth??'—'],[tr('Halter'),t.holder||tr('Kein Halter')]].map(([k,v])=>'<dt>'+esc(k)+'</dt><dd data-cpf-no-translate>'+esc(v)+'</dd>').join('')+'</dl>';}
root.addEventListener('keydown',e=>{if(session&&modal.open&&!document.getElementById('cpfOperationTool')&&e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();close();}},true);document.getElementById('studioDialog').addEventListener('close',e=>{if(session&&!e.target.open)close();});modal.addEventListener('cancel',e=>{e.preventDefault();e.stopPropagation();close();});modal.addEventListener('close',()=>{if(!modal.open)session=null;});

function attachLibraryPreview(){
 const panel=body.querySelector('.cpf-tool-explorer');
 if(!panel||panel.querySelector('#cpfLibraryPreview'))return;
 const rows=panel.querySelectorAll('tr[data-cpf-tool]');
 if(!rows.length)return;
 const selected=panel.querySelector('tr[aria-selected=true]')||rows[0];
 const host=document.createElement('div');
 host.id='cpfLibraryPreview';
 host.setAttribute('role','region');
 host.setAttribute('aria-label',root.FertigungsstudioI18n?.getLanguage()==='en'?'Tool preview':'Werkzeugvorschau');
 panel.append(host);
 const tools=new Map(studio.project().tools.map(t=>[String(t.id),t]));
 function show(row){
  const key=row.dataset.cpfTool,t=tools.get(key);
  if(!t||host.dataset.tool===key)return;
  host.dataset.tool=key;host.scrollTop=0;
  const details=[tr(t.type),t.category==='turn'?t.insert:(t.diameter?'Ø '+t.diameter+' mm':''),t.totalLength?'L '+t.totalLength+' mm':''];
  host.innerHTML='<h3 data-cpf-no-translate>T'+esc(key)+' · '+esc(t.name)+'</h3>'+drawing(t,'library')+'<p>'+esc(details.filter(Boolean).join(' · '))+'</p>';
 }
 for(const row of rows){
  row.addEventListener('mouseenter',()=>show(row));
  row.addEventListener('focusin',()=>show(row));
 }
 const table=panel.querySelector('.cpf-tool-table');
 table.addEventListener('mouseleave',()=>show(selected));
 table.addEventListener('focusout',e=>{if(!table.contains(e.relatedTarget))show(selected);});
 show(selected);
 const scroll=panel.querySelector('.cpf-tool-scroll');
 if(scroll){
  const y=selected.getBoundingClientRect().top-scroll.getBoundingClientRect().top;
  if(y+selected.offsetHeight>scroll.clientHeight)scroll.scrollTop+=y-(scroll.clientHeight-selected.offsetHeight)/2;
 }
}
function attach(){attachLibraryPreview();for(const select of body.querySelectorAll(ids.map(id=>'select#'+id).join(',')+',select[data-cpf-tool-select]')){let record=records.get(select);if(!record){const wrapper=document.createElement('div');wrapper.className='cpf-tool-pick-control';const button=document.createElement('button'),summary=document.createElement('span');button.type='button';button.textContent='Werkzeugliste öffnen';button.dataset.cpfToolPickerFor=select.id;summary.className='cpf-tool-pick-summary';summary.dataset.cpfNoTranslate='';const thumb=document.createElement('span');thumb.className='cpf-tool-pick-thumb';wrapper.append(thumb,button,summary);select.after(wrapper);select.hidden=true;select.style.setProperty('display','none','important');select.tabIndex=-1;record={select,button,summary,thumb};records.set(select,record);button.onclick=e=>{e.preventDefault();e.stopPropagation();open(select);};select.addEventListener('change',()=>refresh(record));}refresh(record);}if(session&&(!session.select.isConnected||session.select.matches(':disabled')||session.project!==studio.project()))close();}
const queue=()=>{if(queued)return;queued=true;queueMicrotask(()=>{queued=false;attach();});};new MutationObserver(queue).observe(body,{childList:true,subtree:true,attributes:true,attributeFilter:['disabled']});document.addEventListener('cpf-language-change',queue);attach();root.CPFToolLibraryPicker={open,close,attach};
})(globalThis);
