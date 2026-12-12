/* Detached fixture for the editor and Node CLI. Never reads the open project. */
(function(root){'use strict';
function sample(id,toolId){
 return {
  project:{name:'Profile check',stock:{x:20,y:10,z:5},origin:{x:2,y:3,z:5,rotation:0,reverseZ:false},wcs:'G54'},
  tool:{id:toolId,name:'Sample',category:'mill',type:'Schaftfräser',diameter:8,cutLength:20,shaftDiameter:8,totalLength:60,stickout:30},
  operation:{id,name:'Sample '+id,kind:'facing',facing:{toolId,spindle:'M3',cuttingFeed:400,plungeFeed:100}},
  path:{format:'fertigungsstudio-facing-v1',operation:'facing',units:'mm',stock:{min:[0,0,0],max:[20,10,5]},
   tool_number:toolId,tool_diameter:8,cutting_length:20,cutting_feed:400,plunge_feed:100,
   clearance_z:8,bottom_z:3,start:[0,0,8],moves:[
    {motion:'rapid',to:[5,5,8]},{motion:'feed',to:[5,5,4]},{motion:'feed',to:[15,5,4]},
    {motion:'feed',to:[15,6,4]},{motion:'feed',to:[15,6,3]},{motion:'rapid',to:[15,6,8]}]}
 };
}
function inspect(input){
 const post=root.CPFPostProfiles.validate(input),core=root.CNCPathForgeMach4Post;
 const opts={rpm:6000,lengthMode:'manual-zero',coolant:post.coolant==='inherit'?'off':post.coolant,
  spinup:0,precision:4,post,toolChangeMode:post.change==='same-tool'?'same-tool':'manual'};
 const a=sample(1,2),b=sample(2,post.change==='same-tool'?2:3);
 const single=core.generate(a,opts),setup=core.generateSetup([a,b],opts);
 if(!single.audit.checked||!setup.audit.checked||single.moves!==6||setup.moves!==12)throw Error('Profile check failed');
 return {single:single.moves,setup:setup.moves,stops:setup.audit.manualStops.length,
  preview:setup.previewOnly?setup.code:setup.code.trimEnd().split(/\r?\n/).map(line=>'| '+line).join('\n')};
}
root.CPFPostCheck={inspect};
if(typeof module==='object'&&module.exports)module.exports=root.CPFPostCheck;
})(globalThis);
