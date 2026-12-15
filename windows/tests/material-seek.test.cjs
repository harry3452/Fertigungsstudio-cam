'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(path.join(__dirname,'../CNC-PathForge-Studio.html'),'utf8');
const env={CPFStockShape:require('../modules/stock-shape.js')};
vm.runInNewContext(html.split('<script>').find(s=>s.includes('root.FertigungsstudioMaterialModel=api;')).split('</script>')[0],env);
function fixture(round){
 const stock={min:[0,0,0],max:[30,30,10],...(round?{shape:'cylinder',axis:'z',diameter:30,length:10}:{})};
 return {operation:'pocket',stock,tool_diameter:3,start:[2.1,3.8,12],moves:[
  {motion:'feed',to:[2.1,3.8,8]},{motion:'feed',to:[28.36,18.1,8]},
  {motion:'feed',to:[6.5,26.8,4]},{motion:'rapid',to:[4,8,11]},
  {motion:'feed',to:[10.3,1.52,6]},{motion:'feed',to:[20.1,21.7,6]}]};
}
function simulate(round,resolution=160){return env.FertigungsstudioMaterialModel.create(fixture(round),{resolution});}
function verify(sim){
 const m=sim.metrics();let n=0,v=0,z=sim.top;
 for(let i=0;i<sim.levels.length;i++){
  if(sim.stockMask&&!sim.stockMask[i])continue;
  const d=sim.top-sim.levels[i];if(d<=1e-6)continue;
  n++;v+=d*sim.dx*sim.dy;z=Math.min(z,sim.levels[i]);
 }
 assert.equal(m.modifiedCells,n);assert.equal(m.minimumZ,z);assert(Math.abs(m.removedMm3-v)<1e-7);
}
for(const round of [false,true]){
 const sim=simulate(round),reference=simulate(round);reference.seek(6);assert.equal(!!sim.stockMask,round);
 for(const t of [.1,.72,1.18,1.74,2.38,3.7,4.52,5.75,6,2.12,2.19,4,5.63,6]){
  sim.seek(t);verify(sim);
  if(t===6)for(const key of ['levels','rim','sourceMove','inclined','finishMap']){
   assert(Buffer.from(sim[key].buffer).equals(Buffer.from(reference[key].buffer)),key+' differs after seeking');
  }
 }
}
console.log('PASS fractional seek, rewind, height, finish, tool marks and volume on round and rectangular stock');