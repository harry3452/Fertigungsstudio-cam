/* Derived library categories: filtering only; never moves or rewrites tools. */
(function(root){'use strict';
const definitions=[
 ['endmill','Schaftfräser','End mills','Schaftfräser','mill'],['roughing','Schruppfräser','Roughing end mills','Schaftfräser','mill'],['ball','Kugelfräser','Ball end mills','Kugelfräser','mill'],['torus','Torusfräser','Corner-radius cutters','Torusfräser','mill'],['face','Planfräser','Face mills','Planfräser','mill'],['taper','Kegelfräser','Tapered cutters','Kegelfräser','mill'],['chamfer','Fasenfräser','Chamfer cutters','Fasenfräser','mill'],['threadmill','Gewindefräser','Thread mills','Gewindefräser','mill'],['tap','Gewindebohrer','Taps','Gewindebohrer','mill'],
 ['drill-hss','HSS-Bohrer','HSS drills','Bohrer','mill','HSS'],['drill-hsse','HSSE-Co-Bohrer','HSSE-Co drills','Bohrer','mill','HSSE-Co'],['drill-carbide','VHM-Bohrer','Solid-carbide drills','Bohrer','mill','VHM'],['drill','Weitere Bohrer','Other drills','Bohrer','mill'],
 ['turn-external','Außendrehmeißel','External turning tools','Außendrehmeißel','turn'],['turn-internal','Innendrehmeißel','Internal turning tools','Innendrehmeißel','turn'],['turn-parting','Stechmeißel','Parting tools','Stechmeißel','turn'],['turn-thread','Gewindedrehmeißel','Thread turning tools','Gewindedrehmeißel','turn'],['boring','Bohrstangen','Boring bars','Bohrstange','turn'],['other','Sonstige Werkzeuge','Other tools',null,null]
].map(([key,label,en,type,category,substrate])=>({key,label,en,type,category,substrate}));
function key(tool){if(tool?.type==='Bohrer')return ({HSS:'drill-hss','HSSE-Co':'drill-hsse',VHM:'drill-carbide'})[tool.substrate]||'drill';if(tool?.type==='Schaftfräser'&&tool.catalogShape==='roughing')return 'roughing';return definitions.find(d=>d.type===tool?.type)?.key||'other';}
function groups(tools){return definitions.map(d=>({...d,count:tools.filter(t=>key(t)===d.key).length})).filter(d=>d.count>0);}
function filter(tools,category){return category?tools.filter(t=>key(t)===category):tools.slice();}
function draft(category){const d=definitions.find(d=>d.key===category);return d?.type?{category:d.category,type:d.type,...(d.substrate?{substrate:d.substrate}:{}),...(category==='roughing'?{catalogShape:'roughing'}:{})}:{};}
const api={definitions,key,groups,filter,draft};root.CPFToolCategories=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(globalThis);
