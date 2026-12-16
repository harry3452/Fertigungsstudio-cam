const assert=require('node:assert/strict'),core=require('../modules/strategy-lab-core.js'),{validate}=require('../modules/path-contract.js'),drill=require('../modules/drilling-model.js');
const base={precision:true,stock:[40,30,20],topZ:20,bottomZ:-.5,clearance:3,stepdown:2,engagement:1,feed:400,plunge:100,tolerance:.03,pitch:1.5,rpm:1000,contour:[[3,3],[30,3],[30,12],[3,12]],rotation:'ccw',orbitRadius:1,entryType:'plunge'};
for(const id of ['slot','bore-helix','thread-mill','ream','bore','tap','drill-deep','drill-chip']){
 const tool={id:1,category:'mill',type:core.def(id).tools[0],diameter:4,cutLength:24,stickout:30};
 const o={...base,id,tool,holes:[{x:10,y:10,diameter:['ream','bore','tap'].includes(id)?4:12}]};
 const path=core.plan(o);validate(path);
 assert.equal(path.bottom_z,-.5);assert.equal(path.preview_only,true);
 assert.equal(Math.min(...path.moves.map(m=>m.to[2])),-.5);assert.equal(path.moves.at(-1).to[2],23);
 assert.throws(()=>validate({...path,through_depth_mm:.2}));
 assert.throws(()=>core.plan({...o,tool:{...tool,cutLength:20}}));console.log('PASS',id);
}
for(const type of ['Bohrer','Schaftfräser']){
 const tool={id:3,category:'mill',type,pointAngle:118,diameter:6,cutLength:25},o={...base,tool,holes:[{center:[10,10],diameter:6,z:20}],depth:20.5,step:2};
 for(const mode of ['simple','peck','chipbreak']){
 const d=drill.calculate({...o,mode});validate(d);assert.equal(d.bottom_z,-.5);assert.equal(d.drill_tip_compensation_mm,0);
 assert.throws(()=>drill.calculate({...o,mode,through:true}));}
 console.log('PASS',type);
}
const fs=require('fs'),vm=require('vm'),h=fs.readFileSync(require('path').join(__dirname,'../CNC-PathForge-Studio.html'),'utf8'),end=h.indexOf('root.CamPolygonPocket='),begin=h.lastIndexOf('(function(root)',end),stop=h.indexOf("})(typeof globalThis==='object'?globalThis:this);",end)+"})(typeof globalThis==='object'?globalThis:this);".length,ctx={};
vm.runInNewContext(h.slice(begin,stop),ctx);global.CamPolygonPocket=ctx.CamPolygonPocket;
const whirl=core.plan({...base,id:'slot',method:'trochoidal',tool:{id:1,type:'Schaftfräser',category:'mill',diameter:4,cutLength:25}});
validate(whirl);assert.equal(whirl.bottom_z,-.5);assert.equal(whirl.stock.max[2],20);console.log('PASS trochoidal slot');
