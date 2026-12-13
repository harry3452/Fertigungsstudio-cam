'use strict';const assert=require('assert/strict'),fs=require('fs'),vm=require('vm'),path=require('path'),s=fs.readFileSync(path.join(__dirname,'../CNC-PathForge-Studio.html'),'utf8'),end=s.indexOf('root.CamPolygonPocket='),start=s.lastIndexOf('(function(root)',end),stop=s.indexOf("})(typeof globalThis==='object'?globalThis:this);",end)+"})(typeof globalThis==='object'?globalThis:this);".length,context={};vm.createContext(context);vm.runInContext(s.slice(start,stop),context);global.CamPolygonPocket=context.CamPolygonPocket;const adaptive=require('../modules/adaptive-clearing.js');
const base={stock:[20,16,8],diameter:4,cuttingLength:20,toolNumber:2,targetZ:6,stepdown:2,engagement:.8,clearance:5,feed:500,plunge:100,sideAllowance:0,floorAllowance:0,islands:[]};
const data=adaptive.plan(base);assert(data.moves.length>100);assert(data.moves.some(m=>m.adaptive_kind==='orbit'));assert(data.adaptive.conservativeRadialBound<=base.engagement);assert.equal(data.bottom_z,6);assert.equal(data.moves.at(-1).to[2],13);assert(data.adaptive.remainingAreaApprox<1);adaptive.verify(data,base);
const wall=[[[5,3],[8,3],[8,13],[5,13]],[[13,3],[16,3],[16,13],[13,13]]],opts={...base,islands:wall,sideAllowance:.2,floorAllowance:.3},withIslands=adaptive.plan(opts);assert.equal(withIslands.bottom_z,6.3);assert(withIslands.adaptive.remainingAreaApprox>0,'Narrow passages are reported as residual material');adaptive.verify(withIslands,opts);
function distanceToSegment(p,a,b){const x=b[0]-a[0],y=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*x+(p[1]-a[1])*y)/(x*x+y*y)));return Math.hypot(p[0]-a[0]-t*x,p[1]-a[1]-t*y);}
// Independently sample every programmed move against analytic island segments.
let previous=withIslands.start;for(const m of withIslands.moves){if(m.motion==='feed'){const n=Math.max(1,Math.ceil(Math.hypot(m.to[0]-previous[0],m.to[1]-previous[1])/.25));for(let i=0;i<=n;i++){const p=[0,1].map(k=>previous[k]+(m.to[k]-previous[k])*i/n);for(const ring of wall)for(let k=0;k<ring.length;k++)assert(distanceToSegment(p,ring[k],ring[(k+1)%ring.length])>=2.2-1e-5,'Cutter preserves radial allowance');}assert(m.to[2]>=6.3);}previous=m.to;}
assert.throws(()=>adaptive.plan({...base,targetZ:8}),/Ziel/);assert.throws(()=>adaptive.plan({...base,engagement:0}),/Eingriff/);assert.throws(()=>adaptive.plan({...base,islands:[wall[0],wall[0]]}),/Inseln/);const bad=JSON.parse(JSON.stringify(withIslands));bad.moves[5].to=[6,6,6.3];assert.throws(()=>adaptive.verify(bad,opts),/Konturabstand/);
// Independent stock sampling: measure contiguous material contact around the cutter,
// then remove swept disks. This does not read the planner's engagement statistics.
const pitch=.15,nx=Math.ceil(20/pitch),ny=Math.ceil(16/pitch),stock=new Uint8Array(nx*ny);stock.fill(1);const radius=2,angles=72;let measured=0;
function occupied(x,y){const i=Math.floor(x/pitch),j=Math.floor(y/pitch);return i>=0&&j>=0&&i<nx&&j<ny&&x<20&&y<16?stock[j*nx+i]:0;}
function sample(p){const contact=[];for(let i=0;i<angles;i++){const a=i*2*Math.PI/angles;contact.push(occupied(p[0]+radius*Math.cos(a),p[1]+radius*Math.sin(a)));}let streak=0,longest=0;for(let i=0;i<2*angles;i++){streak=contact[i%angles]?streak+1:0;longest=Math.max(longest,Math.min(angles,streak));}measured=Math.max(measured,radius*(1-Math.cos(longest*Math.PI/angles)));const x0=Math.max(0,Math.floor((p[0]-radius)/pitch)),x1=Math.min(nx-1,Math.floor((p[0]+radius)/pitch)),y0=Math.max(0,Math.floor((p[1]-radius)/pitch)),y1=Math.min(ny-1,Math.floor((p[1]+radius)/pitch));for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++)if(((i+.5)*pitch-p[0])**2+((j+.5)*pitch-p[1])**2<=radius*radius)stock[j*nx+i]=0;}
previous=data.start;for(const m of data.moves){if(m.motion==='feed'&&m.to[2]===6){const n=Math.max(1,Math.ceil(Math.hypot(m.to[0]-previous[0],m.to[1]-previous[1])/.15));for(let i=0;i<=n;i++)sample([previous[0]+(m.to[0]-previous[0])*i/n,previous[1]+(m.to[1]-previous[1])*i/n]);}previous=m.to;}
assert(measured<=base.engagement+2*pitch,'Independent sampled contact stays within engagement plus grid tolerance: '+measured);assert(measured>0);const observed=measured;stock.fill(1);measured=0;for(let x=-3;x<=23;x+=.15)sample([x,8]);assert(measured>base.engagement+2*pitch,'Independent checker rejects a full-width slot');console.log('PASS adaptive: actual orbits, outside entry, depth/allowances, two islands, residual narrow passage, invalid input and gouge rejection; sampled engagement '+observed.toFixed(3)+' mm, full-slot negative control '+measured.toFixed(3)+' mm');

