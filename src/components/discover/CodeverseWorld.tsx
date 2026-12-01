import { useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw, Play } from 'lucide-react';
import { MissionArena } from './MissionArena';
import { ActivityPlayer } from './ActivityPlayer';
import { actions, fieldNotes, initialFrame, maxProgram, missionFor, parsePython, simulateWorld, stageNames, targetSequence, toPython, type Action, type Frame, type World } from './codeverseWorlds';

export default function CodeverseWorld({ world }: { world: World }) {
  const [stage,setStage]=useState(0);
  const [coding,setCoding]=useState(false);
  const [username,setUsername]=useState(()=>{try{return localStorage.getItem('spi-game-alias')??'';}catch{return '';}});
  const [aliasDraft,setAliasDraft]=useState(username);
  const panel=useRef<HTMLDivElement>(null);
  const [expanded,setExpanded]=useState(false);
  const [full,setFull]=useState(false);
  useEffect(()=>{
    const changed=()=>setFull(document.fullscreenElement===panel.current);
    const escape=(event:KeyboardEvent)=>{if(event.key==='Escape')setExpanded(false);};
    document.addEventListener('fullscreenchange',changed);document.addEventListener('keydown',escape);
    return ()=>{document.removeEventListener('fullscreenchange',changed);document.removeEventListener('keydown',escape);};
  },[]);
  const mission=useMemo(()=>missionFor(world,stage),[world,stage]);
  return <div ref={panel} className={`rounded-2xl bg-slate-50 text-[#041A5A] overflow-y-auto fullscreen:h-dvh fullscreen:w-screen fullscreen:rounded-none ${expanded?'fixed inset-0 z-[9999]':''}`}>
    <header className="flex flex-wrap items-end gap-4 border-b border-slate-200 p-4">
      <label className="grid gap-1 text-sm font-bold">Username pemain
        <input value={aliasDraft} placeholder="Nama panggilan" maxLength={20} autoComplete="off"
          onChange={e=>setAliasDraft(e.target.value)} onBlur={()=>{
            const alias=aliasDraft.trim();
            setUsername(alias);
            setAliasDraft(alias);
            try{localStorage.setItem('spi-game-alias',alias);}catch{/* Storage is optional for guest play. */}
          }}
          className="min-h-11 rounded-lg border px-3"/></label>
      <label className="grid gap-1 text-sm font-bold">Level
        <select className="min-h-11 rounded-lg border px-3" value={stage} onChange={e=>setStage(Number(e.target.value))}>
          {stageNames.map((name,i)=><option key={name} value={i}>{i+1}. {name}</option>)}</select></label>
      <button type="button" className="min-h-11 rounded-lg border px-4 font-bold" onClick={async()=>{
        if(full){await document.exitFullscreen();return;} if(expanded){setExpanded(false);return;}
        try{await panel.current!.requestFullscreen();}catch{setExpanded(true);}
      }}>{full||expanded?'Keluar layar penuh':'Layar penuh'}</button>
    </header>
    <div key={world.id+stage}>{coding
      ? <Mission world={mission} stage={stage} username={username.trim()} next={()=>setStage(stage+1)}/>
      : <ActivityPlayer id={world.id} stage={stage} username={username.trim()} next={()=>setStage(stage+1)}/>}</div>
    <button type="button" className="m-3 min-h-11 rounded-lg border px-4 text-sm font-bold" onClick={()=>setCoding(!coding)}>
      {coding?'Kembali ke permainan utama':'Buka latihan blok dan Python'}
    </button>
  </div>;
}

