// Run from the repository or from the extracted kit. Node.js, no packages.
'use strict';
const fs=require('node:fs'),path=require('node:path');
require('../modules/path-contract.js');
const profiles=require('../modules/post-profiles.js');
require('../modules/mach4-post.js');
const tester=require('../modules/post-check.js');
globalThis.FertigungsstudioI18n={getLanguage:()=>'en'};
const args=process.argv.slice(2),show=args.includes('--preview');
const files=args.filter(arg=>arg!=='--preview');
if(!files.length)for(const [id] of profiles.catalog)files.push(path.join(__dirname,'profiles',id+'.json'));
for(const file of files){
 try{
  if(fs.statSync(file).size>8192)throw Error('Profile exceeds 8192 bytes');
  const p=profiles.upgrade(JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,'')));
  const report=tester.inspect(p);
  console.log('PASS',path.basename(file),p.id,'single',report.single,'setup',report.setup,'stops',report.stops);
  if(show)console.log(report.preview);
 }catch(e){console.error('FAIL',path.basename(file),e.message);process.exitCode=1;}
}
