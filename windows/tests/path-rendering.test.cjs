const assert=require('assert/strict');global.Path2D=class{constructor(){this.count=0;}moveTo(){}lineTo(){this.count++;}};const renderer=require('../modules/path-rendering.js'),moves=Array.from({length:12000},(_,i)=>({motion:i%2000===0?'rapid':'feed',to:[i%100,Math.floor(i/100)%60,10-i/1200]})),path={start:[0,0,15],moves};let projections=0,strokes=0;const project=p=>{projections++;return {x:p[0],y:p[1]+p[2]};},ctx={save(){},restore(){},setLineDash(){},stroke(){strokes++;}};let stats=renderer.render(ctx,path,project,{viewKey:'camera1',visibilityKey:'all'});assert.equal(stats.visible,12000);assert.equal(stats.lastIndex,11999);assert(stats.batches<=5);assert.equal(projections,12001);renderer.render(ctx,path,project,{viewKey:'camera1',visibilityKey:'all'});assert.equal(projections,12001);stats=renderer.render(ctx,path,project,{viewKey:'camera1',visibilityKey:'no-rapid',visible:(m,c)=>c!=='rapid'});assert.equal(stats.visible,11994);assert.equal(stats.lastIndex,11999);assert.equal(path.moves[11999].to[2],10-11999/1200);console.log('PASS all 12000 segments including final move, cached projection, batched strokes, visibility filtering and unchanged geometry');

let commands=0;global.Path2D=class{moveTo(){}lineTo(){commands++;}};renderer.clear();const longPath={start:[0,0,15],moves:Array.from({length:200001},(_,i)=>({motion:'feed',to:[i%100,Math.floor(i/100)%60,10]}))};let longStats=renderer.render(ctx,longPath,project,{viewKey:'long',visibilityKey:'all',progress:0});assert.equal(longStats.visible,200001);assert.equal(longStats.lastIndex,200000);const built=commands;renderer.render(ctx,longPath,project,{viewKey:'long',visibilityKey:'all',progress:.5});assert.equal(commands,built,'Playback does not rebuild all long-path geometry');renderer.render(ctx,longPath,project,{viewKey:'long',visibilityKey:'all',progress:1});assert.equal(commands,built);console.log('PASS 200001 complete displayed segments and cached long-path playback');

{
 const meta={roundEdge:true,rollRadius:.5,tipBottom:3.5,normalClearance:.006};
 const tip={start:[5,0,9],tool_diameter:4,strategy_lab:meta,moves:[
  {motion:'feed',to:[5,0,6.006]},{motion:'feed',to:[0,5,6.006]},
  {motion:'rapid',to:[0,5,9]},{motion:'rapid',to:[7.506,0,9]},
  {motion:'feed',to:[7.506,0,3.5]},{motion:'feed',to:[0,7.506,3.5]}
 ]};
 const saved=JSON.stringify(tip);
 const lines=renderer.contactLines(tip);
 assert.equal(lines.size,2);
 assert.deepEqual(lines.get(1),[[5,0,6],[0,5,6]]);
 assert.deepEqual(lines.get(5),[[5.5,0,5.5],[0,5.5,5.5]]);
 const combined={...tip,tool_diameter:8,simulation_fillets:{2:meta},moves:tip.moves.map(m=>({...m,sim_operation:2,sim_tool_diameter:4})).concat([{motion:'feed',to:[5,6,3.5],sim_operation:3}])};
 assert.deepEqual(renderer.contactLines(combined),lines);
 assert.equal(JSON.stringify(tip),saved);
}
