const fs=require('fs'),p=require('path'),vm=require('vm'),assert=require('assert/strict');
(async()=>{const h=fs.readFileSync(p.join(__dirname,'../CNC-PathForge-Studio.html'),'utf8'),scripts=[...h.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]);const c={TextEncoder,AbortController,DOMException,console};vm.createContext(c);for(const needle of ['root.FertigungsstudioFacingModel=','root.FertigungsstudioContourModel='])vm.runInContext(scripts.find(s=>s.includes(needle)),c);const end=h.indexOf('root.CamPolygonPocket='),begin=h.lastIndexOf('(function(root)',end),last=h.indexOf("})(typeof globalThis==='object'?globalThis:this);",end)+"})(typeof globalThis==='object'?globalThis:this);".length;vm.runInContext(h.slice(begin,last),c);vm.runInContext(fs.readFileSync(p.join(__dirname,'../modules/strategy-stock.js'),'utf8'),c);vm.runInContext(fs.readFileSync(p.join(__dirname,'../modules/standard-finishing.js'),'utf8'),c);
const url=process.env.CPF_CAM_URL||'http://127.0.0.1:47645/',context={fetch:(route,options)=>fetch(new URL(route,url),{...options,headers:{...options.headers,Origin:new URL(url).origin}})},tool={id:2,category:'mill',type:'Schaftfräser',diameter:4,cutLength:20},base={sourceId:4,stock:[60,40,12],tool,stepdown:1,engagement:.8,clearance:5,feed:300,plunge:80,targetZ:6,radialRemaining:0,floorRemaining:0,finishFloor:true,finishWalls:true};
c.CPFStockShape=require('../modules/stock-shape.js');
const roundProject={stock:c.CPFStockShape.cylinder(60,12,1)};
for(const strategy of ['zigzag','conventional','climb']){
 const prep=c.FertigungsstudioFacingModel.prepare(roundProject,tool,{depth:2,stepdown:1,stepover:2,clearance:5,cuttingFeed:300,plungeFeed:100,strategy,spindle:'M3'});
 const raw=await context.fetch('/api/facing',{method:'POST',headers:{'Content-Type':'application/x-fertigungsstudio'},body:prep.numbers.join(' ')}).then(r=>r.json());
 c.CPFStockShape.faceDisk(raw);
 assert(raw.start[0]>0&&raw.start[0]<60);
 for(const {to} of raw.moves)assert(Math.hypot(to[0]-30,to[1]-30)>=32);
}
const rim=c.FertigungsstudioContourModel.prepare(roundProject,tool,{source:'stock',side:'outside',depth:2,stepdown:1,clearance:5,cuttingFeed:300,plungeFeed:100});
assert.equal(rim.source,'model');
const circle=await context.fetch('/api/poly-contour',{method:'POST',headers:{'Content-Type':'application/x-fertigungsstudio'},body:rim.numbers.join(' ')}).then(r=>r.json());
for(const {to} of circle.moves)assert(Math.abs(Math.hypot(to[0]-30,to[1]-30)-32)<.01);
console.log('PASS cylinder facing and perimeter via local Rust backend');
const source={startZ:12,targetZ:6,depth:6,sideAllowance:.4,floorAllowance:.2,source:'manual',startX:5,startY:5,sizeX:50,sizeY:30,marginX:5,marginY:5,side:'inside',direction:'climb',spindle:'M3'};
const field=c.FertigungsstudioStockAllowance.read({depth:6,floorAllowance:.2,sideAllowance:.4},'pocket');assert.equal(field.depth,5.8);const pr=c.FertigungsstudioContourModel.prepare({stock:{x:60,y:40,z:12}},tool,{...source,stepdown:1,clearance:5,cuttingFeed:300,plungeFeed:80});assert.equal(pr.numbers[3],5.8);assert.equal(pr.numbers[4],4.8);assert.throws(()=>c.FertigungsstudioStockAllowance.read({depth:1,floorAllowance:1},'facing'),/Aufmaß/);console.log('PASS real allowances change depth and cutter-centre offset');
for(const side of ['outside','inside']){const snap={...source,side,source:'model',modelSelection:{points:[[10,10],[50,10],[50,30],[10,30]]}},before=JSON.stringify(snap),r=await c.FertigungsstudioStandardFinishing.plan({...base,sourceKind:'contour',source:snap},context);assert.equal(r.bottom_z,6);assert.equal(r.tool_diameter,4);assert.equal(r.finishing.sourceKind,'contour');const xs=r.moves.filter(m=>m.motion==='feed').map(m=>m.to[0]);assert(Math.abs(Math.min(...xs)-(side==='outside'?8:12))<.003);assert.equal(JSON.stringify(snap),before);console.log('PASS '+side+' contour source, actual D4, nominal floor and side offset');}
const face=await c.FertigungsstudioStandardFinishing.plan({...base,targetZ:8,sourceKind:'facing',source:{...source,depth:4,targetZ:8,sideAllowance:0,floorAllowance:.4},tool:{...tool,type:'Planfräser'},finishWalls:false,stepdown:.2},context);assert(Math.abs(face.bottom_z-8)<1e-6);assert.equal(face.finishing.finalFloorAllowance,0);assert(face.moves.filter(m=>m.motion==='feed').every(m=>m.to[2]>=8-1e-6));console.log('PASS facing removes only inherited floor stock with independent face mill');
for(const islands of [[],[{points:[[25,15],[35,15],[35,25],[25,25]]}]]){const src={...source,modelSelection:islands.length?{outer:{points:[[5,5],[55,5],[55,35],[5,35]]},islands}:undefined,source:islands.length?'model':'manual'};
if(islands.length){
 const points=src.modelSelection.outer.points,triangles=[];
 for(let i=0;i<4;i++){
  const a=points[i],b=points[(i+1)%4];
  triangles.push([[...a,12],[...b,12],[...b,6]],[[...a,12],[...b,6],[...a,6]]);
 }
 c.CPFPocketModelEnvelope=require('../modules/pocket-model-envelope.js');
 c.FertigungsstudioSTLPicker={planningTriangles:()=>triangles};
 src.modelEnvelope=c.CPFPocketModelEnvelope.derive({points,islands:islands.map(i=>i.points),triangles,topZ:12,bottomZ:6});
}
const r=await c.FertigungsstudioStandardFinishing.plan({...base,sourceKind:'pocket',source:src},context);assert(Math.abs(r.bottom_z-6)<1e-5);assert.equal(r.tool_diameter,4);assert(r.finishing.sections.some(s=>s.kind==='floor'));assert(r.finishing.sections.some(s=>s.kind==='walls'));c.CamPolygonPocket.verify(r,[[5,5],[55,5],[55,35],[5,35]],islands.map(i=>i.points));console.log('PASS pocket floor/walls with '+islands.length+' islands and cutter-clearance verification');}
const floor=await c.FertigungsstudioStandardFinishing.plan({...base,sourceKind:'pocket',source,finishWalls:false},context);assert.equal(floor.finishing.finalRadialAllowance,.4);const walls=await c.FertigungsstudioStandardFinishing.plan({...base,sourceKind:'pocket',source,finishFloor:false},context);assert(Math.abs(walls.bottom_z-6.2)<1e-5);assert(Math.abs(walls.finishing.finalFloorAllowance-.2)<1e-5);console.log('PASS floor-only preserves side stock; walls-only preserves floor stock');
await assert.rejects(()=>c.FertigungsstudioStandardFinishing.plan({...base,sourceKind:'pocket',source,radialRemaining:.5},context),/Restaufmaß/);const ctl=new AbortController();ctl.abort();await assert.rejects(()=>c.FertigungsstudioStandardFinishing.plan({...base,sourceKind:'pocket',source},{...context,signal:ctl.signal}),/abgebrochen/);console.log('PASS invalid allowances and cancellation rejected');
})().catch(e=>{console.error(e);process.exit(1)});
