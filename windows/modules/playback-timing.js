/* Preview timing from geometric length and mm/min feed. No acceleration model. */
(function(root){'use strict';
 const valid=n=>typeof n==='number'&&Number.isFinite(n),positive=n=>valid(Number(n))&&Number(n)>0&&Number(n)<=1000000?Number(n):null;
 function build(data){if(!data||!Array.isArray(data.moves)||data.moves.length>(((data.geometry_source==='adaptive-open-stock-trochoidal'||data.adaptive_preview===true)&&data.preview_only===true)?500000:100000)||!Array.isArray(data.start)||data.start.length!==3||!data.start.every(valid))throw Error('Invalid preview path');const ends=new Float64Array(data.moves.length+1);let from=data.start,assumed=false;
  for(let i=0;i<data.moves.length;i++){const m=data.moves[i],to=m.to;if(!Array.isArray(to)||to.length!==3||!to.every(valid)||!from.every(valid))throw Error('Invalid preview point');const length=Math.hypot(to[0]-from[0],to[1]-from[1],to[2]-from[2]);let rate;
   if(m.motion==='rapid')rate=positive(m.sim_rapid_feed)??positive(data.rapid_feed);
   else if(Math.abs(to[2]-from[2])>1e-9)rate=positive(m.sim_plunge_feed)??positive(data.plunge_feed)??positive(m.sim_cutting_feed)??positive(data.cutting_feed);
   else rate=positive(m.sim_cutting_feed)??positive(data.cutting_feed);
   if(!rate){rate=m.motion==='rapid'?1800:Math.abs(to[2]-from[2])>1e-9?180:600;if(length>0)assumed=true;}
   ends[i+1]=ends[i]+length*60/rate;from=to;
  }
  return {ends,count:data.moves.length,duration:ends[ends.length-1],assumed};
 }
 function at(model,seconds){const n=model.count,t=Math.max(0,Math.min(model.duration,seconds));if(!n||t>=model.duration)return n;let lo=0,hi=n;while(lo<hi){const mid=(lo+hi)>>1;if(model.ends[mid+1]<=t)lo=mid+1;else hi=mid;}if(lo>=n)return n;const dt=model.ends[lo+1]-model.ends[lo];return lo+(dt>0?(t-model.ends[lo])/dt:0);}
 function time(model,position){const p=Math.max(0,Math.min(model.count,position)),i=Math.floor(p);return i>=model.count?model.duration:model.ends[i]+(p-i)*(model.ends[i+1]-model.ends[i]);}
 root.FertigungsstudioPlaybackTiming={build,at,time};if(typeof module==='object'&&module.exports)module.exports={build,at,time};
})(globalThis);