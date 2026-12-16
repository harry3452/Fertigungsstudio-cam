const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm');
const html=fs.readFileSync(require('path').join(__dirname,'../CNC-PathForge-Studio.html'),'utf8');
const end=html.indexOf('root.FertigungsstudioSurfaceGeometry=');
const ctx={};
vm.runInNewContext(html.slice(html.lastIndexOf('(function(root)',end),html.indexOf('\n\n',end)),ctx);
const {pickVisible}=ctx.FertigungsstudioSurfaceGeometry;
// Orthographic view with screen Y = Y - Z. A large back face has the
// closer centroid, but is behind the small face at the cursor.
const high=[[0,5,5],[6,5,5],[0,11,5]],low=[[0,2,2],[60,2,2],[0,62,2]];
for(const tris of [[low,high],[high,low]]){
 for(const sign of [1,-1]){
  const project=t=>t.map(([x,y,z])=>({x,y:y-z,depth:sign*(y+z)}));
  for(const [x,y] of [[1,1],[0,0],[2,4],[.572,1.923]]){
   const hit=pickVisible(tris,project,{x,y},12);
   assert.equal(hit.z,sign===1?5:2);assert.equal(hit.xyz[2],hit.z);
   assert(Math.abs(hit.screenDepth-sign*(y+2*hit.z))<1e-8);
  }
  assert.equal(pickVisible(tris,project,{x:10,y:10}).z,2);
  assert.equal(pickVisible(tris,project,{x:-2,y:6}),null);
 }
}
console.log('PASS cursor depth, reversed view, exact Z, edges, vertex, triangle order and background');
