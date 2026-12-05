/* Original schematic SVGs generated from editable nominal geometry. */
(function(root){'use strict';const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),num=(x,f)=>Number.isFinite(Number(x))&&Number(x)>0?Number(x):f;
function svg(t,small=false){const type=t.type||'',turn=t.category==='turn',d=num(t.diameter,8),shaft=num(t.shaftDiameter,d),length=num(t.totalLength,60),cut=num(t.cutLength,20),scale=Math.min(110/length,70/Math.max(d,shaft)),w=d*scale,sw=shaft*scale,h=Math.min(85,cut*scale),top=18,bottom=125,cutTop=bottom-h,fill='#45b997',body='#94aab6',stroke='#38586a';let shapes='';
if(turn){const shank=num(t.shankSize,16),bar=type==='Bohrstange'||type==='Innendrehmeißel',th=bar?18:Math.min(35,shank*1.3);shapes='<rect x="22" y="'+(70-th/2)+'" width="145" height="'+th+'" rx="'+(bar?8:1)+'" fill="'+body+'" stroke="'+stroke+'"/>';if(type==='Stechmeißel')shapes+='<path d="M167 55h30v20h-30z" fill="'+body+'" stroke="'+stroke+'"/><path d="M186 46h14v18h-14z" fill="#dbb762" stroke="'+stroke+'"/>';else if(type==='Gewindedrehmeißel')shapes+='<path d="M163 77l42-35 22 35z" fill="#dbb762" stroke="'+stroke+'"/>';else shapes+='<path d="M156 73l40-32 31 30-42 29z" fill="#dbb762" stroke="'+stroke+'"/><circle cx="190" cy="69" r="5" fill="'+stroke+'"/>';}
else{shapes='<rect x="'+(120-sw/2)+'" y="'+top+'" width="'+sw+'" height="'+Math.max(4,cutTop-top)+'" rx="3" fill="'+body+'" stroke="'+stroke+'"/>';let path;
if(type==='Bohrer'){const tip=Math.min(h*.4,w/(2*Math.tan(num(t.pointAngle,118)*Math.PI/360)));path='M'+(120-w/2)+' '+cutTop+'H'+(120+w/2)+'V'+(bottom-tip)+'L120 '+bottom+'L'+(120-w/2)+' '+(bottom-tip)+'Z';}
else if(type==='Kugelfräser')path='M'+(120-w/2)+' '+cutTop+'H'+(120+w/2)+'V'+(bottom-w/2)+'A'+(w/2)+' '+(w/2)+' 0 0 1 '+(120-w/2)+' '+(bottom-w/2)+'Z';
else if(type==='Fasenfräser')path='M'+(120-w/2)+' '+cutTop+'H'+(120+w/2)+'L120 '+bottom+'Z';
else if(type==='Kegelfräser')path='M'+(120-w*.65)+' '+cutTop+'H'+(120+w*.65)+'L'+(120+w*.3)+' '+bottom+'H'+(120-w*.3)+'Z';
else if(type==='Planfräser')path='M'+(120-w/2)+' '+Math.max(cutTop,bottom-18)+'H'+(120+w/2)+'V'+bottom+'H'+(120-w/2)+'Z';
else path=null;
shapes+=path?'<path d="'+path+'" fill="'+fill+'" stroke="'+stroke+'"/>':'<rect x="'+(120-w/2)+'" y="'+cutTop+'" width="'+w+'" height="'+h+'" rx="'+(type==='Torusfräser'?Math.min(w/3,num(t.radius,.5)*scale):2)+'" fill="'+fill+'" stroke="'+stroke+'"/>';
const thread=/Gewinde/.test(type);for(let i=0;i<(thread?8:3);i++){const y=cutTop+4+(h-10)*i/(thread?8:3);shapes+='<path d="M'+(120-w*.42)+' '+Math.min(bottom-4,y+(thread?2:Math.min(15,h/3)))+'L'+(120+w*.42)+' '+y+'" stroke="'+stroke+'" fill="none" opacity=".8"/>';}
if(type==='Planfräser')for(let i=0;i<3;i++)shapes+='<rect x="'+(120-w/2+i*w/3)+'" y="'+(bottom-6)+'" width="'+(w/5)+'" height="7" fill="#dbb762" stroke="'+stroke+'"/>';
}
return '<svg viewBox="0 0 240 150" role="img" aria-label="'+esc(type+' · schematisch')+'"'+(small?' width="64" height="46"':' style="width:100%;max-height:190px"')+'>'+shapes+(small?'':'<text x="120" y="145" text-anchor="middle" fill="currentColor" font-size="10">'+'<tspan>'+esc(type)+'</tspan> · '+(turn?esc(t.insert||'Schneidplatte'):('Ø '+d+' / L '+length+' mm'))+'</text>')+'</svg>';}
root.CPFStandardToolSketch={svg};if(typeof module==='object'&&module.exports)module.exports={svg};
})(globalThis);
