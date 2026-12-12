const assert=require('node:assert/strict'),laser=require('../modules/laser-drawing.js');
const rect=(id,a,b)=>({id,layer:'A',closed:true,points:[[a,a],[b,a],[b,b],[a,b],[a,a]]});
const d={format:'cpf-laser-drawing-v1',sourceKind:'dxf',units:'mm',name:'test.dxf',tolerance:.02,bounds:{min:[0,0],max:[20,20]},layers:[{name:'A',visible:true,role:'cut'}],paths:[rect(1,0,20),rect(2,5,15),{id:3,layer:'A',closed:false,points:[[1,2],[5,6]]}],warnings:[]};
const j={kind:'cut',width:.1,power:55,speed:600,passes:2,fill:false,angle:0,spacing:1,ids:[1,2]};
const p=laser.plan(d,j);
assert.equal(p.length,240);assert.equal(p.moves[0].a[0],5);
assert(p.moves.every(m=>m.on?m.power===55:m.power===0));
assert.throws(()=>laser.plan(d,{...j,ids:[3]}));
assert.throws(()=>laser.plan(d,{...j,passes:2.5}));
assert.throws(()=>laser.plan(d,{...j,power:101}));
assert.throws(()=>laser.plan(d,{...j,ids:[2,2]}));
const fill={...j,kind:'engrave',passes:1,fill:true};
assert.equal(laser.plan(d,fill).length,300);
for(const angle of [0,30,90,-45]){
 const r=laser.plan(d,{...fill,angle});
 for(const m of r.moves.filter(m=>m.on)){
  for(const t of [.1,.3,.5,.75,.9]){
   const pt=m.a.map((a,i)=>a+(m.b[i]-a)*t);
   assert(!pt.every(v=>v>5.00001&&v<14.99999));
  }
 }
}
const mark={...j,kind:'mark',ids:[3]};
const mixed=laser.combine(d,[mark,fill,j]);
assert(mixed.preview_only&&mixed.moves.every((m,i)=>m.time>m.start&&(!i||Math.abs(m.start-mixed.moves[i-1].time)<1e-8)));
d.layers[0].visible=false;assert.throws(()=>laser.plan(d,j));
d.layers[0].visible=true;d.layers[0].role='reference';assert.throws(()=>laser.plan(d,j));
assert.throws(()=>laser.validate({...d,jobs:[{...j,ids:[555]}]}));
console.log('PASS cut order, open marks, hatch islands, travel power, timing and invalid selection');