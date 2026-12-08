// Test-only mathematical inspection. Never bundled in the application.
const assert=require('node:assert/strict');
function decode(text){assert(text.startsWith('CNC PATHFORGE STUDIO - SOFTWARE PREVIEW ONLY'));const lines=text.trimEnd().split(/\r?\n/).slice(4);assert(lines.length);return lines.map((line,i)=>{const prefix='| PREVIEW '+String(i+1).padStart(6,'0')+' | ';assert(line.startsWith(prefix));return line.slice(prefix.length)}).join('\r\n')+'\r\n'}
function mathematical(post){const api={...post};for(const key of ['generate','generateSetup'])if(post[key])api[key]=(...args)=>{const r=post[key](...args);assert.equal(r.machineUseAllowed,false);assert.equal(r.exportBlocked,true);assert.equal(r.executable,false);assert(r.filename.endsWith('.preview.txt'));assert(!r.parts&&!r.rawCode&&!r.gcode);return {...r,code:decode(r.code)}};return api}
module.exports={decode,mathematical};
