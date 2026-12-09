import React, { useState } from 'react';
import { 
  Puzzle, 
  RotateCcw, 
  CheckCircle2, 
  XCircle, 
  Play, 
  ArrowRight, 
  Sparkles, 
  Compass, 
  BrainCircuit, 
  Lightbulb, 
  Bug, 
  Layers, 
  TrendingUp,
  Award
} from 'lucide-react';
import { m as motion, AnimatePresence } from 'motion/react';
import { BebrasChallenges } from './BebrasChallenges';

type GameType = 'algorithm' | 'pattern' | 'decomposition' | 'debugging' | 'maze' | 'bebras';

export const ComputationalThinkingMiniGames: React.FC = () => {
  return <section className="mt-12 rounded-3xl border border-[#E3EAF8] bg-white p-4 text-[#041A5A] shadow-sm sm:p-8 dark:border-slate-700 dark:bg-slate-900 dark:text-white">
    <h3 className="text-3xl font-extrabold">Tantangan Sungai · Latihan ala Bebras</h3>
    <p className="my-4 max-w-2xl leading-relaxed">Enam soal orisinal SPI. Baca cerita, amati petunjuk di gambar atau tabel, lalu pilih jawaban yang bisa kamu jelaskan.</p>
    <BebrasChallenges workbook/>
    <details className="mt-6 border-t border-[#E3EAF8] pt-2"><summary className="min-h-11 cursor-pointer py-3 text-sm font-bold">Latihan dasar dan kuis tambahan</summary><BasicPractice/></details>
  </section>;
};

