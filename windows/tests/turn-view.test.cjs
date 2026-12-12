const assert=require('node:assert/strict'),cat=require('../modules/standard-tool-catalog.js'),body=require('../modules/tool-body-preview.js'),geo=require('../modules/assembly-geometry.js'),sim=require('../modules/turning-simulation.js');
const tools=cat.build([]).filter(t=>t.category==='turn');
assert.equal(tools.length,55);
for(const [id,t] of tools.entries()){
 const v=geo.turnView(t),left=geo.turnView({...t,turnGeometry:{...t.turnGeometry,hand:'left'}});
 assert.deepEqual(left.plate,v.plate.map(([x,y])=>[-x,y]));
 assert.equal(Math.min(...v.plate.map(p=>p[1])),0);
 const path={start:[0,20,0],moves:[{to:[0,10,0],sim_tool_number:id}]};
 const m=sim.toolMesh(path,.5,[{...t,id}]);
 assert.deepEqual(m.tip,[0,15,0]);
 assert.deepEqual(m.profile,v);
 assert(m.cuttingVertices.every(Number.isFinite)&&m.holderVertices.every(Number.isFinite));
 assert(!/NaN|undefined|Infinity/.test(body.svg(t)));
 if(!t.turnGeometry)assert.equal(m.geometryKnown,false);
 if(t.insertWidth)assert.equal(v.b,t.insertWidth);
 assert.equal(m.holderVertices.length>1000,t.type==='Bohrstange');
}
const d=tools.find(t=>t.insert==='DCMT070204');
assert.equal(geo.turnView(d).th,2.38);
assert.equal(geo.turnView(d).kind,'D');
assert.notDeepEqual(geo.turnView(d).plate,geo.turnView(tools.find(t=>t.insert==='VBMT110304')).plate);
console.log('PASS 55 turning profiles, mirror, tip, grooving widths, round bars and separate nominal validation');
