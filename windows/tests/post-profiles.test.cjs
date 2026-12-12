const assert=require('node:assert/strict');require('../modules/path-contract.js');const post=require('./helpers/preview-math.cjs').mathematical(require('../modules/mach4-post.js')),clone=v=>JSON.parse(JSON.stringify(v));
function fixture(kind='facing'){return {project:{name:'Test job',stock:{x:20,y:10,z:5},origin:{x:2,y:3,z:5,rotation:0,reverseZ:false},wcs:'G54'},tool:{id:2,name:'End mill D8',category:'mill',type:'Schaftfräser',diameter:8,cutLength:20,shaftDiameter:8,totalLength:60,stickout:30},operation:{id:1,name:'Test operation',kind,[kind]:{toolId:2,spindle:'M3',cuttingFeed:400,plungeFeed:100}},path:{format:kind==='facing'?'fertigungsstudio-facing-v1':'fertigungsstudio-toolpath-v1',operation:kind,units:'mm',stock:{min:[0,0,0],max:[20,10,5]},tool_number:2,tool_diameter:8,cutting_length:20,cutting_feed:400,plunge_feed:100,clearance_z:8,bottom_z:3,start:[0,0,8],moves:[{motion:'rapid',to:[5,5,8]},{motion:'feed',to:[5,5,4]},{motion:'feed',to:[15,5,4]},{motion:'feed',to:[15,6,3]},{motion:'rapid',to:[15,6,8]}]}};}
const opts={rpm:6000,lengthMode:'manual-zero',offset:null,coolant:'off',spinup:0,precision:4};
const profiles=require('../modules/post-profiles.js');
for(const [id] of profiles.catalog){
 const p=profiles.defaults(id),o={...opts,post:p},a=fixture('facing'),b=fixture('contour');b.operation.id=2;
 const single=post.generate(a,o),setup=post.generateSetup([a,b],o);
 assert(single.audit.checked&&setup.audit.checked);
 assert(single.code.includes(id==='mach4'?'MACH4':id.toUpperCase()));
 assert(!/G52 X/.test(single.code)||id==='mach4');
 if(id==='estlcam')assert(!/G21|M30/.test(single.code)&&single.code.includes('G01 '));
 if(id==='heidenhain')assert(single.code.startsWith('%PF1000 G71 *'));
 if(profiles.allowATC(id))assert(post.generate(a,{...o,post:{...p,change:'auto'}}).code.includes('T2 M6'));
 if(id!=='mach4')assert.throws(()=>post.generate(a,{...o,spinup:1}));
 assert.throws(()=>profiles.validate({...p,start:'A)\nM3'}));
 console.log('PASS',id);
}

const a=fixture(),b=fixture();b.operation.id=2;b.operation.facing.toolId=b.tool.id=b.path.tool_number=3;
for(const [id] of profiles.catalog){
 const p={...profiles.defaults(id),start:'Test',end:'End',blocks:true,change:'manual'};
 assert.equal(profiles.capability(id,'turn'),id==='mach4'?'test':'reserved');
 assert.equal(profiles.capability(id,'laser'),'reserved');
 const setup=post.generateSetup([a,b],{...opts,post:p,toolChangeMode:'manual'});
 assert(setup.code.includes('MANUAL CHANGE TO TOOL T3'));
 assert.equal(setup.audit.manualStops.length,2);
 if(profiles.allowATC(id)){
  const auto=post.generateSetup([a,b],{...opts,post:{...p,change:'auto'},toolChangeMode:'manual'});
  assert(auto.reviewOnly&&auto.code.includes('T3 M6'));
 }else assert.throws(()=>profiles.validate({...p,change:'auto'}));
 assert.throws(()=>profiles.validate({...p,ext:'../nc'}));
 assert.throws(()=>profiles.validate({...p,script:'unknown'}));
}
console.log('PASS profile validation and multi-tool setup previews');

const selfTest=require('../modules/post-check.js');
for(const [id] of profiles.catalog){
 const original=profiles.defaults(id),v2=profiles.upgrade(original);
 const base=post.generate(a,{...opts,post:original});
 assert.equal(post.generate(a,{...opts,post:v2}).code,base.code);
 v2.rules.repeatFeed=true;
 const adjusted=post.generate(a,{...opts,post:v2});
 assert(adjusted.reviewOnly);
 assert.deepEqual(adjusted.audit.moves,base.audit.moves);
 assert.equal(selfTest.inspect(v2).setup,12);
 for(const bad of [{maxRpm:-1},{step:0},{digits:3},{repeatFeed:'yes'},{end:'M30\nM3'},{script:'test'}]){
  assert.throws(()=>profiles.validate({...v2,rules:{...v2.rules,...bad}}));
 }
 for(const limit of [{maxFeed:350},{maxRpm:5900}]){
  assert.throws(()=>selfTest.inspect({...v2,rules:{...v2.rules,...limit}}),/Profilgrenze/);
 }
}
console.log('PASS v1/v2 parity, edited rules, detached setup checks and limit rejection');
