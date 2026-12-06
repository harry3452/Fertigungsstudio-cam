/* Experimental open-stock 2.5D trochoidal clearing. Display/planning only, no machine approval. */
(function(root){'use strict';
const MAX_MOVES=490000,MAX_NODES=200000,MAX_CELLS=400000;
function obstacleIndex(rings){return rings.map(points=>({points,minX:Math.min(...points.map(p=>p[0])),maxX:Math.max(...points.map(p=>p[0])),minY:Math.min(...points.map(p=>p[1])),maxY:Math.max(...points.map(p=>p[1]))}));}
function nearRings(index,a,b,r2){const r=Math.sqrt(r2)+1e-7,x=Math.min(a[0],b[0])-r,X=Math.max(a[0],b[0])+r,y=Math.min(a[1],b[1])-r,Y=Math.max(a[1],b[1])+r;return index.filter(o=>o.maxX>=x&&o.minX<=X&&o.maxY>=y&&o.minY<=Y).map(o=>o.points);}
function plan(options,progress=()=>{}){
 const g=root.CamPolygonPocket;if(!g)throw Error('Polygon-Geometrie fehlt.');
 const value=(n,label,minimum=0,maximum=100000)=>{if(!Number.isFinite(n)||n<minimum||n>maximum)throw Error(label+': ungueltiger Wert.');return n;};
 const [w,h,top]=(options.stock||[]).map(n=>value(n,'Rohteil',.001));if(!w||!h||!top)throw Error('Rohteil fehlt.');
 const diameter=value(options.diameter,'Durchmesser',.01),r=diameter/2,target=value(options.targetZ,'Zielhoehe',0,top),side=value(options.sideAllowance??0,'Seitliches Aufmass',0,diameter),floor=value(options.floorAllowance??0,'Bodenaufmass',0,top),bottom=target+floor,stepdown=value(options.stepdown,'Tiefenzustellung',.001,top),ae=value(options.engagement,'Seitlicher Eingriff',diameter*.03,diameter*.4),clearance=value(options.clearance,'Sicherheit',.001),feed=value(options.feed,'Vorschub',.001),plunge=value(options.plunge,'Eintauchvorschub',.001),length=value(options.cuttingLength,'Schneidenlaenge',.001);
 if(bottom>=top-1e-7||top-bottom>length+1e-7)throw Error('Zielhoehe/Aufmass oder Schneidenlaenge passen nicht.');
 if(!Number.isInteger(options.toolNumber)||options.toolNumber<1||options.toolNumber>9999)throw Error('Werkzeugnummer ungueltig.');
 const passes=Math.ceil((top-bottom)/stepdown);if(passes>MAX_MOVES/3)throw Error('Zu viele Tiefenlagen: Tiefenzustellung erhoehen.');
 const stockRing=[[0,0],[w,0],[w,h],[0,h]],islands=g.validateIslands(stockRing,options.islands||[]),rho=value(options.orbitRadius??r*.75,'Wirbelradius',r*.25,r*1.5),tolerance=value(options.arcTolerance??rho*(1-Math.cos(Math.PI/24)),'Sehnentoleranz',.0001,rho),segments=Math.max(12,Math.ceil(Math.PI/Math.acos(1-tolerance/rho))),rotation=options.rotation??'ccw',fullRadius=r+rho,clearRadius=r+rho*Math.cos(Math.PI/segments)-.003,gap=fullRadius-clearRadius;
 if(segments>96)throw Error('Sehnentoleranz zu fein: mindestens '+(rho*(1-Math.cos(Math.PI/96))).toFixed(4)+' mm waehlen.');if(!['cw','ccw'].includes(rotation))throw Error('Wirbelrichtung ungueltig.');
 // A new orbit grows from a previously cleared disk. Its centre increment is
 // bounded both by radial penetration and a conservative circular contact angle.
 const cosine=1-ae/r,dmax=-r*cosine+Math.sqrt(clearRadius*clearRadius-r*r*(1-cosine*cosine)),step=Math.min(ae-gap,dmax-rho)*.85;
 if(step<diameter*.005)throw Error('Eingriff fuer diese Aufloesung zu klein.');
 const index=obstacleIndex(islands),clearPoint=(p,poly,r2)=>g.clearPoint(p,poly,r2,nearRings(index,p,p,r2)),clearSegment=(a,b,poly,r2)=>g.clearSegment(a,b,poly,r2,nearRings(index,a,b,r2));
 const margin=fullRadius+side+.01,min=-margin-step,nx=Math.ceil((w+2*(margin+step))/step)+1,ny=Math.ceil((h+2*(margin+step))/step)+1,count=nx*ny;
 if(count>MAX_NODES||count*(4+islands.reduce((n,a)=>n+a.length,0))>100000000)throw Error('Berechnung zu gross. Groesseres Werkzeug oder mehr Eingriff waehlen.');
 const envelope=[[-3*margin,-3*margin],[w+3*margin,-3*margin],[w+3*margin,h+3*margin],[-3*margin,h+3*margin]],protect2=(fullRadius+side+.003)**2;
 const at=id=>[min+(id%nx)*step,min+Math.floor(id/nx)*step],valid=new Int8Array(count),visited=new Uint8Array(count),status=id=>{if(!valid[id])valid[id]=clearPoint(at(id),envelope,protect2)?1:-1;return valid[id]===1;};
 const pitch=Math.max(Math.min(r/12,ae/3),Math.max(w,h)/700),sx=Math.ceil(w/pitch),sy=Math.ceil(h/pitch),dx=w/sx,dy=h/sy,diagonal=Math.hypot(dx,dy)/2;
 if(sx*sy>MAX_CELLS||diagonal>ae*.6)throw Error('Rohteil fuer das Werkzeug zu gross.');
 const material=new Uint8Array(sx*sy);material.fill(1);const targetMask=new Uint8Array(material.length),tile=16,tx=Math.ceil(sx/tile),ty=Math.ceil(sy/tile),tiles=new Uint16Array(tx*ty);
 const inside=(p,ring)=>{let hit=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){const a=ring[i],b=ring[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])hit=!hit;}return hit;};
 let initial=0,remaining=0;for(let j=0;j<sy;j++)for(let i=0;i<sx;i++){const p=[(i+.5)*dx,(j+.5)*dy],k=j*sx+i;tiles[Math.floor(j/tile)*tx+Math.floor(i/tile)]++;if(clearPoint(p,envelope,side*side)){targetMask[k]=1;initial++;remaining++;}}
 function hasMaterial(c){const radius=fullRadius+diagonal,bx0=Math.max(0,Math.floor((c[0]-radius)/(dx*tile))),bx1=Math.min(tx-1,Math.floor((c[0]+radius)/(dx*tile))),by0=Math.max(0,Math.floor((c[1]-radius)/(dy*tile))),by1=Math.min(ty-1,Math.floor((c[1]+radius)/(dy*tile))),r2=radius*radius;
  for(let b=by0;b<=by1;b++)for(let a=bx0;a<=bx1;a++){if(!tiles[b*tx+a])continue;const x0=a*tile,x1=Math.min(sx,x0+tile),y0=b*tile,y1=Math.min(sy,y0+tile);for(let j=y0;j<y1;j++)for(let i=x0;i<x1;i++)if(material[j*sx+i]&&((i+.5)*dx-c[0])**2+((j+.5)*dy-c[1])**2<=r2)return true;}return false;
 }
 function clearDisk(c){const radius=clearRadius-diagonal;if(radius<=0)throw Error('Raster zu grob.');const x0=Math.max(0,Math.floor((c[0]-radius)/dx)),x1=Math.min(sx-1,Math.floor((c[0]+radius)/dx)),y0=Math.max(0,Math.floor((c[1]-radius)/dy)),y1=Math.min(sy-1,Math.floor((c[1]+radius)/dy)),r2=radius*radius;for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){const k=j*sx+i;if(material[k]&&((i+.5)*dx-c[0])**2+((j+.5)*dy-c[1])**2<=r2){material[k]=0;tiles[Math.floor(j/tile)*tx+Math.floor(i/tile)]--;if(targetMask[k])remaining--;}}}
 const orbitCleared=new Uint8Array(count);
 const trace=[],seed=at(0),startXY=[seed[0]+rho,seed[1]].map(v=>Math.round(v*1e7)/1e7);let position=startXY,loops=0,examined=0;
 function append(p,kind){const point=p.map(v=>Math.round(v*1e7)/1e7);if(Math.hypot(point[0]-position[0],point[1]-position[1])<1e-9)return;const last=trace.at(-1),previous=trace.length>1?trace.at(-2).point:startXY;if(kind==='link'&&last?.kind==='link'){const a=last.point.map((v,i)=>v-previous[i]),b=point.map((v,i)=>v-last.point[i]);if(Math.abs(a[0]*b[1]-a[1]*b[0])<1e-7&&a[0]*b[0]+a[1]*b[1]>=0){last.point=point;position=point;return;}}trace.push({point,kind});position=point;if(trace.length>MAX_MOVES-2)throw Error('Eine Tiefenlage ueberschreitet '+MAX_MOVES+' Bewegungen. Groesseres Werkzeug, mehr Eingriff oder groebere Sehnentoleranz waehlen.');}
 function visit(id){const c=at(id);append([c[0]+rho,c[1]],'link');if(!orbitCleared[id]&&hasMaterial(c)){for(let i=1;i<=segments;i++){const a=(rotation==='cw'?-1:1)*i*2*Math.PI/segments;append(i===segments?[c[0]+rho,c[1]]:[c[0]+rho*Math.cos(a),c[1]+rho*Math.sin(a)],'orbit');}clearDisk(c);loops++;}orbitCleared[id]=1;visited[id]=1;examined++;if(examined%1000===0)progress({visited:examined,nodes:count,loops});}
 // Reachability and safe edges are computed once. Clearing targets are spaced
 // by swept disk width; material-driven cleanup adds targets near obstacles.
 const edges=new Int8Array(count*2),edge=(a,b)=>{const index=Math.min(a,b)*2+(Math.abs(a-b)===nx?1:0);if(!edges[index])edges[index]=clearSegment(at(a),at(b),envelope,protect2)?1:-1;return edges[index]===1;},neighbours=id=>{const i=id%nx,j=Math.floor(id/nx);return [i+1<nx?id+1:-1,j+1<ny?id+nx:-1,i>0?id-1:-1,j>0?id-nx:-1];};
 if(!status(0))throw Error('Freie Eintrittsstelle ausserhalb Rohteil fehlt.');
 const queue=new Int32Array(count);let read=0,write=1;queue[0]=0;visited[0]=1;
 while(read<write){const id=queue[read++];for(const next of neighbours(id))if(next>=0&&!visited[next]&&status(next)&&edge(id,next)){visited[next]=1;queue[write++]=next;}if(read%2000===0)progress({visited:read,nodes:count,loops:0});}
 let current=0;visit(0);const stamps=new Int32Array(count),parents=new Int32Array(count);let stamp=0;
 function go(target){if(target===current||!visited[target])return;const start=current;
  if(start%nx===target%nx||Math.floor(start/nx)===Math.floor(target/nx)){const increment=start%nx===target%nx?(target>start?nx:-nx):(target>start?1:-1),chain=[];let last=start,ok=true;for(let next=start+increment;increment>0?next<=target:next>=target;next+=increment){if(!visited[next]||!edge(last,next)){ok=false;break;}chain.push(next);last=next;}if(ok){for(const id of chain)visit(id);current=target;return;}}
  stamp++;read=0;write=1;queue[0]=start;stamps[start]=stamp;parents[start]=-1;
  while(read<write&&stamps[target]!==stamp){const id=queue[read++];for(const next of neighbours(id))if(next>=0&&visited[next]&&stamps[next]!==stamp&&edge(id,next)){stamps[next]=stamp;parents[next]=id;queue[write++]=next;}}
  if(stamps[target]!==stamp)throw Error('Keine gepruefte Bahnverbindung.');const chain=[];for(let id=target;id!==start;id=parents[id])chain.push(id);chain.reverse();for(const id of chain)visit(id);current=target;
 }
 const rowStride=Math.max(1,Math.floor((2*(clearRadius-diagonal)-step)/step));let row=0;
 for(let j=0;j<ny;j+=rowStride,row++){for(let k=0;k<nx;k++){const i=row%2?nx-1-k:k,id=j*nx+i;if(visited[id])go(id);}}
 // Fill reachable residual patches. Grid cells near protected boundaries can
 // remain; report them rather than pretending a complete pocket was cleared.
 const search=Math.ceil(clearRadius/step),reach=clearRadius-diagonal,reach2=reach*reach;
 for(let j=0;j<sy;j++)for(let i=0;i<sx;i++){const k=j*sx+i;if(!material[k]||!targetMask[k])continue;const x=(i+.5)*dx,y=(j+.5)*dy,cx=Math.round((x-min)/step),cy=Math.round((y-min)/step);let target=-1;
  searchLoop:for(let radius=0;radius<=search;radius++)for(let v=-radius;v<=radius;v++)for(let u=-radius;u<=radius;u++){if(radius&&Math.abs(u)!==radius&&Math.abs(v)!==radius)continue;const a=cx+u,b=cy+v;if(a<0||b<0||a>=nx||b>=ny)continue;const id=b*nx+a;if(!visited[id])continue;const c=at(id);if((c[0]-x)**2+(c[1]-y)**2<=reach2){target=id;break searchLoop;}}
  if(target>=0)go(target);
 }
 go(0);
 if(!loops)throw Error('Keine erreichbare Bearbeitungsflaeche gefunden.');
 const movesPerLayer=trace.length+2,totalMoves=movesPerLayer*passes,maxLayers=Math.floor(MAX_MOVES/movesPerLayer);if(totalMoves>MAX_MOVES){const minimum=Math.ceil((top-bottom)/Math.max(1,maxLayers)*1000)/1000;throw Error('Wirbelfraesen: '+passes+' Tiefenlagen mit je '+movesPerLayer+' Bewegungen ergeben '+totalMoves+' (Grenze '+MAX_MOVES+'). Tiefenzustellung mindestens '+minimum+' mm oder groesseres Werkzeug/mehr Eingriff waehlen.');}
 const safe=top+clearance,start=[...startXY,safe],moves=[];for(let layer=1;layer<=passes;layer++){const z=Math.max(bottom,top-layer*stepdown);moves.push({motion:'feed',to:[...startXY,z],feed:plunge,adaptive_kind:'entry'});for(const move of trace)moves.push({motion:'feed',to:[...move.point,z],feed,adaptive_kind:move.kind});moves.push({motion:'rapid',to:[...startXY,safe]});}
 const path={format:'fertigungsstudio-toolpath-v1',operation:'pocket',units:'mm',stock:{min:[0,0,0],max:[w,h,top]},start,moves,tool_number:options.toolNumber,tool_diameter:diameter,cutting_length:length,cutting_feed:feed,plunge_feed:plunge,bottom_z:bottom,clearance_z:safe,geometry_source:'adaptive-open-stock-trochoidal',preview_only:true,adaptive:{version:1,openStock:true,radialAllowance:side,floorAllowance:floor,targetZ:target,maximumRadialEngagement:ae,centreStep:step,conservativeRadialBound:step+gap,contactEquivalentBound:r*(1-(clearRadius*clearRadius-r*r-(rho+step)**2)/(2*r*(rho+step))),orbitRadius:rho,orbitSegments:segments,rotation,arcTolerance:tolerance,actualChordError:rho*(1-Math.cos(Math.PI/segments)),movesPerLayer,totalMoves,passes,loopsPerLayer:loops,minimumOrbitPassage:2*(fullRadius+side+.003),remainingAreaApprox:remaining*dx*dy,targetAreaApprox:initial*dx*dy,gridCell:[dx,dy],visitedNodes:examined,envelope}};
 verify(path,{...options,islands});return path;
}
function verify(path,options){const g=root.CamPolygonPocket,meta=path.adaptive;if(!meta||meta.conservativeRadialBound>options.engagement+1e-6||meta.contactEquivalentBound>options.engagement+1e-6||path.tool_diameter!==options.diameter)throw Error('Adaptiv-Eingriffsgrenze verletzt.');if(options.orbitRadius!==undefined&&Math.abs(options.orbitRadius-meta.orbitRadius)>1e-8||options.arcTolerance!==undefined&&Math.abs(options.arcTolerance-meta.arcTolerance)>1e-8||options.rotation!==undefined&&options.rotation!==(meta.rotation||'ccw'))throw Error('Wirbelparameter geändert. Werkzeugbahn neu berechnen.');const rings=g.validateIslands(meta.envelope,options.islands||[]),index=obstacleIndex(rings),r2=(path.tool_diameter/2+(options.sideAllowance||0)+.0009)**2;let previous=path.start;for(const m of path.moves){const p=m.to;if(!Array.isArray(p)||!p.every(Number.isFinite))throw Error('Werkzeugbahn hat ungültige Koordinaten.');if(m.motion==='feed'){if(!g.clearSegment(previous,p,meta.envelope,r2,nearRings(index,previous,p,r2)))throw Error('Werkzeugbahn unterschreitet Konturabstand.');}else if(previous[2]!==path.clearance_z||p[2]!==path.clearance_z){if(previous[0]!==p[0]||previous[1]!==p[1]||p[2]!==path.clearance_z)throw Error('Unsichere Eilgangbewegung.');}previous=p;}if(Math.abs(previous[2]-path.clearance_z)>1e-8)throw Error('Rückzug fehlt.');for(const move of path.moves)if(move.to[2]<options.targetZ+(options.floorAllowance||0)-1e-6)throw Error('Bodenaufmass unterschritten.');return true;}
const api={plan,verify};root.FertigungsstudioAdaptive=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(globalThis);
