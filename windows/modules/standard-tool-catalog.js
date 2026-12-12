/* Editable generic tool templates, not manufacturer-specific order data. */
(function(root){'use strict';
const VERSION='standard-tools-20261212-v6';
const GROUPS=[{key:'drill',name:'Bohrer',match:/bohr|drill/i},{key:'mill',name:'Fräser',match:/fras|fraes|mill/i},{key:'turn',name:'Drehmeisel',match:/dreh|turn|lathe/i}];
const fold=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),round=n=>Math.round(n*10000)/10000;
const sizes=Array.from({length:39},(_,i)=>1+i*.5),drillLengths=[[1,34,12],[1.5,40,18],[2,49,24],[2.5,57,30],[3,61,33],[3.5,70,39],[4,75,43],[4.5,80,47],[5,86,52],[5.5,93,57],[6,93,57],[6.5,101,63],[7,109,69],[7.5,109,69],[8,117,75],[8.5,117,75],[9,125,81],[9.5,125,81],[10,133,87],[10.5,133,87],[11,142,94],[11.5,142,94],[12,151,101],[12.5,151,101],[13,151,101],[13.5,160,108],[14,160,108],[14.5,169,114],[15,169,114],[15.5,178,120],[16,178,120],[16.5,184,125],[17,184,125],[17.5,191,130],[18,191,130],[18.5,198,135],[19,198,135],[19.5,205,140],[20,205,140]];
function materialKind(m){const s=fold(m.group+' '+m.name+' '+m.grade);if(/edelstahl|stainless|1\.43|inox/.test(s))return 'inox';if(/alum|en aw/.test(s))return 'alu';if(/stahl|steel|c45/.test(s))return 'steel';if(/guss|cast/.test(s))return 'cast';if(/kunst|plast|pom|pvc/.test(s))return 'plastic';return null;}
function profiles(t,materials){const out={};for(const m of materials){const k=materialKind(m);if(!k)continue;const d=t.diameter||8,isDrill=['Bohrer','Zentrierbohrer','Senker'].includes(t.type),turn=t.category==='turn';let vc,feed,ap,ae=0;
 if(isDrill){const carbide=t.substrate==='VHM',co=t.substrate==='HSSE-Co';vc=({alu:carbide?100:50,steel:carbide?60:20,inox:carbide?30:co?10:8,cast:carbide?70:18,plastic:40})[k];feed=Math.min(.3,Math.max(.015,d*({alu:.02,steel:.015,inox:.012,cast:.015,plastic:.018})[k]));ap=Math.min(2,d*.5);}
 else if(turn){vc=({alu:150,steel:90,inox:60,cast:90,plastic:100})[k];feed=t.type==='Gewindedrehmeißel'?t.threadPitch:t.type==='Stechmeißel'?.06:t.radius<=.4?.1:.15;ap=t.type==='Stechmeißel'?.5:1;}
 else{const hss=t.substrate==='HSS';vc=({alu:hss?50:150,steel:hss?20:70,inox:hss?8:40,cast:hss?20:80,plastic:100})[k];feed=Math.min(.08,Math.max(.003,d*({alu:.004,steel:.0025,inox:.0018,cast:.003,plastic:.004})[k]));ap=Math.min(2,d*.2,t.cutLength);ae=Math.min(d*.2,4);if(t.type==='Planfräser'){ap=.5;ae=d*.4;feed=k==='alu'?.06:.04;}if(['Gewindebohrer','Gewindefräser'].includes(t.type)){feed=t.type==='Gewindebohrer'?t.threadPitch:feed;ap=.5;ae=.1;}}
 out[m.id]={vc,feed:round(feed),feedUnit:turn||isDrill||['Gewindebohrer','Reibahle','Ausdrehwerkzeug'].includes(t.type)?'rev':'tooth',ap:round(ap),ae:round(ae),coolant:k==='plastic'||k==='cast'?'Trocken':'KSS',provenance:'generic-start-values',reviewRequired:true};}return out;}
function build(materials=[]){const tools=[],add=(group,key,name,type,d,extra={})=>{const t={catalogKey:key,catalogVersion:VERSION,catalogGroup:group,name,category:group==='turn'?'turn':'mill',type,diameter:d,shaftDiameter:d,cutLength:round(Math.max(3,2*d)),totalLength:round(Math.max(50,5*d)),teeth:4,radius:0,insert:'',holder:'',holderCad:'',substrate:'VHM',geometryStatus:'nominal-template',...extra};t.profiles=profiles(t,materials);tools.push(t);};
 for(const substrate of ['HSS','HSSE-Co','VHM'])for(const d of sizes){const dim=drillLengths.find(x=>x[0]===d),carbide=substrate==='VHM';add('drill','drill-'+substrate+'-'+d,substrate+' Spiralbohrer Ø'+d+' mm'+(carbide?' · 5×D':' · Standardlänge'),'Bohrer',d,{teeth:2,substrate,pointAngle:substrate==='HSS'?118:substrate==='HSSE-Co'?135:140,cutLength:carbide?5*d:dim[2],totalLength:carbide?Math.max(45,8*d):dim[1],shaftDiameter:carbide?Math.max(3,d):d,catalogShape:'drill'});}
 for(const angle of [90,120]){for(const d of [6.3,8.3,10.4,12.4,16.5,20.5,25,31])add('drill','countersink-'+angle+'-'+d,'HSS Kegelsenker Ø'+d+' · '+angle+'°','Senker',d,{substrate:'HSS',teeth:3,coneAngle:angle,cutLength:round(d/(2*Math.tan(angle*Math.PI/360))+2),totalLength:Math.max(40,3*d),catalogShape:'countersink'});for(const d of [3,4,5,6,8,10,12,16])add('drill','spotdrill-'+angle+'-'+d,'HSS NC-Zentrierbohrer Ø'+d+' · '+angle+'°','Zentrierbohrer',d,{substrate:'HSS',teeth:2,pointAngle:angle,cutLength:round(d/(2*Math.tan(angle*Math.PI/360))+2),totalLength:Math.max(50,4*d),catalogShape:'spotdrill'});}
 const common=[1,1.5,2,2.5,3,3.5,4,5,6,8,10,12,16,20];
 for(const [family,z,substrate]of [['Aluminium',2,'VHM'],['Universal',3,'VHM'],['Stahl',4,'VHM'],['Schrupp',4,'VHM'],['HSS',4,'HSS']])for(const d of common)add('mill','end-'+family+'-'+d,substrate+' '+family+' Schaftfräser Ø'+d+' · Z'+z,'Schaftfräser',d,{teeth:z,substrate,catalogShape:family==='Schrupp'?'roughing':'end'});
 for(const d of [2,3,4,5,6,8,10,12,16,20]){add('mill','ball-'+d,'VHM Kugelfräser Ø'+d+' · Z2','Kugelfräser',d,{teeth:2,radius:d/2,catalogShape:'ball'});for(const r of [.5,1])if(r<d/2)add('mill','torus-'+d+'-'+r,'VHM Torusfräser Ø'+d+' R'+r+' · Z4','Torusfräser',d,{radius:r,catalogShape:'torus'});}
 for(const d of [25,32,40,50,63])add('mill','face-'+d,'Planfräser Ø'+d+' · Wendeschneidplatten','Planfräser',d,{teeth:d<40?4:5,shaftDiameter:16,cutLength:8,totalLength:65,catalogShape:'face'});
 for(const d of [3,4,6,8,10,12])add('mill','taper-'+d,'VHM Kegelfräser Ø'+d+' · 3°','Kegelfräser',d,{teeth:2,coneAngle:3,catalogShape:'taper'});
 for(const d of [4,6,8,10,12,16,20])add('mill','chamfer-'+d,'VHM Fasenfräser Ø'+d+' · 90°','Fasenfräser',d,{teeth:3,coneAngle:90,cutLength:round(d/2),catalogShape:'chamfer'});
 for(const [d,pitch]of [[3,.5],[4,.7],[5,.8],[6,1],[8,1.25],[10,1.5],[12,1.75],[16,2],[20,2.5]]){add('mill','tap-M'+d,'HSS Gewindebohrer M'+d+' × '+pitch,'Gewindebohrer',d,{substrate:'HSS',teeth:3,threadPitch:pitch,threadHand:'Rechts',catalogShape:'tap'});add('mill','threadmill-M'+d,'VHM Gewindefräser · M'+d+' × '+pitch,'Gewindefräser',round(d*.65),{teeth:3,threadPitch:pitch,threadHand:'Rechts',catalogShape:'threadmill'});}

 for(const d of [3,4,5,6,7,8,9,10,12,14,16,18,20]){
  add('drill','ream-'+d,'HSS Reibahle Ø'+d,'Reibahle',d,{teeth:6,substrate:'HSS',cutLength:3*d,totalLength:6*d+30});
 }
 for(const d of [6,8,10,12,14,16,18,20,22,25,30,32,40]){
  add('drill','boring-'+d,'Ausdrehwerkzeug Ø'+d,'Ausdrehwerkzeug',d,{teeth:1,shaftDiameter:round(.7*d),cutLength:3*d,totalLength:5*d+40});
 }
 for(const d of [3,6])for(const angle of [30,45,60,90]){
  add('mill','engrave-'+d+'-'+angle,'VHM Gravierstichel Ø'+d+' · '+angle+'°','Gravierstichel',d,{teeth:1,coneAngle:angle,tipDiameter:0,cutLength:2*d});
 }
 const styles=[['SCLCR','Außendrehmeißel','CCMT060204',.4,95],['SDJCR','Außendrehmeißel','DCMT11T304',.4,93],['SVJBR','Außendrehmeißel','VBMT110304',.4,93],['PCLNR','Außendrehmeißel','CNMG120408',.8,95],['PTGNR','Außendrehmeißel','TNMG160408',.8,91],['MGEHR','Stechmeißel','MGMN200',.2,90],['SER','Gewindedrehmeißel','16ER AG60',.1,60]];
 for(const shank of [12,16,20,25])for(const [style,type,insert,radius,angle]of styles)add('turn','turn-'+style+'-'+shank,style+' · '+shank+'×'+shank+' · '+insert,type,0,{teeth:1,radius,insert,turnAngle:angle,shankSize:shank,totalLength:shank===12?100:125,cutLength:15,catalogShape:type==='Stechmeißel'?'parting':type==='Gewindedrehmeißel'?'threadturn':'turn',threadPitch:1.5,threadHand:'Rechts'});
 for(const d of [8,10,12,16,20,25,32])for(const type of ['Innendrehmeißel','Bohrstange'])add('turn','boring-'+type+'-'+d,type+' Ø'+d+' · CCMT060204',type,d,{teeth:1,radius:.4,insert:'CCMT060204',turnAngle:95,shaftDiameter:d,cutLength:20,totalLength:Math.max(100,8*d),catalogShape:'boring'});

 for(const w of [1,1.5,2,2.5,3,4])add('turn','slot-width-'+w,'Stechmeißel · '+w+' mm · 16×16','Stechmeißel',0,{teeth:1,radius:.1,insert:'MGMN'+String(w*100),turnAngle:90,shankSize:16,totalLength:125,cutLength:12,insertWidth:w,catalogShape:'parting'});
 for(const pitch of [.5,.75,1,1.25,1.5,2])add('turn','thread-pitch-'+pitch,'Gewindedrehmeißel · 60° · P '+pitch+' mm','Gewindedrehmeißel',0,{teeth:1,radius:.05,insert:'16ER 60',turnAngle:60,shankSize:16,totalLength:125,cutLength:15,threadPitch:pitch,threadHand:'Rechts',catalogShape:'threadturn'});

 for(const d of [1,1.5,2.5,3.5,5,7]){
  add('mill','3d-ball-'+d,'3D · VHM Kugelfräser Ø'+d+' · Z2 lang','Kugelfräser',d,{teeth:2,radius:d/2,cutLength:d*4,totalLength:Math.max(50,d*8),catalogShape:'ball'});
  const radius=d<=2.5?.2:.4;
  add('mill','3d-bull-'+d,'3D · VHM Torusfräser Ø'+d+' R'+radius+' · Z4','Torusfräser',d,{radius,cutLength:d*3,totalLength:Math.max(50,d*8),catalogShape:'torus'});
 }
 add('turn','turn-SDJCR-DCMT070204-right','Plandrehen · DCMT070204 Rechts · 12×12','Außendrehmeißel',0,{teeth:1,radius:.4,insert:'DCMT070204',turnAngle:93,shankSize:12,totalLength:100,cutLength:15,catalogShape:'turn',turnGeometry:{insertIC:6.35,insertThickness:2.38,shankHeight:12,hand:'right',insertOffset:0}});
 return tools;
}
function merge(state){const libraries=state.libraries.map(x=>({...x})),tools=state.tools.slice(),used=new Set(tools.map(t=>t.id)),seen=new Set(tools.map(t=>t.catalogKey).filter(Boolean));let next=Math.max(999,...used)+1;const ids={};for(const group of GROUPS){let lib=libraries.find(l=>group.match.test(fold(l.name)));if(!lib){lib={id:Math.max(0,...libraries.map(l=>l.id))+1,name:group.name};libraries.push(lib);}ids[group.key]=lib.id;}
 let added=0;for(const template of build(state.materials)){if(seen.has(template.catalogKey))continue;while(used.has(next))next++;if(next>9999)throw Error('Keine freie Werkzeugnummer für Standardwerkzeuge verfügbar.');tools.push({...template,id:next,libraryId:ids[template.catalogGroup]});used.add(next++);seen.add(template.catalogKey);added++;}return {libraries,tools,added};}
const api={VERSION,build,merge,materialKind};root.CPFStandardToolCatalog=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(globalThis);
