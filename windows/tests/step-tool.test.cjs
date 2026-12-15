const assert=require('node:assert/strict'),{measure}=require('../modules/step-tool.js');
const fs=require('node:fs'),path=require('node:path');
assert(fs.readFileSync(path.join(__dirname,'../CNC-PathForge-Studio.html'),'utf8').includes(fs.readFileSync(path.join(__dirname,'../modules/step-tool.js'),'utf8').trim()));
for(const axis of [0,1,2]){
 const faces=[];
 for(const [z,end,r] of [[0,20,3],[20,60,5]])for(let i=0;i<32;i++){
  const pt=(j,k)=>{const a=j*Math.PI/16,p=[];p[axis]=k-17;p[(axis+1)%3]=13+r*Math.cos(a);p[(axis+2)%3]=-4+r*Math.sin(a);return p};
  faces.push([pt(i,z),pt(i+1,z),pt(i,end)],[pt(i+1,z),pt(i+1,end),pt(i,end)]);
 }
 const bytes=Buffer.alloc(84+50*faces.length);
 bytes.writeUInt32LE(faces.length,80);
 faces.forEach((f,i)=>f.flat().forEach((x,k)=>bytes.writeFloatLE(x,96+50*i+4*k)));
 const sample=measure(bytes);assert.equal(sample.axis,axis);
 for(const flip of [true,false]){
  const {diameter,shaft,L,cut}=sample.profile(axis,flip);
  assert.deepEqual([diameter,shaft,L,cut],flip?[10,6,60,40]:[6,10,60,20]);
 }
 bytes.writeFloatLE(NaN,96);assert.throws(()=>measure(bytes));
}
assert.throws(()=>measure(Buffer.alloc(84)));
console.log('PASS STEP tool projections, both ends, malformed input and UI sync');