// Regression: ordinary five-layer D6 job previously exhausted the 95000-move limit.
const largeOptions={...base,stock:[60,40,12],diameter:6,targetZ:3,stepdown:2,engagement:1.2,islands:[[[20,20],[30,20],[30,30],[20,30]]]},large=adaptive.plan(largeOptions);assert(large.moves.length<95000);assert.equal(large.adaptive.passes,5);assert(Math.abs(large.adaptive.remainingAreaApprox-19.5)<.01,'Residual material is unchanged by eliminating duplicate orbits');adaptive.verify(large,largeOptions);
const centres=new Set();let prior=large.start,orbitIndex=0,orbitCount=0;for(const m of large.moves){if(m.adaptive_kind==='orbit'){if(orbitIndex%24===0){const key=prior.map(v=>v.toFixed(5)).join('/');assert(!centres.has(key),'An already swept circle must not be repeated in the same depth layer');centres.add(key);orbitCount++;}orbitIndex++;}prior=m.to;}assert.equal(orbitIndex,24*orbitCount);assert.equal(orbitCount,large.adaptive.loopsPerLayer*large.adaptive.passes);assert.equal(large.moves.at(-1).to[2],large.clearance_z);console.log('PASS segment regression: '+large.moves.length+' moves, five complete depth layers, no duplicate orbit centres, residual retained');

// User-facing controls must alter real geometry, preserve layers, and reject stale exports.
const customOptions={...base,orbitRadius:1,arcTolerance:.03,rotation:'cw'},custom=adaptive.plan(customOptions);assert.equal(custom.adaptive.rotation,'cw');assert.equal(custom.adaptive.orbitRadius,1);assert(custom.adaptive.actualChordError<=.03+1e-10);assert.equal(custom.moves.length,custom.adaptive.totalMoves);assert.equal(custom.moves.length,custom.adaptive.movesPerLayer*custom.adaptive.passes);adaptive.verify(custom,customOptions);assert.throws(()=>adaptive.verify(custom,{...customOptions,orbitRadius:1.1}),/neu berechnen/);assert.throws(()=>adaptive.plan({...customOptions,rotation:'bad'}),/richtung/);assert.throws(()=>adaptive.plan({...customOptions,arcTolerance:.0001}),/zu fein/);
const reverse=adaptive.plan({...customOptions,rotation:'ccw'}),cw=custom.moves.find(m=>m.adaptive_kind==='orbit'),ccw=reverse.moves.find(m=>m.adaptive_kind==='orbit');assert(cw.to[1]<custom.moves[custom.moves.indexOf(cw)-1].to[1]);assert(ccw.to[1]>reverse.moves[reverse.moves.indexOf(ccw)-1].to[1]);
// Small axial increments are permitted when the actual total fits, without a 40-layer cap.
const many=adaptive.plan({...base,stock:[4,4,8],targetZ:7,stepdown:.02});assert.equal(many.adaptive.passes,50);assert.equal(many.moves.length,many.adaptive.totalMoves);assert(many.moves.length<=490000);assert.equal(many.moves.at(-1).to[2],13);
let budget;try{adaptive.plan({...largeOptions,stepdown:.05});}catch(e){budget=e.message;}assert.match(budget,/Tiefenlagen mit je.*490000.*mindestens/);const minimum=Number(budget.match(/mindestens ([\d.]+)/)[1]),retry=adaptive.plan({...largeOptions,stepdown:minimum});assert(retry.moves.length<=490000);assert.equal(retry.bottom_z,3);assert.equal(retry.moves.at(-1).to[2],17);console.log('PASS configurable real orbit geometry, both directions, chord tolerance, 50 layers, exact budget and suggested stepdown retry');

const limited=adaptive.plan({...base,startZ:7.5,stepdown:1,floorAllowance:.2});
assert.deepEqual(limited.moves.filter(m=>m.adaptive_kind==='entry').map(m=>m.to[2]),[6.5,6.2]);
assert.equal(limited.adaptive.cutTop,7.5);
assert.equal(limited.clearance_z,13);
assert.throws(()=>adaptive.plan({...base,startZ:6}));
console.log('PASS trochoidal start/end with floor allowance');

{
 const o={...base,stock:[20,20,8],stockShape:'cylinder'};
 const disk=adaptive.plan(o);
 adaptive.verify(disk,o);
 assert.equal(disk.stock.diameter,20);
 assert(Math.abs(disk.start[0]-10)<4&&disk.start[1]<-2);
 assert(disk.adaptive.remainingAreaApprox<1);
 console.log('PASS trochoidal entry and cleanup on cylinder');
}
