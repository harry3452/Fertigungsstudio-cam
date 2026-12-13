const assert=require('assert/strict'),fs=require('fs'),vm=require('vm'),h=fs.readFileSync(require('path').join(__dirname,'../CNC-PathForge-Studio.html'),'utf8'),end=h.indexOf('root.CamPolygonPocket='),begin=h.lastIndexOf('(function(root)',end),stop=h.indexOf("})(typeof globalThis==='object'?globalThis:this);",end)+"})(typeof globalThis==='object'?globalThis:this);".length,c={};vm.createContext(c);vm.runInContext(h.slice(begin,stop),c);global.CamPolygonPocket=c.CamPolygonPocket;const normal=require('../modules/parallel-roughing.js'),o={stock:[60,40,12],diameter:6,cuttingLength:25,toolNumber:2,targetZ:3,stepdown:.5,engagement:1.2,clearance:5,sideAllowance:.3,floorAllowance:.2,feed:400,plunge:100,islands:[[[20,10],[28,10],[28,28],[20,28]],[[38,10],[44,10],[44,28],[38,28]]]};const data=normal.plan(o);assert.equal(data.geometry_source,'parallel-open-stock');assert.equal(data.roughing.method,'parallel');assert.equal(data.roughing.passes,18);assert.equal(data.bottom_z,3.2);assert(data.moves.length<25000,'Fine stepdown and required material-safe retracts must remain bounded');assert(!data.moves.some(m=>m.adaptive_kind==='orbit'));assert(data.moves.some(m=>m.roughing_kind==='cut'));normal.verify(data,o);global.CamPolygonPocket.verify({...data,tool_diameter:o.diameter+2*o.sideAllowance},data.roughing.envelope,o.islands);
let previous=data.start,cuts=0;for(const m of data.moves){if(m.roughing_kind==='cut'){assert.equal(m.to[1],previous[1]);assert.equal(m.to[2],previous[2]);cuts++;}if(m.roughing_kind==='entry'){assert(m.to[0]+o.diameter/2<0&&m.to[1]+o.diameter/2<0);assert(m.feed===o.plunge);}if(m.motion==='rapid'){assert.equal(m.to[2],data.clearance_z);if(m.to[0]!==previous[0]||m.to[1]!==previous[1])assert.equal(previous[2],data.clearance_z,'Lateral rapid remains above the stock');}assert(m.to[2]>=3.2);previous=m.to;}assert(cuts>50);assert.equal(data.moves.at(-1).to[2],17);const bad=JSON.parse(JSON.stringify(data));bad.moves[3].to=[23,15,3.2];assert.throws(()=>normal.verify(bad,o),/Konturabstand/);assert.throws(()=>normal.plan({...o,engagement:8}),/Zustellung/);assert.throws(()=>normal.plan({...o,targetZ:12}),/Ziel/);console.log('PASS normal parallel roughing: '+data.moves.length+' moves, 18 layers, straight cuts, no trochoids, island/allowance clearance, outside entries, safe retracts and invalid input');

assert.equal(data.roughing.boundaryLoopsPerLayer,2);let loopStart=null,loopEnd=null,loops=0,boundarySeen=false,prior=data.start;for(const m of data.moves){if(m.roughing_kind==='entry')boundarySeen=false;if(m.roughing_kind==='boundary'){if(!loopStart)loopStart=prior;loopEnd=m.to;boundarySeen=true;}else if(loopStart){assert.deepEqual(loopStart,loopEnd,'Every contour returns to its exact starting point');loopStart=null;loops++;}if(m.roughing_kind==='cut')assert(!boundarySeen,'Contour circuits occur after roughing each depth layer');prior=m.to;}assert.equal(loops,data.roughing.passes*2);
const noBoundary=normal.plan({...o,finishBoundary:false});assert.equal(noBoundary.roughing.boundaryLoopsPerLayer,0);assert(!noBoundary.moves.some(m=>m.roughing_kind==='boundary'));assert(noBoundary.moves.length<data.moves.length);
const concave={...o,stock:[45,45,12],diameter:4,sideAllowance:0,stepdown:3,islands:[[[10,10],[28,10],[28,16],[16,16],[16,28],[10,28]]]};const l=normal.plan(concave);assert.equal(l.roughing.boundaryLoopsPerLayer,1);normal.verify(l,concave);
for(const ring of [o.islands[0],o.islands[0].slice().reverse()]){const loop=normal.boundaryContour(ring,3.304);assert(loop.length>8);for(let i=0;i<loop.length;i++)assert(global.CamPolygonPocket.clearSegment(loop[i],loop[(i+1)%loop.length],[[-100,-100],[100,-100],[100,100],[-100,100]],3.304**2,[ring]));}
console.log('PASS contour cleanup: closed circuits after each layer, two islands, radial/floor allowance, both windings, concave feature and optional disable');

