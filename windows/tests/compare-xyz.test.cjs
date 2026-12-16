'use strict';
const assert=require('node:assert/strict');
const {compare}=require('../post-tools/compare-xyz.cjs');
require('../modules/path-contract.js');
const post=require('./helpers/preview-math.cjs').mathematical(require('../modules/mach4-post.js'));
const profiles=require('../modules/post-profiles.js');
function fixture(kind='facing'){return {project:{name:'Test job',stock:{x:20,y:10,z:5},origin:{x:2,y:3,z:5,rotation:0,reverseZ:false},wcs:'G54'},tool:{id:2,name:'End mill D8',category:'mill',type:'Schaftfräser',diameter:8,cutLength:20,shaftDiameter:8,totalLength:60,stickout:30},operation:{id:1,name:'Test operation',kind,[kind]:{toolId:2,spindle:'M3',cuttingFeed:400,plungeFeed:100}},path:{format:kind==='facing'?'fertigungsstudio-facing-v1':'fertigungsstudio-toolpath-v1',operation:kind,units:'mm',stock:{min:[0,0,0],max:[20,10,5]},tool_number:2,tool_diameter:8,cutting_length:20,cutting_feed:400,plunge_feed:100,clearance_z:8,bottom_z:3,start:[0,0,8],moves:[{motion:'rapid',to:[5,5,8]},{motion:'feed',to:[5,5,4]},{motion:'feed',to:[15,5,4]},{motion:'feed',to:[15,6,3]},{motion:'rapid',to:[15,6,8]}]}};}


let count=0;
for(const profile of ['mach4','mach3','linuxcnc'])for(const rotation of [0,90,180,270])for(const wcs of ['G54','G55','G56','G57','G58','G59']){
 const d=fixture(),origin=d.project.origin;origin.rotation=rotation;d.project.wcs=wcs;
 const opt={rpm:6000,lengthMode:'manual-zero',offset:null,coolant:'off',spinup:0,precision:4,post:profiles.defaults(profile)};
 const ref={profile,path:d.path,origin,wcs,rpm:opt.rpm,spindle:'M3',coolant:opt.coolant};
 const code=post.generate(d,opt).code;
 assert.equal(compare(code,ref).camMoves,d.path.moves.length);count++;
 for(const altered of [code.replace('G90','G91'),code.replace('G21','G20'),code.replace(wcs,'G53'),code.replace('S6000','S6100'),code.replace('F100','F150'),code.replace('T2','T3'),code.replace('Z-1','Z-1.1'),code.replace('X0 Y0\n','X1 Y0\n').replace('X0 Y0\r\n','X1 Y0\r\n'),code+'G1 X0\n']){
  assert.notEqual(altered,code);assert.throws(()=>compare(altered,ref));
 }
}
console.log('PASS',count,'independent XYZ round trips and',count*9,'rejected alterations');
