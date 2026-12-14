// Independent coordinate expectations, including the sign of screen Y.
const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm'),path=require('path');
const h=fs.readFileSync(path.join(__dirname,'../CNC-PathForge-Studio.html'),'utf8');
const camera=require('../modules/material-camera.js');
const slice=(a,b)=>{const i=h.indexOf(a),j=h.indexOf(b,i);assert(i>=0&&j>i,a);return h.slice(i,j)};
const context={canvas:{clientWidth:1020,clientHeight:870},sceneFrame:{k:1,x:0,y:0},point:(x,y,z)=>({x,y,z}),viewport:()=>({x:0,y:0,k:1}),syncSceneFrame(){},cpfViewAnchor:null};
vm.runInNewContext(slice('const ISO_YAW=', ';let selected')+';let yaw,pitch,viewRoll,zoom,panX,panY;'+slice('function project(v){const c=Math.cos(yaw)','function line(')+slice('function orbitSetup(dx,dy)','function freeSetupOrbit')+slice('function reset(){yaw=ISO_YAW', "$('iso').onclick=reset"),context);
const nav=context.FertigungsstudioNavigation,close=(a,b)=>assert(Math.abs(a-b)<1e-7,a+' != '+b);
const dir=p=>{const a=nav.project([0,0,0]),b=nav.project(p);return [b.x-a.x,b.y-a.y,b.depth-a.depth]};
const determinant=([a,b,c],[d,e,f],[g,i,j])=>a*(e*j-f*i)-b*(d*j-f*g)+c*(d*i-e*g);
const unit=[[1,0,0],[0,1,0],[0,0,1]];
function verify(){
 const scale=6*nav.state().zoom;
 const v=unit.map(dir);close(determinant(...v),-(scale**2));
 const sim={path:{operation:'facing'},min:[0,0,0],max:[100,56,22],bottom:0},view=camera.shared(nav,context.canvas).frame(sim,1020,870,48);
 for(const p of [[13,37,8],[91,14,22],[55,52,1]]){
  const q=view.project(p),r=nav.project([p[0]-50,p[1]-28,p[2]-11]);close(q.x,r.x);close(q.y,r.y);
 }
}
nav.reset();
for(const name of ['iso','top','bottom','left','right','front','back']){
 nav.setView(name);verify();
 if(name==='top'){assert(dir(unit[0])[0]>0);assert(dir(unit[1])[1]<0)}
 for(let i=0;i<24;i++){nav.orbit(i-10,15-i);verify()}
}

