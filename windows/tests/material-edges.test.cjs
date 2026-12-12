const assert=require('node:assert/strict'),edges=require('../modules/material-edges.js'),surface=require('../modules/material-surface.js');const sim={nx:50,ny:40,dx:1,dy:1,min:[0,0,0],max:[50,40,12],top:12,bottom:0,levels:new Float32Array(2000).fill(12)},upper=edges.prepare([{points:[[10,10,8],[40,10,8],[40,30,8],[10,30,8],[10,10,8]]}]),lower=edges.prepare([{points:[[15,15,4],[35,15,4]]}]);assert.equal(edges.prepare([{points:[[1,1,1],[2,2,2],[1,1,1]]}]).segments.length,1,'Duplicate reversed CAD edges omitted');assert.equal(edges.visible(sim,upper).lines.length,0,'CAD pocket rim hidden below initial stock');sim.levels.fill(8);const before=Array.from(sim.levels),revealed=edges.visible(sim,upper);assert(revealed.lines.length>0,'Facing reveals pocket rim at reached plane');assert.equal(edges.visible(sim,lower).lines.length,0,'Lower edges remain hidden');assert.deepEqual(Array.from(sim.levels),before,'Edge processing never changes removal data');sim.levels.fill(7);assert.equal(edges.visible(sim,upper).lines.length,0,'Removed original edges cannot float over the new surface');sim.levels.fill(12);for(let y=0;y<40;y++)for(let x=0;x<25;x++)sim.levels[y*50+x]=8;const partial=edges.visible(sim,edges.prepare([{points:[[10,20,8],[40,20,8]]}]));assert(partial.lines.length>0);for(let i=0;i<partial.lines.length;i+=3)assert(partial.lines[i]<25.6,'Only exposed part of a long edge is drawn');sim.levels.fill(8);assert(edges.visibleFrom(sim,[20,20,8],[0,0,1]));assert(!edges.visibleFrom(sim,[20,20,4],[0,0,1]),'Fallback depth hides covered edges');for(let y=15;y<25;y++)for(let x=10;x<40;x++)sim.levels[y*50+x]=4;assert(edges.visibleFrom(sim,[20,20,4],[0,0,1]),'Exposed floor is visible from above');assert(!edges.visibleFrom(sim,[20,20,4],[0,1,.05]),'Front wall hides rear/floor edges at low viewing angle');assert(edges.visible(sim,lower).lines.length>0,'Further cutting reveals lower edges');sim.levels.fill(12);assert.equal(edges.visible(sim,upper).lines.length,0,'Rewind hides previously exposed edges');const lines=[],mesh=surface.mesh(sim,lines);assert.deepEqual(Array.from(mesh),Array.from(surface.mesh(sim)));assert(lines.length>0);for(let i=0;i<lines.length;i+=6){const [x,y,,X,Y]=lines.slice(i,i+6);assert((x===0&&X===0)||(x===50&&X===50)||(y===0&&Y===0)||(y===40&&Y===40),'Flat material has perimeter lines, no triangle/grid wireframe');}assert.equal(edges.vertices([0,0,8,2,0,8]).length,12);assert(edges.visible(sim,upper,{maxSamples:1}).truncated);console.log('PASS stock-hidden CAD edges, facing reveal, lower-plane reveal, partial clipping, removed-edge suppression, rewind, depth occlusion, no wireframe and unchanged removal/mesh');

sim.levels.fill(8);assert(!edges.visibleFrom(sim,[20,20,8],[0,0,1],[{x:20,y:20,z:10,height:20,radius:2}]),"Fallback tool occludes surface edges");assert(edges.visibleFrom(sim,[20,20,8],[0,0,1],[{x:30,y:20,z:10,height:20,radius:2}]),"Tool away from edge does not occlude it");console.log("PASS fallback cutter/holder occlusion");

global.CPFTurningSimulation=require('../modules/turning-simulation.js');
const lathe={turning:true,n:4,min:[-4,-10,-10],top:10,dz:1,outer:[10,10,10,10],inner:[0,0,0,0],roots:[10,10,10,10],leads:[0,0,0,0],threadRadius:(i,r)=>r};
function checkRims(count){
 const rims=[];
 assert.deepEqual(surface.mesh(lathe,rims),surface.mesh(lathe));
 assert.equal(rims.length,6*144*count);
}
checkRims(2);
const cad=edges.prepareTurning([{points:[[18,10,1],[18,10,3]]}],{turning_params:{axis:'z',centerA:10,centerB:10},turning_source:{stock:{length:4}}});
assert.equal(edges.visible(lathe,cad).lines.length,0);
lathe.outer=[10,10,8,8];checkRims(4);
assert.deepEqual(edges.visible(lathe,cad).lines,[-2,8,0,-1,8,0]);
lathe.inner.fill(3);checkRims(6);
assert(!edges.exposed(lathe,[-.2,4,0]));
assert(edges.exposed(lathe,[0,4,0]));
assert(edges.exposed(lathe,[-.2,3,0]));
lathe.outer.fill(7);
assert.equal(edges.visible(lathe,cad).lines.length,0);
console.log('PASS lathe shoulder, bore, end faces, hidden and removed edges, unchanged mesh');
