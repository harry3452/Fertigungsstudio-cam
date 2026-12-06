/* Checked entry moves for experimental 3D roughing. Shared by Windows/Linux workers. */
(function(root){'use strict';
const EPS=1e-7,MAX_ENTRY=85000;
function prepare(o,c,clearSegment){
 const type=o.entryType??'plunge';
 if(!['plunge','ramp','helix'].includes(type))throw Error('Ungültige 3D-Eintauchart.');
 if(type==='plunge')return null;
 if(!['3d-rough','3d-rest'].includes(o.id))throw Error('Rampe und Helix sind nur beim 3D-Schruppen verfügbar.');
 const angle=Number(o.entryAngle),radius=Number(o.entryRadius),R=Number(o.tool.diameter)/2;
 if(o.entryAngle==null||o.entryAngle===''||!Number.isFinite(angle)||angle<.1||angle>15)throw Error('3D-Eintauchwinkel muss zwischen 0,1 und 15 Grad liegen.');
 if(type==='helix'&&(!Number.isFinite(radius)||radius<.1||radius>1000))throw Error('3D-Helix-Bahnradius muss zwischen 0,1 und 1000 mm liegen.');
 const top=c.stock[2],tan=Math.tan(angle*Math.PI/180),sections=[];let added=0;
 function put(b,p,z){if(++added>MAX_ENTRY)throw Error('Zu viele 3D-Eintauchsegmente. Winkel oder Bahnabstand vergrößern.');b.add([p[0],p[1],z],'feed',{feed:c.plunge,entry_move:true});}
 function fits(a,b,z){return clearSegment(a.slice(0,2),b.slice(0,2),z);}
 function enter(b,points,index){
  const p=points[index],z=p[2];if(top-z>Number(o.tool.cutLength)+EPS)throw Error('Schneidenlänge reicht für den 3D-Einstieg ab Rohteiloberseite nicht aus.');
  const next=points[index+1];if(!next||Math.abs(next[2]-z)>EPS)throw Error('Keine freie 3D-Eintauchstrecke. Bahnabstand oder Bereich ändern.');
  const L=Math.hypot(next[0]-p[0],next[1]-p[1]);if(L<EPS)throw Error('Keine freie 3D-Eintauchstrecke. Bahnabstand oder Bereich ändern.');
  const u=[(next[0]-p[0])/L,(next[1]-p[1])/L],v=[-u[1],u[0]];let end=next;
  for(let i=index+2;i<points.length;i++){const q=points[i];if(!q||Math.abs(q[2]-z)>EPS||Math.abs((q[0]-p[0])*u[1]-(q[1]-p[1])*u[0])>EPS||((q[0]-end[0])*u[0]+(q[1]-end[1])*u[1])<-EPS)break;end=q;}
  if(type==='ramp'){
   if(!fits(p,end,z))throw Error('3D-Rampe ist nicht frei. Anderen Bereich oder Helix wählen.');
   b.transfer(p[0],p[1]);const start=b.out.moves.length;put(b,p,top);const distance=Math.hypot(end[0]-p[0],end[1]-p[1]);let at=p.slice(0,2),height=top,forward=true;
   while(height>z+EPS){const dest=forward?end:p,available=Math.hypot(dest[0]-at[0],dest[1]-at[1]);if(available<EPS)throw Error('Keine freie 3D-Eintauchstrecke. Bahnabstand oder Bereich ändern.');const drop=Math.min(height-z,available*tan),f=drop/(available*tan);at=[at[0]+(dest[0]-at[0])*f,at[1]+(dest[1]-at[1])*f];height=Math.max(z,height-drop);put(b,at,height);forward=!forward;}
   put(b,p,z);sections.push({type,start,end:b.out.moves.length,top,z});return;
  }
  // Search a bounded set of nearby circles, then independently check every chord
  // and its link at the lowest Z. Higher points are safe against the same envelope.
  const steps=Math.max(48,Math.ceil(Math.PI/Math.acos(Math.max(-1,1-.01/radius))));
  if(steps>720)throw Error('3D-Helixradius erzeugt zu viele Segmente.');
  let chosen=null;
  for(const forward of [1,2,3]){for(const side of [1,-1]){
   const center=p.slice(0,2).map((value,k)=>value+u[k]*(forward*2*radius+R)+v[k]*side*(radius+R));
   if(center[0]-radius-R<0||center[1]-radius-R<0||center[0]+radius+R>c.stock[0]||center[1]+radius+R>c.stock[1])continue;
   const nodes=Array.from({length:steps},(_,i)=>{const a=2*Math.PI*i/steps;return center.map((value,k)=>value-radius*u[k]*Math.cos(a)+radius*v[k]*Math.sin(a));});
   if(!fits(nodes[0],p,z))continue;
   if(nodes.every((a,i)=>fits(a,nodes[(i+1)%steps],z))){chosen={center,nodes};break;}
  }if(chosen)break;}
  if(!chosen)throw Error('Keine freie 3D-Helix einschließlich Fräser und Verbindung. Radius, Bereich oder Eintauchart ändern.');
  const {center,nodes}=chosen,chord=2*radius*Math.sin(Math.PI/steps),turns=Math.max(1,Math.ceil((top-z)/(steps*chord*tan))),count=turns*steps;
  if(added+count+2>MAX_ENTRY)throw Error('Zu viele 3D-Eintauchsegmente. Winkel oder Bahnabstand vergrößern.');
  b.transfer(...nodes[0]);const start=b.out.moves.length;put(b,nodes[0],top);
  for(let i=1;i<=count;i++)put(b,nodes[i%steps],top-(top-z)*i/count);
  put(b,p,z);sections.push({type,start,end:b.out.moves.length,top,z,center,radius,steps,turns});
 }
 return {enter,finish(path){path.strategy_lab.entry={version:'cpf-surface-entry-v1',type,angle,radius:type==='helix'?radius:null,startReference:'stock-top',sections};return path;}};
}
const api={prepare,MAX_ENTRY};root.CPFSurfaceEntry=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(globalThis);