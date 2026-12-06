/* Metric cutting-data arithmetic. Units are explicit; no material inference from diameter. */
(function(root){'use strict';const positive=v=>{if(v==null||v==='')return null;const n=Number(v);return Number.isFinite(n)&&n>0&&n<=1000000?n:null;},round=n=>Math.round(n*1000000)/1000000;
function unit(tool){return tool?.category==='turn'||['Bohrer','Gewindebohrer','Zentrierbohrer','Reibahle','Senker','Ausdrehwerkzeug'].includes(tool?.type)?'rev':'tooth';}
function factor(tool){return unit(tool)==='rev'?1:(Number.isInteger(Number(tool?.teeth))&&positive(tool.teeth)?Number(tool.teeth):null);}
function profileFeed(tool,profile={}){const feed=positive(profile.feed??profile.fz);if(!feed)return null;if(tool?.type==='Bohrer'&&profile.feedUnit!=='rev'){const z=positive(tool.teeth);return z?feed*z:null;}return feed;}
function rpm(vc,diameter,limit=null){vc=positive(vc);diameter=positive(diameter);if(!vc||!diameter)return null;const raw=1000*vc/(Math.PI*diameter),cap=positive(limit);return positive(cap?Math.min(raw,cap):raw);}
function speed(n,d){n=positive(n);d=positive(d);return n&&d?positive(Math.PI*d*n/1000):null;}
function tableFeed(n,feed,z=1){n=positive(n);feed=positive(feed);z=positive(z);return n&&feed&&z?positive(n*feed*z):null;}
function chipLoad(feed,n,z=1){feed=positive(feed);n=positive(n);z=positive(z);return feed&&n&&z?positive(feed/(n*z)):null;}
const api={positive,round,unit,factor,profileFeed,rpm,speed,tableFeed,chipLoad};root.CPFCuttingMath=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(globalThis);
