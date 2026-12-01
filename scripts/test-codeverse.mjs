import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import express from 'express';
import { registerCodeverse } from '../server/codeverse.js';
import { worlds, missionFor, simulateWorld, maxProgram } from '../src/components/discover/codeverseWorlds.ts';
import { describe, initialActivity, stepActivity, connections, skylines } from '../src/components/discover/activityEngine.ts';

function activitySolution(id,stage){
  if(id==='circuit-city')return connections[stage].map((_,i)=>String(i));
  if(id==='pixel-architect')return skylines[stage].flatMap((height,i)=>Array(height).fill(String(i)));
  const queue=[{state:initialActivity(id,stage),path:[]}],seen=new Set();
  for(let head=0;head<queue.length;head++){
    const {state,path}=queue[head];
    if(state.won)return path;
    const key=JSON.stringify([state.cursor,state.values]);
    if(seen.has(key))continue;
    seen.add(key);
    for(const action of describe(id,stage,state).controls){
      queue.push({state:stepActivity(id,stage,state,action.id),path:[...path,action.id]});
    }
  }
  assert.fail('Activity cannot be solved: '+id+' / '+stage);
}

function solution(mission) {
  const queue = [[]], seen = new Set();
  for (let head=0; head<queue.length; head++) {
    const program=queue[head], frame=simulateWorld(mission,program).at(-1);
    if(frame.status==='win') return program;
    if(!frame.message?.startsWith('Program selesai') || program.length>=maxProgram) continue;
    const key=[frame.x,frame.y,frame.direction,frame.powered,...[...frame.collected].sort()].join('|');
    if(seen.has(key))continue;
    seen.add(key);
    for(const action of ['maju','lompat','kanan','kiri','aksi']) queue.push([...program,action]);
  }
  assert.fail('No solution: '+mission.name+' '+mission.map.join('/'));
}

const dir=await mkdtemp(join(tmpdir(),'spi-missions-'));
async function start(){
  const app=express();app.use(express.json());
  const db=registerCodeverse(app,join(dir,'scores.sqlite'));
  const server=await new Promise(resolve=>{const s=app.listen(0,'127.0.0.1',()=>resolve(s));});
  return {url:'http://127.0.0.1:'+server.address().port+'/api/codeverse/scores',close:async()=>{
    await new Promise(resolve=>server.close(resolve));await new Promise(resolve=>db.close(resolve));
  }};
}
let service=await start();
try{
  for(const world of worlds)for(let i=0;i<3;i++){
    const program=solution(missionFor(world,i));
    const response=await fetch(service.url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({username:'test_pilot',game:world.id,level:i+1,program})});
    assert.equal(response.status,200);
    assert.equal((await response.json()).points,(i+1)*500-program.length*5);
    const play=activitySolution(world.id,i);
    const submitted=await fetch(service.url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({username:'test_pilot',game:world.id,level:i+1,mode:'activity',program:play})});
    assert.equal(submitted.status,200,world.id+' level '+(i+1));
    assert.equal((await submitted.json()).points,(i+1)*500-play.length*5);
  }
  const invalid=await fetch(service.url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({username:'test_pilot',game:worlds[0].id,level:1,program:['maju'],points:99999})});
  assert.equal(invalid.status,422);
  await service.close();service=await start();
  for(const world of worlds){
    const saved=await fetch(service.url+'?username=TEST_PILOT&game='+world.id);
    assert.equal((await saved.json()).length,3);
    const activity=await fetch(service.url+'?mode=activity&username=TEST_PILOT&game='+world.id);
    assert.equal((await activity.json()).length,3);
  }
  console.log('30 activities and 30 coding missions solved, server-verified and reloaded after database restart.');
}finally{await service.close();await rm(dir,{recursive:true,force:true});}
