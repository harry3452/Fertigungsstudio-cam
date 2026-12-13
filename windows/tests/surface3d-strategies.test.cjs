const assert=require('node:assert/strict'),core=require('../modules/strategy-lab-core.js'),surface=require('../modules/surface3d-strategies.js'),{validate}=require('../modules/path-contract.js');const roof=(fn)=>[[[0,0,fn(0,0)],[24,0,fn(24,0)],[24,18,fn(24,18)]],[[0,0,fn(0,0)],[24,18,fn(24,18)],[0,18,fn(0,18)]]],plane=(x,y)=>3+.2*x+.1*y,base={stock:[24,18,14],topZ:14,bottomZ:2,clearance:4,stepdown:2,engagement:2,resolution:1,feed:500,plunge:100,allowance:.2,tool:{id:1,category:'mill',type:'Schaftfräser',diameter:4,cutLength:20},triangles:roof(plane)};
function check(path,o,fn){let from=path.start;for(const m of path.moves){if(m.motion==='feed')for(const t of [0,.5,1]){const p=from.map((v,k)=>v+(m.to[k]-v)*t);for(const r of [0,.5,1])for(let k=0;k<8;k++){const a=k*Math.PI/4,d=r*o.tool.diameter/2,x=p[0]+Math.cos(a)*d,y=p[1]+Math.sin(a)*d;if(x<0||y<0||x>o.stock[0]||y>o.stock[1])continue;assert(p[2]+(o.tool.type==='Kugelfräser'?o.tool.diameter/2-Math.sqrt(Math.max(0,(o.tool.diameter/2)**2-d*d)):o.tool.type==='Torusfräser'?o.tool.radius-Math.sqrt(Math.max(0,o.tool.radius**2-Math.max(0,d-(o.tool.diameter/2-o.tool.radius))**2)):0)+1e-6>=fn(x,y)+o.allowance,'gouge at '+[x,y,p[2]]);}}from=m.to;}}
for(const id of ['3d-parallel','3d-cross','3d-radial','3d-spiral','3d-rough'])for(const type of ['Schaftfräser','Kugelfräser','Torusfräser']){const d=core.def(id);if(!d.tools.includes(type))continue;const o={...base,id,tool:{...base.tool,type,radius:1}},path=surface.plan(o);validate(path);check(path,o,plane);assert(path.strategy_lab.sweptEnvelope);assert(path.preview_only);}
const stairs=(x,y)=>x>=8&&x<=14&&y>=6&&y<=12?10:3,boss=[[[8,6,10],[14,6,10],[14,12,10]],[[8,6,10],[14,12,10],[8,12,10]]];for(const id of ['3d-parallel','3d-rough']){const o={...base,id,tool:{...base.tool,type:id==='3d-rough'?'Schaftfräser':'Kugelfräser'},triangles:[...roof(()=>3),...boss]},path=surface.plan(o);check(path,o,stairs);}
assert.throws(()=>surface.plan({...base,id:'3d-parallel',resolution:.001}),/Raster/);assert.throws(()=>surface.plan({...base,id:'3d-parallel',engagement:5}),/Bahnabstand/);assert.equal(surface.rectDistance([0,0],[4,4],1,1,2,2),0);assert(Math.abs(surface.toolRise({type:'Kugelfräser',diameter:4},2)-2)<1e-9);console.log('PASS five 3D methods, flat/ball/torus swept-envelope replay on slope and raised island, budget limits and preview contract');

const water={...base,id:'3d-waterline',stepdown:1,tool:{...base.tool,type:'Kugelfräser'}},waterPath=surface.plan(water);validate(waterPath);check(waterPath,water,plane);assert(waterPath.strategy_lab.waterlineGrid);const full={...base,id:'3d-parallel',bottomZ:3,allowance:.4,triangles:roof(()=>3),tool:{...base.tool,type:'Schaftfräser',diameter:8}},source=surface.plan(full),rest={...base,id:'3d-rest',bottomZ:3,stepdown:1,allowance:.1,triangles:roof(()=>3),tool:{...base.tool,diameter:4},sourcePath:source,sourceTool:full.tool,sourceId:7},restPath=surface.plan(rest);validate(restPath);check(restPath,rest,()=>3);assert.equal(restPath.strategy_lab.sourceId,7);assert(restPath.strategy_lab.remainingUpperBound);const field=surface.heightfield(rest),remaining=surface.remainingStock(field,source,full.tool);assert(remaining.every(z=>z>=3.4-1e-6&&z<=14));assert.throws(()=>surface.plan({...rest,sourcePath:null}),/Quelle/);console.log('PASS conservative waterlines, source-dependent rest roughing and upper-bound stock simulation');

