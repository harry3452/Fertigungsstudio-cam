const assert=require('node:assert/strict');
const {plan,def}=require('../modules/strategy-lab-core.js');
const {validate}=require('../modules/path-contract.js');
const base={precision:true,stock:[60,40,15],topZ:14,bottomZ:10,clearance:3,stepdown:1.5,engagement:1,feed:300,plunge:100,returnFeed:450,pitch:1.25,tolerance:.01,rpm:500,holes:[{x:15,y:12,diameter:8},{x:30,y:12,diameter:8}],contour:[[3,3],[35,3],[35,13],[3,13]]};
function path(id,diameter,options={},tool={}){
 const p=plan({...base,id,...options,tool:{id:1,category:'mill',type:def(id).tools[0],diameter,cutLength:12,...tool}});
 validate(p);
 assert(p.preview_only);
 assert.equal(p.moves.at(-1).to[2],18);
 let prev=p.start;
 for(const m of p.moves){
  if(m.motion==='rapid'&&(prev[0]!==m.to[0]||prev[1]!==m.to[1]))assert(prev[2]===18&&m.to[2]===18);
  prev=m.to;
 }
 return p;
}
for(const id of ['ream','bore']){
 const p=path(id,8);
 assert.equal(p.moves.filter(m=>m.feed===450).length,2);
 assert.throws(()=>path(id,6),/Fertigmaß/);
}
const tap=path('tap',8,{leftHand:true});
assert.equal(tap.cutting_feed,625);
assert.equal(tap.strategy_lab.threadHand,'left');
assert.equal(tap.moves.filter(m=>m.event==='reverse-spindle-thread-up').length,2);
assert.throws(()=>path('tap',8,{},{threadPitch:1}),/Gewindesteigung/);
const h=path('bore-helix',3,{springPass:true});
const radii=h.moves.filter(m=>m.to[2]===10&&m.to[0]<20).map(m=>Math.hypot(m.to[0]-15,m.to[1]-12));
assert(Math.max(...radii)<=2.500001&&Math.min(...radii)<.00001);
assert.throws(()=>path('bore-helix',8));
const slot=path('slot',4,{sideAllowance:.5});
assert(slot.moves.every(({to:[x,y]})=>x>=5.5&&x<=32.5&&y>=5.5&&y<=10.5));
assert.equal(path('slot',10).strategy_lab.rows,1);
assert.throws(()=>path('slot',11));
assert.throws(()=>path('slot',4,{contour:[[0,0],[20,0],[10,5],[20,10],[0,10]]}));
for(const external of [false,true]){
 const t=path('thread-mill',5.2,{external});
 assert.equal(t.strategy_lab.pitch,1.25);
 assert.equal(t.strategy_lab.external,external);
 assert(t.moves.some(m=>m.to[2]>10&&m.to[2]<14));
}
assert.throws(()=>path('thread-mill',5.2,{nominalDiameter:12}));
assert(Math.abs(path('chamfer',6,{chamferWidth:.6},{coneAngle:90,tipDiameter:.2}).bottom_z-13.5)<1e-8);
assert.throws(()=>path('chamfer',6,{chamferWidth:4}));
const e=path('engrave',3,{bottomZ:13.8,openLine:true,contour:[[1,1],[9,9]]},{coneAngle:30});
assert.deepEqual(e.moves.at(-1).to,[9,9,18]);
console.log('PASS eight strategy geometries, retracts and rejection cases');