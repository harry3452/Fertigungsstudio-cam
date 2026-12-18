const assert=require('node:assert/strict'),policy=require('../modules/preview-safety.js');
assert(Object.isFrozen(policy));assert.equal(policy.machineUseAllowed,false);assert.equal(policy.exportBlocked,false);
const fs=require('fs'),vm=require('vm'),banner={},root={document:{createElement:()=>({...banner,setAttribute(){},style:{}}),querySelector:()=>({after(el){root.notice=el}})},addEventListener(_,fn){this.update=fn}};
vm.runInNewContext(fs.readFileSync(require.resolve('../modules/preview-safety.js'),'utf8'),root);
assert.match(root.notice.textContent,/Tests auf eigene Gefahr/);
root.FertigungsstudioI18n={getLanguage:()=>'en'};root.update();assert.match(root.notice.textContent,/Tests at your own risk/);
console.log('PASS standard export and bilingual notice');
