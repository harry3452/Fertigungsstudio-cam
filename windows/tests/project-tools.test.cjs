const assert=require('node:assert/strict');
const tools=require('../modules/project-tools.js');
const all=[1,2,3,4,5,6,7,8].map(id=>({id}));
const p={operations:[
 {facing:{toolId:1}},{contour:{toolId:2}},{pocket:{toolId:3}},
 {drilling:{tool:'4'}},{adaptive:{toolId:5}},{finishing:{toolId:6,sourceSnapshot:{toolId:8}}},
 {strategy:{params:{toolId:7}}},{contour:{toolId:2}}
]};
const ids=(project,eligible=all,workflow)=>tools.used(project,eligible,workflow).map(t=>t.id);
assert.deepEqual(ids(p),[2,7,6,5,4,3,1]);
tools.remember(p,p.operations[0]);
assert.deepEqual(ids(p),[1,2,7,6,5,4,3]);
tools.remember(p,p.operations[3]);
assert.deepEqual(ids(p,all.slice(0,3)),[1,2,3]);
assert.deepEqual(ids(p)[0],4);
const other=structuredClone(p);
assert.deepEqual(ids(other)[0],2);
const draft={strategy:{params:{toolId:8}}};
p.operations.push(draft);
const saved=p.operations[3];saved.drilling.tool='6';
const workflow={isDraft:op=>op===draft,committed:op=>op===saved?{drilling:{tool:'4'}}:op};
assert.deepEqual(ids(p,all,workflow),[4,1,2,7,6,5,3]);
p.operations.splice(3,1);
assert.deepEqual(ids(p,all,workflow),[1,2,7,6,5,3]);
assert.deepEqual(ids({operations:[]}),[]);
console.log('PASS project tool compatibility, saved order, re-edit, drafts, deletion and isolation');
