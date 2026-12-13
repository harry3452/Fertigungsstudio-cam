/* Cache projected geometry and batch every visible move; never truncate the final layers. */
(function(root){'use strict';let cache=null;
// Every fillet pass starts at the same rim index. Project the ball
// centre back onto the nominal surface without editing any CAM moves.
function contactLines(path){
 const lines=new Map(),sets=new Map();
 if(!path.simulation_fillets&&!path.strategy_lab?.roundEdge)return lines;
 let previous=path.start;
 for(let i=0;i<path.moves.length;i++){
  const m=path.moves[i],p=m.to,id=m.sim_operation;
  const meta=id==null?path.strategy_lab:path.simulation_fillets?.[id];
  if(meta?.roundEdge&&m.motion==='feed'){
   let state=sets.get(id);
   if(!state){
    const R=meta.rollRadius,r=(m.sim_tool_diameter??path.tool_diameter)/2;
    state={factor:R/(R+r+meta.normalClearance),r,first:[],pass:0,index:0,last:null};
    sets.set(id,state);
   }
   if(previous[2]!==p[2]){state.pass++;state.index=0;state.last=null;}
   if(state.pass===1)state.first.push(p);
   const base=state.first[state.index++],f=state.factor;
   if(base&&f>0&&f<1&&Number.isFinite(meta.tipBottom)){
    const point=[base[0]+(p[0]-base[0])*f,base[1]+(p[1]-base[1])*f,
     meta.tipBottom+state.r+(p[2]-meta.tipBottom)*f];
    if(state.last)lines.set(i,[state.last,point]);
    state.last=point;
   }
  }
  previous=p;
 }
 return lines;
}
let selector,activePath,contacts;
function setDisplayPath(path){
 if(activePath===path)return;
 activePath=path;contacts=null;
 const enabled=path?.simulation_fillets?Object.keys(path.simulation_fillets).length>0:path?.strategy_lab?.roundEdge;
 if(enabled&&!selector){
  const anchor=root.document?.getElementById('studioCut')?.closest('label');
  if(!anchor)return;
  selector=document.createElement('select');selector.id='studioFilletLines';
  const label=document.createElement('label');
  const translate=()=>{
   const en=root.FertigungsstudioI18n?.getLanguage?.()==='en',old=selector.value;
   selector.replaceChildren(new Option(en?'Surface contact':'Sollkontakt','contact'),new Option(en?'Tool tip':'Werkzeugspitze','tip'));
   selector.value=old||'contact';
   label.title=en?'Fillet cutting lines only. Tool and coordinates always follow the tip.':'Nur Schnittlinien der Rundung. Werkzeug und Koordinaten folgen immer der Spitze.';
   selector.setAttribute('aria-label',en?'Fillet lines':'Rundungslinien');
  };
  translate();root.addEventListener('cpf-language-change',translate);
  selector.onchange=()=>root.draw?.();label.append(selector);anchor.after(label);
 }
 if(selector)selector.parentElement.style.display=enabled?'':'none';
}
function render(ctx,path,project,options={}){setDisplayPath(path);
const showContact=options.filletLines?options.filletLines==='contact':selector?.value==='contact';
const moves=path.moves,view=(options.viewKey||'')+(showContact?'/contact':'/tip'),appearance=[moves.length>100000?'long-static':Math.floor((options.progress||0)*moves.length),options.visibilityKey||''].join('/');
if(!cache||cache.path!==path||cache.view!==view){if(showContact&&!contacts)contacts=contactLines(path);
const coordinates=new Float32Array(moves.length*4),categories=new Uint8Array(moves.length);let previous=path.start,a=project(previous);for(let i=0;i<moves.length;i++){const m=moves[i],b=project(m.to),offset=i*4;const pair=showContact&&contacts.get(i);
if(pair){const start=project(pair[0]),end=project(pair[1]);coordinates.set([start.x,start.y,end.x,end.y],offset);}
else coordinates.set([a.x,a.y,b.x,b.y],offset);categories[i]=m.motion==='rapid'?0:m.to[2]!==previous[2]?1:2;a=b;previous=m.to;}cache={path,view,coordinates,categories,appearance:null,groups:[],stats:null};}
if(cache.appearance!==appearance){const groups=new Map(),end=moves.length>100000?0:(options.progress||0)*moves.length;let count=0,last=-1;for(let i=0;i<moves.length;i++){const category=['rapid','lead','cut'][cache.categories[i]],move=moves[i];if(options.visible&&!options.visible(move,category))continue;const color=category==='rapid'?'#ff8383':category==='lead'?'#ffd374':i<end?'#a6ffe0':'#40ffc0',key=category+color;let group=groups.get(key);if(!group){group={path:new root.Path2D(),color,width:category==='cut'?1.25:1.5,dash:category==='rapid'?[6,6]:[]};groups.set(key,group);}const k=i*4;group.path.moveTo(cache.coordinates[k],cache.coordinates[k+1]);group.path.lineTo(cache.coordinates[k+2],cache.coordinates[k+3]);count++;last=i;}cache.groups=[...groups.values()];cache.appearance=appearance;cache.stats={total:moves.length,visible:count,lastIndex:last,batches:groups.size};}
ctx.save();for(const group of cache.groups){ctx.strokeStyle=group.color;ctx.lineWidth=group.width;ctx.setLineDash(group.dash);ctx.stroke(group.path);}ctx.restore();return cache.stats;}
const api={render,setDisplayPath,contactLines,stats:()=>cache?.stats||null,clear:()=>{cache=null;}};root.FertigungsstudioPathRendering=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(globalThis);
