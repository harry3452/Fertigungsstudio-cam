/* CNC PathForge Studio - application preferences, independent of machining data. */
(()=>{'use strict';
 const studio=globalThis.FertigungsstudioStudio,nav=document.getElementById('studioMenus');
 if(!studio||!nav||document.getElementById('cpfSettingsDialog'))return;
 const key='cpf-program-settings-v1',themeKey='fertigungsstudio-ui-theme-v1';
 const defaults={theme:'light',scale:100,density:'normal',treeWidth:250,accent:'default',fieldHelp:true,language:'de'};
 const themes=['light','dark','system'],scales=[90,100,110,125],colors={default:'',blue:'#3988d9',green:'#07815b',orange:'#bf650d',purple:'#865dcc'};
 function normalize(x){return {language:['de','en','system'].includes(x?.language)?x.language:'de',theme:themes.includes(x?.theme)?x.theme:defaults.theme,scale:scales.includes(Number(x?.scale))?Number(x.scale):100,density:x?.density==='compact'?'compact':'normal',treeWidth:[210,250,300,350].includes(Number(x?.treeWidth))?Number(x.treeWidth):250,accent:Object.hasOwn(colors,x?.accent)?x.accent:'default',fieldHelp:x?.fieldHelp!==false};}
 let prefs;try{const raw=JSON.parse(localStorage.getItem(key)||'null');prefs=normalize(raw||{theme:localStorage.getItem(themeKey)||'light'});}catch{prefs={...defaults};}
 const system=matchMedia('(prefers-color-scheme: dark)');
 const style=document.createElement('style');style.id='cpfProgramSettingsStyle';style.textContent=`
 body.studio-ready .studio-ribbon,body.studio-ready .studio-tree,body.studio-ready .studio-info,body.studio-ready .studio-modal{zoom:var(--cpf-interface-scale,1)}
 body.studio-ready .studio-tree{width:var(--cpf-tree-width,250px)}
 body.studio-ready[data-cpf-density="compact"] .studio-menu-tile{width:78px;min-height:58px;gap:3px}
 body.studio-ready[data-cpf-density="compact"] .studio-menu-tile svg{width:25px;height:25px}
 body.studio-ready[data-cpf-density="compact"] .studio-ribbon{min-height:66px}
 #cpfSettingsDialog .cpf-settings-intro{margin-top:0}#cpfSettingsDialog label{font-size:13px}
 #cpfSettingsDialog .cpf-settings-summary{border:1px solid var(--studio-line);padding:12px;border-radius:7px;background:var(--studio-bg);margin:16px 0}
 #cpfSettingsDialog [role="status"]{color:var(--studio-muted);min-height:1.4em}
 @media(max-width:680px){#cpfSettingsDialog .studio-modal-grid{grid-template-columns:1fr}}
 `;document.head.appendChild(style);
 function apply(){
  globalThis.FertigungsstudioI18n?.setLanguage(prefs.language,{persist:false});const body=document.body;body.style.setProperty('--cpf-interface-scale',String(prefs.scale/100));body.style.setProperty('--cpf-tree-width',prefs.treeWidth+'px');body.dataset.cpfDensity=prefs.density;body.dataset.cpfFieldHelp=String(prefs.fieldHelp);window.dispatchEvent(new CustomEvent("cpf-field-help-change",{detail:prefs.fieldHelp}));
  if(colors[prefs.accent])body.style.setProperty('--studio-accent',colors[prefs.accent]);else body.style.removeProperty('--studio-accent');
  studio.setTheme(prefs.theme==='system'?(system.matches?'dark':'light'):prefs.theme);
  window.dispatchEvent(new Event('resize'));
 }
 const dialog=document.createElement('dialog');dialog.id='cpfSettingsDialog';dialog.className='studio-modal';document.body.appendChild(dialog);
 const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const select=(name,id,options,value)=>'<label>'+escape(name)+'<select id="'+id+'">'+options.map(([v,label])=>'<option value="'+v+'" '+(String(v)===String(value)?'selected':'')+'>'+escape(label)+'</option>').join('')+'</select></label>';
 function form(draft){dialog.innerHTML='<div class="studio-modal-head"><h2>Programmeinstellungen</h2><button type="button" data-cpf-setting="cancel" aria-label="Schließen">✕</button></div><p class="cpf-settings-intro">Passe die Oberfläche an deinen Arbeitsplatz an.</p><h3>Sprache</h3><div class="studio-modal-grid">'+select('Sprache','cpf-pref-language',[['de','Deutsch'],['en','English'],['system','Wie Windows']],draft.language)+'</div><h3>Darstellung</h3><div class="studio-modal-grid">'+select('Design','cpf-pref-theme',[['light','Hell'],['dark','Dunkel'],['system','Wie Windows']],draft.theme)+select('Akzentfarbe','cpf-pref-accent',[['default','Zum Design passend'],['blue','Blau'],['green','Grün'],['orange','Orange'],['purple','Violett']],draft.accent)+'</div><h3>Bedienoberfläche</h3><div class="studio-modal-grid">'+select('Größe der Oberfläche','cpf-pref-scale',scales.map(x=>[x,x+' %']),draft.scale)+select('Kachelgröße','cpf-pref-density',[['normal','Normal'],['compact','Kompakt']],draft.density)+select('Breite des Bearbeitungsbaums','cpf-pref-tree',[210,250,300,350].map(x=>[x,x+' px']),draft.treeWidth)+select('Feldhilfen anzeigen','cpf-pref-help',[['on','Ein'],['off','Aus']],draft.fieldHelp?'on':'off')+'</div><h3>Diagnose</h3><button type="button" onclick="CPFDiagnostics.open()">Diagnose öffnen / Open diagnostics</button><h3>Maschinen</h3><button type="button" id="cpf-manage-machines">Maschinen verwalten</button><button type="button" id="cpf-post-manage">'+(globalThis.FertigungsstudioI18n?.getLanguage?.()==='en'?'Post processors':'Postprozessoren')+'</button><div class="cpf-settings-summary">Die Auswahl wird nach dem Speichern sofort übernommen und für den nächsten Programmstart auf diesem PC behalten.</div><p role="status" id="cpf-settings-status"></p><div class="studio-modal-actions"><button type="button" class="primary" data-cpf-setting="save">Speichern</button><button type="button" data-cpf-setting="cancel">Abbrechen</button><button type="button" data-cpf-setting="reset">Standardwerte</button></div>';}
 function open(){form(prefs);if(!dialog.open)dialog.showModal();}
 dialog.addEventListener('click',e=>{const action=e.target.closest('[data-cpf-setting]')?.dataset.cpfSetting;if(!action)return;
  if(action==='cancel'){dialog.close();return;}if(action==='reset'){form(defaults);document.getElementById('cpf-settings-status').textContent='Standardwerte ausgewählt. Zum Übernehmen speichern.';return;}
  if(action==='save'){
   const get=id=>document.getElementById(id).value,next=normalize({language:get('cpf-pref-language'),theme:get('cpf-pref-theme'),accent:get('cpf-pref-accent'),scale:get('cpf-pref-scale'),density:get('cpf-pref-density'),treeWidth:get('cpf-pref-tree'),fieldHelp:get('cpf-pref-help')==='on'});
   try{localStorage.setItem(key,JSON.stringify(next));}catch{document.getElementById('cpf-settings-status').textContent='Einstellungen konnten nicht gespeichert werden. Bitte den lokalen Speicher prüfen.';return;}
   prefs=next;apply();dialog.close();const info=document.getElementById('studioInfo');if(info)info.textContent='Programmeinstellungen gespeichert.';
  }
 });
 const wrap=document.createElement('div');wrap.className='studio-menu-wrap';const button=document.createElement('button');button.type='button';button.className='studio-menu-tile';button.dataset.studioMenu='Einstellungen';button.setAttribute('aria-haspopup','dialog');button.setAttribute('aria-controls',dialog.id);button.title='Programm anpassen';button.innerHTML='<svg class="cam-icon" viewBox="0 0 32 32" aria-hidden="true"><path class="face" d="M13 3h6l1 4 3 2 4-1 3 5-3 3v3l3 3-3 5-4-1-3 2-1 3h-6l-1-3-3-2-4 1-3-5 3-3v-3l-3-3 3-5 4 1 3-2Z" transform="translate(0 -1) scale(1 .94)"/><circle cx="16" cy="15" r="5"/></svg><span>Einstellungen</span>';
 button.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();open();});wrap.appendChild(button);nav.insertBefore(wrap,nav.querySelector('[data-studio-menu=Setup]').closest('.studio-menu-wrap'));
 system.addEventListener('change',()=>{if(prefs.theme==='system')apply();});
 // Keep the existing quick light/dark buttons consistent with these preferences.
 document.addEventListener('click',e=>{const theme=e.target.closest('[data-theme]')?.dataset.theme;if(theme!=='light'&&theme!=='dark')return;prefs={...prefs,theme};try{localStorage.setItem(key,JSON.stringify(prefs));}catch{};});
 apply();
})();