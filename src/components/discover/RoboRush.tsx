import { useEffect, useState } from 'react';
import { RoboRushBoard } from './RoboRushBoard';

import { commands, levelLessons, levels, maxBlocks, pythonExample, simulate, start, type Command, type Frame } from './roboRushEngine';

export default function RoboRush() {
  const [placement, setPlacement] = useState(false);
  const [level, setLevel] = useState(0);
  const [program, setProgram] = useState<Command[]>([]);
  const [frames, setFrames] = useState<Frame[]>([]);
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hint, setHint] = useState(false);
  const [name, map] = levels[level];
  const frame = frames[step] ?? start();
  const running = step + 1 < frames.length;
  useEffect(() => {
    if (!running || paused) return;
    const timer = window.setTimeout(() => setStep(step + 1), 420);
    return () => window.clearTimeout(timer);
  }, [running, paused, step]);
  function reset() {
    setPaused(false);
    setFrames([]);
    setStep(0);
  }

  function chooseLevel(nextLevel: number, isPlacement = false) {
    setLevel(nextLevel);
    setPlacement(isPlacement);
    setProgram([]);
    setHint(false);
    reset();
  }
  const button = 'min-h-11 rounded-xl px-4 py-2 font-semibold bg-white text-[#041A5A] disabled:opacity-50';
  return <section id="roborush" className="scroll-mt-24 bg-[#041A5A] py-12 text-white">
    <div className="mx-auto max-w-5xl px-4">
      <p className="font-bold text-[#89BEFF]">SPI Codeverse · Play. Think. Code. Create.</p>
      <h2 className="my-3 text-3xl sm:text-4xl font-black">RoboRush</h2>
      <p>Program robot penambang untuk mengambil kristal dan mencapai portal. Puzzle logika · Pemula · Usia 7–12</p>
      <label className="my-5 block">Pilih misi <select className={button} value={level} onChange={event => chooseLevel(Number(event.target.value))}>
        {levels.map(([title], i) => <option key={title} value={i}>{i + 1}. {title}</option>)}
      </select></label>
      <div className="my-4">
        <button type="button" className={button} onClick={() => chooseLevel(5, true)}>Coba tantangan penempatan</button>
        {placement && <p className="mt-3 text-blue-100">Capai portal Jalur ekspres. Jika sudah memahami pengulangan, coba selesaikan dengan blok Ulangi 2×.</p>}
      </div>
      <RoboRushBoard name={name} map={map} frame={frame} />
      <p className="my-4">Maju satu petak atau lompat dua petak. Pilih blok untuk menyusun program.</p>
      <div className="flex flex-wrap gap-2">{(Object.keys(commands) as Command[]).filter(c => c !== 'ulang' || level >= 5).map(c => <button className={button} disabled={running || program.length >= maxBlocks} key={c} onClick={() => {reset(); setProgram([...program,c]);}}>{commands[c]}</button>)}</div>
      <ol aria-label="Urutan program" className="my-4 flex min-h-14 flex-wrap gap-2 rounded-xl bg-black/25 p-3">{program.map((c,i) => <li className={frame.blockIndex === i ? 'text-yellow-300' : ''} key={i}>{i+1}. {commands[c]}</li>)}</ol>
      <div className="flex flex-wrap gap-2">
        <button className={button+' !bg-yellow-300'} disabled={running || !program.length} onClick={() => {setStep(0); setFrames(simulate(map,program));}}>{frame.feedback ? 'Coba lagi' : 'Jalankan'}</button>
        {running && <button className={button} onClick={() => setPaused(!paused)}>{paused ? 'Lanjutkan' : 'Jeda'}</button>}
        <button className={button} disabled={running || !program.length} onClick={() => {reset(); setProgram(program.slice(0,-1));}}>Hapus terakhir</button>
        <button className={button} onClick={() => {reset(); setProgram([]);}}>Mulai ulang</button>
        <button className={button} aria-expanded={hint} onClick={() => setHint(!hint)}>Petunjuk</button>
      </div>
      {hint && <p className="mt-3">{map.includes('*') ? 'Berhenti di petak berlian lalu gunakan Ambil.' : map.includes('~') ? 'Gunakan Lompat sebelum celah.' : 'Hitung jarak dari robot ke bendera.'}</p>}
      {frame.won && level + 1 < levels.length && <button className={button + ' mt-4'} onClick={() => chooseLevel(level + 1)}>Misi berikutnya →</button>}
      <div role="status" className="mt-3 space-y-2">
        <p className="font-bold text-yellow-200">{frame.feedback}</p>
        {frame.won && <p className="text-blue-100">{levelLessons[level]}</p>}
        {placement && frame.feedback && <p className="text-blue-100">
          {frame.won && program.includes('ulang') ? 'Coba lanjut ke misi 7 untuk memakai pengulangan di jalur bercelah.'
            : frame.won ? 'Urutanmu berhasil. Coba lagi dengan blok ulang, atau mulai dari misi 7.'
              : 'Coba lagi, atau berlatih urutan dan lompatan di misi 1–5.'}
        </p>}
      </div>
      {program.length > 0 && (
        <details className="mt-5 rounded-xl bg-black/25 px-4">
          <summary className="min-h-11 cursor-pointer py-3 font-semibold">Lihat padanan Python</summary>
          <p className="text-sm text-blue-100">Contoh ini menunjukkan bagaimana blokmu ditulis dalam Python.</p>
          <pre className="overflow-x-auto py-4 text-sm text-yellow-200"><code>{pythonExample(program)}</code></pre>
        </details>
      )}
    </div>
  </section>;
}


