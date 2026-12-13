const assert=require('node:assert/strict'),chain=require('../modules/contour-chain.js'),copy=x=>JSON.parse(JSON.stringify(x));const source={wires:[{id:'notched',points:[[0,0,10],[100,0,10],[100,20,10],[80,20,10],[80,40,10],[100,40,10],[100,60,10],[0,60,10]],segments:[]}]},edges=chain.edges(source);assert.equal(edges.length,8);const wanted=edges.filter(e=>e.points.every(p=>p[0]===0||p[0]===100||p[1]===0||p[1]===60));assert.equal(wanted.length,5);let d=chain.empty(10);for(const e of wanted){const before=JSON.stringify(d);if(d.segments.length&&!e.points.some(p=>Math.hypot(p[0]-d.segments.at(-1).points.at(-1)[0],p[1]-d.segments.at(-1).points.at(-1)[1])<.0001))assert.throws(()=>chain.append(d,e),/Gap/);const next=chain.append(d,e,{bridgeGap:true});assert.equal(JSON.stringify(d),before);d=next;}if(!d.closed)d=chain.close(d);const points=chain.polygon(d),area=Math.abs(points.reduce((a,p,i)=>a+p[0]*points[(i+1)%points.length][1]-p[1]*points[(i+1)%points.length][0],0)/2);assert.equal(area,6000,'Selected outside boundary must not include the open pocket indentation');assert.equal(d.segments.filter(s=>s.kind==='bridge').length,1);const ref=chain.reference(d,{startZ:10,side:'outside',meshVersion:1});assert(chain.resolve(ref,source,2));assert.equal(chain.resolve(ref,{wires:[]},2),null);assert(chain.polygon(chain.reverse(d)).length===points.length);const bad=copy(ref);bad.points[1][0]-=1;assert.throws(()=>chain.verifyReference(bad));const unconfirmed=copy(d);unconfirmed.segments.find(s=>s.kind==='bridge').confirmed=false;assert.throws(()=>chain.polygon(unconfirmed));assert.throws(()=>chain.append(chain.empty(11),edges[0]));const cross={version:chain.VERSION,z:10,closed:true,segments:[{kind:'edge',sourceId:'x',points:[[0,0],[10,10],[0,10],[10,0],[0,0]]}]};assert.throws(()=>chain.polygon(cross),/crosses/);
const codec=require('../modules/project-codec.js'),p={name:'Chain',stock:{x:120,y:80,z:10,materialId:1},origin:{x:0,y:0,z:10,rotation:0,reverseZ:false},wcs:'G54',materials:[{id:1,name:'Alu'}],tools:[{id:1,name:'D4',diameter:4,cutLength:20}],operations:[{id:1,name:'Outside',kind:'contour',visible:true,contour:{source:'model',modelSelection:ref}}]};const packed=codec.pack(p,null,1,1);assert.equal(packed.format,'fertigungsstudio-project-v15');assert(chain.resolve(codec.unpack(packed).project.operations[0].contour.modelSelection,source,3));console.log('PASS explicit model-edge chain, reversed edges, confirmed gap bridge, outside notch exclusion, no mutation, stale model/forged reference rejection, self-intersection and v15 persistence');

const offsetRef=chain.reference(d,{startZ:11,side:'outside',meshVersion:1});assert.equal(offsetRef.z,10,'Edge plane overrides stock or previous-operation height');chain.assertHeight(offsetRef,10);assert.throws(()=>chain.assertHeight(offsetRef,11),/height reference/);const legacy=copy(offsetRef);legacy.z=11;assert.equal(chain.resolve(legacy,source,2).z,10,'Legacy reference resolves to actual selected edge plane');assert.throws(()=>chain.assertHeight(legacy,11),/height reference/);console.log('Model edge plane retained with stock allowance; legacy wrong-height NC sources rejected');

{
 const arc=(id,start,end,r=19)=>({kind:'arc',id,z:3,points:Array.from({length:13},(_,i)=>{
  const t=start+(end-start)*i/12;return [20+r*Math.cos(t),20+r*Math.sin(t)];
 })});
 const first=chain.append(chain.empty(3),arc('first',0,.23));
 const next=chain.append(first,arc('second',.6,.9),{roundGap:true});
 for(const input of [first,next]){
  const loop=chain.close(input,true);
  for(const d of [loop,chain.reverse(loop)]){
   const ref=chain.reference(d,{side:'outside',meshVersion:2});
   assert(chain.verifyReference(copy(ref)));
   assert(ref.points.every(([x,y])=>Math.abs(Math.hypot(x-20,y-20)-19)<1e-6));
   assert(ref.chain.segments.every(s=>s.kind==='edge'||s.curve==='arc'&&s.points.length>2));
  }
  loop.segments.at(-1).points[1][0]+=.01;
  assert.throws(()=>chain.validate(loop));
 }
 assert.throws(()=>chain.append(first,arc('other',.6,.9,18),{roundGap:true}));
 assert.throws(()=>chain.append(first,{...arc('upper',.6,.9),z:9},{roundGap:true}));
}
