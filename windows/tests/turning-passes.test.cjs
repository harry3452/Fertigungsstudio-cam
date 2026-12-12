const assert=require('node:assert/strict'),turn=require('../modules/turning-strategies.js'),core=require('../modules/strategy-lab-core.js'),sim=require('../modules/turning-simulation.js');
const base={stockDiameter:40,length:60,clearance:1,stepdown:1,fn:.1,rpm:500,initialBore:12,profile:[[26,0],[36,-60]],allowance:.2,faceDepth:2,grooveZ:-12,grooveWidth:2,insertWidth:2,radialDepth:2,pitch:1.5,threadLength:20};
function plan(id,opts={}){
 const tool={id:1,category:'turn',type:core.def('turn-'+id).tools[0],shaftDiameter:8};
 return turn.plan({...base,id:'turn-'+id,tool,...opts});
}
const feed=p=>p.moves.filter(m=>m.motion==='feed').map(m=>m.to);
assert.deepEqual(feed(plan('face',{faceFinish:.2})),[[12,-1],[12,-1.8],[12,-2]]);
for(const id of ['rough','bore']){
 const p=plan(id,{traceProfile:true});
 assert.deepEqual(feed(p).slice(-2),id==='rough'?[[26.4,0],[36.4,-60]]:[[25.6,0],[35.6,-60]]);
}
const finished=plan('finish',{finishPasses:2,finishStock:.6,springPass:true,allowance:0});
assert.deepEqual(feed(finished).map(p=>p[0]),[26.6,36.6,26,36,26,36]);
assert.throws(()=>plan('finish',{finishPasses:1.5}));
assert.equal(feed(plan('groove',{referenceDiameter:30})).at(-1)[0],26);
assert.equal(feed(plan('thread',{referenceDiameter:30})).at(-1)[0],26);
assert.throws(()=>plan('thread',{referenceDiameter:44}));
assert.equal(feed(plan('groove')).length,2);
assert.deepEqual(feed(plan('groove',{chipRelief:.2})),[[38,-13],[38.4,-13],[36,-13]]);
assert.equal(feed(plan('part')).at(-1)[0],12);
assert.throws(()=>plan('part',{grooveZ:-59}));
assert.throws(()=>plan('thread',{threadStart:-50}));
for(const leftHand of [false,true]){
 const t=plan('thread',{threadStart:-5,leftHand,springPass:true});
 const path=sim.display(t),model=sim.create(path);
 const full=model.seek(path.moves.length);
 assert(full.removedMm3>0&&full.removedMm3<Math.PI*(400-324)*20);
 assert.equal(model.leads.at(-1),0);
 assert.equal(model.leads[270],leftHand?-1.5:1.5);
 assert.equal(model.threadRadius(270,20,-15,0),18);
 assert(model.threadRadius(270,20,-15,Math.PI)>18);
 assert.equal(model.seek(0).removedMm3,0);
 assert.equal(model.seek(path.moves.length).removedMm3,full.removedMm3);
 assert(sim.mesh(model).every(Number.isFinite));
}
console.log('PASS turning pass distribution, bore and groove limits, thread phase, direction and rewind');
// Compare resulting feed points, not just form values.
for(const id of ['face','rough','bore','groove','part','thread','finish']){
 const calc=stepdown=>feed(plan(id,{stepdown,finishByStep:id==='finish',finishStock:.6,profile:[[26,0],[26,-60]],allowance:0}));
 const fine=calc(.2),coarse=calc(.5);
 assert(fine.length>coarse.length,id+' finer step must produce more passes');
 assert.deepEqual(fine.at(-1),coarse.at(-1),id+' unchanged endpoint');
 if(id==='face')assert.deepEqual(fine[0],[12,-.2]);
 if(id==='finish')assert.deepEqual(fine.map(([x])=>x),[26.8,26.8,26.4,26.4,26,26]);
 if(['rough','groove','part'].includes(id))assert.equal(fine[0][0],39.6);
 if(id==='bore')assert.equal(fine[0][0],12.4);
 if(id==='thread')assert.equal(fine[0][0],39.6);
}
assert.throws(()=>plan('finish',{finishByStep:true,finishStock:0}),/Schlichtaufmaß/);
assert.throws(()=>plan('finish',{finishByStep:true,finishStock:.6,stepdown:.001}),/Zustellung/);
console.log('PASS all seven turning step sizes, X diameter vs Z, automatic finishing and limits');

const standard={diameter:42,length:60,bore:0};
assert.equal(turn.stockDifference(standard,{length:60,diameter:42.00000173319241}),null);
for(const key of ['diameter','length','bore'])assert.equal(turn.stockDifference(standard,{...standard,[key]:standard[key]+.001}),key);
const hull={profile:[[24,0],[40.00000173319241,-60]],diameter:40.00000173319241,length:60};
assert.deepEqual(turn.fitModelProfile(hull,40,60),[[24,0],[40,-60]]);
assert.deepEqual(turn.fitModelProfile(hull,42,60),hull.profile);
assert.throws(()=>turn.fitModelProfile(hull,39,60),/Rohteil/);
assert.throws(()=>turn.fitModelProfile(hull,42,59),/Profillänge/);
console.log('PASS model stock retained, mesh noise accepted and stock mismatches rejected');

// Preserve axial setup placement when the blank extends beyond the model.
for(const rear of [0,.5,1]){
 const model={...hull,front:60+rear},profile=turn.fitModelProfile(model,40,61);
 assert.deepEqual(profile,[[24,rear-1],[40,rear-61]]);
 for(const id of ['rough','finish']){
  const path=plan(id,{length:61,profile,allowance:0,initialBore:0,traceProfile:true});
  assert.equal(path.stock.length,61);
  assert.deepEqual(feed(path).slice(-2),profile);
  assert(feed(path).every(([,z])=>z<=rear-1&&z>=rear-61));
  assert.deepEqual(path.moves.at(-1).to,path.start);
 }
}
for(const front of [59,62])assert.throws(()=>turn.fitModelProfile({...hull,front},40,61),/außerhalb/);
assert.throws(()=>turn.profile([[24,-1],[40,-1]],61,40),/positive Länge/);
console.log('PASS 60 mm profile in 61 mm stock, front, split and rear allowances, aligned toolpaths');