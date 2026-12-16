/* Shared stock allowance contract for facing, contour and pocket strategies. */
(function(root){'use strict';
function amount(value,label){const n=Number(value??0);if(value===''||!Number.isFinite(n)||n<0||n>100000)throw Error(label+': ungültiger Wert.');return n;}
function read(form,kind){const floor=(kind==='contour'||kind==='pocket')&&Number(form.floorAllowance)<0?-amount(-Number(form.floorAllowance),'Bodenaufmaß'):amount(form.floorAllowance??0,'Bodenaufmaß'),side=kind==='facing'?0:amount(form.sideAllowance??0,'Seitliches Aufmaß'),depth=Number(form.depth);if(!(depth>Math.max(floor,0)))throw Error('Aufmaß muss kleiner als die Bearbeitungstiefe sein.');return {floor,side,depth:depth-floor,nominalDepth:depth};}
function restore(path,tool,form,kind){if(kind==='contour'){path.cutting_length=Number(tool.cutLength);if(path.stock.max[2]-path.bottom_z>tool.cutLength&&!root.CPFReachPolicy.proof(path,tool,path.stock.max[2]))throw Error('Kurze Schneide: Schaftfreiheit und wiederholte Tiefenlagen nicht nachgewiesen.');}path.tool_diameter=Number(tool.diameter);path.stock_allowance={floor:Number(form.floorAllowance||0),radial:kind==='facing'?0:Number(form.sideAllowance||0)};return path;}
// Rust measures depth from the top of a nonnegative stock interval.
// Undo the temporary Z translation before applying model levels, tabs or G54.
function restoreContourFrame(path,project,form){
 const extra=-Number(form.floorAllowance||0);
 if(!(extra>0))return;
 const top=Number(project.stock.z);
 if(path.operation!=='contour'||path.stock.min[2]!==0||Math.abs(path.stock.max[2]-top-extra)>1e-7)throw Error('Konturbezug für Durchbruch ungültig.');
 path.stock.max[2]=top;
 path.clearance_z-=extra;
 path.bottom_z-=extra;
 path.start[2]-=extra;
 for(const move of path.moves)move.to[2]-=extra;
 path.contour_breakthrough_mm=extra;
}
// Keep the nominal target at the stock bottom for tabs and stored operations.
function contourDepth(form){
 const start=Number(form.startZ),depth=Number(form.depth);
 if(!(start>0&&Number.isFinite(depth)&&depth>start+1e-7))return form;
 if(Number(form.floorAllowance??0)!==0){
  const en=root.FertigungsstudioI18n?.getLanguage?.()==='en';
  const msg=en?'For depth below stock, set floor allowance to 0.':'Bei Tiefe unter dem Rohteil Bodenaufmaß auf 0 setzen.';
  throw root.CPFFieldErrors?.fail(msg,['contour-floor-allowance'])||Error(msg);
 }
 return {...form,depth:start,floorAllowance:Number((start-depth).toFixed(9)),directDepth:true};
}
const api={amount,read,restore,restoreContourFrame,contourDepth};root.FertigungsstudioStockAllowance=api;
for(const [name,kind]of [['FertigungsstudioFacingModel','facing'],['FertigungsstudioContourModel','contour']]){const model=root[name];if(!model)continue;const original=model.prepare;model.prepare=function(project,tool,form){if(kind==='contour'&&project.stock.shape==='cylinder'&&form.source!=='model'&&form.side!=='inside'){
 if(Number(form.marginX||0)!==0||Number(form.marginY||0)!==0)throw Error('Außenkontur liegt auf dem Rohteilrand; Randabstände sind hier 0.');
 form={...form,source:'model',points:root.CPFStockShape.rim(project.stock.x)};
}
const a=read(form,kind);
if(a.floor<0){
 const top=Number(project.stock.z),start=form.source==='model'?Number(form.startZ??top):top;
 if(!Number.isFinite(start)||start<=0||start>top||Math.abs(start-a.nominalDepth)>1e-7)
  throw Error('Negatives Bodenaufmaß nur bei Zielhöhe auf der Rohteilunterseite.');
 if(!(a.depth<=Number(tool.cutLength))||(Number(tool.stickout)>0&&a.depth>Number(tool.stickout)))
  throw Error('Werkzeugreichweite inklusive Durchbruch prüfen.');
 project={...project,stock:{...project.stock,z:top-a.floor}};
 form={...form,startZ:start-a.floor};
}
const layered=kind==='contour'&&root.CPFReachPolicy?.neckFits(tool)&&Number(form.stepdown)<=Number(tool.cutLength),preparedTool=kind==='contour'?{...tool,diameter:Number(tool?.diameter)+2*a.side,...(layered?{cutLength:Math.max(Number(tool.cutLength),Number(project.stock.z))}:{})}:tool,result=original(project,preparedTool,{...form,depth:a.depth});result.allowances=a;return result;};}
if(typeof module==='object'&&module.exports)module.exports=api;
})(globalThis);
