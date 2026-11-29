// Rebuild the user-tested Windows HTML from the *exact* previous Windows HTML.
// Usage: node windows/apply-dragdrop-update.cjs source.html output.html
const fs=require('node:fs');
const crypto=require('node:crypto');
const path=require('node:path');
const [source,output]=process.argv.slice(2);
if(!source||!output){console.error('Usage: node windows/apply-dragdrop-update.cjs source.html output.html');process.exit(2)}
const expected='28f4835fcc8f1ddc54086ee7b04f4ed981f09c8e84391fb86f69c5a62fd350f7';
const resulting='a5df926d3c4f405e4504393d6dd046c844d99148d6f274b4f4af0b76ce54840c';
const data=fs.readFileSync(source);
const digest=x=>crypto.createHash('sha256').update(x).digest('hex');
if(digest(data)!==expected)throw Error('Source does not match tested pre-update Windows build: '+digest(data));
let html=data.toString('utf8');
const replaceOnce=(needle,replacement)=>{if(html.split(needle).length!==2)throw Error('Expected exactly one match for '+needle.slice(0,80));html=html.replace(needle,replacement)};
const css='.studio-tree-row.current{border-color:var(--studio-accent);background:color-mix(in srgb,var(--studio-accent) 15%,var(--studio-panel))}';
replaceOnce(css,css+'\n.studio-tree-row[draggable="true"]{cursor:grab}\n.studio-tree-row[draggable="true"]:active{cursor:grabbing}\n.studio-tree-row.dragging{opacity:.38}\n.studio-tree-row.drop-before{box-shadow:inset 0 3px var(--studio-accent)}\n.studio-tree-row.drop-after{box-shadow:inset 0 -3px var(--studio-accent)}');
replaceOnce('\'" data-row-id="\'+o.id+\'">\'+','\'" data-row-id="\'+o.id+\'" draggable="true" title="Mit Maus verschieben">\'+');
const anchor="$('studioOperations').addEventListener('click',event=>{";
replaceOnce(anchor,fs.readFileSync(path.join(__dirname,'dragdrop-operation-tree.js'),'utf8')+anchor);
const result=Buffer.from(html,'utf8');
if(digest(result)!==resulting)throw Error('Generated source differs from tested Windows build: '+digest(result));
fs.writeFileSync(output,result);
console.log('Verified updated Windows source: '+output);