function Mission({world,stage,username,next}:{world:World;stage:number;username:string;next:()=>void}){
  const [program, setProgram] = useState<Action[]>([]);
  const [source, setSource] = useState('');
  const [mode, setMode] = useState<'blocks' | 'python'>('blocks');
  const [frames, setFrames] = useState<Frame[]>([]);
  const [step, setStep] = useState(0);
  const [error, setError] = useState('');
  const [winningProgram,setWinningProgram]=useState<Action[]>([]);
  const [attemptAlias,setAttemptAlias]=useState('');
  const [saveMessage,setSaveMessage]=useState('');
  const [retry,setRetry]=useState(0);
  const [best,setBest]=useState<number|null>(null);
  const valid=/^[a-z0-9_]{3,20}$/i.test(username);
  const frame = frames[step] ?? initialFrame();
  const running = step + 1 < frames.length;
  const won = frame.status==='win' && attemptAlias===username;
  useEffect(()=>{
    setBest(null);setSaveMessage('');
    if(!valid)return;
    const controller=new AbortController();
    async function loadScore(){
      try{
        const path='/api/codeverse/scores';
        const response=won?await fetch(path,{method:'POST',headers:{'Content-Type':'application/json'},keepalive:true,
          body:JSON.stringify({username,game:world.id,level:stage+1,program:winningProgram})}):
          await fetch(path+'?'+new URLSearchParams({username,game:world.id}),{signal:controller.signal});
        if(!response.ok)throw Error();
        const data=await response.json();
        const scores:{level:number;points:number}[]=won?data.best:data;
        if(controller.signal.aborted)return;
        setBest(scores.find(row=>row.level===stage+1)?.points??null);
        if(won)setSaveMessage(`Skor ${data.points} tersimpan untuk ${username}.`);
      }catch{if(!controller.signal.aborted)setSaveMessage(won?'Skor belum tersimpan.':'Database skor belum dapat dihubungi.');}
    }
    void loadScore();
    return ()=>controller.abort();
  },[valid,username,stage,world.id,won,winningProgram,retry]);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setStep(step + 1), 210);
    return () => window.clearTimeout(timer);
  }, [running, step]);

  function reset() {
    setFrames([]);
    setStep(0);
    setError('');
  }

  function run() {
    reset();
    try {
      const submitted=mode === 'blocks' ? program : parsePython(source);
      setAttemptAlias(username);
      setWinningProgram(submitted);
      setFrames(simulateWorld(world, submitted));
    } catch (problem) {
      setError(problem instanceof Error ? problem.message : 'Kode tidak dapat dibaca.');
    }
  }

  function switchMode() {
    if (mode === 'blocks') {
      setSource(toPython(program));
      setMode('python');
    } else {
      try {
        setProgram(source.trim() ? parsePython(source) : []);
        setMode('blocks');
      } catch (problem) {
        setError(problem instanceof Error ? problem.message : 'Perbaiki kode sebelum berpindah ke blok.');
        return;
      }
    }
    reset();
  }

  const control = 'min-h-11 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-[#041A5A] hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-blue-700 disabled:opacity-50';
  return (
    <div className="grid min-w-0 gap-6 rounded-2xl bg-slate-50 p-3 text-[#041A5A] sm:p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="min-w-0">
        <p className="mb-2 text-sm font-bold">{world.skill}</p>
        <p className="mb-4 text-sm">{fieldNotes[world.id]}</p>
        <p className="mb-2 text-sm font-semibold">Target tercapai {frame.collected.length} / {world.map.join('').split('*').length - 1}</p>
        {world.ordered && <p className="mb-2 text-sm">Aktifkan target sesuai nomor. {targetSequence(world).map((key,i)=>`${i+1}: (${key.split(',').map(n=>Number(n)+1).join(',')})`).join(' · ')}</p>}
        <MissionArena world={world} frame={frame} />
        <details className="mt-3 text-sm">
          <summary className="cursor-pointer py-2 font-semibold">Peta dalam teks</summary>
          <pre className="mt-2 font-mono">{world.map.join('\n')}</pre>
          <p className="mt-2">S awal · G portal · * target · # tembok · ~ celah · s sakelar · d gerbang</p>
        </details>
        <p role="status" className="mt-3 min-h-12 font-semibold">{running ? 'Robot menjalankan program…' : frame.message}</p>
        <p className="text-sm">{valid ? (best===null?'':`Rekor level: ${best} poin`) : 'Untuk menyimpan skor, isi username dengan 3–20 huruf, angka, atau garis bawah.'}</p>
        <p role="status" className="text-sm">{saveMessage}</p>
        {saveMessage.includes('belum') && <button className={control} onClick={()=>setRetry(n=>n+1)}>Coba lagi</button>}
        {frame.status==='win' && stage+1<stageNames.length && <button className={control} onClick={next}>Level berikutnya →</button>}
      </div>
      <div className="min-w-0">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-bold">Program · {mode === 'blocks' ? 'Blok' : 'Python'}</h3>
          <button type="button" className={control} disabled={running} onClick={switchMode}>Beralih ke {mode === 'blocks' ? 'Python' : 'blok'}</button>
        </div>
        {mode === 'blocks' ? (
          <>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(actions) as Action[]).map(action => (
                <button key={action} type="button" className={control} disabled={running || program.length >= maxProgram}
                  onClick={() => { reset(); setProgram(previous => [...previous, action]); }}>
                  {action === 'aksi' ? world.action : actions[action]}
                </button>
              ))}
            </div>
            <ol aria-label="Urutan blok" className="my-3 flex min-h-24 flex-wrap content-start gap-2 rounded-xl bg-blue-100 p-3">
              {program.map((action, index) => <li key={index} className="rounded-md bg-[#041A5A] px-2 py-1 text-xs font-semibold text-white">{index + 1}. {actions[action]}</li>)}
            </ol>
          </>
        ) : (
          <>
            <label className="sr-only" htmlFor="codeverse-program">Program Python</label>
            <textarea id="codeverse-program" spellCheck={false} autoCapitalize="off" maxLength={2400} disabled={running} value={source} rows={8}
              className="w-full rounded-xl bg-slate-900 p-3 font-mono text-sm leading-relaxed text-white"
              onChange={event => { setSource(event.target.value); reset(); }} />
            <p className="my-2 text-sm">Aksi: <code>move()</code>, <code>turn_left()</code>, <code>turn_right()</code>, <code>jump()</code>, <code>interact()</code>. Gunakan contoh dari blok untuk loop dan kondisi.</p>
          </>
        )}
        {error && <p role="alert" className="mb-3 text-sm font-semibold text-rose-800">{error}</p>}
        <div className="flex flex-wrap gap-2">
          <button type="button" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#FFC928] px-4 font-bold disabled:opacity-50" disabled={running || (mode === 'blocks' ? !program.length : !source.trim())} onClick={run}><Play size={15} aria-hidden="true" /> Jalankan</button>
          {mode === 'blocks' && <button type="button" className={control} disabled={running || !program.length} onClick={() => { reset(); setProgram(previous => previous.slice(0, -1)); }}>Hapus terakhir</button>}
          <button type="button" className={control + ' inline-flex items-center gap-1'} onClick={reset}><RotateCcw size={14} aria-hidden="true" /> Reset posisi</button>
          <button type="button" className={control} onClick={() => { reset(); setProgram([]); setSource(''); }}>Kosongkan program</button>
        </div>
      </div>
    </div>
  );
}

