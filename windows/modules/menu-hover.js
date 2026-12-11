/* Hover dropdowns on the main toolbar. Direct commands remain click-only. */
(function(root){'use strict';const nav=document.getElementById('studioMenus'),popup=document.getElementById('studioMenuPopup');if(!nav||!popup)return;
const selector='.studio-menu-tile[aria-haspopup="menu"]';let openTimer=null,closeTimer=null,hoverClick=null;
function cancel(){clearTimeout(openTimer);clearTimeout(closeTimer);openTimer=closeTimer=null;}
function close(){cancel();popup.hidden=true;hoverClick=null;nav.querySelectorAll(selector).forEach(b=>b.setAttribute('aria-expanded','false'));}
function later(){clearTimeout(closeTimer);closeTimer=setTimeout(close,320);}
nav.addEventListener('pointerover',e=>{if(e.pointerType==='touch')return;const tile=e.target.closest(selector);if(!tile||tile.contains(e.relatedTarget))return;cancel();if(tile.disabled||document.querySelector('dialog:modal'))return;openTimer=setTimeout(()=>{openTimer=null;if(!tile.isConnected||tile.disabled||document.querySelector('dialog:modal'))return;if(popup.hidden||tile.getAttribute('aria-expanded')!=='true'){tile.onclick?.();if(!popup.hidden)hoverClick=tile;}},150);});
nav.addEventListener('pointerout',e=>{if(e.pointerType==='touch')return;const tile=e.target.closest(selector);if(!tile||tile.contains(e.relatedTarget))return;clearTimeout(openTimer);openTimer=null;if(!popup.contains(e.relatedTarget))later();});
popup.addEventListener('pointerenter',()=>clearTimeout(closeTimer));popup.addEventListener('pointerleave',e=>{if(!e.relatedTarget?.closest?.(selector))later();});
document.addEventListener('click',e=>{const tile=e.target.closest(selector);cancel();if(tile&&tile===hoverClick&&!popup.hidden&&tile.getAttribute('aria-expanded')==='true'&&e.detail>0){hoverClick=null;e.preventDefault();e.stopImmediatePropagation();return;}hoverClick=null;},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape')close();},true);root.addEventListener('blur',close);root.addEventListener('resize',close);
})(globalThis);
