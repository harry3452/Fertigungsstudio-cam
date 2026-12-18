/* Permanent bilingual notice for the standard desktop application. */
(function(root){
 'use strict';
 const policy=Object.freeze({exportBlocked:false,machineUseAllowed:false});
 Object.defineProperty(root,'CPFPreviewSafety',{value:policy});
 if(typeof module==='object'&&module.exports)module.exports=policy;
 if(!root.document)return;
 const banner=document.createElement('div');
 banner.id='cpfPreviewSafetyBanner';
 banner.setAttribute('role','note');
 banner.setAttribute('data-cpf-no-translate','');
 banner.style.cssText='flex:none;padding:5px 12px;background:#fff0cd;color:#702b00;border-bottom:1px solid #d56c00;font:600 12px/1.4 Segoe UI,sans-serif;white-space:normal';
 const ribbon=document.querySelector('.studio-ribbon');
 if(ribbon)ribbon.after(banner);else document.body.prepend(banner);
 function render(){
  banner.textContent=root.FertigungsstudioI18n?.getLanguage?.()==='en'
   ?'Software still under development. Check NC code before use. Tests at your own risk.'
   :'Software noch in Entwicklung. NC-Code vor Einsatz prüfen. Tests auf eigene Gefahr.';
 }
 root.addEventListener('cpf-language-change',render);
 render();
})(globalThis);
