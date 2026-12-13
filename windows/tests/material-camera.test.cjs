const assert=require('assert/strict'),camera=require('../modules/material-camera.js').create(),sim={min:[0,0,0],max:[80,60,20],bottom:0},p=[30,20,10];
let frame=camera.frame(sim,1000,700,60),q=frame.project(p);assert(Object.values(q).every(Number.isFinite));camera.pan(40,-20);let moved=camera.frame(sim,1000,700,60).project(p);assert(Math.abs(moved.x-q.x-40)<1e-8&&Math.abs(moved.y-q.y+20)<1e-8);camera.wheel(-120,moved.x-500,moved.y-350);let anchored=camera.frame(sim,1000,700,60).project(p);assert(Math.abs(anchored.x-moved.x)<1e-8&&Math.abs(anchored.y-moved.y)<1e-8);camera.orbit(50,-30);assert.notDeepEqual(camera.frame(sim,1000,700,60).project(p),anchored);const s=camera.state();camera.frame(sim,1400,600,60);assert.deepEqual(camera.state(),s);camera.fit();assert.equal(camera.state().zoom,1);assert.equal(camera.state().panX,0);camera.reset('top');assert(Math.abs(camera.frame(sim,1000,700,60).project([30,20,0]).x-camera.frame(sim,1000,700,60).project([30,20,20]).x)<1e-8);console.log('PASS camera orbit, exact pan, cursor-anchored zoom, resize persistence, fit and top projection');
const axes={top:[0,0,1],bottom:[0,0,-1],left:[-1,0,0],right:[1,0,0],front:[0,-1,0],back:[0,1,0]};camera.pan(12,9);camera.wheel(-90);const beforePresets=camera.state();for(const [view,axis]of Object.entries(axes)){assert(camera.preset(view));const f=camera.frame(sim,1000,700,60),a=f.project([20,20,10]),b=f.project(axis.map((v,i)=>[20,20,10][i]+v*5));assert(Math.hypot(a.x-b.x,a.y-b.y)<1e-7,view+' looks along the expected axis');assert(f.forward.every((v,i)=>Math.abs(v-axis[i])<1e-7),view+' faces the expected side');assert.equal(camera.state().zoom,beforePresets.zoom);assert.equal(camera.state().panX,beforePresets.panX);assert.equal(camera.state().panY,beforePresets.panY);}const current=camera.state();assert.equal(camera.preset('unknown'),false);assert.deepEqual(camera.state(),current);console.log('PASS six standard views face the correct axes and preserve zoom/pan');

{
 const api=require('../modules/material-camera.js');
 const nav={state:()=>({yaw:-Math.PI/4,pitch:Math.acos(1/Math.sqrt(3)),roll:0,panX:0,panY:0,zoom:1}),viewport:()=>({x:0,y:0,k:1})};
 const saved=globalThis.FertigungsstudioSTLPicker;
 globalThis.FertigungsstudioSTLPicker={hasModel:()=>true};
 try{
  for(const axis of ['x','y','z']){
   const path={operation:'turning',turning_params:{axis}};
   const frame=api.shared(nav,{}).frame({path,min:[-60,-20,-20],max:[0,20,20],bottom:-20},900,600,20);
   const origin=frame.project([0,0,0]),tip=frame.project([0,20,0]);
   assert(tip.y>origin.y && tip.depth>origin.depth,'near lower side '+axis);
   if(axis==='y'){
    assert(tip.x<origin.x);
    assert(frame.project([0,20,1]).depth>tip.depth,'insert faces viewer');
   }
  }
 }finally{if(saved)globalThis.FertigungsstudioSTLPicker=saved;else delete globalThis.FertigungsstudioSTLPicker;}
 console.log('PASS near-side turning orientation and visible insert on stepped shaft');
}