for(const [rotation,[x,y]] of [[0,[[1,0,0],[0,1,0]]],[90,[[0,1,0],[-1,0,0]]],[180,[[-1,0,0],[0,-1,0]]],[270,[[0,-1,0],[1,0,0]]]]){
 for(const reverseZ of [false,true])for(const flat of [false,true]){
  nav.frameSetup({rotation,reverseZ},flat,{x:100,y:56,z:22});verify();
  const X=dir(x),Y=dir(y.map(n=>reverseZ?-n:n)),Z=dir([0,0,reverseZ?-1:1]);
  assert(X[0]>0&&Y[1]<0&&Z[2]>0);
  if(!flat)assert(X[1]>0&&Y[0]>0&&Z[1]<0);
 }
}
const frame={};vm.runInNewContext(slice('<script>// Testable, browser/Node-shared numerical contract','</script>').slice(8),frame);
const api=frame.FertigungsstudioFacingModel;
require('../modules/path-contract.js');
const post=require('./helpers/preview-math.cjs').mathematical(require('../modules/mach4-post.js')),profiles=require('../modules/post-profiles.js');
function fixture(kind='facing'){return {project:{name:'Test job',stock:{x:20,y:10,z:5},origin:{x:2,y:3,z:5,rotation:0,reverseZ:false},wcs:'G54'},tool:{id:2,name:'End mill D8',category:'mill',type:'Schaftfräser',diameter:8,cutLength:20,shaftDiameter:8,totalLength:60,stickout:30},operation:{id:1,name:'Test operation',kind,[kind]:{toolId:2,spindle:'M3',cuttingFeed:400,plungeFeed:100}},path:{format:kind==='facing'?'fertigungsstudio-facing-v1':'fertigungsstudio-toolpath-v1',operation:kind,units:'mm',stock:{min:[0,0,0],max:[20,10,5]},tool_number:2,tool_diameter:8,cutting_length:20,cutting_feed:400,plunge_feed:100,clearance_z:8,bottom_z:3,start:[0,0,8],moves:[{motion:'rapid',to:[5,5,8]},{motion:'feed',to:[5,5,4]},{motion:'feed',to:[15,5,4]},{motion:'feed',to:[15,6,3]},{motion:'rapid',to:[15,6,8]}]}};}
const opts={rpm:6000,lengthMode:'manual-zero',offset:null,coolant:'off',spinup:0,precision:4};
let count=0;
for(const [rotation,expected] of [[0,[13,3]],[90,[3,-13]],[180,[-13,-3]],[270,[-3,13]]]){
 for(const wcs of ['G54','G55','G56','G57','G58','G59'])for(const id of ['mach4','mach3','linuxcnc']){
  const input=fixture(),p=input.project;p.origin.rotation=rotation;p.wcs=wcs;
  const f=api.workFrame(p),v=[15,6,3],q=api.toWork(v,f);
  assert.deepEqual([...q],[...expected,-2]);assert.deepEqual([...api.fromWork(q,f)],v);
  const o={...opts,post:profiles.defaults(id)};
  for(const r of [post.generate(input,o),post.generateSetup([input],o)]){
   assert(r.code.split(/\r?\n/).includes(wcs),wcs);
   const blocks=r.code.split(/\r?\n/).filter(l=>/^G0?1 /.test(l));
   const last=blocks.at(-1),xyz=['X','Y','Z'].map(k=>Number(last.match(new RegExp(k+'(-?[0-9.]+)'))?.[1]));
   assert.deepEqual(xyz,[...expected,-2],id+' '+last);count++;
  }
  p.origin.reverseZ=true;
  const rev=api.workFrame(p),q2=api.toWork(v,rev);
  assert.deepEqual([...q2],[expected[0],-expected[1],2]);assert.deepEqual([...api.fromWork(q2,rev)],v);
  assert.throws(()=>post.generate(input,o));
 }
}
console.log('PASS right-handed views, material alignment, WCS round trips and '+count+' NC programs');

// Obtain the pose that the actual turning setup uses, including its roll.
const turnScript=slice('function frameStock(project,axes,D,L,canvas,force,setup)','api.open=function(op){const saved=op?.turningPreview');
context.root={FertigungsstudioMaterialCamera:camera,FertigungsstudioNavigation:nav};
vm.runInNewContext('let framed;'+turnScript,context);
const prev=globalThis.FertigungsstudioSTLPicker;
try{
 globalThis.FertigungsstudioSTLPicker={hasModel:()=>true};
 for(const axis of ['x','y','z']){
  const path={operation:'turning',turning_params:{axis}},axes=camera.order(path);
  for(const setup of [true,false]){
   context.frameStock({},axes,40,60,context.canvas,true,setup);
   verify();
   const v=camera.shared(nav,context.canvas).frame({path,min:[-60,-20,-20],max:[0,20,20],bottom:-20},1020,870,20);
   const zero=v.project([0,0,0]),tip=v.project([0,20,0]),axial=v.project([10,0,0]);
   assert(axial.x>zero.x);if(setup)close(axial.y,zero.y);
   assert(tip.y>zero.y&&tip.depth>zero.depth);
   if(!setup)assert(tip.x<zero.x);
   assert(v.project([0,20,1]).depth<tip.depth,'plate face visible on -Y side');
  }
 }
}finally{globalThis.FertigungsstudioSTLPicker=prev}
console.log('PASS actual turning setup and simulation poses, all three spindle axes');
