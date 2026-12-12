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
