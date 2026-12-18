const fs=require('fs'),p=require('path'),{validate}=require('./assert-public-ui.cjs');
function build(source,mode){
 if(!['standard','public'].includes(mode))throw Error('Choose standard build');
 validate(Buffer.from(source));return source;
}
module.exports={build};
if(require.main===module){
 const mode=process.argv[2]?.replace(/^--/,''),i=process.argv.indexOf('--output');
 if(i<0||!process.argv[i+1])throw Error('Usage: --standard --output FILE');
 const output=p.resolve(process.argv[i+1]),src=p.join(__dirname,'CNC-PathForge-Studio.html');
 if(output===src)throw Error('Choose a separate output');
 const result=build(fs.readFileSync(src,'utf8'),mode);
 fs.mkdirSync(p.dirname(output),{recursive:true});fs.writeFileSync(output,result);
}
