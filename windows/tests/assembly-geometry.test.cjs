const assert=require('node:assert/strict'),g=require('../modules/assembly-geometry.js');const base={id:1,category:'mill',type:'Schaftfräser',diameter:8,shaftDiameter:8,cutLength:5,totalLength:60,stickout:25};const a=g.milling({...base,shaftSegments:[{height:5,lowerDiameter:8,upperDiameter:12}]},{segments:[{height:10,lowerDiameter:20,upperDiameter:30}]});assert.equal(a.parts[1].z0,5);assert.equal(a.parts[1].z1,10);assert.equal(a.parts[2].z1,25);assert.equal(a.parts[3].z0,25);assert.equal(a.parts[3].r1,15);assert.equal(g.radiusAt(a.parts[1],7.5),5);for(const [type,extra]of [['Schaftfräser',{}],['Kugelfräser',{}],['Torusfräser',{radius:1}],['Bohrer',{pointAngle:118}],['Kegelfräser',{coneAngle:3,tipDiameter:2}]]){const asm=g.milling({...base,type,...extra},{diameter:30,length:20}),data=g.surface(asm);assert(data.length>0&&data.every(Number.isFinite));if(type==='Kugelfräser')assert.equal(g.radiusAt(asm.parts[0],0),0);if(type==='Torusfräser')assert.equal(g.radiusAt(asm.parts[0],0),3);if(type==='Kegelfräser')assert(Math.abs(g.radiusAt(asm.parts[0],2)-(1+2*Math.tan(3*Math.PI/180)))<1e-10);}assert.throws(()=>g.milling({...base,stickout:61},null));assert.throws(()=>g.milling({...base,shaftSegments:[{height:100,lowerDiameter:8,upperDiameter:8}]},null));assert.throws(()=>g.milling({...base,type:'Torusfräser',radius:8},null));const turn={id:2,category:'turn',type:'Außendrehmeißel',totalLength:100,shankSize:12,radius:.4,insert:'DCMT11T304',turnAngle:93,turnGeometry:{insertIC:6.35,insertThickness:3.18,headLength:18,headWidth:14,shankHeight:12,hand:'right',insertOffset:0}};const before=g.turningMesh(turn,[0,20,0]);assert(before.cuttingVertices.every(Number.isFinite));const bigger=g.turningMesh({...turn,turnGeometry:{...turn.turnGeometry,insertIC:9}},[0,20,0]);assert.notDeepEqual(before.cuttingVertices,bigger.cuttingVertices);assert.throws(()=>g.turning({...turn,turnGeometry:{}}));console.log('PASS nominal milling forms, actual shaft/holder segments, stickout, turning insert/head geometry and missing-dimension rejection');

const drillPreview=g.previewMilling({id:9,type:'Bohrer',diameter:8,cutLength:30,shaftDiameter:8,totalLength:60,pointAngle:118},null);assert.equal(drillPreview.previewOnly,true);assert.equal(drillPreview.parts[0].shape,'drill');assert.equal(g.radiusAt(drillPreview.parts[0],0),0);assert(Math.abs(g.radiusAt(drillPreview.parts[0],4/Math.tan(59*Math.PI/180))-4)<1e-10);const vertices=g.surface(drillPreview,[5,6,-3],'cutting');assert(vertices.every(Number.isFinite));assert(vertices.some((v,i)=>i%6===2&&Math.abs(v+3)<1e-10));assert.throws(()=>g.milling({id:9,type:'Bohrer',diameter:8,cutLength:30,pointAngle:118},null));console.log('PASS visible drill tip uses angle and actual tip position without weakening strict assembly validation');

const longDrill=g.previewMilling({id:10,type:'Bohrer',diameter:6,cutLength:57,pointAngle:118},null),tipHeight=3/Math.tan(59*Math.PI/180),exitTip=-tipHeight-.2,mesh=g.surface(longDrill,[0,0,exitTip],'cutting');let firstFull=Infinity;for(let i=0;i<mesh.length;i+=6)if(Math.abs(Math.hypot(mesh[i],mesh[i+1])-3)<1e-8)firstFull=Math.min(firstFull,mesh[i+2]);assert(Math.abs(firstFull+.2)<1e-8);console.log('PASS rendered full-diameter shoulder exits 0.20 mm below underside at calculated final tip position');

{
 // A long flute must not reduce the tessellation of the ball to a cone.
 const ball={...base,type:'Kugelfräser',diameter:4,cutLength:40,stickout:45,totalLength:70};
 const saved={tool_geometry:{type:ball.type,diameter:4},cutting_length:40};
 const paths=[g.previewMilling(ball),g.previewMilling(undefined,null,saved),
  g.previewMilling(base,null,{surface_tools:{7:saved.tool_geometry}},{sim_operation:7,sim_cutting_length:40,sim_tool_diameter:4})];
 for(const assembly of paths){
  const mesh=g.surface(assembly,[3,4,5],'cutting'),levels=new Set();
  for(let i=0;i<mesh.length;i+=6){
   const [x,y,z,a,b,c]=mesh.subarray(i,i+6);
   assert(z>=5&&z<=45);
   if(z<7){
    levels.add(z);
    assert(Math.abs(Math.hypot(x-3,y-4,z-7)-2)<1e-5);
    assert(Math.hypot(x-3-2*a,y-4-2*b,z-7-2*c)<1e-5);
   }
  }
  assert(levels.has(5)&&levels.size===16);
 }
 assert.equal(g.milling(base).cuttingShape,'flat');
}

{
 const library=require('../modules/standard-tool-catalog.js').build();
 const before=JSON.stringify(library);
 for(const tool of library){
  const tip=[7,11,-3];
  if(tool.category==='turn'){
   const mesh=g.viewMesh(g.turnView(tool),tip);
   for(const v of [mesh.cuttingVertices,mesh.holderVertices])assert(v.length&&v.every(Number.isFinite),tool.name);
   continue;
  }
  const assembly=g.previewMilling(tool),cut=assembly.parts[0];
  assert.equal(assembly.flutes,Math.min(6,tool.teeth));
  assert.equal(cut.z1,tool.cutLength);
  if(!tool.stickout){assert(assembly.previewOnly);assert.throws(()=>g.milling(tool));}
  for(const flutes of [0,assembly.flutes]){
   const vertices=g.surface(assembly,tip,'cutting',flutes);
   let min=Infinity,max=-Infinity;
   for(let i=0;i<vertices.length;i+=6){
    min=Math.min(min,vertices[i+2]);max=Math.max(max,vertices[i+2]);
   }
   assert(vertices.every(Number.isFinite)&&min===tip[2]&&Math.abs(max-tip[2]-tool.cutLength)<1e-4,tool.name);
  }
  if(tool.type==='Torusfräser')assert.equal(cut.shape,'torus');
  if(tool.type.startsWith('Gewinde'))assert.equal(assembly.pitch,tool.threadPitch);
 }
 assert.equal(JSON.stringify(library),before);
 const saved={surface_tools:{2:{type:'Torusfräser',diameter:8,cutLength:20,radius:1}}};
 const a=g.previewMilling(undefined,null,saved,{sim_operation:2});
 assert.equal(g.radiusAt(a.parts[0],0),3);
 const withHolder=g.previewMilling({...base,stickout:undefined},{diameter:30,length:25});
 assert(withHolder.holderKnown&&withHolder.previewOnly);
 console.log('PASS display geometry and tip positions for '+library.length+' templates, combined tool change and display-only holder');
}
