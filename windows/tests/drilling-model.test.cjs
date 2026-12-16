const fs=require('fs');const a=require('assert/strict');const m=require('../modules/drilling-model.js');
const base={holes:[{center:[10,10],diameter:8,z:10}],stock:[40,30,12],tool:{id:2,diameter:8,cutLength:30},depth:4,step:2,feed:100,clearance:5,mode:'simple',heightReference:'model'};
const before=JSON.stringify(base),p=m.calculate(base);a.equal(p.bottom_z,6);a.deepEqual(p.moves.map(x=>x.to[2]),[17,6,17]);a.equal(JSON.stringify(base),before);
a.equal(m.calculate({...base,step:NaN}).bottom_z,6);
a.deepEqual(m.calculate({...base,mode:'peck'}).moves.map(x=>x.to[2]),[17,8,17,6,17]);
a.equal(m.calculate({...base,holes:[...base.holes,{center:[25,10],diameter:8,z:8}]}).bottom_z,4);
a.throws(()=>m.calculate({...base,heightReference:'stock'}));a.throws(()=>m.calculate({...base,depth:11}));a.throws(()=>m.calculate({...base,holes:[...base.holes,...base.holes]}));a.throws(()=>m.calculate({...base,mode:'peck',step:0}));
a.equal(m.calculate({...base,heightReference:'stock',holes:[{...base.holes[0],z:12}]}).bottom_z,8);
const points=Array.from({length:64},(_,i)=>[10+4*Math.cos(i*Math.PI/32),10+4*Math.sin(i*Math.PI/32)]);a(Math.abs(m.fromLoop({points,z:10,side:'inside'}).diameter-8)<1e-8);a.throws(()=>m.fromLoop({points,z:10,side:'outside'}));
console.log('PASS drilling: local model depth, stock compatibility, per-hole targets, simple/peck endpoints, immutable inputs and invalid geometry');

const chip=m.calculate({...base,mode:'chipbreak',retract:.5});a.deepEqual(chip.moves.map(x=>x.to[2]),[17,8,8.5,6,17]);a.equal(chip.drill_retract_mm,.5);a.throws(()=>m.calculate({...base,mode:'chipbreak',retract:3}));a.throws(()=>m.calculate({...base,mode:'chipbreak',retract:0}));console.log('PASS chip breaking: short intermediate lift, final clearance, invalid lift rejected');

const post=require('../modules/mach4-strategies.js'),op={kind:'drilling',drilling:{...base,tool:'2',retract:.5,mode:'chipbreak',heightReference:'model'}},project={stock:{x:40,y:30,z:12}};post.verify({operation:op,path:chip,tool:base.tool,project});const bad=structuredClone(chip);bad.moves[2].to[2]=17;a.throws(()=>post.verify({operation:op,path:bad,tool:base.tool,project}));console.log('PASS post verifies chip-breaking movements and rejects altered intermediate retract');

const drill={...base.tool,pointAngle:118},full=m.calculate({...base,tool:drill,depth:10,through:true,extra:.2});const tip=4/Math.tan(59*Math.PI/180);a(Math.abs(full.bottom_z+tip+.2)<1e-10);a.equal(full.drill_targets[0].nominalBottomZ,0);a.equal(full.drill_targets[0].bottomZ,full.bottom_z);require('../modules/path-contract.js');globalThis.CamPathData.validate(full);const fullop={kind:'drilling',drilling:{...base,tool:'2',depth:10,through:true,extra:.2}};post.verify({operation:fullop,path:full,tool:drill,project});a.throws(()=>m.calculate({...base,tool:{...drill,pointAngle:0},through:true}));a.throws(()=>m.calculate({...base,tool:{...drill,cutLength:11},depth:10,through:true}));const illegal=structuredClone(full);delete illegal.drill_breakthrough;a.throws(()=>globalThis.CamPathData.validate(illegal));a.equal(m.fromLoop({points,z:0,side:'inside'}).ref.z,0);console.log('PASS lower-edge Z reference and angle-derived full-diameter breakthrough, contract and post; invalid angle/reach rejected');

const combined={...full,operation:'facing',format:'fertigungsstudio-facing-v1',preview_only:true,simulation_drill_breakthrough:[{id:7,allowance:tip+.2}],moves:full.moves.map(v=>({...v,sim_operation:7}))};globalThis.CamPathData.validate(combined);const other=structuredClone(combined);other.moves[1].sim_operation=8;a.throws(()=>globalThis.CamPathData.validate(other));console.log('PASS combined simulation permits only assigned drilling breakthrough sections');

const two=m.calculate({...base,tool:drill,depth:10,through:true,extra:.2,holes:[...base.holes,{center:[25,10],diameter:8,z:10}]});a.equal(two.moves[1].to[2],full.bottom_z);a.deepEqual(two.moves[2],{motion:'rapid',to:[10,10,17]});a.deepEqual(two.moves[3],{motion:'rapid',to:[25,10,17]});a(Math.abs(two.moves[1].to[2]+tip+.2)<1e-10);console.log('PASS full diameter exits underside, then axial retract, then transfer to next hole at clearance');

{
 const tool={...base.tool,type:'Schaftfräser',category:'mill',radius:0};
 const path=m.calculate({...base,tool});
 a.equal(path.bottom_z,6);a.equal(path.drill_tip_compensation_mm,0);a.equal(path.preview_only,true);
 for(const opts of [{through:true},{depth:10},{tool:{...tool,diameter:6}},{tool:{...tool,radius:.5}},{tool:{...tool,centerCutting:false}}])a.throws(()=>m.calculate({...base,tool,...opts}));
 const through={...base,tool,depth:10,through:true,extra:.2};
 for(const mode of ['simple','peck','chipbreak']){
  const d=m.calculate({...through,mode});
  a.equal(d.bottom_z,-.2);a.equal(d.drill_tip_compensation_mm,0);
  a.equal(d.preview_only,true);a.equal(d.moves.at(-1).to[2],17);
  const validate=require('../modules/path-contract.js').validate;
  validate(d);a.throws(()=>validate({...d,drill_extra_mm:.1}));
 }
 for(const change of [{extra:0},{extra:-.1},{depth:10.1},{tool:{...tool,cutLength:10}}])a.throws(()=>m.calculate({...through,...change}));
 console.log('PASS flat mill blind depth and incompatible selections');
}

{
 const tool={...base.tool,type:'Zentrierbohrer',pointAngle:90,diameter:10};
 const opts={...base,tool,mode:'spot',depth:1};
 const spot=m.calculate(opts);
 a.equal(spot.bottom_z,9);a.equal(spot.drill_step_mm,null);a.equal(spot.preview_only,true);
 for(const change of [{through:true},{depth:4.5},{tool:base.tool},{mode:'peck'}])a.throws(()=>m.calculate({...opts,...change}));
 console.log('PASS spot drill accepts wider shank, checks cone engagement and rejects breakthrough');
}