const boundarySegments=[];let previousBoundary=data.start;const firstBoundaryZ=data.moves.find(m=>m.roughing_kind==='boundary').to[2];for(const m of data.moves){if(m.roughing_kind==='boundary'&&m.to[2]===firstBoundaryZ)boundarySegments.push([previousBoundary,m.to]);previousBoundary=m.to;}
const pointSegmentDistance=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy)));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy);};
for(let y=13;y<25;y+=.17){const nearWall=[20-o.sideAllowance-.025,y],protectedWall=[20-o.sideAllowance+.025,y];assert(boundarySegments.some(([a,b])=>pointSegmentDistance(nearWall,a,b)<3),'Contour removes residual material close to the allowed wall');assert(boundarySegments.every(([a,b])=>pointSegmentDistance(protectedWall,a,b)>3),'Contour preserves the requested radial stock allowance');}
assert.throws(()=>normal.plan({...o,stock:[45,40,12],islands:[[[10,10],[20,10],[20,28],[10,28]],[[25,10],[35,10],[35,28],[25,28]]]}),/Konturumfahrt/,'Unreachable complete circuit is rejected rather than silently omitted');console.log('PASS independent wall coverage, allowance preservation and unreachable-circuit rejection');

// Wavy target with a raised round boss and a recessed triangle below the floor.
const triangles=[],center=[20,20],polar=(i,r,z)=>[20+r*Math.cos(i*Math.PI/90),20+r*Math.sin(i*Math.PI/90),z];
for(let i=0;i<180;i++){
 const rim=j=>polar(j,17+1.5*Math.cos(j*Math.PI/9),6);
 const a=polar(i,11,6),b=polar(i+1,11,6),c=polar(i,11,9),d=polar(i+1,11,9);
 triangles.push([a,b,c],[b,c,d],[a,b,rim(i)],[b,rim(i),rim(i+1)]);
}
triangles.push([[5,5,4],[5,6,4],[6,5,4]]);
const opts={...o,method:'parallel',stock:[40,40,9],triangles,targetZ:6,stepdown:2,sideAllowance:0,floorAllowance:0};
const detected=require('../modules/adaptive-recognition.js').recognize(opts);
assert.equal(detected.islands.length,1);
assert(Math.abs(detected.recognition.circularBoss.radius-11)<1e-5);
const paths=normal.plan({...opts,...detected});
assert.equal(paths.roughing.orientation,'island-concentric');
function outsideOnly(path){
 let from=path.start,entries=0;
 const [w,h]=path.stock.max;
 for(const {to} of path.moves){
  if(to[2]<from[2]){
   entries++;assert.deepEqual(to.slice(0,2),from.slice(0,2));
   assert(Math.hypot(Math.max(-to[0],to[0]-w,0),Math.max(-to[1],to[1]-h,0))>=path.tool_diameter/2);
  }
  from=to;
 }
 assert.equal(entries,path.roughing.passes);assert.equal(path.material_links.retracted,0);
}
outsideOnly(paths);
const segments=[];let lastPoint=paths.start;
for(const {to} of paths.moves){
 if(to[2]===6&&lastPoint[2]===6){
  segments.push([lastPoint,to]);
  assert(pointSegmentDistance(center,lastPoint,to)>=14);
 }
 lastPoint=to;
}
for(let i=0;i<180;i++)for(let r=11.03;r<=17+1.5*Math.cos(i*Math.PI/9);r+=.4){
 assert(segments.some(([a,b])=>pointSegmentDistance(polar(i,r,6),a,b)<=3),'Target ring is covered');
}
// Check the square stock including its corners and narrow edge strips.
for(let ix=0;ix<=80;ix++)for(let iy=0;iy<=80;iy++){
 const p=[ix/2,iy/2];
 if(Math.hypot(p[0]-20,p[1]-20)<11.03)continue;
 assert(segments.some(([a,b])=>pointSegmentDistance(p,a,b)<=3),'Uncut stock at '+p);
}
const tilted=normal.plan({...o,stepdown:3,islands:[[[12,9],[36,27],[33,31],[9,13]]]});
outsideOnly(tilted);
assert(Math.abs(tilted.roughing.axis[0]-.8)<1e-8);
console.log('PASS outside entries, full stock coverage, protected boss and tilted island');

