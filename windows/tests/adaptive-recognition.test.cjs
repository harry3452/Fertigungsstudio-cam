const assert=require('assert/strict'),{recognize}=require('../modules/adaptive-recognition.js');
const roof=(x,y,X,Y,z)=>[[[x,y,z],[X,y,z],[X,Y,z]],[[x,y,z],[X,Y,z],[x,Y,z]]];
const triangles=[...roof(0,0,40,30,3),...roof(8,8,14,16,8),...roof(24,10,30,18,11)];
const options={triangles,stock:[44,34,14],targetZ:3},a=recognize(options);assert.equal(a.islands.length,2);
const inside=(p,ring)=>{let v=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){const a=ring[i],b=ring[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])v=!v;}return v;};
for(const [x,y,X,Y]of [[8,8,14,16],[24,10,30,18]])for(let u=x+.01;u<X;u+=.19)for(let v=y+.01;v<Y;v+=.23)assert(a.islands.some(r=>inside([u,v],r)),'model material lost');
assert.equal(recognize({...options,targetZ:8}).islands.length,1);assert.equal(recognize({...options,targetZ:11}).islands.length,0);assert.equal(recognize({...options,targetZ:2}).islands.length,1);
// Overlapping terraces and disconnected upper components must never be treated as free.
const b=recognize({...options,triangles:[...roof(5,5,15,12,8),...roof(10,8,19,16,10),...roof(28,20,32,24,12)]});assert.equal(b.islands.length,2);for(const p of [[6,6],[12,10],[18,15],[30,22]])assert(b.islands.some(r=>inside(p,r)));
// Sloped faces crossing the target are clipped, not discarded or reduced to top edges.
const c=recognize({...options,triangles:[[[5,5,1],[15,5,7],[5,15,7]]]});assert(c.islands.some(r=>inside([9,9],r)));assert(!c.islands.some(r=>inside([5.1,5.1],r)));
// Inner holes remain protected, a conservative limitation rather than an unrecognised gouge.
const d=recognize({...options,triangles:[...roof(5,5,15,7,8),...roof(5,13,15,15,8),...roof(5,7,7,13,8),...roof(13,7,15,13,8)]});assert.equal(recognize({...options,triangles:[...roof(5,5,15,7,8),...roof(5,13,15,15,8),...roof(5,7,7,13,8),...roof(13,7,15,13,8),...roof(9,9,11,11,10)]}).islands.length,1);assert.equal(d.islands.length,1);assert(inside([10,10],d.islands[0]));
assert.throws(()=>recognize({...options,triangles:[]}));assert.throws(()=>recognize({...options,triangles:[[[NaN,0,0],[1,1,1],[2,2,2]]]}));assert.throws(()=>recognize({...options,triangles:roof(-1,0,3,3,8)}));assert(a.recognition.cellDiagonal<.2);
console.log('PASS automatic recognition: two heights, changed target, overlap union, detached raised component, clipped slope, conservative holes, independent coverage samples and invalid models');
