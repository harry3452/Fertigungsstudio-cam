const assert=require('node:assert/strict'),codec=require('../modules/project-codec.js'),io=require('../modules/project-toolpaths.js');
const clone=v=>JSON.parse(JSON.stringify(v));
const project={name:'Persistence fixture',stock:{x:60,y:40,z:12,materialId:1},origin:{x:0,y:0,z:12,rotation:0,reverseZ:false},wcs:'G54',materials:[{id:1,name:'Aluminium'}],tools:[{id:1,name:'D8',diameter:8,cutLength:20}],operations:[{id:1,name:'Facing',kind:'facing',visible:true,facing:{toolId:1,depth:2,stamp:'session1'}}]};
const vise=clone(project);Object.assign(vise.origin,{x:-12.5,y:76,z:-3});
assert.deepEqual(codec.unpack(codec.pack(vise,null,1,1,null,null)).project.origin,vise.origin);
(async()=>{
const geometry={modelBytes:new Uint8Array([1,2,3]),previewBytes:new Uint8Array([4,5]),stepTopology:{faces:[{id:'F1',z:1}]}},sig=await io.signature(project,project.operations[0]),record={operationId:1,signature:sig,path:{moves:[{motion:'feed',to:[1,2,3]}]}},view={kind:'single',id:1};
const descriptor=await io.encode([record],view,geometry),parsed={...descriptor,bytes:codec.decode(descriptor.base64,descriptor.byteLength)};assert.equal(descriptor.encoding,'gzip-base64');assert.deepEqual((await io.decode(parsed,geometry)).records,[record]);
const changed=clone(project);changed.operations[0].facing.stamp='session2';changed.operations[0].name='Renamed';changed.operations[0].visible=false;assert.equal(await io.signature(changed,changed.operations[0]),sig);changed.operations[0].facing.depth=3;assert.notEqual(await io.signature(changed,changed.operations[0]),sig);changed.operations[0].facing.depth=2;changed.origin.x=1;assert.notEqual(await io.signature(changed,changed.operations[0]),sig);
await assert.rejects(io.decode(parsed,{...geometry,modelBytes:new Uint8Array([1,2,4])}),/Modell/);await assert.rejects(io.decode(parsed,{...geometry,stepTopology:{faces:[]}}),/Modell/);await assert.rejects(io.decode({...parsed,engine:'old-engine'},geometry),/Berechnungsstand/);await assert.rejects(io.decode({...parsed,rawByteLength:10},geometry),/groß/);
const compression=globalThis.CompressionStream;globalThis.CompressionStream=undefined;const plain=await io.encode([record],view,geometry);globalThis.CompressionStream=compression;assert.equal(plain.encoding,'json-base64');assert.deepEqual((await io.decode({...plain,bytes:codec.decode(plain.base64,plain.byteLength)},geometry)).records,[record]);
const emptyGeometry={},portable=await io.encode([record],view,emptyGeometry),doc=codec.pack(project,null,1,1,null,null,portable);assert.equal(codec.unpack(doc).toolpathWarning,'');assert.equal((await io.decode(codec.unpack(doc).toolpaths,emptyGeometry)).records.length,1);
const damaged=clone(doc);damaged.toolpaths.crc32='00000000';const recovered=codec.unpack(damaged);assert.equal(recovered.project.name,project.name);assert.equal(recovered.toolpaths,null);assert.match(recovered.toolpathWarning,/Prüfsumme/);
const context=clone(doc);context.toolpaths.context=['wrong'];assert.equal(codec.unpack(context).toolpaths,null);
for(let v=1;v<=5;v++){const old=clone(doc);old.format='fertigungsstudio-project-v'+v;delete old.toolpaths;assert.equal(codec.unpack(old).toolpaths,null);}
assert.equal(await io.encode([],view,emptyGeometry),null);await assert.rejects(io.encode([record,record],view,emptyGeometry),/Ungültige/);await assert.rejects(io.encode([{...record,path:{moves:new Array(io.MAX_MOVES+1)}}],view,emptyGeometry),/viele/);
const proto=new TextEncoder().encode('{"__proto__":{}}');await assert.rejects(io.decode({engine:io.ENGINE,encoding:'json-base64',bytes:proto,rawByteLength:proto.length},emptyGeometry),/Schlüssel/);
console.log('PASS compressed/raw round trips, old versions, signatures/model checks, corruption recovery and bounded payloads');
})().catch(e=>{console.error(e);process.exit(1)});

{
 const p=clone(project),ref={id:'pilot',side:'inside',points:Array.from({length:16},(_,i)=>[10+3*Math.cos(i*Math.PI/8),10+3*Math.sin(i*Math.PI/8)])};
 const d={version:1,holes:[{ref}],tool:'1'};
 p.operations=[{id:1,name:'Drill',kind:'drilling',visible:true,drilling:d}];
 codec.safeProject(p);
 Object.assign(d,{version:2,heightReference:'model',bottomEdge:{...ref,z:0},through:true,mode:'chipbreak'});
 codec.safeProject(p);
 for(const patch of [{version:3},{heightReference:'unknown'},{through:'false'},{mode:'unknown'},{bottomEdge:{...ref,z:NaN}},{bottomEdge:{...ref,z:0,points:[]}}]){
  const bad=clone(p);Object.assign(bad.operations[0].drilling,patch);assert.throws(()=>codec.safeProject(bad));
 }
 console.log('PASS legacy and current drill data, invalid fields rejected');
}
