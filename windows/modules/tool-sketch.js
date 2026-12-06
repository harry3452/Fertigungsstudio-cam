/* Technical catalogue-style SVG illustrations from editable nominal tool data.
   Holder heads/insert seats are principle geometry, not manufacturer CAD. */
(function(root){'use strict';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const n=(v,f)=>Number.isFinite(Number(v))&&Number(v)>0?Number(v):f,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const fmt=v=>v!==undefined&&v!==null&&v!==''&&Number.isFinite(Number(v))&&Number(v)>=0?String(Math.round(Number(v)*1000)/1000):'—';
const P=(x,y)=>Math.round(x*100)/100+','+Math.round(y*100)/100;
const line=(x1,y1,x2,y2,cls='cpf-td-outline')=>'<line class="'+cls+'" x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'"/>';
const text=(x,y,s,cls='cpf-td-label',anchor='middle')=>'<text class="'+cls+'" x="'+x+'" y="'+y+'" text-anchor="'+anchor+'">'+esc(s)+'</text>';
const path=(d,cls='cpf-td-body')=>'<path class="'+cls+'" d="'+d+'"/>';
const rect=(x,y,w,h,cls='cpf-td-body',rx=0)=>'<rect class="'+cls+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'"/>';
const circle=(x,y,r,cls='cpf-td-body')=>'<circle class="'+cls+'" cx="'+x+'" cy="'+y+'" r="'+r+'"/>';
function dimH(a,b,y,edge,label){return line(a,edge,a,y+7,'cpf-td-dim')+line(b,edge,b,y+7,'cpf-td-dim')+line(a,y,b,y,'cpf-td-dim')+path('M'+P(a+7,y-3)+'L'+P(a,y)+'L'+P(a+7,y+3)+'M'+P(b-7,y-3)+'L'+P(b,y)+'L'+P(b-7,y+3),'cpf-td-dim')+text((a+b)/2,y-8,label);}
function dimV(a,b,x,edge,label){return line(edge,a,x+7,a,'cpf-td-dim')+line(edge,b,x+7,b,'cpf-td-dim')+line(x,a,x,b,'cpf-td-dim')+path('M'+P(x-3,a+7)+'L'+P(x,a)+'L'+P(x+3,a+7)+'M'+P(x-3,b-7)+'L'+P(x,b)+'L'+P(x+3,b-7),'cpf-td-dim')+(x<edge?'<text class="cpf-td-label" transform="translate('+(x-10)+' '+((a+b)/2)+') rotate(-90)" text-anchor="middle">'+esc(label)+'</text>':text(x+10,(a+b)/2+5,label,'cpf-td-label','start'));}
function screw(x,y,r=7){let s=circle(x,y,r,'cpf-td-screw');const pts=Array.from({length:6},(_,i)=>{const a=i*Math.PI/3;return P(x+Math.cos(a)*r*.48,y+Math.sin(a)*r*.48)});return s+'<polygon class="cpf-td-socket" points="'+pts.join(' ')+'"/>';}
function insertShape(code){const first=String(code||'').trim().toUpperCase()[0];if(['C','D','V','T','S','R','W'].includes(first))return first;return null;}
function insert(code,x,y,size,kind='normal',corner=0){
 const shape=kind==='thread'?'thread':kind==='parting'?'parting':insertShape(code);let s='';
 if(['C','D','V'].includes(shape)){const angle={C:80,D:55,V:35}[shape],b=size*Math.tan(angle*Math.PI/360);s='<polygon class="cpf-td-insert" points="'+[P(x-size,y),P(x,y-b),P(x+size,y),P(x,y+b)].join(' ')+'"/>';}
 else if(shape==='T'||shape==='thread')s='<polygon class="cpf-td-insert" points="'+[P(x-size,y),P(x+size/2,y-size*Math.sqrt(3)/2),P(x+size/2,y+size*Math.sqrt(3)/2)].join(' ')+'"/>';
 else if(shape==='S')s=rect(x-size*.7,y-size*.7,size*1.4,size*1.4,'cpf-td-insert',2);
 else if(shape==='R')s=circle(x,y,size*.8,'cpf-td-insert');
 else if(shape==='W'){const pts=Array.from({length:6},(_,i)=>{const a=Math.PI+i*Math.PI/3,r=i%2?size*.72:size;return P(x+Math.cos(a)*r,y+Math.sin(a)*r)});s='<polygon class="cpf-td-insert" points="'+pts.join(' ')+'"/>';}
 else if(shape==='parting')s=rect(x-size*.3,y-size,size*.6,size*2,'cpf-td-insert',2);
 else s=path('M'+P(x-size,y)+'L'+P(x+size*.7,y-size*.6)+'L'+P(x+size*.7,y+size*.6)+'Z','cpf-td-insert');
 if(corner>0)s=s.replace(/<polygon class="cpf-td-insert" points="([^"]+)"\/>/,(_,raw)=>{const pts=raw.split(' ').map(p=>p.split(',').map(Number)),v=pts.map((at,i)=>{const prev=pts[(i+pts.length-1)%pts.length],next=pts[(i+1)%pts.length],a=Math.hypot(prev[0]-at[0],prev[1]-at[1]),b=Math.hypot(next[0]-at[0],next[1]-at[1]),r=Math.min(corner,a/5,b/5);return {at,in:[at[0]+(prev[0]-at[0])*r/a,at[1]+(prev[1]-at[1])*r/a],out:[at[0]+(next[0]-at[0])*r/b,at[1]+(next[1]-at[1])*r/b]};});return '<path class="cpf-td-insert" data-rounded-insert="true" d="M'+P(...v[0].in)+v.map(p=>'Q'+P(...p.at)+' '+P(...p.out)).map((q,i)=>q+'L'+P(...v[(i+1)%v.length].in)).join('')+'Z"/>';});
 return '<g data-insert-shape="'+(shape||'unspecified')+'">'+s+'</g>';
}
function turning(t,small){const bar=['Innendrehmeißel','Bohrstange'].includes(t.type),part=t.type==='Stechmeißel',thread=t.type==='Gewindedrehmeißel',L=n(t.totalLength,125),b=n(bar?t.shaftDiameter:t.shankSize,bar?n(t.diameter,16):16),x0=65,x1=580,th=clamp(b/L*(x1-x0),30,78),cy=196,half=th/2,neck=x0+110,size=part?18:32,shape=insertShape(t.insert),center=x0+(part?size*.3:shape==='S'?size*.7:shape==='R'?size*.8:size),insertHalf=part?size:['C','D','V'].includes(shape)?size*Math.tan({C:80,D:55,V:35}[shape]*Math.PI/360):shape==='T'||thread?size*Math.sqrt(3)/2:shape==='R'?size*.8:shape==='S'?size*.7:size*.65,en=root.FertigungsstudioI18n?.getLanguage?.()==='en',label=(de,english)=>en?english:de;let s='';
if(!small)s+=text(46,27,label('Seitenansicht','Side view'),'cpf-td-view','start');
const sideY=75,sh=bar?th*.75:th*.85;
s+='<g data-turning-contour="side">'+path('M'+P(x0+5,sideY-sh/2-3)+'H'+(neck-28)+'L'+P(neck,sideY-sh/2)+'H'+x1+'V'+(sideY+sh/2)+'H'+(x0+5)+'Z')+rect(x0,sideY-sh/2-9,part?12:50,6,'cpf-td-insert')+'</g>';
s+=line(x0-8,sideY,x1+12,sideY,'cpf-td-center');if(!small)s+=dimV(sideY-sh/2,sideY+sh/2,622,x1,(bar?'Ød = ':'h = ')+fmt(bar?t.shaftDiameter:t.shankSize));
if(!small)s+=text(46,149,label('Draufsicht','Top view'),'cpf-td-view','start');
// One clean holder silhouette; nose retreats behind the active insert tip.
const lower=Math.min(half+10,insertHalf+5),front=x0+9;
const outline=part?'M'+P(front,cy-half-7)+'H'+(neck-28)+'L'+P(neck,cy-half)+'H'+x1+'V'+(cy+half)+'H'+(neck-18)+'L'+P(front,cy+half-5)+'Z':bar?'M'+P(front,cy+5)+'L'+P(center+size*.7,cy-half)+'H'+x1+'V'+(cy+half)+'H'+(neck-18)+'L'+P(center,cy+lower)+'Z':'M'+P(front,cy+5)+'L'+P(center+size*.8,cy-half)+'H'+x1+'V'+(cy+half)+'H'+(neck-18)+'L'+P(center,cy+lower)+'Z';
s+='<g data-turning-contour="top">'+path(outline)+insert(t.insert,center,cy,size,part?'parting':thread?'thread':'normal',Math.min(7,Math.max(0,Number(t.radius)||0)*th/b))+'</g>';
s+=line(x0-10,cy,x1+14,cy,'cpf-td-center');
if(!small){s+=dimH(x0,x1,292,cy+Math.max(half,insertHalf)+10,'L = '+fmt(t.totalLength)+' mm')+dimV(cy-half,cy+half,622,x1,(bar?'Ød = ':'b = ')+fmt(bar?t.shaftDiameter:t.shankSize));
// Radius leader ends at the active nose, away from the lower holder outline.
s+=path('M'+P(x0+3,cy+3)+'L'+P(x0-14,cy+61)+'H'+(x0+76),'cpf-td-dim')+text(x0+82,cy+66,'rε = '+fmt(t.radius),'cpf-td-label','start');
s+=text(45,340,t.insert||label('Schneidplatte nicht angegeben','Insert not specified'),'cpf-td-title','start')+text(45,364,'κr = '+fmt(t.turnAngle)+'°','cpf-td-label','start');
s+=text(692,274,label('Schnitt','Section'),'cpf-td-view')+(bar?circle(692,325,half,'cpf-td-body'):rect(692-half,325-half,th,th,'cpf-td-body'))+line(692-half-6,325,692+half+6,325,'cpf-td-center')+line(692,325-half-6,692,325+half+6,'cpf-td-center');}
return '<g data-turning-style="clean-contour">'+s+'</g>';
}
function rotating(t,small){const d=n(t.diameter,10),ds=n(t.shaftDiameter,d),L=n(t.totalLength,75),lc=n(t.cutLength,25),x0=65,x1=580,cy=112,scale=(x1-x0)/L,cutW=clamp(lc*scale,35,345),cw=clamp(d*scale,16,104),sw=clamp(ds*scale,16,104),end=x0+cutW,thread=/Gewinde/.test(t.type),drill=['Bohrer','Zentrierbohrer'].includes(t.type),face=t.type==='Planfräser';let s='';
 if(!small)s+=text(45,27,'Seitenansicht','cpf-td-view','start');
 s+=rect(end,cy-sw/2,x1-end,sw,'cpf-td-body')+line(end+12,cy-sw/2,end+12,cy+sw/2,'cpf-td-seam');
 let outline;
 if(drill){const tip=clamp(cw/(2*Math.tan(n(t.pointAngle,118)*Math.PI/360)),5,cutW*.5);outline='M'+P(x0,cy)+'L'+P(x0+tip,cy-cw/2)+'H'+end+'V'+(cy+cw/2)+'H'+(x0+tip)+'Z';}
 else if(t.type==='Kugelfräser')outline='M'+P(end,cy-cw/2)+'H'+(x0+cw/2)+'A'+P(cw/2,cw/2)+' 0 0 0 '+P(x0+cw/2,cy+cw/2)+'H'+end+'Z';
 else if(['Fasenfräser','Senker','Gravierstichel'].includes(t.type))outline='M'+P(x0,cy)+'L'+P(end,cy-cw/2)+'V'+(cy+cw/2)+'Z';
 else if(t.type==='Kegelfräser'){const minW=clamp(t.tipDiameter!=null?Number(t.tipDiameter)/d*cw:cw-2*cutW*Math.tan(n(t.coneAngle,3)*Math.PI/180),cw*.02,cw);outline='M'+P(x0,cy-minW/2)+'L'+P(end,cy-cw/2)+'V'+(cy+cw/2)+'L'+P(x0,cy+minW/2)+'Z';}
 else if(t.type==='Torusfräser'){const r=clamp(n(t.radius,.5)*scale,2,Math.min(cw/2,cutW/2));outline='M'+P(end,cy-cw/2)+'H'+(x0+r)+'Q'+P(x0,cy-cw/2)+' '+P(x0,cy-cw/2+r)+'V'+(cy+cw/2-r)+'Q'+P(x0,cy+cw/2)+' '+P(x0+r,cy+cw/2)+'H'+end+'Z';}
 else outline='M'+P(x0,cy-cw/2)+'H'+end+'V'+(cy+cw/2)+'H'+x0+'Z';
 s+=path(outline,'cpf-td-cutting');
 if(!['Fasenfräser','Senker','Gravierstichel','Kegelfräser'].includes(t.type)){
 const start=x0+(drill?Math.min(cw*.6,cutW*.4):t.type==='Kugelfräser'?cw/2:5),usable=Math.max(10,end-start);
 for(let k=0;k<3;k++){const a=cy-cw/2+cw*(k+.6)/3,b=cy-cw/2+cw*(k+.1)/3;s+=path('M'+P(start,a)+'C'+P(start+usable*.3,a+cw*.1)+' '+P(start+usable*.65,b-cw*.1)+' '+P(end-2,b),'cpf-td-flute');}
 }
 if(thread)for(let x=x0+8;x<end-3;x+=10)s+=path('M'+P(x,cy-cw/2)+'l5 5 -5 5v'+Math.max(1,cw-20)+'l5 5 -5 5','cpf-td-thread');
 if(t.catalogShape==='roughing')for(let x=x0+8;x<end-5;x+=12)s+=line(x,cy-cw/2,x+3,cy-cw/2+5,'cpf-td-flute')+line(x,cy+cw/2,x+3,cy+cw/2-5,'cpf-td-flute');
 if(t.type==='Ausdrehwerkzeug')s+=rect(x0-2,cy-cw/2,12,Math.max(7,cw*.25),'cpf-td-insert',1);if(face)for(let i=0;i<3;i++)s+=rect(x0-3,cy-cw/2+7+i*(cw-12)/3,12,Math.max(5,cw/5),'cpf-td-insert',1);
 s+=line(x0-12,cy,x1+12,cy,'cpf-td-center');
 if(!small){s+=dimH(x0,x1,231,cy+Math.max(sw,cw)/2+6,'L = '+fmt(t.totalLength)+' mm')+dimH(x0,end,191,cy+cw/2+3,'lc = '+fmt(t.cutLength));s+=dimV(cy-sw/2,cy+sw/2,613,x1,'Øds = '+fmt(t.shaftDiameter))+dimV(cy-cw/2,cy+cw/2,35,x0,'ØD = '+fmt(t.diameter));
 s+=text(692,269,'Stirnansicht','cpf-td-view');s+=circle(692,325,cw/2,'cpf-td-cutting');const z=clamp(Math.round(n(t.teeth,2)),1,12);for(let i=0;i<z;i++){const a=2*Math.PI*i/z;s+=path('M'+P(692+Math.cos(a)*cw*.13,325+Math.sin(a)*cw*.13)+'Q'+P(692+Math.cos(a+.6)*cw*.35,325+Math.sin(a+.6)*cw*.35)+' '+P(692+Math.cos(a)*cw*.48,325+Math.sin(a)*cw*.48),'cpf-td-flute');}s+=circle(692,325,3,'cpf-td-socket');
 const extra=drill?'σ = '+fmt(t.pointAngle)+'°':thread?'P = '+fmt(t.threadPitch)+' mm':t.type==='Torusfräser'||t.type==='Kugelfräser'?'R = '+fmt(t.radius)+' mm':t.type==='Kegelfräser'||t.type==='Fasenfräser'?'α = '+fmt(t.coneAngle)+'°':'z = '+fmt(t.teeth);s+=text(45,288,extra,'cpf-td-label','start');s+=text(45,322,'ØD / Øds · lc / L','cpf-td-title','start');}
 return s;
}
function svg(t,small=false){t=t||{};const turn=t.category==='turn',type=t.type||'',styles='<style>.cpf-td-paper{fill:#fff;stroke:none}.cpf-td-body{fill:#dedede;stroke:#444;stroke-width:1.35}.cpf-td-cutting{fill:#c5cbd0;stroke:#3f474d;stroke-width:1.4}.cpf-td-insert{fill:#fbd12e;stroke:#464339;stroke-width:1.3;stroke-linejoin:round}.cpf-td-outline{fill:none;stroke:#444;stroke-width:1.2}.cpf-td-seat{fill:#b8b8b8;stroke:#555;stroke-width:1}.cpf-td-clamp{fill:#b6bcc0;stroke:#3f474d;stroke-width:1.1}.cpf-td-screw{fill:#e2d17e;stroke:#48473f;stroke-width:1.2}.cpf-td-socket{fill:#52565a;stroke:none}.cpf-td-dim{stroke:#64696d;stroke-width:.8;fill:none}.cpf-td-center{stroke:#8b9298;stroke-width:.7;stroke-dasharray:12 3 2 3;fill:none}.cpf-td-hidden{stroke:#8b9298;stroke-width:.7;stroke-dasharray:5 4}.cpf-td-flute{stroke:#515c64;stroke-width:1.1;fill:none}.cpf-td-thread{stroke:#626c74;stroke-width:.9;fill:none}.cpf-td-seam{stroke:#84898d;stroke-width:.8}.cpf-td-hatch{stroke:#999;stroke-width:.7}.cpf-td-label{fill:#454b50;font:14px Arial,sans-serif}.cpf-td-view{fill:#6c747a;font:13px Arial,sans-serif;letter-spacing:.5px}.cpf-td-title{fill:#31383d;font:600 16px Arial,sans-serif}.cpf-td-note{fill:#757d83;font:12px Arial,sans-serif}</style>';
 const content=turn?turning(t,small):rotating(t,small),view=small?(turn?'45 143 560 105':'45 48 560 135'):'0 0 760 430';
 return '<svg xmlns="http://www.w3.org/2000/svg" data-cpf-tool-drawing="technical-v2" role="img" viewBox="'+view+'" aria-label="'+esc(type+' · technische Prinzipskizze')+'"'+(small?' width="100" height="44"':' style="width:100%;height:auto;max-height:430px"')+'>'+styles+rect(0,0,760,430,'cpf-td-paper')+content+(small?'':line(35,384,725,384,'cpf-td-dim')+'<text x="45" y="405" class="cpf-td-title"><tspan>'+esc(type)+'</tspan></text>'+text(725,405,'Prinzipskizze · nicht maßstäblich','cpf-td-note','end'))+'</svg>';
}
root.CPFStandardToolSketch={svg,insertShape};if(typeof module==='object'&&module.exports)module.exports={svg,insertShape};
})(globalThis);
