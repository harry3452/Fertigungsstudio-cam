// Check the exact shared standard UI and keep private or stale variants out of releases.
const fs=require('fs'),p=require('path'),c=require('crypto');
function validate(bytes){
 const canonical=fs.readFileSync(p.join(__dirname,'CNC-PathForge-Studio.html'));
 if(!Buffer.from(bytes).equals(canonical))throw Error('Public UI differs from the standard build');
 const text=canonical.toString('utf8');
 for(const name of ['preview-safety','mach4-post','mach4-post-ui','turning-post','turning-post-ui']){
  const code=fs.readFileSync(p.join(__dirname,'modules',name+'.js'),'utf8').trim();
  if(text.split(code).length!==2)throw Error('Missing or outdated module '+name);
 }
 for(const s of ['Tests auf eigene Gefahr','Tests at your own risk','exportBlocked:false','fresh.reviewOnly','turn-nc-save'])if(!text.includes(s))throw Error('Incomplete standard build '+s);
 if(/cpfPrivateDeveloperBadge|PRIVATE DEVELOPER|CPF_MACHINE_EXPORT_LOCKED|assertMachineExportAllowed/.test(text))throw Error('Obsolete variant');
 return {buildVariant:'standard',machineUseAllowed:false,ncExportBlocked:false,uiSha256:c.createHash('sha256').update(canonical).digest('hex')};
}
module.exports={validate};
if(require.main===module)console.log(JSON.stringify(validate(fs.readFileSync(process.argv[2]||p.join(__dirname,'CNC-PathForge-Studio.html')))));
