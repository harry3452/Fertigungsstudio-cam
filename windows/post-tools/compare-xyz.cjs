'use strict';
// Separate reader for PathForge's default XYZ single-operation output.
// No postprocessor or application imports. Reject everything outside this subset.
function compare(code,{path,origin,profile,wcs,rpm,spindle,coolant,precision=4}){
 const mach=profile==='mach4',linux=profile==='linuxcnc';
 if(!['mach3','mach4','linuxcnc'].includes(profile)||!/^G5[4-9]$/.test(wcs)||
    !Number.isInteger(precision)||precision<1||precision>6||!Number.isInteger(rpm)||rpm<=0||
    !['M3','M4'].includes(spindle)||!['off','flood','mist'].includes(coolant))throw Error('Unsupported settings');
 const vector=v=>Array.isArray(v)&&v.length===3&&v.every(Number.isFinite);
 if(path.units!=='mm'||!vector(path.start)||!path.moves?.length||!Number.isInteger(path.tool_number)||
    ![path.cutting_feed,path.plunge_feed].every(n=>Number.isFinite(n)&&n>0)||
    !vector([origin.x,origin.y,origin.z])||origin.reverseZ!==false||![0,90,180,270].includes(origin.rotation)||
    !Number.isFinite(path.clearance_z)||path.start[2]!==path.clearance_z)throw Error('Invalid CAM reference');
 const lines=code.trim().split(/\r?\n/);
 let index=0,feed=null,maxError=0;
 function fail(message){throw Error('NC line '+index+': '+message);}
 function take(){return lines[index++]?.trim()||'';}
 function expect(s){if(take()!==s)fail('expected '+s);}
 if(!linux)expect('%');
 expect(mach?'(CNC PATHFORGE STUDIO - MACH4 3 AXIS TEST OUTPUT)':'(PATHFORGE '+profile.toUpperCase()+' XYZ TEST)');
 if(!/^\([^()]*\)$/.test(take()))fail('job comment');
 const tool=take().match(/^\(TOOL T(\d+) [^()]* - NO AUTOMATIC TOOL CHANGE\)$/);
 if(!tool||Number(tool[1])!==path.tool_number)fail('tool identity');
 const modes='G21 G90 G17 G94 G40 G80';
 if(mach)expect(modes);else modes.split(' ').forEach(expect);
 const m=n=>'M'+String(n).padStart(profile==='mach3'?2:1,'0');
 expect(m(5));expect(m(9));expect('G49');
 if(mach)['G50','G69','G15','G52 X0 Y0 Z0','G92.1','G97','G61'].forEach(expect);
 expect(wcs);
 expect(m(0)+' (VERIFY LOADED TOOL T'+path.tool_number+' AND '+wcs+' TOOL TIP ZERO'+(mach?' WITH G49':'')+')');
 const tolerance=0.5*10**(-precision)+1e-10;
 function coordinates([x,y,z]){
  let u=x-origin.x,v=y-origin.y;
  for(let n=origin.rotation;n>0;n-=90)[u,v]=[v,-u];
  return [u,v,z-origin.z];
 }
 function move(kind,target,rate){
  const words=take().split(/\s+/);
  const opcode=words.shift();
  if(!['feed','rapid'].includes(kind)||opcode!==(profile==='mach3'?'G0':'G')+(kind==='feed'?1:0))fail('motion mismatch');
  for(const [i,v] of target.entries()){
   if(v===null)continue;
   const token=words.shift()||'';
   if(token[0]!=='XYZ'[i]||!/^.[-]?\d+(\.\d+)?$/.test(token))fail('axis mismatch');
   const delta=Math.abs(Number(token.slice(1))-v);
   if(!Number.isFinite(delta)||delta>tolerance)fail('position mismatch');
   maxError=Math.max(maxError,delta);
  }
  if(kind==='feed'){
   if(words.length&&/^F\d+(\.\d+)?$/.test(words[0]))feed=Number(words.shift().slice(1));
   if(!(feed>0)||Math.abs(feed-rate)>tolerance)fail('feed mismatch');
  }
  if(words.length)fail('extra words');
 }
 const [x,y,z]=coordinates(path.start);
 move('rapid',[null,null,z]);move('rapid',[x,y,null]);
 expect('S'+rpm+' '+spindle);
 if(coolant!=='off')expect(m(coolant==='mist'?7:8));
 let previous=path.start;
 for(const item of path.moves){
  if(!vector(item.to))fail('invalid CAM point');
  const rate=item.to[2]<previous[2]-1e-8?Math.min(path.cutting_feed,path.plunge_feed):path.cutting_feed;
  move(item.motion,coordinates(item.to),rate);
  previous=item.to;
 }
 expect(m(9));expect(m(5));move('rapid',[null,null,z]);move('rapid',[0,0,null]);
 expect(linux?'M2':'M30');if(!linux)expect('%');
 if(index!==lines.length)fail('unexpected trailing block');
 return {profile,camMoves:path.moves.length,additionalMoves:4,maxError,certified:false};
}
module.exports={compare};
