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
