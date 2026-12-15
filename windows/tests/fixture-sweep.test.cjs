'use strict';
const assert=require('node:assert/strict');
const {check}=require('../modules/assembly-collision.js');
const tool={id:1,category:'mill',type:'Schaftfräser',diameter:2,shaftDiameter:2,cutLength:5,totalLength:50,stickout:20};
const stock={min:[0,0,0],max:[20,20,10]};
const fixture={name:'jaw',min:[9,10,21],max:[10,11,22]};
const input=(start,to,box=fixture)=>({tool,holder:{diameter:12,length:20},fixtures:[box],
 path:{operation:'facing',stock,tool_number:1,start,moves:[{motion:'rapid',to,sim_operation:8}]}});
const run=(start,to,step,box)=>check(input(start,to,box),{step}).findings.find(f=>f.against==='fixture:jaw');
for(const step of [.05,.5,5]){
 const hit=run([0,10,20],[20,10,20],step);
 assert.equal(hit.part,'cutting');assert.equal(hit.operationId,8);
 assert(Math.abs(hit.fraction-.4)<1e-6);
 assert(!run([0,8.99,20],[20,8.99,20],step));
 assert(Math.abs(run([20,10,20],[0,10,20],step).fraction-.45)<1e-6);
 assert(Math.abs(run([0,9,20],[20,9,20],step).fraction-.45)<1e-5);
 assert(!run([8.2,9.2,20],[8.2,9.2,20],step));
 assert.equal(run([9,10,20],[9,10,20],step).fraction,0);
 assert(Math.abs(run([9,10,30],[9,10,20],step).fraction-.8)<1e-6);
 assert(!run([0,10,20],[20,10,30],step));
 assert.equal(run([0,10,20],[20,10,20],step,{...fixture,min:[9,10,30],max:[10,11,31]}).part,'shank');
 assert.equal(run([0,10,20],[20,10,20],step,{...fixture,min:[9,10,41],max:[10,11,42]}).part,'holder');
}
assert(!check(input([0,10,20],[20,10,20]),{maxTests:1}).complete);
console.log('PASS continuous fixture sweep, contact fractions, corner clearance, tangency, Z, shaft, holder, budget');
// Independent oracle: minimize the convex distance to the finite cutter cylinder.
let seed=31015;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
function oracle(a,b){
 function gap(t){
  const [x,y,z]=a.map((v,k)=>v+(b[k]-v)*t);
  return Math.max(Math.hypot(Math.max(9-x,x-10,0),Math.max(10-y,y-11,0))-1,21-z-5,z-22);
 }
 let l=0,r=1;
 for(let i=0;i<80;i++){const u=(2*l+r)/3,v=(l+2*r)/3;if(gap(u)<gap(v))r=v;else l=u;}
 if(gap((l+r)/2)>0)return null;
 l=0;
 for(let i=0;i<60;i++){const m=(l+r)/2;if(gap(m)>0)l=m;else r=m;}
 return r;
}
let hits=0;
for(let i=0;i<1000;i++){
 const point=()=>[5+rand()*10,5+rand()*10,12+rand()*15],a=point(),b=point();
 const t=oracle(a,b),report=check(input(a,b),{step:5});
 assert(report.complete);
 const found=report.findings.find(f=>f.part==='cutting'&&f.against==='fixture:jaw');
 if(t===null)assert(!found);else{hits++;assert(found&&Math.abs(found.fraction-t)<1e-5);}
}
assert(hits>100&&hits<900);
console.log('PASS independent distance check for 1000 oblique moves, contacts',hits);
