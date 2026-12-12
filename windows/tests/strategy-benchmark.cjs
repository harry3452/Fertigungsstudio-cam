'use strict';
const fs=require('node:fs'),crypto=require('node:crypto'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../CNC-PathForge-Studio.html'),'utf8'),end=html.indexOf('root.CamPolygonPocket=');
const g=html.slice(html.lastIndexOf('(function(root)',end),html.indexOf("})(typeof globalThis==='object'?globalThis:this);",end)+"})(typeof globalThis==='object'?globalThis:this);".length);
new Function(g)();
const fronts=require('../modules/pocket-fronts.js'),surface=require('../modules/surface3d-strategies.js'),adaptive=require('../modules/adaptive-clearing.js');
const samples=Number(process.env.CPF_REPEATS||3);
function bench(name,run){
 const times=[];let hash,moves;
 for(let i=0;i<=samples;i++){
  const t=performance.now(),p=run(),ms=performance.now()-t;
  const h=crypto.createHash('sha256').update(JSON.stringify(p)).digest('hex');
  if(i&&hash!==h)throw Error('Non-deterministic '+name);
  hash=h;moves=p.moves.length;if(i)times.push(ms);
 }
 times.sort((a,b)=>a-b);
 console.log(JSON.stringify({name,moves,ms:Math.round(times[Math.floor(times.length/2)]),hash}));
}
const stock=[66,50,12],points=[[3,3],[63,3],[63,47],[3,47]],square=[[25,18],[39,18],[39,32],[25,32]];
for(const islands of [[],[square]]){
 bench('pocket-'+islands.length,()=>fronts.calculate({points,stock,diameter:6,cutterDiameter:6,depth:4,stepdown:2,stepover:2.5,clearance:5,feed:400,plunge:100,toolNumber:2,cuttingLength:30,islands}));
}
const a=[0,0,3],b=[66,0,7],c=[66,50,10],d=[0,50,6];
for(const id of ['3d-parallel','3d-cross','3d-radial','3d-spiral','3d-rough']){
 bench(id,()=>surface.plan({id,stock,topZ:12,bottomZ:2,clearance:4,stepdown:2,engagement:2,resolution:.5,feed:500,plunge:100,allowance:.2,tool:{id:1,category:'mill',type:id==='3d-rough'?'Schaftfräser':'Kugelfräser',diameter:4,cutLength:20},triangles:[[a,b,c],[a,c,d]]}));
}
bench('adaptive',()=>adaptive.plan({stock:[20,16,8],diameter:4,cuttingLength:20,toolNumber:2,targetZ:6,stepdown:2,engagement:.8,clearance:5,feed:500,plunge:100,sideAllowance:0,floorAllowance:0,islands:[]}));

if(process.env.CPF_STEP_POCKET_JSON){
 const options=JSON.parse(fs.readFileSync(process.env.CPF_STEP_POCKET_JSON,'utf8'));
 bench('step-pocket',()=>fronts.calculate(options));
}
