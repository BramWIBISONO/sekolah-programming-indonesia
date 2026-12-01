import { useEffect, useRef, useState } from 'react';
import * as T from 'three';
import { atmosphere, model } from './activityModels';
import type { GameId, ConsoleState } from './activityEngine';

export function ActivityScene({id,stage,state,onPick,label}:{id:GameId;stage:number;state:ConsoleState;onPick:(action:string)=>void;label:string}) {
  const host=useRef<HTMLDivElement>(null);
  const drawModel=useRef<((s:ConsoleState)=>void)|null>(null);
  const pick=useRef(onPick);
  const [failed,setFailed]=useState(false);
  useEffect(()=>{pick.current=onPick;},[onPick]);
  useEffect(()=>{
    const container=host.current;
    if(!container)return;
    let renderer:T.WebGLRenderer;
    try{renderer=new T.WebGLRenderer({antialias:true});}
    catch{setFailed(true);return;}
    renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.65));
    renderer.domElement.style.cssText='display:block;width:100%;height:100%;touch-action:pan-y';
    container.append(renderer.domElement);
    const scene=new T.Scene();
    scene.background=new T.Color(atmosphere[id]);
    scene.add(new T.HemisphereLight(0xffffff,0xabbacb,2));
    const sun=new T.DirectionalLight(0xfff5dd,2.5);sun.position.set(-4,9,6);scene.add(sun);
    const camera=new T.OrthographicCamera(-5,5,3,-3,.1,100);
    let current:ReturnType<typeof model>|undefined;
    function render(){
      if(!current||!container)return;
      const w=container.clientWidth,h=container.clientHeight;if(!w||!h)return;
      const bounds=new T.Box3().setFromObject(current.root),center=bounds.getCenter(new T.Vector3());
      const angle=id==='neon-drift'?[0,12,5]:id==='circuit-city'?[1,12,6]:id==='escape-the-lab'||id==='rhythm-coder'?[0,8,9]:[3,5,10];
      camera.position.copy(center).add(new T.Vector3(...angle)); camera.lookAt(center);camera.updateMatrixWorld();
      const ratio=w/h;
      let half=.8;
      for(const x of [bounds.min.x,bounds.max.x])for(const y of [bounds.min.y,bounds.max.y])for(const z of [bounds.min.z,bounds.max.z]){
        const p=new T.Vector3(x,y,z).applyMatrix4(camera.matrixWorldInverse);
        half=Math.max(half,Math.abs(p.y),Math.abs(p.x)/ratio);
      }
      half*=1.08;camera.top=half;camera.bottom=-half;camera.left=-half*ratio;camera.right=-camera.left;
      camera.updateProjectionMatrix();renderer.setSize(w,h,false);renderer.render(scene,camera);
    }
    const ray=new T.Raycaster();
    function hit(e:MouseEvent){
      if(!current)return;
      const rect=renderer.domElement.getBoundingClientRect();
      ray.setFromCamera(new T.Vector2((e.clientX-rect.left)/rect.width*2-1,1-(e.clientY-rect.top)/rect.height*2),camera);
      const found=ray.intersectObjects(current.root.children,true).find(h=>typeof h.object.userData.control==='string');
      if(found)pick.current(found.object.userData.control);
    }
    drawModel.current=next=>{
      if(current){scene.remove(current.root);current.dispose();}
      current=model(id,stage,next);scene.add(current.root);render();
    };
    const observer=new ResizeObserver(render);observer.observe(container);
    renderer.domElement.addEventListener('click',hit);
    return ()=>{observer.disconnect();drawModel.current=null;renderer.domElement.removeEventListener('click',hit);current?.dispose();renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove();};
  },[id,stage]);
  useEffect(()=>drawModel.current?.(state),[id,stage,state]);
  return <div ref={host} role="img" aria-label={label} className="relative grid aspect-[16/10] min-h-44 place-items-center overflow-hidden rounded-2xl sm:aspect-[2/1]" style={{backgroundColor:atmosphere[id]}}>
    {failed&&<p className="m-3 rounded-xl bg-white p-4 text-sm font-bold text-[#041A5A]">Mode teks aktif. Gunakan keterangan dan tombol permainan di bawah arena.</p>}
  </div>;
}