// Dense Z projection from either a clicked end edge or a numeric target.
{
 const rim=j=>polar(j/2,17.75+1.25*Math.cos(j*Math.PI/18),6);
 const flange={...opts,startZ:6,targetZ:3,stepdown:1,triangles:Array.from({length:360},(_,i)=>[[20,20,6],rim(i),rim(i+1)])};
 const shape=require('../modules/adaptive-recognition.js').recognize(flange);
 const ring=shape.islands[0];
 assert(shape.recognition.radialCenter&&ring.length<=512);
 const radius=([x,y])=>Math.hypot(x-20,y-20);
 assert(Math.min(...ring.map(radius))<16.6);
 for(let i=0;i<360;i++){
  const [x,y]=rim(i),k=Math.floor(i*ring.length/360),a=ring[k],b=ring[(k+1)%ring.length];
  assert((b[0]-a[0])*(y-a[1])-(b[1]-a[1])*(x-a[0])>=-1e-8);
 }
 const roundPath=normal.plan({...flange,...shape,stockShape:'cylinder'});
 assert.equal(roundPath.stock.shape,'cylinder');
 assert.equal(roundPath.roughing.orientation,'island-concentric');
 for(const {to} of roundPath.moves)assert(Math.hypot(to[0]-20,to[1]-20)<=20+flange.diameter/2+.24);
 const result=normal.plan({...flange,...shape});
 assert.equal(result.roughing.passes,3);
 assert.equal(result.bottom_z,3);
 assert.equal(result.roughing.boundaryLoopsPerLayer,1);
 outsideOnly(result);
}

{
 // The lower flange touches all four stock sides. The circumscribed
 // polygon extends slightly beyond them, while the actual mesh fits.
 const base={...opts,startZ:3,targetZ:0,stepdown:1,triangles:Array.from({length:180},(_,i)=>[[20,20,3],polar(i,20,3),polar(i+1,20,3)])};
 const detected=require('../modules/adaptive-recognition.js').recognize(base);
 assert(Math.abs(detected.recognition.circularBoss.radius-20)<1e-5);
 const path=normal.plan({...base,...detected});
 outsideOnly(path);
 assert.equal(path.bottom_z,0);
 assert.equal(path.roughing.passes,3);
 assert.equal(path.roughing.orientation,'island-concentric');
 let prev=path.start;
 for(const {to} of path.moves){
  if(prev[2]<=3&&to[2]<=3)assert(pointSegmentDistance([20,20],prev,to)>=20+base.diameter/2-1e-6);
  prev=to;
 }
 assert.throws(()=>global.CamPolygonPocket.validateIslands([[0,0],[40,0],[40,40],[0,40]],detected.islands));
 assert.throws(()=>require('../modules/adaptive-recognition.js').recognize({...base,stock:[39,40,9]}),/außerhalb/);
}

{
 const round={...opts,stockShape:'cylinder',...detected};
 for(const method of ['parallel','parallel-long']){
  const path=normal.plan({...round,method});
  assert.equal(path.stock.diameter,40);
  for(const {to,roughing_kind} of path.moves)if(roughing_kind==='cut')assert(Math.hypot(to[0]-20,to[1]-20)<=23.21);
 }
 const links=require('../modules/material-links.js').create({stock:{min:[0,0,0],max:[40,40,9],shape:'cylinder'},diameter:6,engagement:1});
 assert(links.safe([0,0],[1,1],3));
 assert(!links.safe([0,0],[40,40],3));
 console.log('PASS cylinder flange, concentric and parallel bounds, material links across cylinder');
}
