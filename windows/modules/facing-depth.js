/* Facing stock allowance: stock-local Z, independent of WCS/view orientation. */
(function(root){'use strict';
function suggest(project,size){const stock=Number(project?.stock?.z),height=size?.[2];if(!Number.isFinite(stock)||stock<=0||!Number.isFinite(height)||height<=0)return null;const z=project.partPlacement?.z??stock-height;if(!Number.isFinite(z)||z<0||z+height>stock+1e-6)return null;return Math.max(0,Math.round((stock-z-height)*1e6)/1e6);}
function resolve(saved,project,size){const value=suggest(project,size),manual=saved.depthMode==='manual'||(saved.depthMode!=='auto'&&Object.hasOwn(saved,'depth'));return {mode:!manual&&value!==null?'auto':'manual',depth:!manual&&value!==null?value:(saved.depth??Math.min(1,Number(project.stock.z))),suggested:value};}
const api={suggest,resolve};if(typeof module==='object'&&module.exports)module.exports=api;root.FertigungsstudioFacingDepth=api;
})(globalThis);
