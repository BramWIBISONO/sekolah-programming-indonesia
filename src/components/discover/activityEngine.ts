import type { World } from './codeverseWorlds';

export type GameId = World['id'];
export type ConsoleState = { values:number[]; cursor:number; won:boolean; message:string };
type Control = {id:string;label:string};
export interface Activity {
  title:string; brief:string; readout:string; controls:Control[];
}
const control=(id:string,label:string)=>({id,label});
export const tracks = [
  ['lurus','kanan','lurus','kiri'],
  ['kanan','kiri','lurus','kiri','kanan','lurus'],
  ['lurus','kiri','kanan','kanan','lurus','kiri','kanan','kiri']
];
export function road(stage:number) {
  let x=0,z=0,dir=0;
  const coords=[[x,z]];
  for(const bend of tracks[stage]){
    dir=(dir+(bend==='kanan'?1:bend==='kiri'?3:0))%4;
    x+=[1,0,-1,0][dir];z+=[0,1,0,-1][dir];coords.push([x,z]);
  }
  return coords;
}
export const connections = [
  ['+','R1','R2','A','K','−'],
  ['+','S1','S2','R1','R2','A','K','−'],
  ['+','S1','S2','R1','R2','A1','K1','A2','K2','−']
];
export function pinPairs(stage:number){return connections[stage].length/2;}
export const chambers = [
  ['pintu','rune','lorong','gerbang'],
  ['pintu','lorong','rune','gerbang'],
  ['pintu','gerbang','lorong','rune'],
];
export const chamberNames:Record<string,string>={pintu:'Serambi',rune:'Ruang rune',lorong:'Perpustakaan',gerbang:'Gerbang'};
export const lampsSeed = [[1,3],[0,2,4],[0,1,3,5]];
export function switchMask(i:number,size:number){return ((1<<i)|(i>0?1<<(i-1):0)|(1<<(i+1)))&((1<<size)-1);}
export const samples=[[1,2,3,1],[3,2,1,2,3],[2,3,1,3,2,1]];
export function specimenMatches(stage:number,i:number){const horns=samples[stage][i];return stage===0?horns===2:stage===1?horns===3&&i%2===0:horns===1||i%2===1;}
export const tanks=[[3,5,4],[4,7,2],[5,8,1]];
export const parcels=[[1,4,2,5],[2,5,3,6,1],[4,6,3,7,2,5]];
export function depot(stage:number,i:number){const mass=parcels[stage][i];return stage>0 && i%3===1?'rapuh':mass>=(stage===2?5:4)?'berat':'biasa';}
export const skylines=[[1,3,2],[3,1,4,2],[2,4,1,3,2]];
export const tunes=[[0,2,1,0],[0,1,3,2,1],[2,0,3,1,2,3]];
export const notes=['Do','Re','Mi','Sol'];
export const coverage=[[[0,1],[1],[2,3],[0,2]],[[0,2],[1,3],[2,4],[0,1,4],[2,3]],[[1,4],[0,2],[2,3,5],[0,1,4],[1,3],[0,5]]];
export const flags=[4,5,6];
export function initialActivity(id:GameId,stage:number):ConsoleState {
  let values:number[]=[];
  if(id==='escape-the-lab')values=[lampsSeed[stage].reduce((mask,i)=>mask^switchMask(i,4+stage),0)];
  if(id==='aquaquest')values=[0,0];
  if(id==='pixel-architect')values=skylines[stage].map(()=>0);
  if(id==='pixel-dungeon')values=[0,0];
  return {values,cursor:0,won:false,message:''};
}
export function describe(id:GameId,stage:number,s:ConsoleState):Activity {
  const c=s.cursor,v=s.values;
  function activity(title:string,brief:string,readout:string,controls:Control[]){return {title,brief,readout,controls};}
  switch(id){
    case 'neon-drift':return activity('Lintasan slalom','Mobil mulai menghadap ke timur, searah hidung kuning. Pilih gerak untuk mencapai ruas aspal berikutnya.','Ruas '+c+' / '+tracks[stage].length,['kiri','lurus','kanan'].map((n,i)=>control(n,['Belok kiri','Gas lurus','Belok kanan'][i])));
    case 'circuit-city':{
      const pins=connections[stage];
      return activity('Meja rangkai LED','Sentuh dua pin untuk memasang kabel. Ikuti skema seri dari kutub + ke − lewat '+['resistor (R1–R2) dan LED (A–K).','sakelar tertutup (S1–S2), resistor (R1–R2), lalu LED (A–K).','sakelar, resistor, LED 1, lalu LED 2. Masuk dari S1, R1, dan kaki A tiap LED.'][stage],'Kabel '+Math.floor(v.length/2)+' / '+pinPairs(stage)+(v.length%2?' · Pin awal '+pins[v.at(-1)!]:''),pins.map((p,i)=>control(String(i),p)));
    }
    case 'pixel-dungeon':{
      const room=v[0],names=chambers[stage];
      const rooms=([ [1,2],[0,3],[0,3],[1,2] ])[room];
      return activity('Ruang bawah tanah','Jelajahi empat ruangan yang terhubung oleh pintu. Temukan rune dan bawa ke gerbang.','Lokasi: '+chamberNames[names[room]]+' · Rune '+(v[1]?'dibawa':'belum ditemukan'),rooms.map(n=>control(String(n),'Masuk '+chamberNames[names[n]])));
    }
    case 'escape-the-lab':return activity('Panel pengunci','Matikan semua lampu. Satu sakelar membalik lampunya sendiri serta lampu tepat di kiri dan kanannya.','Lampu menyala: '+Array.from({length:4+stage},(_,i)=>v[0]&(1<<i)?String(i+1):'').filter(Boolean).join(', '),Array.from({length:4+stage},(_,i)=>control(String(i),'Sakelar '+(i+1))));
    case 'monster-lab':return activity('Meja spesimen',['Simpan hanya organisme bertanduk dua.','Simpan organisme bertanduk tiga yang memiliki bintik.','Simpan organisme bertanduk satu atau yang tidak memiliki bintik.'][stage],c<samples[stage].length?'Sampel '+(c+1)+' / '+samples[stage].length+' · '+samples[stage][c]+' tanduk · '+(c%2===0?'berbintik':'polos'):'Semua sampel diperiksa',[control('ambil','Simpan sampel'),control('lepas','Lepaskan')]);
    case 'aquaquest':return activity('Dermaga ukur air','Sisakan tepat '+tanks[stage][2]+' liter di salah satu tangki. Saat dituang, air mengalir sampai sumber kosong atau tujuan penuh.','A: '+v[0]+' / '+tanks[stage][0]+' L · B: '+v[1]+' / '+tanks[stage][1]+' L',['isiA','isiB','AB','BA','buangA','buangB'].map((a,i)=>control(a,['Isi A','Isi B','Tuang A → B','Tuang B → A','Kosongkan A','Kosongkan B'][i])));
    case 'factory-frenzy':return activity('Wesel konveyor',(stage?'Peti bergambar kaca selalu ke jalur Rapuh. ':'')+'Peti lain seberat '+(stage===2?5:4)+' kg ke atas masuk jalur Berat, sisanya ke Biasa.',c<parcels[stage].length?'Peti '+(c+1)+' · '+parcels[stage][c]+' kg'+(stage&&c%3===1?' · simbol kaca':''):'Semua paket terkirim',['biasa','berat',...(stage?['rapuh']:[])].map(n=>control(n,'Jalur '+n)));
    case 'pixel-architect':return activity('Studio maket','Bangun setiap menara sesuai tinggi pada gambar kerja, dari kiri ke kanan. Sentuh fondasi atau tombol untuk menambah satu lantai.','Gambar kerja: '+skylines[stage].join(' · ')+' lantai. Terbangun: '+v.join(' · '),v.map((_,i)=>control(String(i),'Bangun '+String.fromCharCode(65+i))));
    case 'rhythm-coder':return activity('Studio sekuens nada',['Mainkan partitur dari kiri ke kanan.','Mainkan partitur dari kanan ke kiri.','Geser tiap nada satu tingkat: Do → Re → Mi → Sol → Do.'][stage],'Partitur: '+tunes[stage].map(n=>notes[n]).join(' · ')+' | '+c+' / '+tunes[stage].length,notes.map((n,i)=>control(String(i),n)));
    case 'battle-bots':return activity('Jaringan robot relay','Aktifkan dua antena untuk menjangkau semua pos. Tiap tombol menunjukkan pos yang tercakup. Sentuh lagi untuk menarik antena.','Pos aktif: '+new Set(v.flatMap(i=>coverage[stage][i])).size+' / '+flags[stage],coverage[stage].map((list,i)=>control(String(i),'Antena '+String.fromCharCode(65+i)+' → '+list.map(n=>n+1).join(', '))));
  }
}
export function stepActivity(id:GameId,stage:number,s:ConsoleState,action:string):ConsoleState{
  if(s.won||!describe(id,stage,s).controls.some(c=>c.id===action))throw Error('Perintah tidak tersedia.');
  const v=[...s.values], n=Number(action);
  let c=s.cursor,won=false,message='';
  switch(id){
    case 'neon-drift':
      if(action!==tracks[stage][c])message='Ban menyentuh tepi. Baca tikungan dari arah mobil.';
      else won=++c===tracks[stage].length;
      break;
    case 'circuit-city':{
      if(v.includes(n)){message='Pin ini sudah dipakai. Pilih pin lain atau urungkan satu langkah.';break;}
      if(v.length%2===1 && (v.at(-1)!^1)!==n){message='Kedua pin belum menyambung sesuai skema. Pilih kaki komponen berikutnya.';break;}
      v.push(n);won=v.length===connections[stage].length;break;
    }
    case 'pixel-dungeon':
      v[0]=n;if(chambers[stage][n]==='rune')v[1]=1;
      if(chambers[stage][n]==='gerbang'){won=!!v[1];if(!won)message='Gerbang masih terkunci. Temukan rune dahulu.';}break;
    case 'escape-the-lab':v[0]^=switchMask(n,4+stage);won=v[0]===0;break;
    case 'monster-lab':
      if((action==='ambil')!==specimenMatches(stage,c))message='Periksa lagi tanduk dan permukaan spesimen ini.';
      else won=++c===samples[stage].length;break;
    case 'aquaquest':{
      const [a,b,target]=tanks[stage];
      if(action==='isiA')v[0]=a;
      if(action==='isiB')v[1]=b;
      if(action==='buangA')v[0]=0;
      if(action==='buangB')v[1]=0;
      if(action==='AB'||action==='BA'){const from=action==='AB'?0:1,to=1-from;const amount=Math.min(v[from],tanks[stage][to]-v[to]);v[from]-=amount;v[to]+=amount;}
      won=v.includes(target);break;
    }
    case 'factory-frenzy':
      if(action!==depot(stage,c))message='Wesel masih tertutup. Cocokkan tanda dan berat peti dengan jalurnya.';
      else won=++c===parcels[stage].length;break;
    case 'pixel-architect':
      if(v[n]>=skylines[stage][n])message='Menara ini sudah setinggi gambar kerja.';
      else v[n]++;
      won=v.every((height,i)=>height===skylines[stage][i]);break;
    case 'rhythm-coder':{
      const tune=tunes[stage],expected=stage===2?(tune[c]+1)%4:stage===1?tune[tune.length-1-c]:tune[c];
      if(n!==expected)message='Nada di posisi ini belum cocok. Periksa arah dan aturan partitur.';
      else won=++c===tune.length;break;
    }
    case 'battle-bots':
      if(v.includes(n))v.splice(v.indexOf(n),1);
      else if(v.length<2)v.push(n);
      else message='Dua antena sudah terpasang. Tarik satu sebelum memilih yang lain.';
      won=new Set(v.flatMap(i=>coverage[stage][i])).size===flags[stage];break;
  }
  return {values:v,cursor:c,won,message};
}