const cone={...base,id:'3d-parallel',tool:{...base.tool,type:'Kegelfräser',coneAngle:10,tipDiameter:2}},conePath=surface.plan(cone);let previous=conePath.start;for(const m of conePath.moves){if(m.motion==='feed')for(const f of [.25,.5,.75]){const p=previous.map((v,k)=>v+f*(m.to[k]-v));for(let a=0;a<8;a++){const d=1.5,x=p[0]+Math.cos(a*Math.PI/4)*d,y=p[1]+Math.sin(a*Math.PI/4)*d;if(x>=0&&y>=0&&x<=24&&y<=18)assert(p[2]+Math.max(0,d-1)/Math.tan(Math.PI/18)+1e-6>=plane(x,y)+.2);}}previous=m.to;}assert.throws(()=>surface.plan({...cone,tool:{...cone.tool,coneAngle:.1,tipDiameter:0}}),/Kegelmaße/);console.log('PASS explicit tapered cutter envelope and inconsistent-cone rejection');

{
 // A quarter round on a cylindrical boss, with the upper tangent at Z6.
 const n=120,pt=(i,t)=>[10+(5+.5*Math.sin(t))*Math.cos(2*Math.PI*i/n),10+(5+.5*Math.sin(t))*Math.sin(2*Math.PI*i/n),5.5+.5*Math.cos(t)];
 const contour=[],triangles=[];
 for(let i=0;i<n;i++){
  contour.push(pt(i,0).slice(0,2));
  for(let j=0;j<10;j++){
   const a=j*Math.PI/20,b=(j+1)*Math.PI/20;
   triangles.push([pt(i,a),pt(i+1,a),pt(i,b)],[pt(i+1,b),pt(i+1,a),pt(i,b)]);
  }
 }
 const o={id:'3d-waterline',topZ:6,bottomZ:4.5,stock:[20,20,9],rollEdge:true,rollStep:.08,rollRadius:.5,contour,triangles,feed:300,plunge:100,clearance:5,tool:{id:5,category:'mill',type:'Kugelfräser',diameter:2,cutLength:8}};
 for(const reverseWaterline of [true,false]){
  const path=surface.plan({...o,reverseWaterline});validate(path);
  assert.equal(path.strategy_lab.passes,11);
  assert.equal(path.bottom_z,4.5);
  for(const {to:[x,y,z],motion} of path.moves)if(motion==='feed')
   assert(Math.abs(Math.hypot(Math.hypot(x-10,y-10)-5,z-4.5)-1.509)<1e-6);
 }
 assert.throws(()=>surface.plan({...o,tool:{...o.tool,type:'Schaftfräser'}}),/Kugelfräser/);
 assert.throws(()=>surface.plan({...o,triangles:[...triangles,[[15,10,7],[15,11,7],[15,9,7]]]}),/Werkzeugweg/);
}

{
 // Upper rim shares its STEP edge ID with a curved face. An inclined flat
 // strip at the same two heights must not be interpreted as a fillet.
 const ring=Array.from({length:96},(_,i)=>[10+4*Math.cos(i*Math.PI/48),10+4*Math.sin(i*Math.PI/48)]);
 const arc={id:'a',kind:'circle',center:[10,10,6],radius:4};
 const face={id:'blend',surface:'other',triangles:[[[14,10,6],[14.4,10,5.8],[14.5,10,5.5]]]};
 const model={faces:[face],wires:[
  {id:'rim',faceId:'top',faceSurface:'plane',edgeIds:['a'],segments:[arc]},
  {faceId:'blend',edgeIds:['a','b'],segments:[arc,{...arc,id:'b',center:[10,10,5.5],radius:4.5}]}
 ]};
 const loops=[{side:'outside',cadWireId:'rim',points:ring,z:6}];
 const [f]=surface.fillets(model,loops);
 assert.equal(f.R,.5);assert.equal(f.bottom,5.5);
 assert(f.rim.every(([x,y,u,v])=>Math.abs(Math.hypot(x+.5*u-10,y+.5*v-10)-4.5)<1e-6));
 face.triangles[0][1]=[14.25,10,5.75];
 assert.equal(surface.fillets(model,loops).length,0);
}

for(const id of ['3d-parallel','3d-cross','3d-radial','3d-spiral','3d-rough','3d-rest']){
 const o={...base,id,tool:{...base.tool,type:'Torusfräser',radius:1},stockShape:'cylinder',stock:[24,24,14]};
 const runs=surface.paths(o,core.common(o));
 assert(runs.length>0);
 for(const run of runs)for(const p of run)assert(Math.hypot(p[0]-12,p[1]-12)<=14.00001);
}
