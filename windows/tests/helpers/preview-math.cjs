// Check the actual exported text before running independent mathematical checks.
const assert=require('node:assert/strict');
function decode(code){
 assert.equal(typeof code,'string');assert(!code.includes('| PREVIEW '));
 assert(code.trim().length>0);return code;
}
function mathematical(post){
 const api={...post};
 for(const key of ['generate','generateSetup'])if(post[key])api[key]=(...args)=>{
  const result=post[key](...args);decode(result.code);
  assert(!result.exportBlocked);assert(!result.filename.endsWith('.preview.txt'));return result;
 };
 return api;
}
module.exports={decode,mathematical};
