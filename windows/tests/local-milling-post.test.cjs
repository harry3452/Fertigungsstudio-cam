'use strict';
const assert=require('node:assert/strict');
require('../modules/path-contract.js');
const lab=require('../modules/strategy-lab-core.js'),surface=require('../modules/surface3d-strategies.js');
const post=require('./helpers/preview-math.cjs').mathematical(require('../modules/mach4-post.js'));
const profiles=require('../modules/post-profiles.js');
const stock=[24,18,14],project={name:'Local',stock:{x:24,y:18,z:14},origin:{x:0,y:0,z:14,rotation:0,reverseZ:false},wcs:'G54'};
const pt=(x,y)=>[x,y,3+.2*x+.1*y];
let triangles=[[pt(0,0),pt(24,0),pt(24,18)],[pt(0,0),pt(24,18),pt(0,18)]];
global.FertigungsstudioSTLPicker={planningTriangles:()=>triangles};
const a={id:1,name:'Chamfer',type:'Fasenfräser',diameter:8,cutLength:10,category:'mill',shaftDiameter:8,totalLength:60,stickout:30,tipDiameter:0,coneAngle:90};
const b={...a,id:2,name:'Ball',type:'Kugelfräser',diameter:4,radius:2,cutLength:20,shaftDiameter:4};
function make(id,tool,extra){
 const params={toolId:tool.id,topZ:14,bottomZ:2,clearance:4,stepdown:1,engagement:2,resolution:1,feed:500,plunge:100,precision:true,...extra};
 const o={...params,stock,tool,id};
 if(o.reverseEdge)o.contour=o.contour.slice().reverse();
 const path=id==='chamfer'?lab.plan(o):surface.plan({...o,triangles});
 return {project,operation:{id:tool.id,name:id,kind:lab.def(id).kind,strategy:{version:1,id,params}},path,tool};
}
const chamfer=make('chamfer',a,{chamferWidth:.5,contour:[[3,3],[8,3],[8,8],[3,8]],reverseEdge:true});
const water=make('3d-waterline',b,{allowance:.2});
const opts={rpm:4000,spindle:'M3',lengthMode:'manual-zero',coolant:'off',spinup:0,precision:4,toolChangeMode:'manual'};
const imported=process.env.CPF_TEST_PROFILES?JSON.parse(process.env.CPF_TEST_PROFILES):[];
for(const id of ['mach4','mach3','linuxcnc']){
 const settings={...opts,post:imported.find(p=>p.id===id)??{...profiles.defaults(id),change:'manual'}};
 for(const x of [chamfer,water]){
  const r=post.generate(x,settings);
  assert.equal(r.moves,x.path.moves.length);assert(r.code.includes(x.operation.name));
 }
 const result=post.generateSetup([chamfer,water],settings);
 assert.equal(result.moves,chamfer.path.moves.length+water.path.moves.length);
 assert(result.code.includes('SETUP - 2 OPERATIONS')&&result.code.includes('MANUAL CHANGE TO TOOL T2'));
 console.log('PASS',id,result.moves);
}
for(const x of [chamfer,water]){
 for(const mutate of [v=>v.path.moves[1].to[0]+=.1,v=>v.path.strategy_lab.id='slot',v=>v.operation.strategy.params.toolId=99,v=>v.path.preview_only=false,v=>v.path.moves[0].feed=9999,v=>v.operation.strategy.id='slot']){
  const y=structuredClone(x);mutate(y);assert.throws(()=>post.generate(y,opts));
 }
}
const wrong=structuredClone(chamfer);wrong.operation.strategy.params.chamferWidth=.8;
assert.throws(()=>post.generate(wrong,opts));
triangles=[];assert.throws(()=>post.generate(water,opts));
console.log('PASS mismatches and missing model');

{
 const n=120,pt=(i,t)=>[10+(5+.5*Math.sin(t))*Math.cos(2*Math.PI*i/n),10+(5+.5*Math.sin(t))*Math.sin(2*Math.PI*i/n),5.5+.5*Math.cos(t)];
 const contour=[],triangles=[];
 for(let i=0;i<n;i++){
  contour.push(pt(i,0).slice(0,2));
  for(let j=0;j<10;j++){
   const a=j*Math.PI/20,b=(j+1)*Math.PI/20;
   triangles.push([pt(i,a),pt(i+1,a),pt(i,b)],[pt(i+1,b),pt(i+1,a),pt(i,b)]);
  }
 }

 const ref={id:35,z:6,side:'outside',cadWireId:17,points:contour};
 const rim=contour.map(([x,y])=>[x,y,(x-10)/5,(y-10)/5,5]);
 const tool={...b,diameter:2,radius:1,shaftDiameter:2,cutLength:12};
 const params={toolId:2,topZ:6,bottomZ:4.5,rollEdge:true,rollStep:.08,rollRadius:.5,contour,contourRef:ref,rollWire:17,feed:300,plunge:100,clearance:5};
 const path=surface.plan({...params,id:'3d-waterline',tool,stock,triangles,rollRim:rim});
 const input={project,tool,path,operation:{id:3,name:'Radius',kind:'surface3d',strategy:{version:1,id:'3d-waterline',params}}};
 global.FertigungsstudioSTLPicker={loops:()=>[ref],contourEdgeSource:()=>({}),planningTriangles:()=>triangles};
 const original=surface.fillets;
 try{
  surface.fillets=()=>[{loop:ref,R:.5,rim}];
  assert.equal(post.generate(input,opts).moves,path.moves.length);
  const shortTool={...tool,cutLength:8};
  assert.throws(()=>post.generate({...input,tool:shortTool,path:surface.plan({...params,id:'3d-waterline',tool:shortTool,stock,triangles,rollRim:rim})},opts),/Schneidenlänge/);
  surface.fillets=()=>[];
  assert.throws(()=>post.generate(input,opts));
 }finally{surface.fillets=original;}
 console.log('PASS round edge and stale rim rejection');
}
