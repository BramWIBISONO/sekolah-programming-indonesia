import { useEffect, useMemo, useRef, useState } from 'react';
import { ActivityScene } from './ActivityScene';
import { describe, initialActivity, road, stepActivity, type GameId } from './activityEngine';

const consoleThemes:Record<GameId,string>={
  'neon-drift':'bg-[#142434] text-white','pixel-dungeon':'bg-[#292535] text-white',
  'circuit-city':'bg-[#EEF4FF] text-[#041A5A]','escape-the-lab':'bg-[#172236] text-white',
  'monster-lab':'bg-[#eff7f4] text-[#143842]',aquaquest:'bg-[#edf7fa] text-[#123f54]',
  'factory-frenzy':'bg-[#293643] text-white','pixel-architect':'bg-[#edf3f9] text-[#041A5A]',
  'rhythm-coder':'bg-[#29253c] text-white','battle-bots':'bg-[#20323d] text-white'
};

export function ActivityPlayer({id,stage,username,next}:{id:GameId;stage:number;username:string;next:()=>void}){
  const [history,setHistory]=useState<string[]>([]);
  const [notice,setNotice]=useState('');
  const [record,setRecord]=useState<number|null>(null);
  const [retry,setRetry]=useState(0);
  const [scoredAlias,setScoredAlias]=useState('');
  const [saveStatus,setSaveStatus]=useState('');
  const audio=useRef<AudioContext|null>(null);
  const state=useMemo(()=>history.reduce((s,a)=>stepActivity(id,stage,s,a),initialActivity(id,stage)),[id,stage,history]);
  const game=describe(id,stage,state);
  const valid=/^[a-z0-9_]{3,20}$/i.test(username);
  const completed=state.won&&scoredAlias===username;
  useEffect(()=>()=>{void audio.current?.close().catch(()=>{});},[]);
  useEffect(()=>{
    const controller=new AbortController();
    setRecord(null);setSaveStatus('');
    if(!valid)return;
    const query=new URLSearchParams({game:id,username,mode:'activity'});
    async function sync(){
      try{
        const url='/api/codeverse/scores';
        const res=completed?await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},keepalive:true,body:JSON.stringify({username,game:id,mode:'activity',level:stage+1,program:history})}):await fetch(url+'?'+query,{signal:controller.signal});
        if(!res.ok)throw Error();
        const data=await res.json();
        if(controller.signal.aborted)return;
        const rows:{level:number;points:number}[]=completed?data.best:data;
        setRecord(rows.find(it=>it.level===stage+1)?.points??null);
        if(completed)setSaveStatus('Skor tersimpan.');
      }catch{if(!controller.signal.aborted)setSaveStatus('Database belum terhubung.');}
    }
    void sync();return ()=>controller.abort();
  },[valid,username,id,stage,completed,retry,completed?history:null]);

  function play(action:string){
    if(state.won||!game.controls.some(c=>c.id===action))return;
    if(history.length>=96){setNotice('Batas 96 langkah. Urungkan beberapa langkah atau mulai ulang.');return;}
    if(id==='rhythm-coder'){
      try{
        const ctx=audio.current??=new AudioContext();void ctx.resume().catch(()=>{});
        const tone=ctx.createOscillator(),gain=ctx.createGain();tone.frequency.value=[262,294,330,392][Number(action)];
        tone.connect(gain);gain.connect(ctx.destination);gain.gain.setValueAtTime(.075,ctx.currentTime);gain.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.23);
        tone.start();tone.stop(ctx.currentTime+.24);tone.onended=()=>{tone.disconnect();gain.disconnect();};
      }catch{/* The pad remains playable without audio. */}
    }
    const result=stepActivity(id,stage,state,action);
    setNotice(result.message);
    if(result.won)setScoredAlias(username);
    setHistory([...history,action]);
  }
  const distance=road(stage);
  const directions=distance.slice(1).map(([x,z],i)=>x>distance[i][0]?'timur':x<distance[i][0]?'barat':z>distance[i][1]?'selatan':'utara');
  return <section className={'p-3 sm:p-6 '+consoleThemes[id]}>
    <div className="mb-4"><h3 className="text-2xl font-black tracking-tight">{game.title}</h3><p className="mt-2 max-w-3xl text-sm leading-relaxed sm:text-base">{game.brief}</p></div>
    <ActivityScene id={id} stage={stage} state={state} onPick={play} label={game.title+'. '+game.readout}/>
    <div className="pt-4"><p aria-live="polite" className="mb-3 text-sm font-bold">{game.readout}</p>
      {id==='neon-drift'&&<details className="mb-3 text-sm"><summary className="cursor-pointer py-2">Peta lintasan dalam teks</summary><p>Hidung awal ke timur. Ruas jalan dari start: {directions.join(' → ')}.</p></details>}
      <div className="flex flex-wrap gap-2">{game.controls.map(control=><button key={control.id} type="button" disabled={state.won} onClick={()=>play(control.id)} className="min-h-11 rounded-xl border border-[#DCE7FB] bg-white px-4 py-2 text-sm font-bold text-[#041A5A] hover:bg-[#EAF1FF] focus-visible:outline-2 focus-visible:outline-[#1870FF] disabled:opacity-60">{control.label}</button>)}</div>
      <p role="status" className="mt-3 text-sm font-bold">{state.won?'Misi selesai · '+((stage+1)*500-history.length*5)+' poin':notice}</p>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-current/20 pt-2 text-sm">
        <button className="min-h-11 font-semibold underline disabled:opacity-50" disabled={!history.length||state.won} onClick={()=>{setHistory(history.slice(0,-1));setNotice('');}}>Urungkan</button>
        <button className="min-h-11 font-semibold underline" onClick={()=>{setHistory([]);setNotice('');}}>Mulai ulang</button>
        {state.won&&stage<2&&<button className="min-h-11 rounded-xl bg-[#FFC928] px-4 font-bold text-[#041A5A]" onClick={next}>Level berikutnya →</button>}
        {record!==null&&<span>Rekor level · {record} poin</span>}
        {saveStatus&&<span role="status">{saveStatus}</span>}
        {saveStatus.includes('belum')&&<button className="min-h-11 underline" onClick={()=>setRetry(n=>n+1)}>Coba lagi</button>}
        {!valid&&<span>Isi username 3–20 huruf, angka, atau garis bawah sebelum menang untuk menyimpan rekor.</span>}
      </div>
    </div>
  </section>;
}
