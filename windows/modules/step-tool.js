/* Convert the local STEP tessellation to an editable nominal library tool. */
(function(root){
'use strict';
const round=x=>Math.round(x*1000)/1000;
function measure(bytes,topology){
 const v=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
 if(v.byteLength<134||v.byteLength>8388608||84+50*v.getUint32(80,true)!==v.byteLength)throw Error('STEP / STL');
 const lo=[Infinity,Infinity,Infinity],hi=lo.map(x=>-x),points=[];
 for(let i=84;i<v.byteLength;i+=50)for(let j=i+12;j<i+48;j+=12){
  const p=[0,1,2].map(k=>v.getFloat32(j+4*k,true));
  for(let k=0;k<3;k++){
   if(!Number.isFinite(p[k]))throw Error('XYZ');
   lo[k]=Math.min(lo[k],p[k]);hi[k]=Math.max(hi[k],p[k]);
  }
  points.push(p);
 }
 const size=hi.map((x,k)=>round(x-lo[k]));
 if(size.some(x=>x<=0||x>100000))throw Error('XYZ / mm');
 const axis=size.indexOf(Math.max(...size));
 function profile(a,flip){
  const b=(a+1)%3,c=(a+2)%3,L=size[a];
  let x=(lo[b]+hi[b])/2,y=(lo[c]+hi[c])/2,bestRadius=0;
  // BRep centers are relative to meshMin. A tessellated circle may miss an extremum.
  for(const wire of topology?.wires||[])for(const arc of wire.segments||[]){
   if(arc.kind!=='circle'||!arc.center||!(arc.radius>bestRadius))continue;
   const cx=arc.center[b]+topology.meshMin[b],cy=arc.center[c]+topology.meshMin[c];
   if(Math.abs(2*arc.radius-Math.max(size[b],size[c]))>arc.radius*.03||
      Math.hypot(cx-(lo[b]+hi[b])/2,cy-(lo[c]+hi[c])/2)>arc.radius*.015)continue;
   x=cx;y=cy;bestRadius=arc.radius;
  }
  const bins=Array(101).fill(0);
  // Intersect triangle edges with axial sample planes, including long straight shanks.
  for(let i=0;i<points.length;i++){
   let p=points[i],q=points[i%3===2?i-2:i+1];
   if(p[a]>q[a])[p,q]=[q,p];
   const start=(p[a]-lo[a])*100/(hi[a]-lo[a]),end=(q[a]-lo[a])*100/(hi[a]-lo[a]);
   for(let j=Math.ceil(start-1e-6);j<=end+1e-6;j++){
    const u=end===start?0:Math.min(1,Math.max(0,(j-start)/(end-start)));
    bins[j]=Math.max(bins[j],2*Math.hypot(p[b]-x+u*(q[b]-p[b]),p[c]-y+u*(q[c]-p[c])));
   }
  }
  if(flip)bins.reverse();
  const shaft=round(Math.max(...bins.slice(88,99)));
  let k=99;
  while(k>1&&Math.abs(bins[k-1]-shaft)<Math.max(.015,shaft*.003))k--;
  const transition=k>1&&k<88;
  let cut=L*(transition?k/100:1/3);
  if(transition){
   let best=L*.011;
   for(const pt of points){
    const z=flip?hi[a]-pt[a]:pt[a]-lo[a],delta=Math.abs(z-L*k/100);
    if(z>0&&z<L&&delta<best){best=delta;cut=z;}
   }
  }
  const diameter=round(Math.max(...bins.slice(0,transition?k:20)));
  return {L,diameter,shaft,cut:round(cut),width:size[b],height:size[c],bins};
 }
 return {size,axis,profile};
}
if(typeof module==='object'&&module.exports)module.exports={measure};
if(!root.document)return;
const tr=(de,en)=>root.FertigungsstudioI18n?.getLanguage?.()==='en'?en:de;
function open(types,accept){
 const dialog=document.createElement('dialog');
 dialog.id='cpfStepTool';dialog.className='studio-modal';
 dialog.style.cssText='max-width:min(620px,94vw);max-height:90vh;overflow:auto';
 dialog.innerHTML='<h2>'+tr('Werkzeug aus STEP','Tool from STEP')+'</h2><input type="file" accept=".stp,.step"><p role="status"></p><div class="studio-modal-grid"><label>'+tr('Grundform','Type')+'<select></select></label><label>'+tr('Längsachse','Tool axis')+'<select><option>X</option><option>Y</option><option>Z</option></select></label></div><label><input type="checkbox"> '+tr('Schneide am positiven Ende','Cutting edge at positive end')+'</label><div style="display:flex;align-items:center;gap:14px"><div style="width:38%"></div><output></output></div><p>'+tr('Ein einzelnes, achsparalleles Werkzeug ohne Halter laden. Nur Näherungsmaße in mm. Schneidenlänge, Zähne, Winkel und Durchmesser im Editor prüfen. Die Bibliothek speichert die parametrische Form ohne STEP-Datei.','Load one axis-aligned tool without holder. Approximate dimensions in mm. Verify cutting length, flutes, angles and diameters in the editor. The library stores a parametric shape without the STEP file.')+'</p><div class="studio-modal-actions"><button disabled class="primary">'+tr('Im Editor prüfen','Review in editor')+'</button><button>'+tr('Abbrechen','Cancel')+'</button></div>';
 const [file,flip]=dialog.querySelectorAll('input'),[type,axis]=dialog.querySelectorAll('select'),[use,cancel]=dialog.querySelectorAll('button'),msg=dialog.querySelector('p'),out=dialog.querySelector('output'),image=out.previousElementSibling;
 for(const t of types)type.add(new Option(root.FertigungsstudioI18n?.translate(t)||t,t));
 let data,draft;
 function update(){
  if(!data)return;
  const a=axis.selectedIndex,p=data.profile(a,flip.checked),turn=type.selectedIndex>=types.indexOf('Außendrehmeißel');
  const d=turn?Math.min(p.width,p.height):p.diameter;
  draft={name:file.files[0].name.replace(/\.(step|stp)$/i,'').slice(0,100),category:turn?'turn':'mill',type:type.value,totalLength:p.L,diameter:d,shaftDiameter:p.shaft,cutLength:p.cut,teeth:1,radius:type.value==='Kugelfräser'?d/2:0,
    ...(turn?{turnAngle:95,shankSize:d,turnGeometry:{shankHeight:p.height}}:{pointAngle:118,coneAngle:90})};
  out.textContent='XYZ ≈ '+data.size.join(' × ')+' mm · L '+p.L+' mm · '+(turn?tr('Querschnitt ','Section ')+p.width+' × '+p.height:tr('Schneide Ø ','Cut Ø ')+d+tr(' · Schaft Ø ',' · Shank Ø ')+p.shaft)+' mm';
  use.disabled=!(d>0&&p.cut>0&&p.shaft>0);
  image.innerHTML=use.disabled?'':root.CPFToolBodyPreview.svg(draft,null,'');
  const svg=image.querySelector('svg');if(svg)svg.style.cssText='width:100%;max-height:31vh';
 }
 file.onchange=async()=>{
  data=null;use.disabled=true;image.replaceChildren();out.textContent='';
  const f=file.files[0];if(!f)return;
  file.disabled=true;msg.textContent=tr('Lese Geometrie …','Reading geometry …');
  try{
   if(!/\.(step|stp)$/i.test(f.name)||!f.size||f.size>8388608)throw Error('STEP / STP · max. 8 MiB');
   const {preview,topology}=await root.FertigungsstudioSTEP.convertDetailed(await f.arrayBuffer());
   if(!dialog.isConnected)return;
   data=measure(preview,topology);axis.selectedIndex=data.axis;msg.textContent=f.name;update();
  }catch(e){use.disabled=true;msg.textContent=tr('Import fehlgeschlagen. ','Import failed. ')+e.message;}
  finally{file.disabled=false;}
 };
 type.onchange=axis.onchange=flip.onchange=update;
 cancel.onclick=()=>dialog.close();dialog.onclose=()=>dialog.remove();
 use.onclick=()=>{if(!use.disabled){dialog.close();accept(draft)}};
 document.body.append(dialog);dialog.showModal();
}
root.CPFStepTool={open,measure};
})(globalThis);
