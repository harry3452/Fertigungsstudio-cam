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
function turning(t,small){
 const v=(root.CPFAssemblyGeometry||require('./assembly-geometry.js')).turnView(t),en=root.FertigungsstudioI18n?.getLanguage?.()==='en';
 const pts=[...v.head,...v.shaft,...v.plate],lo=Math.min(...pts.map(p=>p[0])),hi=Math.max(...pts.map(p=>p[0])),k=Math.min(510/v.L,90/(hi-lo)),x=65,y=196-k*(lo+hi)/2,end=x+k*v.L;
 function draw(x,y,k,detail){
  const shape=(list,fill,attr='')=>'<path '+attr+' d="M'+list.map(([u,z])=>P(x+k*z,y+k*u)).join('L')+'Z" fill="'+fill+'" stroke="#253746" stroke-width="1.25" stroke-linejoin="round"/>';
  return shape(detail?v.shaft.map(([x,y])=>[x,Math.min(y,v.h+v.w*.32)]):v.shaft,v.roundShank?'url(#turnSteel)':'#9eacb5')+shape(v.head,'#899fae')+shape(v.plate,'url(#turnGold)','data-insert-shape="'+v.kind+'"');
 }
 let s='<defs><linearGradient id="turnSteel" x2="0" y2="100%"><stop stop-color="#526a7c"/><stop offset=".35" stop-color="#dce6ec"/><stop offset="1" stop-color="#718899"/></linearGradient><linearGradient id="turnGold" x2=".4" y2="1"><stop stop-color="#fff1a2"/><stop offset=".7" stop-color="#efba35"/><stop offset="1" stop-color="#bd8216"/></linearGradient></defs>'+draw(x,y,k,false);
 if(small)return s;
 const top=70-k*v.H/2,bottom=top+k*v.H;
 s+=text(46,23,en?'Side view':'Seitenansicht','cpf-td-view','start')+path('M'+P(x+v.depth*k*.32,top+v.th*k)+'L'+P(x+v.h*k,top)+'H'+end+'V'+bottom+'H'+(x+v.depth*k*.32)+'Z')+rect(x,top,v.depth*k,v.th*k,'cpf-td-insert')+dimV(top,bottom,end+22,end,'h = '+fmt(v.H));
 s+=text(46,138,en?'Top view':'Draufsicht','cpf-td-view','start')+dimH(x,end,275,246,'L = '+fmt(v.L)+' mm');
 const a=y+k*v.shaft[2][0],b=y+k*v.shaft[3][0];
 s+=dimV(Math.min(a,b),Math.max(a,b),end+22,end,(v.roundShank?'Ø ':'b = ')+fmt(v.w));
 s+=text(48,316,t.insert||'—','cpf-td-title','start')+text(48,346,'rε = '+fmt(t.radius)+' mm   ·   κr = '+fmt(t.turnAngle)+'°','cpf-td-label','start');
 const z=Math.min(175/(v.h+v.w*.32),80/(hi-lo));
 return s+text(335,330,'Detail','cpf-td-view')+draw(380,331-z*(lo+hi)/2,z,true);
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
