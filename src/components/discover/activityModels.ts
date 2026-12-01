import * as T from 'three';
import { chambers, connections, coverage, flags, parcels, road, samples, skylines, tanks, tunes, notes, type GameId, type ConsoleState } from './activityEngine';

const ink='#142943',gold='#ffc928',white='#f2f6ff',blue='#1870ff',metal='#879bb3';
export const atmosphere:Record<GameId,string>={
  'pixel-dungeon':'#272535','neon-drift':'#152a39','circuit-city':'#b5c8d5','escape-the-lab':'#202c46',
  'monster-lab':'#c5e5dc',aquaquest:'#aadbea','factory-frenzy':'#b8c7d2','pixel-architect':'#dbeaf5',
  'rhythm-coder':'#272448','battle-bots':'#233646'
};
export function model(id:GameId,stage:number,s:ConsoleState) {
  const root=new T.Group();
  const geometries:T.BufferGeometry[]=[],materials:T.Material[]=[],textures:T.Texture[]=[];
  const cube=new T.BoxGeometry(),sphere=new T.SphereGeometry(.5,20,14),drum=new T.CylinderGeometry(.5,.5,1,32),cone=new T.ConeGeometry(.5,1,12);
  geometries.push(cube,sphere,drum,cone);
  const palette=new Map<string,T.MeshStandardMaterial>();
  function part(geometry:T.BufferGeometry,color:string,x:number,y:number,z:number,w:number,h:number,d:number,pick?:string) {
    let material=palette.get(color);
    if(!material){material=new T.MeshStandardMaterial({color,roughness:.68});palette.set(color,material);materials.push(material);}
    const m=new T.Mesh(geometry,material);m.position.set(x,y,z);m.scale.set(w,h,d);
    if(pick!==undefined)m.userData.control=pick;
    root.add(m);return m;
  }
  function label(text:string,x:number,y:number,z:number,w=1,pick?:string){
    const canvas=document.createElement('canvas');canvas.width=256;canvas.height=92;
    const ctx=canvas.getContext('2d')!;
    ctx.fillStyle=ink;ctx.beginPath();ctx.roundRect(2,2,252,88,20);ctx.fill();
    ctx.fillStyle=white;ctx.font='bold 54px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,128,47,235);
    const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;textures.push(map);
    const mat=new T.SpriteMaterial({map,transparent:true,depthTest:false});materials.push(mat);
    const sprite=new T.Sprite(mat);sprite.scale.set(w,w*.36,1);sprite.position.set(x,y,z);sprite.renderOrder=3;
    if(pick!==undefined)sprite.userData.control=pick;root.add(sprite);
  }
  function pipe(points:number[][],color:string,radius=.07,pick?:string){
    for(let i=1;i<points.length;i++){
      const from=new T.Vector3(...points[i-1]),to=new T.Vector3(...points[i]);
      const mid=from.clone().lerp(to,.5),direction=to.sub(from);
      const mesh=part(drum,color,mid.x,mid.y,mid.z,radius*2,direction.length(),radius*2,pick);
      mesh.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),direction.normalize());
    }
  }
  function slab(w:number,d:number,color:string){part(cube,color,0,-.19,0,w,.38,d);}
  const v=s.values,c=s.cursor;
  switch(id){
    case 'neon-drift':{
      const coords=road(stage),unit=1.75;
      coords.forEach(([x,z],i)=>{
        part(cube,'#37465b',x*unit,-.1,z*unit,1.79,.3,1.79);
        if(i<coords.length-1){const [nx,nz]=coords[i+1];part(cube,white,(x+nx)*unit/2,.065,(z+nz)*unit/2,nx===x?.075:.45,.02,nz===z?.075:.45);}
        for(const [dx,dz] of [[0,1],[0,-1],[1,0],[-1,0]])if(!coords.some(([a,b])=>a===x+dx&&b===z+dz)){
          part(cube,i%2?white:'#cd495e',x*unit+dx*.81,.08,z*unit+dz*.81,dx?.14:1.7,.15,dz?.14:1.7);
        }
      });
      const [x,z]=coords[c];const car=new T.Group();
      function body(g:T.BufferGeometry,color:string,dx:number,y:number,dz:number,w:number,h:number,d:number){car.add(part(g,color,dx,y,dz,w,h,d));}
      body(cube,blue,0,.39,0,1.23,.32,.7);body(sphere,ink,-.03,.61,0,.65,.42,.56);body(cube,gold,.47,.56,0,.25,.09,.59);body(cube,white,-.48,.6,0,.13,.09,.93);
      for(const xx of [-.37,.37])for(const zz of [-.36,.36])body(sphere,ink,xx,.27,zz,.38,.38,.21);
      car.position.set(x*unit,0,z*unit);if(c)car.rotation.y=-Math.atan2(z-coords[c-1][1],x-coords[c-1][0]);root.add(car);
      const [fx,fz]=coords.at(-1)!;label('FINISH',fx*unit,.95,fz*unit,1.1);break;
    }
    case 'circuit-city':{
      slab(8,4.3,white);
      for(let x=-3.7;x<=3.8;x+=.28)for(const z of [-1.55,-1.28,-.61,.61,1.28,1.55])part(drum,metal,x,.015,z,.07,.05,.07);
      part(cube,blue,0,.02,-1.84,7.6,.03,.04);part(cube,'#be455d',0,.02,1.83,7.6,.03,.04);
      const pins=connections[stage], devices=(pins.length-2)/2;
      const positions=pins.map((_,i)=>i===0?[-3.47,.36,1]:i===pins.length-1?[-3.47,.36,-1]:
        [-1.8+Math.floor((i-1)/2)*(4.9/Math.max(1,devices-1)),.32,i%2===1?.91:-.91]);
      positions.forEach(([x,y,z],i)=>{
        part(drum,v.includes(i)?gold:ink,x,y*.5,z,.27,y,.27,String(i));label(pins[i],x,y+.26,z,.62,String(i));
      });
      for(let i=1;i<pins.length-1;i+=2){
        const x=positions[i][0];pipe([[x,.12,-.91],[x,.12,.91]],metal,.055);
        if(pins[i][0]==='R'){part(drum,'#cf9974',x,.3,0,.49,.9,.49).rotation.x=Math.PI/2;for(const z of [-.24,-.07,.16])part(drum,ink,x,.3,z,.5,.055,.5).rotation.x=Math.PI/2;}
        else if(pins[i][0]==='S'){part(cube,ink,x,.18,0,.65,.35,.94);part(cube,gold,x,.42,0,.36,.14,.46);}
        else {part(drum,metal,x,.15,0,.62,.25,.62);part(sphere,s.won?gold:'#b94c58',x,.44,0,.63,.8,.63);}
      }
      for(let i=1;i<v.length;i+=2){
        const [x,,z]=positions[v[i-1]],[xx,,zz]=positions[v[i]];
        const y=.65+.14*(i%3);pipe([[x,.36,z],[x,y,z],[xx,y,zz],[xx,.36,zz]],i%4===1?blue:'#d64a4e',.06);
      }break;
    }
    case 'pixel-dungeon':{
      const points=[[-2.5,0],[0,-1.8],[0,1.8],[2.5,0]];
      for(const [a,b] of [[0,1],[0,2],[1,3],[2,3]])pipe([[points[a][0],-.08,points[a][1]],[points[b][0],-.08,points[b][1]]],'#796e88',.29);
      points.forEach(([x,z],i)=>{
        part(drum,'#686078',x,.01,z,2.35,.45,2.35,String(i));
        for(const side of [-.61,.61]){part(cube,'#a59ba9',x+side,.57,z-.51,.46,.8,.52,String(i));part(cone,'#524a65',x+side,1.18,z-.51,.63,.49,.65,String(i));}
        if(chambers[stage][i]==='rune'&&!v[1])part(cone,gold,x,.81,z,.58,1.2,.58);
        if(chambers[stage][i]==='gerbang'){part(cube,'#583c34',x,.78,z-.38,.78,1.35,.18,String(i));part(cube,gold,x+.21,.76,z-.22,.12,.13,.12);}
        if(v[0]===i){part(cone,blue,x,.58,z+.35,.58,.67,.58);part(sphere,gold,x,.99,z+.35,.32,.36,.32);}
        label(['Serambi','Rune','Pustaka','Gerbang'][['pintu','rune','lorong','gerbang'].indexOf(chambers[stage][i])],x,1.54,z,1.25,String(i));
      });break;
    }
    case 'escape-the-lab':{
      const count=4+stage;slab(count*1.2,3,ink);
      for(let i=0;i<count;i++){
        const x=(i-(count-1)/2)*1.1,on=!!(v[0]&(1<<i));part(drum,metal,x,.12,-.52,.79,.19,.79);
        part(sphere,on?gold:'#34485a',x,.35,-.52,.67,.54,.67,String(i));
        part(cube,'#53677b',x,.13,.73,.57,.23,.69,String(i));part(cube,on?blue:white,x,.36,.73,.35,.32,.43,String(i)).rotation.x=on?.36:-.36;
        label(String(i+1),x,.8,-.51,.54,String(i));
      }break;
    }
    case 'monster-lab':{
      slab(5,3.6,'#5a9291');part(drum,ink,0,.14,0,2.9,.28,2.9);part(drum,white,0,.31,0,2.63,.13,2.63);
      const specimen=Math.min(c,samples[stage].length-1),horns=samples[stage][specimen];
      part(sphere,'#379e88',0,1.06,0,1.76,1.62,1.4);
      for(let i=0;i<horns;i++)part(cone,gold,(i-(horns-1)/2)*.42,1.91,0,.31,.68,.31);
      for(const x of [-.3,.3]){part(sphere,white,x,1.3,.54,.37,.42,.25);part(sphere,ink,x,1.31,.68,.17,.21,.12);}
      if(specimen%2===0)for(const x of [-.43,0,.43])part(sphere,gold,x,.89,.65,.18,.2,.1);
      for(const x of [-1.8,1.8]){part(drum,white,x,.38,-.6,.46,.74,.46);part(drum,blue,x,.84,-.6,.5,.15,.5);}
      break;
    }
    case 'aquaquest':{
      slab(6.3,3.2,'#599eb1');
      for(const i of [0,1]){
        const x=i?1.55:-1.55,cap=tanks[stage][i],h=cap*.33;
        part(drum,ink,x,.09,0,2,.18,2);part(drum,'#367ba5',x,.2+v[i]*.165,0,1.76,Math.max(.025,v[i]*.33),1.76);
        for(const dx of [-.93,.93])part(cube,white,x+dx,.2+h/2,0,.07,h,.09);
        for(let tick=0;tick<=cap;tick++)part(cube,ink,x+.87,.2+tick*.33,.06,.23,.035,.09);
        const g=new T.TorusGeometry(.93,.055,8,32);geometries.push(g);part(g,white,x,h+.22,0,1,1,1).rotation.x=Math.PI/2;
        label((i?'B ':'A ')+v[i]+' L',x,.48,1.1,1.1);
      }break;
    }
    case 'factory-frenzy':{
      slab(6.6,2.6,'#667885');
      for(let i=0;i<14;i++)part(drum,i%2?metal:ink,-2.98+i*.46,.25,0,.34,2.12,.34).rotation.x=Math.PI/2;
      const i=Math.min(c,parcels[stage].length-1);
      part(cube,'#c99053',0,1.01,0,1.37,1.25,1.29);part(cube,gold,0,1.02,0,.25,1.27,1.31);
      label(parcels[stage][i]+' kg',0,1.06,.72,1.14);
      if(stage&&i%3===1)label('KACA',0,1.99,0,.94);
      for(const x of [-2.45,2.45]){part(cube,gold,x,.98,-.77,.23,1.76,.23);part(cube,ink,x,1.84,-.55,.48,.31,.63);}
      break;
    }
    case 'pixel-architect':{
      const targets=skylines[stage];slab(targets.length*1.38,2.65,'#719b9d');
      targets.forEach((h,i)=>{
        const x=(i-(targets.length-1)/2)*1.36;
        part(cube,white,x,.1,0,1.18,.2,1.25,String(i));
        for(let n=0;n<v[i];n++){part(cube,n%2?blue:'#518eb9',x,.53+n*.72,0,1.03,.69,1,String(i));for(const dx of [-.27,.27])part(cube,gold,x+dx,.57+n*.72,.51,.2,.28,.03,String(i));}
        for(const side of [-.57,.57])pipe([[x+side,.18,-.56],[x+side,.18+h*.72,-.56]],white,.025);
        pipe([[x-.57,.18+h*.72,-.56],[x+.57,.18+h*.72,-.56]],white,.025);label(String.fromCharCode(65+i)+' · '+h,x,.45,1.07,.86,String(i));
      });break;
    }
    case 'rhythm-coder':{
      slab(6,3.2,ink);
      const colors=['#4585d8','#40aca7','#dc9355','#a980c3'];
      for(let i=0;i<4;i++){const x=(i-1.5)*1.37;part(cube,colors[i],x,.19,.3,1.19,.37,1.57,String(i));label(notes[i],x,.61,.52,.86,String(i));}
      tunes[stage].forEach((_,i)=>part(sphere,i<c?gold:metal,(i-(tunes[stage].length-1)/2)*.45,.26,-.99,.24,.18,.24));break;
    }
    case 'battle-bots':{
      const masts=coverage[stage],reached=new Set(v.flatMap(i=>masts[i]));slab(7.4,4.5,'#41616b');
      const px=(i:number,count:number)=>-2.85+i*5.7/(count-1);
      for(let j=0;j<flags[stage];j++){const x=px(j,flags[stage]);part(cube,ink,x,.25,-1.25,.63,.5,.64);part(sphere,reached.has(j)?gold:metal,x,.75,-1.25,.39,.48,.39);label(String(j+1),x,1.22,-1.25,.61);}
      masts.forEach((list,i)=>{const x=px(i,masts.length),active=v.includes(i);part(drum,ink,x,.13,1.3,.76,.27,.76,String(i));part(cone,active?gold:white,x,.67,1.3,.43,.94,.43,String(i));label(String.fromCharCode(65+i),x,1.39,1.3,.58,String(i));
        if(active)for(const j of list)pipe([[x,1.12,1.3],[px(j,flags[stage]),.8,-1.25]],gold,.035);
      });break;
    }
  }
  return {root,dispose(){geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());}};
}
