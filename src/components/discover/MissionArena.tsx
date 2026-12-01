import { useEffect, useRef, useState } from 'react';
import * as T from 'three';
import { CodeverseWorldBoard } from './CodeverseWorldBoard';
import { targetSequence, type Frame, type World } from './codeverseWorlds';

// One model unit is one programmable step. Camera rotation never changes robot coordinates.
function buildArena(host: HTMLDivElement, world: World, renderer: T.WebGLRenderer) {
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera();
  const rows = world.map.length, columns = world.map[0].length;
  const center = new T.Vector3((columns - 1) / 2, 0, (rows - 1) / 2);
  const box = new T.BoxGeometry(), ball = new T.SphereGeometry(.5, 16, 12);
  const tube = new T.CylinderGeometry(.5, .5, 1, 16), gem = new T.OctahedronGeometry(.55);
  const ring = new T.TorusGeometry(.4, .07, 8, 32);
  const materials = new Map<string, T.MeshStandardMaterial>();
  function shape(parent: T.Object3D, geometry: T.BufferGeometry, color: string, x: number, y: number, z: number, w: number, h: number, d: number) {
    if (!materials.has(color)) materials.set(color, new T.MeshStandardMaterial({ color, roughness: .63 }));
    const mesh = new T.Mesh(geometry, materials.get(color));
    mesh.position.set(x,y,z); mesh.scale.set(w,h,d); parent.add(mesh); return mesh;
  }
  const ink = '#182b45', gold = '#ffc928', paper = '#eaf4ff';
  const id = world.id;
  scene.background = new T.Color(world.sky).lerp(new T.Color(paper), .65);
  scene.add(new T.HemisphereLight(0xffffff, 0x95aaca, 2.1));
  const sun = new T.DirectionalLight(0xfff6de, 2.6);
  sun.position.set(-3, 9, 5); scene.add(sun);
  shape(scene,box,ink,center.x,-.43,center.z,columns+.26,.45,rows+.26);
  const extraGeometry: T.BufferGeometry[] = [];
  // Jumper leads sit along the edge of the breadboard, leaving the robot lanes visible.
  if (id === 'circuit-city') {
    shape(scene,box,paper,center.x,-.15,-.72,columns+.12,.22,.57);
    for (const lane of [0,1]) {
      const x = lane ? center.x : .12;
      const end = lane ? columns-.8 : center.x-.28;
      const z = -.62-lane*.22;
      const path = new T.CatmullRomCurve3([
        new T.Vector3(x,.01,z),new T.Vector3(x+.08,.36,z),
        new T.Vector3(end-.08,.36,z),new T.Vector3(end,.01,z)
      ]);
      const wire = new T.TubeGeometry(path,24,.036,8,false);
      extraGeometry.push(wire);
      shape(scene,wire,lane?'#1870ff':gold,0,0,0,1,1,1);
    }
  }
  const targets = new Map<string,T.Group>(), doors: T.Mesh[] = [], switches: T.Mesh[] = [];
  const labels: {node: HTMLSpanElement; point: T.Vector3; key: string}[] = [];
  const sequence = targetSequence(world);
  function objective(group: T.Group) {
    const part = (geo:T.BufferGeometry,c:string,x:number,y:number,z:number,w:number,h:number,d:number) =>
      shape(group,geo,c,x,y,z,w,h,d);
    switch (id) {
      case 'circuit-city':
        for (const x of [-.09,.09]) part(tube,ink,x,.18,0,.035,.33,.035);
        part(ball,gold,0,.42,0,.38,.45,.38); break;
      case 'neon-drift':
        part(tube,paper,-.25,.33,0,.06,.64,.06);
        for(let i=0;i<6;i++) part(box,i%2?ink:paper,-.17+i%3*.12,.57-Math.floor(i/3)*.12,0,.12,.12,.04);
        break;
      case 'monster-lab':
        part(tube,paper,0,.12,0,.65,.12,.65);
        part(ball,'#4ac7a1',0,.31,0,.48,.4,.43);
        for(const x of [-.1,.1]) part(ball,ink,x,.37,.17,.08,.08,.08); break;
      case 'escape-the-lab':
        part(box,gold,0,.28,0,.54,.38,.06); part(box,ink,0,.32,.04,.49,.06,.02); break;
      case 'aquaquest':
        part(tube,'#54a6bf',0,.22,0,.27,.38,.27).rotation.z=.35;
        part(tube,gold,-.08,.44,0,.13,.12,.13); break;
      case 'factory-frenzy':
        part(box,'#bc8251',0,.25,0,.5,.4,.45); part(box,paper,0,.26,0,.1,.42,.46); break;
      case 'pixel-architect':
        for(let i=0;i<3;i++) part(box,i===2?gold:world.sky,(i%2)*.25-.14,.17+Math.floor(i/2)*.23,0,.23,.23,.3); break;
      case 'rhythm-coder':
        for(let i=0;i<4;i++) part(box,i===2?gold:world.sky,i*.13-.2,.2,0,.09,.18+(i%3)*.16,.28); break;
      case 'battle-bots':
        part(tube,ink,0,.12,0,.44,.2,.44); part(tube,gold,0,.38,0,.06,.4,.06); part(ball,world.sky,0,.6,0,.22,.22,.22); break;
      default: part(gem,gold,0,.46,0,.58,.85,.58);
    }
  }
  world.map.forEach((row,z)=>[...row].forEach((tile,x)=>{
    const light = (x+z)%2===0;
    const surface = id==='circuit-city' ? paper : id==='neon-drift' ? ink : id==='aquaquest' ? '#86cbd3' : light ? world.sky : '#c6d5db';
    shape(scene,box,tile==='~'?'#357c99':surface,x,tile==='~'?-.23:-.1,z,.97,.18,.97);
    if(id==='circuit-city' && tile!=='#') {
      for(const offset of [-.25,0,.25]) for(const lane of [-.28,.28]) shape(scene,tube,ink,x+offset,.002,z+lane,.055,.012,.055);
      shape(scene,box,'#427eda',x,0,z-.41,.86,.018,.026);
    }
    if(id==='factory-frenzy' && tile!=='#') for(const dz of [-.3,0,.3]) shape(scene,box,ink,x,.004,z+dz,.76,.018,.045);
    if(id==='neon-drift' && tile!=='#') shape(scene,box,paper,x,.005,z,.26,.015,.045);
    if(tile==='#') {
      const height = id==='pixel-dungeon'?.52:.2;
      shape(scene,box,world.color,x,height/2,z,.83,height,.83);
      if(id==='pixel-dungeon') for(const dx of [-.27,.27]) shape(scene,box,ink,x+dx,height+.07,z,.23,.14,.74);
    }
    if(tile==='G') shape(scene,ring,'#1870ff',x,.43,z,.93,1,.93);
    if(tile==='s') switches.push(shape(scene,tube,gold,x,.085,z,.6,.15,.6));
    if(tile==='d') doors.push(shape(scene,box,world.color,x,.28,z,.85,.52,.2));
    if(tile==='*'){
      const key = `${x},${z}`, group = new T.Group();
      group.position.set(x,0,z); scene.add(group); targets.set(key,group); objective(group);
      if(world.ordered){
        const node=document.createElement('span'); node.textContent=String(sequence.indexOf(key)+1);
        node.className='pointer-events-none absolute rounded-full bg-white px-1.5 text-xs font-black text-slate-900';
        host.append(node); labels.push({node,point:new T.Vector3(x,.7,z),key});
      }
    }
  }));
  const robot = new T.Group(); scene.add(robot);
  const chassis = id==='neon-drift' || id==='battle-bots';
  shape(robot,box,'#1870ff',0,.27,0,.63,.3,chassis?.43:.53);
  shape(robot,box,paper,.05,.51,0,.38,chassis?.12:.28,.37);
  shape(robot,box,ink,.26,.51,0,.04,.12,.32);
  shape(robot,box,gold,.34,.29,0,.13,.13,.25);
  const fitting = (color:string,x:number,y:number,z:number,w:number,h:number,d:number) =>
    shape(robot,box,color,x,y,z,w,h,d);
  switch(id) {
    case 'neon-drift':
      fitting(gold,-.29,.46,0,.09,.08,.77);
      fitting(paper,.34,.23,0,.24,.12,.47);
      break;
    case 'aquaquest':
      for (const side of [-.32,.32]) shape(robot,ball,gold,0,.17,side,1,.29,.22);
      fitting(ink,-.29,.52,0,.06,.63,.06);
      break;
    case 'factory-frenzy':
    case 'pixel-architect':
      for (const side of [-.16,.16]) {
        fitting(gold,.31,.4,side,.07,.72,.07);
        fitting(ink,.48,.14,side,.4,.045,.075);
      }
      if(id==='pixel-architect') fitting(gold,.07,.77,0,.57,.07,.38);
      break;
    case 'monster-lab':
      fitting(ink,-.22,.57,0,.08,.45,.08);
      shape(robot,tube,paper,-.06,.74,0,.17,.46,.17).rotation.z=Math.PI/2.7;
      break;
    case 'battle-bots':
      for(const side of [-.29,.29]) fitting(gold,.04,.29,side,.72,.22,.13);
      shape(robot,ring,ink,-.13,.63,0,.45,.45,.45);
      break;
    case 'escape-the-lab':
      shape(robot,tube,'#1870ff',-.18,.65,0,.24,.18,.24);
      break;
    case 'rhythm-coder':
      for(const side of [-.26,.26]) shape(robot,tube,ink,-.1,.45,side,.31,.16,.31).rotation.x=Math.PI/2;
      break;
    case 'circuit-city':
      for(const side of [-.13,.13]) fitting(gold,.38,.24,side,.29,.045,.05);
      break;
    case 'pixel-dungeon':
      fitting(ink,-.19,.57,0,.07,.58,.07);
      shape(robot,gem,gold,-.19,.85,0,.17,.24,.17);
      break;
  }
  for(const x of [-.19,.19]) for(const z of [-.28,.28])
    shape(robot,tube,ink,x,.17,z,.23,.1,.23).rotation.x=Math.PI/2;
  host.prepend(renderer.domElement);
  let current: Frame | undefined, top=false;
  function draw() {
    const w=host.clientWidth,h=host.clientHeight;
    if(!w||!h)return;
    renderer.setSize(w,h,false);
    camera.near=.1; camera.far=80;
    camera.position.copy(center).add(top?new T.Vector3(0,12,.001):new T.Vector3(5,8,9));
    camera.lookAt(center);camera.updateMatrixWorld();
    let half=1.1;
    for(const x of [-.65,columns-.35]) for(const z of [id==='circuit-city'?-1.1:-.65,rows-.35]) for(const y of [-.7,1]) {
      const p=new T.Vector3(x,y,z).applyMatrix4(camera.matrixWorldInverse);
      half=Math.max(half,Math.abs(p.x)*h/w,Math.abs(p.y));
    }
    half*=1.1;
    camera.left=-half*w/h; camera.right=-camera.left; camera.top=half; camera.bottom=-half;
    camera.updateProjectionMatrix();
    renderer.render(scene,camera);
    for(const {node,point,key} of labels){
      const p=point.clone().project(camera);
      node.style.left=(p.x*.5+.5)*100+'%'; node.style.top=(.5-p.y*.5)*100+'%';
      node.hidden=!!current?.collected.includes(key);
    }
  }
  const observer=new ResizeObserver(draw);observer.observe(host);
  let animation=0;
  return {
    update(frame:Frame,overhead:boolean){
      cancelAnimationFrame(animation);
      const previous=current;
      current=frame;top=overhead;
      targets.forEach((g,k)=>g.visible=!frame.collected.includes(k));doors.forEach(d=>d.visible=!frame.powered);
      switches.forEach(s=>s.scale.y=frame.powered?.04:.15);
      const from=robot.position.clone();
      const angle=robot.rotation.y;
      const turn=-frame.direction*Math.PI/2-angle;
      const rotation=Math.atan2(Math.sin(turn),Math.cos(turn));
      const distance=previous ? Math.abs(previous.x-frame.x)+Math.abs(previous.y-frame.y) : 0;
      function place(t:number) {
        const u=t*t*(3-2*t);
        robot.position.set(from.x+(frame.x-from.x)*u,distance===2?Math.sin(Math.PI*t)*.46:0,from.z+(frame.y-from.z)*u);
        robot.rotation.y=angle+rotation*u;
        draw();
      }
      if(!previous || (!distance && Math.abs(rotation)<.01) || matchMedia('(prefers-reduced-motion: reduce)').matches || document.hidden) {
        place(1);
        return;
      }
      const start=performance.now();
      function travel(now:number) {
        const t=Math.min(1,(now-start)/170);
        place(t);
        if(t<1) animation=requestAnimationFrame(travel);
      }
      animation=requestAnimationFrame(travel);
    },
    dispose(){
      cancelAnimationFrame(animation); observer.disconnect(); labels.forEach(l=>l.node.remove()); renderer.domElement.remove();
      for(const geo of [box,ball,tube,gem,ring,...extraGeometry])geo.dispose();
      materials.forEach(m=>m.dispose());renderer.dispose();renderer.forceContextLoss();
    }
  };
}
export function MissionArena({world,frame}:{world:World;frame:Frame}){
  const host=useRef<HTMLDivElement>(null), arena=useRef<ReturnType<typeof buildArena>>(null);
  const [fallback,setFallback]=useState(false), [top,setTop]=useState(false);
  useEffect(()=>{
    if(!host.current)return;
    let renderer:T.WebGLRenderer;
    try {renderer=new T.WebGLRenderer({antialias:true});}catch {setFallback(true);return;}
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));
    renderer.domElement.style.cssText='width:100%;height:100%;display:block';
    arena.current=buildArena(host.current,world,renderer);
    return ()=>{arena.current?.dispose();arena.current=null;};
  },[world]);
  useEffect(()=>arena.current?.update(frame,top),[frame,top,world]);
  if(fallback)return <><p className="text-sm">Mode peta aktif karena WebGL tidak tersedia.</p><CodeverseWorldBoard world={world} frame={frame}/></>;
  return <div><div ref={host} role="img" aria-label={`Arena ${world.name}, robot di kolom ${frame.x+1}, baris ${frame.y+1}`} className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-200"/>
    <button type="button" aria-pressed={top} className="mt-1 min-h-11 font-bold text-sm" onClick={()=>setTop(!top)}>Kamera dari atas</button></div>;
}