const BasicPractice: React.FC = () => {
  const [activeGame, setActiveGame] = useState<GameType>('algorithm');
  
  // Game 1: Algorithm (Sequence robot instructions)
  const correctAlgorithm = ['Buka Kotak', 'Hubungkan Kabel', 'Pasang Sensor', 'Nyalakan Robot'];
  const [algoOrder, setAlgoOrder] = useState<string[]>(['Pasang Sensor', 'Buka Kotak', 'Nyalakan Robot', 'Hubungkan Kabel']);
  const [algoResult, setAlgoResult] = useState<boolean | null>(null);

  const moveAlgo = (fromIdx: number, toIdx: number) => {
    const copy = [...algoOrder];
    const [moved] = copy.splice(fromIdx, 1);
    copy.splice(toIdx, 0, moved);
    setAlgoOrder(copy);
    setAlgoResult(null);
  };

  const checkAlgo = () => {
    const isCorrect = JSON.stringify(algoOrder) === JSON.stringify(correctAlgorithm);
    setAlgoResult(isCorrect);
  };

  // Game 2: Pattern Recognition (Find next item in pattern)
  // Pattern: 🔵 🔺 🟩 🔵 🔺 [?]
  const [patternChoice, setPatternChoice] = useState<string | null>(null);
  const [patternResult, setPatternResult] = useState<boolean | null>(null);

  const checkPattern = (choice: string) => {
    setPatternChoice(choice);
    setPatternResult(choice === '🟩');
  };

  // Game 3: Decomposition (Break down a complex problem: 'Membuat Game Robot Luar Angkasa')
  const decompositionItems = [
    { text: 'Merancang karakter robot utama', isSubtask: true },
    { text: 'Menghitung rute navigasi rintangan asteroid', isSubtask: true },
    { text: 'Membeli baju astronot asli di toko online', isSubtask: false },
    { text: 'Membuat sistem skor saat robot mengambil kristal', isSubtask: true },
  ];
  const [selectedTasks, setSelectedTasks] = useState<number[]>([]);
  const [decompResult, setDecompResult] = useState<boolean | null>(null);

  const toggleTask = (idx: number) => {
    if (selectedTasks.includes(idx)) {
      setSelectedTasks(selectedTasks.filter(i => i !== idx));
    } else {
      setSelectedTasks([...selectedTasks, idx]);
    }
    setDecompResult(null);
  };

  const checkDecomp = () => {
    const correct = [0, 1, 3];
    const isOk = selectedTasks.length === 3 && selectedTasks.every(t => correct.includes(t));
    setDecompResult(isOk);
  };

  // Game 4: Debugging (Spot the error in the logic)
  const [bugSelection, setBugSelection] = useState<number | null>(null);
  const [bugResult, setBugResult] = useState<boolean | null>(null);
  const bugLines = [
    { line: 1, code: 'robot.kecepatan = 10;' },
    { line: 2, code: 'if (ada_rintangan == true) {' },
    { line: 3, code: '   robot.maju_terus(); // ⚠️ Seharusnya berhenti atau belok!', isBug: true },
    { line: 4, code: '} else { robot.maju(); }' },
  ];

  const checkBug = (idx: number) => {
    setBugSelection(idx);
    setBugResult(idx === 2); // line 3 index 2
  };

  // Game 5: Maze / Route Planning
  // 3x3 grid: Start at (0,0) -> Goal at (2,2). Obstacle at (1,1)
  const [mazeSteps, setMazeSteps] = useState<string[]>([]);
  const [mazePos, setMazePos] = useState<[number, number]>([0, 0]);
  const [mazeWon, setMazeWon] = useState<boolean | null>(null);

  const stepMaze = (dir: 'UP' | 'DOWN' | 'LEFT' | 'RIGHT') => {
    let [r, c] = mazePos;
    if (dir === 'UP') r = Math.max(0, r - 1);
    if (dir === 'DOWN') r = Math.min(2, r + 1);
    if (dir === 'LEFT') c = Math.max(0, c - 1);
    if (dir === 'RIGHT') c = Math.min(2, c + 1);

    // Check obstacle at (1,1)
    if (r === 1 && c === 1) {
      setMazeWon(false);
      return;
    }

    setMazePos([r, c]);
    const newSteps = [...mazeSteps, dir];
    setMazeSteps(newSteps);

    if (r === 2 && c === 2) {
      setMazeWon(true);
    }
  };

  const resetMaze = () => {
    setMazePos([0, 0]);
    setMazeSteps([]);
    setMazeWon(null);
  };

  return (
    <div className="mt-14 p-6 sm:p-10 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#1870FF]/10 text-[#1870FF] dark:bg-[#1870FF]/20 dark:text-[#89BEFF]">
          <Puzzle className="w-3.5 h-3.5" />
          SPI Codeverse
        </span>
        <h3 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#041A5A] dark:text-white">
          Asah Cara Berpikir Komputasional
        </h3>
        <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
          Uji logika, pola, pemecahan masalah, debugging, dan soal ala Bebras langsung di browsermu!
        </p>
      </div>

      {/* Game Selector Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {[
          { id: 'algorithm' as GameType, label: '1. Urutan Algoritma', icon: Sparkles },
          { id: 'pattern' as GameType, label: '2. Pola (Pattern)', icon: BrainCircuit },
          { id: 'decomposition' as GameType, label: '3. Pemecahan Masalah', icon: Layers },
          { id: 'debugging' as GameType, label: '4. Temukan Bug', icon: Bug },
          { id: 'maze' as GameType, label: '5. Maze Planning', icon: Compass },
          { id: 'bebras' as GameType, label: '6. Soal Bebras', icon: Award },
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeGame === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveGame(tab.id)}
              className={`flex items-center gap-2 min-h-11 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#1870FF] text-white shadow-md'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* GAME 6: BEBRAS-STYLE TASKS */}
      {activeGame === 'bebras' && <BebrasChallenges />}

      {/* GAME 1: ALGORITHM */}
      {activeGame === 'algorithm' && (
        <div className="max-w-xl mx-auto p-6 rounded-2xl bg-[#F8FAFC] dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
          <h4 className="font-extrabold text-base text-[#041A5A] dark:text-white mb-2">
            Misi: Susun Algoritma Menyalakan Robot
          </h4>
          <p className="text-xs text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
            Dalam pemrograman, urutan langkah (sequence) sangat menentukan keberhasilan sistem. Susun langkah di bawah ini dari awal hingga akhir dengan menekan tombol panah!
          </p>

          <div className="space-y-2 mb-6">
            {algoOrder.map((step, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#1870FF]/10 text-[#1870FF] font-bold text-xs flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {step}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    disabled={idx === 0}
                    onClick={() => moveAlgo(idx, idx - 1)}
                    className="p-1 text-xs font-bold rounded bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 disabled:opacity-30"
                  >
                    ▲
                  </button>
                  <button
                    disabled={idx === algoOrder.length - 1}
                    onClick={() => moveAlgo(idx, idx + 1)}
                    className="p-1 text-xs font-bold rounded bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 disabled:opacity-30"
                  >
                    ▼
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={checkAlgo}
              className="flex-1 h-10 px-4 rounded-xl bg-[#1870FF] hover:bg-[#1059D4] text-white font-bold text-xs sm:text-sm cursor-pointer transition-colors"
            >
              Uji Urutan Algoritma
            </button>
            <button
              onClick={() => {
                setAlgoOrder(['Pasang Sensor', 'Buka Kotak', 'Nyalakan Robot', 'Hubungkan Kabel']);
                setAlgoResult(null);
              }}
              className="h-10 px-3 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 text-xs flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          </div>

          {algoResult !== null && (
            <div className={`mt-4 p-4 rounded-xl text-xs sm:text-sm flex items-start gap-2.5 ${algoResult ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-rose-50 text-rose-800 border border-rose-200'}`}>
              {algoResult ? <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" /> : <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />}
              <div>
                <p className="font-bold">{algoResult ? 'Luar Biasa! Algoritma Tepat.' : 'Urutan Masih Kurang Tepat'}</p>
                <p className="mt-0.5 text-xs">
                  {algoResult
                    ? 'Konsep: Algoritma adalah urutan langkah logis untuk menyelesaikan masalah tertentu. Satu langkah keliru bisa membuat robot tidak berfungsi!'
                    : 'Pikirkan urutan logisnya: buka kotak terlebih dahulu, hubungkan kabel, pasang sensor, baru kemudian nyalakan daya.'}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* GAME 2: PATTERN RECOGNITION */}
      {activeGame === 'pattern' && (
        <div className="max-w-xl mx-auto p-6 rounded-2xl bg-[#F8FAFC] dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
          <h4 className="font-extrabold text-base text-[#041A5A] dark:text-white mb-2">
            Misi: Temukan Pola Berikutnya
          </h4>
          <p className="text-xs text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
            Pengenalan pola (pattern recognition) membantu kita memprediksi aturan dan menyederhanakan kode dengan perulangan (loop).
          </p>

          <div className="flex items-center justify-center gap-3 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 mb-6 text-2xl sm:text-3xl">
            <span>🔵</span>
            <span>🔺</span>
            <span>🟩</span>
            <span>🔵</span>
            <span>🔺</span>
            <span className="w-10 h-10 rounded-xl border-2 border-dashed border-[#1870FF] flex items-center justify-center text-sm font-bold text-[#1870FF]">
              {patternChoice || '?'}
            </span>
          </div>

          <p className="text-xs text-center font-bold text-slate-700 dark:text-slate-300 mb-3">
            Pilih elemen selanjutnya:
          </p>
          <div className="flex justify-center gap-4 mb-6">
            {['🔵', '🔺', '🟩', '⭐'].map(choice => (
              <button
                key={choice}
                onClick={() => checkPattern(choice)}
                className="w-14 h-14 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-sm text-2xl hover:scale-110 active:scale-95 transition-all cursor-pointer"
              >
                {choice}
              </button>
            ))}
          </div>

          {patternResult !== null && (
            <div className={`p-4 rounded-xl text-xs sm:text-sm flex items-start gap-2.5 ${patternResult ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-rose-50 text-rose-800 border border-rose-200'}`}>
              {patternResult ? <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" /> : <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />}
              <div>
                <p className="font-bold">{patternResult ? 'Benar Sekali!' : 'Coba Perhatikan Lagi'}</p>
                <p className="mt-0.5 text-xs">
                  {patternResult
                    ? 'Konsep: Pola berulang setiap 3 elemen (Lingkaran, Segitiga, Persegi). Mengidentifikasi pola adalah dasar dari logika loop dan kompresi data!'
                    : 'Pola yang terjadi adalah urutan 3 bentuk berulang. Setelah segitiga kedua, bentuk apa yang muncul?'}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* GAME 3: DECOMPOSITION */}
      {activeGame === 'decomposition' && (
        <div className="max-w-xl mx-auto p-6 rounded-2xl bg-[#F8FAFC] dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
          <h4 className="font-extrabold text-base text-[#041A5A] dark:text-white mb-2">
            Misi Dekomposisi: Pecah Tugas Besar Menjadi Bagian Kecil
          </h4>
          <p className="text-xs text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
            Sasaran: <strong>"Membuat Game Robot Luar Angkasa"</strong>. Pilih tugas-tugas sub-masalah yang benar-benar relevan untuk diselesaikan programmer:
          </p>

          <div className="space-y-2 mb-6">
            {decompositionItems.map((item, idx) => {
              const isSelected = selectedTasks.includes(idx);
              return (
                <div
                  key={idx}
                  onClick={() => toggleTask(idx)}
                  className={`p-3.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-[#1870FF]/10 border-[#1870FF] text-[#041A5A] dark:text-white font-semibold'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <span className="text-xs sm:text-sm">{item.text}</span>
                  <div className={`w-5 h-5 rounded-md border flex items-center justify-center text-xs ${isSelected ? 'bg-[#1870FF] text-white border-[#1870FF]' : 'border-slate-300'}`}>
                    {isSelected && '✓'}
                  </div>
                </div>
              );
            })}
          </div>

          <button
            onClick={checkDecomp}
            className="w-full h-10 px-4 rounded-xl bg-[#1870FF] hover:bg-[#1059D4] text-white font-bold text-xs sm:text-sm cursor-pointer transition-colors mb-4"
          >
            Evaluasi Dekomposisi Tugas
          </button>

          {decompResult !== null && (
            <div className={`p-4 rounded-xl text-xs sm:text-sm flex items-start gap-2.5 ${decompResult ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-rose-50 text-rose-800 border border-rose-200'}`}>
              {decompResult ? <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" /> : <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />}
              <div>
                <p className="font-bold">{decompResult ? 'Tepat! Masalah Berhasil Diurai' : 'Pilihan Masih Kurang Sesuai'}</p>
                <p className="mt-0.5 text-xs">
                  {decompResult
                    ? 'Konsep: Dekomposisi adalah kemampuan memecah masalah besar yang rumit menjadi komponen-komponen kecil yang dapat dikerjakan secara mandiri.'
                    : 'Pilih tugas teknis dan desain game. Membeli baju astronot fisik tidak relevan dengan pembangunan kode game digital.'}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* GAME 4: DEBUGGING */}
      {activeGame === 'debugging' && (
        <div className="max-w-xl mx-auto p-6 rounded-2xl bg-[#F8FAFC] dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
          <h4 className="font-extrabold text-base text-[#041A5A] dark:text-white mb-2">
            Misi: Temukan Bug pada Logika Robot
          </h4>
          <p className="text-xs text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
            Robot ini menabrak dinding saat berjalan! Klik baris kode yang menyebabkan bug logika tersebut:
          </p>

          <div className="font-mono text-xs sm:text-sm rounded-xl overflow-hidden border border-slate-300 dark:border-slate-700 bg-slate-900 text-slate-100 p-3 space-y-1 mb-6">
            {bugLines.map((line, idx) => (
              <div
                key={idx}
                onClick={() => checkBug(idx)}
                className={`p-2 rounded-lg cursor-pointer transition-colors ${
                  bugSelection === idx
                    ? idx === 2
                      ? 'bg-rose-900/60 text-rose-200 border border-rose-500'
                      : 'bg-slate-800 text-amber-200'
                    : 'hover:bg-slate-800'
                }`}
              >
                <span className="text-slate-500 select-none mr-3">{line.line}</span>
                <span>{line.code}</span>
              </div>
            ))}
          </div>

          {bugResult !== null && (
            <div className={`p-4 rounded-xl text-xs sm:text-sm flex items-start gap-2.5 ${bugResult ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-rose-50 text-rose-800 border border-rose-200'}`}>
              {bugResult ? <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" /> : <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />}
              <div>
                <p className="font-bold">{bugResult ? 'Bug Ditemukan!' : 'Bukan Baris Itu'}</p>
                <p className="mt-0.5 text-xs">
                  {bugResult
                    ? 'Konsep: Debugging adalah proses menemukan dan memperbaiki kesalahan (bug) dalam kode. Pada baris 3, robot diperintahkan maju padahal ada rintangan!'
                    : 'Periksa baris di dalam blok if: apa yang dilakukan robot ketika ada rintangan di depannya?'}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* GAME 5: MAZE / ROUTE PLANNING */}
      {activeGame === 'maze' && (
        <div className="max-w-xl mx-auto p-6 rounded-2xl bg-[#F8FAFC] dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-center">
          <h4 className="font-extrabold text-base text-[#041A5A] dark:text-white mb-2">
            Misi: Rencanakan Rute Robot ke Kristal Energi
          </h4>
          <p className="text-xs text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
            Gerakkan robot 🤖 dari pojok kiri atas ke kristal 💎 di pojok kanan bawah. Hindari rintangan batu 🪨!
          </p>

          {/* 3x3 Grid */}
          <div className="inline-grid grid-cols-3 gap-2.5 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-md mb-6">
            {[0, 1, 2].map(r =>
              [0, 1, 2].map(c => {
                const isRobot = mazePos[0] === r && mazePos[1] === c;
                const isObstacle = r === 1 && c === 1;
                const isGoal = r === 2 && c === 2;

                return (
                  <div
                    key={`${r}-${c}`}
                    className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl flex items-center justify-center text-2xl font-bold border ${
                      isRobot
                        ? 'bg-[#1870FF]/20 border-[#1870FF]'
                        : isObstacle
                        ? 'bg-slate-200 dark:bg-slate-800 border-slate-400'
                        : isGoal
                        ? 'bg-amber-100 dark:bg-amber-950/40 border-amber-300'
                        : 'bg-slate-50 dark:bg-slate-800/30 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {isRobot ? '🤖' : isObstacle ? '🪨' : isGoal ? '💎' : ''}
                  </div>
                );
              })
            )}
          </div>

          {/* Controls */}
          <div className="flex flex-col items-center gap-2 mb-6">
            <button
              onClick={() => stepMaze('UP')}
              className="w-12 h-10 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-bold hover:bg-slate-100"
            >
              ▲
            </button>
            <div className="flex gap-2">
              <button
                onClick={() => stepMaze('LEFT')}
                className="w-12 h-10 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-bold hover:bg-slate-100"
              >
                ◀
              </button>
              <button
                onClick={() => stepMaze('DOWN')}
                className="w-12 h-10 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-bold hover:bg-slate-100"
              >
                ▼
              </button>
              <button
                onClick={() => stepMaze('RIGHT')}
                className="w-12 h-10 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-bold hover:bg-slate-100"
              >
                ▶
              </button>
            </div>
            <button
              onClick={resetMaze}
              className="mt-2 text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" /> Ulangi Rute
            </button>
          </div>

          {mazeWon !== null && (
            <div className={`p-4 rounded-xl text-xs sm:text-sm flex items-start gap-2.5 text-left ${mazeWon ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-rose-50 text-rose-800 border border-rose-200'}`}>
              {mazeWon ? <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" /> : <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />}
              <div>
                <p className="font-bold">{mazeWon ? 'Selamat! Robot Berhasil Mencapai Kristal!' : 'Robot Menabrak Batu Rintangan!'}</p>
                <p className="mt-0.5 text-xs">
                  {mazeWon
                    ? 'Konsep: Pathfinding & route planning adalah algoritma inti yang digunakan pada sistem autonomous mobile robot dan navigasi GPS.'
                    : 'Coba rencanakan langkah belok yang aman mengelilingi rintangan batu.'}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

    </div>
  );
};

