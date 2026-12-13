/* Shared stock allowance contract for facing, contour and pocket strategies. */
(function(root){'use strict';
function amount(value,label){const n=Number(value??0);if(value===''||!Number.isFinite(n)||n<0||n>100000)throw Error(label+': ungültiger Wert.');return n;}
function read(form,kind){const floor=amount(form.floorAllowance??0,'Bodenaufmaß'),side=kind==='facing'?0:amount(form.sideAllowance??0,'Seitliches Aufmaß'),depth=Number(form.depth);if(!(depth>floor))throw Error('Aufmaß muss kleiner als die Bearbeitungstiefe sein.');return {floor,side,depth:depth-floor,nominalDepth:depth};}
function restore(path,tool,form,kind){if(kind==='contour'){path.cutting_length=Number(tool.cutLength);if(path.stock.max[2]-path.bottom_z>tool.cutLength&&!root.CPFReachPolicy.proof(path,tool,path.stock.max[2]))throw Error('Kurze Schneide: Schaftfreiheit und wiederholte Tiefenlagen nicht nachgewiesen.');}path.tool_diameter=Number(tool.diameter);path.stock_allowance={floor:Number(form.floorAllowance||0),radial:kind==='facing'?0:Number(form.sideAllowance||0)};return path;}
const api={amount,read,restore};root.FertigungsstudioStockAllowance=api;
for(const [name,kind]of [['FertigungsstudioFacingModel','facing'],['FertigungsstudioContourModel','contour']]){const model=root[name];if(!model)continue;const original=model.prepare;model.prepare=function(project,tool,form){if(kind==='contour'&&project.stock.shape==='cylinder'&&form.source!=='model'&&form.side!=='inside'){
 if(Number(form.marginX||0)!==0||Number(form.marginY||0)!==0)throw Error('Außenkontur liegt auf dem Rohteilrand; Randabstände sind hier 0.');
 form={...form,source:'model',points:root.CPFStockShape.rim(project.stock.x)};
}
const a=read(form,kind),layered=kind==='contour'&&root.CPFReachPolicy?.neckFits(tool)&&Number(form.stepdown)<=Number(tool.cutLength),preparedTool=kind==='contour'?{...tool,diameter:Number(tool?.diameter)+2*a.side,...(layered?{cutLength:Math.max(Number(tool.cutLength),Number(project.stock.z))}:{})}:tool,result=original(project,preparedTool,{...form,depth:a.depth});result.allowances=a;return result;};}
if(typeof module==='object'&&module.exports)module.exports=api;
})(globalThis);
