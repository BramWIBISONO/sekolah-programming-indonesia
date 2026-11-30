import { useEffect, useState } from 'react';
import { RotateCcw, Play } from 'lucide-react';
import { CodeverseWorldBoard } from './CodeverseWorldBoard';
import { actions, initialFrame, maxProgram, parsePython, simulateWorld, toPython, type Action, type Frame, type World } from './codeverseWorlds';

export default function CodeverseWorld({ world }: { world: World }) {
  const [program, setProgram] = useState<Action[]>([]);
  const [source, setSource] = useState('');
  const [mode, setMode] = useState<'blocks' | 'python'>('blocks');
  const [frames, setFrames] = useState<Frame[]>([]);
  const [step, setStep] = useState(0);
  const [error, setError] = useState('');
  const frame = frames[step] ?? initialFrame();
  const running = step + 1 < frames.length;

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
      setFrames(simulateWorld(world, mode === 'blocks' ? program : parsePython(source)));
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
        <p className="mb-4 text-sm">{world.goal}</p>
        <p className="mb-2 text-sm font-semibold">Target tercapai {frame.collected.length} / {world.map.join('').split('*').length - 1}</p>
        <CodeverseWorldBoard world={world} frame={frame} />
        <details className="mt-3 text-sm">
          <summary className="cursor-pointer py-2 font-semibold">Peta dalam teks</summary>
          <pre className="mt-2 font-mono">{world.map.join('\n')}</pre>
          <p className="mt-2">S awal · G portal · * target · # tembok · ~ celah · s sakelar · d gerbang</p>
        </details>
        <p role="status" className="mt-3 min-h-12 font-semibold">{running ? 'Robot menjalankan program…' : frame.message}</p>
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

