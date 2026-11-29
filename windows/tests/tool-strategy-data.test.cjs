const assert=require('node:assert/strict'),{propose}=require('../modules/tool-strategy-data.js');
const tool={diameter:10,teeth:4,cutLength:25,profiles:{1:{vc:100,feed:.05,ap:2,ae:4,coolant:'KSS'},2:{vc:50,feed:.02,ap:1,ae:2}}};
const p=propose(tool,1);assert.equal(p.rpm,3183.099);assert.equal(p.feed,636.62);assert.equal(p.ap,2);assert.equal(p.ae,4);assert.equal(p.coolant,'KSS');
assert.equal(propose(tool,2).feed,127.324);assert.equal(propose(tool,3).feed,null);assert.equal(propose(tool,3).hasProfile,false);
assert.equal(propose({...tool,teeth:0},1).feed,null);assert.equal(propose({...tool,diameter:0},1).rpm,null);assert.equal(propose({...tool,profiles:{1:{vc:'',feed:'invalid'}}},1).rpm,null);
console.log('PASS tool/material calculations, missing profiles and invalid input');