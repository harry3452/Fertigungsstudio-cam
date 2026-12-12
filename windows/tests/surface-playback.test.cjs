const assert=require('node:assert/strict'),core=require('../modules/strategy-lab-core.js'),{validate}=require('../modules/path-contract.js');const base={stock:[40,30,20],topZ:20,bottomZ:15,clearance:3,stepdown:1,feed:400,plunge:100,tolerance:.03,pitch:1.5,rpm:1000,holes:[{x:10,y:10,diameter:12}],contour:[[3,3],[30,3],[30,20],[3,20]]};
const html=require('fs').readFileSync(require('path').join(__dirname,'../CNC-PathForge-Studio.html'),'utf8');
const script=html.split('<script>').find(s=>s.includes('root.FertigungsstudioMaterialModel=api;')).split('</script>')[0];
const model={};
require('vm').runInNewContext(script,model);
const surface=require('../modules/surface3d-strategies.js');
for(const [type,radius,tipDiameter,coneAngle] of [['Kugelfräser',4,0,0],['Torusfräser',1,0,0],['Kegelfräser',0,4,30]]){
 const tool={type,radius,diameter:8,cutLength:20,tipDiameter,coneAngle};
 const path={operation:'surface3d',stock:{min:[0,0,0],max:[20,20,20]},tool_geometry:tool,tool_diameter:8,start:[10,10,22],moves:[{motion:'feed',to:[10,10,8]}]};
 for(const multi of [false,true]){
  const data=multi?{...path,operation:'facing',surface_tools:{12:tool},moves:[{...path.moves[0],sim_operation:12,sim_tool_number:5}]}:path;
  const sim=model.FertigungsstudioMaterialModel.create(data,{resolution:100});
  sim.seek(1);
  for(let i=50;i<70;i++){
   const r=Math.hypot((i+.5)*.2-10,.1);
   const expected=8+surface.toolRise(tool,r);
   assert(Math.abs(sim.levels[50*100+i]-expected)<.00001,type+' at '+r);
  }
  assert.equal(sim.seek(0).removedMm3,0);
 }
}
const o={stock:[20,20,15],resolution:1,engagement:2,angle:0,tool:{diameter:4},customCenter:true,centerX:4,centerY:9};
for(const id of ['3d-radial','3d-spiral']){
 const a=surface.paths({...o,id}),b=surface.paths({...o,id,inward:true});
 assert(a.flat().every(([x,y])=>x>=-1e-7&&x<=20.000001&&y>=-1e-7&&y<=20.000001));
 assert.deepEqual(a[0][0],[4,9]);
 assert.deepEqual(b.at(-1).at(-1),[4,9]);
 assert.throws(()=>surface.paths({...o,id,centerX:21}));
}
assert.throws(()=>surface.paths({...o,id:'3d-cross',crossAngle:0}));
console.log('PASS 3D material contact versus planning, mixed setup, polar centers and limits');
const flat={...o,id:'3d-parallel',topZ:15,bottomZ:3,clearance:3,stepdown:2,feed:400,plunge:100,tool:{id:3,category:'mill',type:'Kugelfräser',diameter:4,cutLength:20},triangles:[[[0,0,4],[20,0,4],[20,20,4]],[[0,0,4],[20,20,4],[0,20,4]]]};
const free=surface.plan({...flat,keepLow:true}),lift=surface.plan(flat);
assert(free.strategy_lab.lowLinks>0&&free.moves.length<lift.moves.length);
const rough=surface.plan({...flat,id:'3d-rough',tool:{...flat.tool,type:'Schaftfräser'},reverseLayers:true,keepLow:true});
assert.equal(rough.strategy_lab.lowLinks,0);
const region={...flat,keepLow:true,contour:[[0,0],[20,0],[20,20],[0,20]],islands:[[[8,7],[12,7],[12,13],[8,13]]]};
const path=surface.plan(region);
let prev=path.start;
for(const m of path.moves){
 if(m.motion==='feed')assert(surface.rectDistance(prev,m.to,8,7,12,13)>=2-1e-6);
 prev=m.to;
}
console.log('PASS short finish links, forced rough retracts and island clearance');
