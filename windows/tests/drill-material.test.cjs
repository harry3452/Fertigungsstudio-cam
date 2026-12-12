const assert=require('node:assert/strict'),core=require('../modules/strategy-lab-core.js'),{validate}=require('../modules/path-contract.js');const base={stock:[40,30,20],topZ:20,bottomZ:15,clearance:3,stepdown:1,feed:400,plunge:100,tolerance:.03,pitch:1.5,rpm:1000,holes:[{x:10,y:10,diameter:12}],contour:[[3,3],[30,3],[30,20],[3,20]]};
const html=require('fs').readFileSync(require('path').join(__dirname,'../CNC-PathForge-Studio.html'),'utf8');
const script=html.split('<script>').find(s=>s.includes('root.FertigungsstudioMaterialModel=api;')).split('</script>')[0];
const model={};
require('vm').runInNewContext(script,model);
for(const def of core.defs.filter(d=>d.kind==='drilling'||['bore-helix','thread-mill'].includes(d.id))){
 const tool={id:1,category:'mill',type:def.tools[0],diameter:4,cutLength:20,pointAngle:118,coneAngle:90};
 const path=core.plan({...base,id:def.id,tool});
 validate(path);
 const sim=model.FertigungsstudioMaterialModel.create(path,{resolution:150,tools:[tool]});
 const volume=sim.seek(path.moves.length).removedMm3;
 assert(volume>0,def.id);
 assert.equal(sim.seek(0).removedMm3,0);
 assert.equal(sim.seek(path.moves.length).removedMm3,volume);
 assert.equal(sim.threaded,['tap','thread-mill'].includes(def.id));
 console.log('PASS material playback',def.id);
}
const path={operation:'facing',stock:{min:[0,0,0],max:[30,20,10]},start:[5,5,12],tool_diameter:8,moves:[]};
for(const [x,id] of [[5,1],[15,2],[25,3]])for(const z of [12,7,12])path.moves.push({motion:z===7?'feed':'rapid',to:[x,5,z],sim_operation:id,sim_tool_number:id,sim_tool_diameter:8});
const sim=model.FertigungsstudioMaterialModel.create(path,{resolution:300,tools:[{id:1,type:'Bohrer',pointAngle:118},{id:2,type:'Senker',coneAngle:90},{id:3,type:'Schaftfräser'}]});
sim.seek(path.moves.length);
const z=x=>sim.levels[50*sim.nx+x*10];
assert(z(17)>z(7)&&z(7)>z(27)&&z(27)===7);
console.log('PASS mixed setup uses the current tool shape');

// Face a strip, deepen part of it and drill through the second surface.
const layered={...path,simulation_drill_ids:[3],moves:[],start:[5,5,12]};
for(const [id,x,z] of [[1,25,9],[2,15,7],[3,5,3]]){
 for(const [xx,zz] of [[5,12],[5,z],[x,z],[x,12]])layered.moves.push({motion:zz===12?'rapid':'feed',to:[xx,5,zz],sim_operation:id,sim_tool_diameter:4});
}
const surface=model.FertigungsstudioMaterialModel.create(layered,{resolution:150});
const tag=x=>surface.finishMap[4*(25*surface.nx+5*x)];
surface.seek(12);
assert.deepEqual([tag(5),tag(11),tag(22),tag(29)],[255,176,128,0]);
const final=surface.finishMap.slice(),removed=surface.metrics().removedMm3;
surface.seek(4);assert.deepEqual([tag(5),tag(11),tag(22)],[128,128,128]);
surface.seek(12);assert.deepEqual(surface.finishMap,final);assert.equal(surface.metrics().removedMm3,removed);
console.log('PASS layered finishes, rewind and replay');

const single=model.FertigungsstudioMaterialModel.create({...layered,operation:'pocket',moves:layered.moves.slice(0,8).map(({sim_operation,...move})=>move)},{resolution:150});
single.seek(8);
for(const x of [5,11,22])assert.equal(single.finishMap[4*(25*single.nx+5*x)],x===22?128:176);
console.log('PASS repeated milling within one operation includes the plunge area');

const mesh=require('../modules/material-surface.js').mesh;
const round=model.FertigungsstudioMaterialModel.create({operation:'drilling',stock:{min:[0,0,0],max:[30,30,10]},tool_diameter:8,start:[12.23,13.43,12],moves:[{motion:'feed',to:[12.23,13.43,-1]}]},{resolution:60});
round.seek(1);
function rimError(sim){
 const edges=[];mesh(sim,edges);
 let error=0,count=0;
 for(let i=0;i<edges.length;i+=3){
  const r=Math.hypot(edges[i]-12.23,edges[i+1]-13.43);
  if(r<6){error=Math.max(error,Math.abs(r-4));count++;}
 }
 assert(count>80);return error;
}
const coarse=rimError({...round,rim:null}),smooth=rimError(round);
assert(smooth<.001&&coarse>.1);
round.seek(0);assert(!round.rim.some(Boolean));round.seek(1);assert.equal(rimError(round),smooth);
console.log('PASS bore rim vertex deviation in mm',coarse,smooth);
