import React, { useState } from 'react';
import { CheckCircle2, Lightbulb, RotateCcw, XCircle, ArrowRight, Trophy } from 'lucide-react';

interface BebrasTask {
  title: string;
  topic: string;
  story: string;
  visual?: React.ReactNode;
  options: string[];
  answer: number;
  hint: string;
  explain: string;
}

const lamp = (on: boolean, i: number) => (
  <span
    key={i}
    aria-hidden="true"
    className={`flex size-11 items-center justify-center rounded-full border-2 text-lg ${on ? 'border-[#FFC928] bg-[#FFF3C4]' : 'border-slate-300 bg-slate-100'}`}
  >
    {on ? '💡' : ''}
  </span>
);

const PLATES = ['A', 'B', 'C'];

/** Original tasks in the style of the Bebras informatics challenge: a short story, one question, no coding needed. */
const TASKS: BebrasTask[] = [
  {
    title: 'Antrean berang-berang',
    topic: 'Logika & deduksi',
    story: 'Tiga berang-berang 🦫 bernama A, B, dan C berbaris. A berdiri di depan B. C tidak berdiri paling belakang. Siapa yang berdiri paling belakang?',
    options: ['A', 'B', 'C', 'Tidak bisa ditentukan'],
    answer: 1,
    hint: 'Tulis semua urutan yang mungkin (ada 6), lalu coret yang melanggar aturan.',
    explain: 'Hanya dua urutan yang memenuhi aturan: A-C-B dan C-A-B. Di keduanya, B ada di belakang. Menyingkirkan kemungkinan yang salah adalah cara kerja banyak algoritma pencarian.',
  },
  {
    title: 'Kode lampu',
    topic: 'Bilangan biner',
    story: 'Berang-berang menyimpan angka dengan 4 lampu. Lampu menyala bernilai 8, 4, 2, dan 1 dari kiri ke kanan, lampu mati bernilai 0. Angka berapa yang ditunjukkan lampu di bawah?',
    visual: (
      <div className="flex items-center justify-center gap-2" role="img" aria-label="Lampu dari kiri ke kanan: menyala, mati, menyala, menyala">
        {[true, false, true, true].map((on, i) => (
          <div key={i} className="flex flex-col items-center gap-1">
            {lamp(on, i)}
            <span className="text-xs font-bold text-slate-500">{[8, 4, 2, 1][i]}</span>
          </div>
        ))}
      </div>
    ),
    options: ['7', '9', '11', '13'],
    answer: 2,
    hint: 'Jumlahkan hanya nilai dari lampu yang menyala.',
    explain: '8 + 2 + 1 = 11. Komputer menyimpan semua angka dengan cara ini: setiap lampu adalah satu bit, bernilai 1 jika menyala dan 0 jika mati.',
  },
  {
    title: 'Tumpukan piring',
    topic: 'Struktur data',
    story: 'Dimas menaruh piring A, lalu B, lalu C di satu tumpukan. Ia mengambil satu piring dari paling atas, lalu menaruh piring D di atas tumpukan. Piring apa yang berada tepat di bawah piring paling atas?',
    visual: (
      <div className="flex items-end justify-center gap-6" role="img" aria-label="Tumpukan awal dari bawah ke atas: A, B, C">
        <div className="flex flex-col-reverse gap-1">
          {PLATES.map(p => (
            <span key={p} className="flex h-8 w-24 items-center justify-center rounded-md bg-[#1870FF] text-sm font-black text-white">{p}</span>
          ))}
        </div>
        <span className="pb-2 text-xs font-semibold text-slate-500">Tumpukan awal</span>
      </div>
    ),
    options: ['A', 'B', 'C', 'D'],
    answer: 1,
    hint: 'Piring yang ditaruh paling akhir adalah yang pertama bisa diambil.',
    explain: 'Piring C diambil, lalu D ditaruh. Tumpukan jadi A-B-D dari bawah ke atas, jadi di bawah D ada B. Pola "masuk terakhir, keluar pertama" ini disebut stack, dipakai pada tombol undo.',
  },
  {
    title: 'Robot berputar',
    topic: 'Perulangan',
    story: 'Robot 🤖 menjalankan program: ulangi 4 kali [maju 2 langkah, lalu belok kanan 90°]. Di mana robot berhenti?',
    options: ['Di titik awal', '2 langkah dari titik awal', '4 langkah dari titik awal', '8 langkah dari titik awal'],
    answer: 0,
    hint: 'Gambar jalurnya di kertas. Empat belokan kanan membentuk bangun apa?',
    explain: 'Jalur robot membentuk persegi dengan sisi 2 langkah, jadi robot kembali ke titik awal. Perulangan membuat program empat langkah cukup ditulis satu kali.',
  },
  {
    title: 'Sandi geser',
    topic: 'Sandi & enkripsi',
    story: 'Setiap huruf diganti huruf berikutnya dalam alfabet (A menjadi B, B menjadi C, dan seterusnya). Kata KODE dikirim sebagai LPEF. Bagaimana kata BUG dikirim?',
    options: ['CUH', 'CVH', 'DVH', 'BVH'],
    answer: 1,
    hint: 'Cari aturannya dulu dari KODE → LPEF, lalu terapkan ke tiap huruf BUG.',
    explain: 'B menjadi C, U menjadi V, G menjadi H, sehingga BUG dikirim sebagai CVH. Menemukan aturan dari contoh adalah dasar dari pengenalan pola dan sandi sederhana.',
  },
];

export const BebrasChallenges: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [hintOpen, setHintOpen] = useState(false);
  const [finished, setFinished] = useState(false);

  const task = TASKS[index];
  const answered = picked !== null;
  const correct = picked === task.answer;

  const choose = (i: number) => {
    if (answered) return;
    setPicked(i);
    if (i === task.answer) setScore(s => s + 1);
  };

  const next = () => {
    if (index === TASKS.length - 1) {
      setFinished(true);
      return;
    }
    setIndex(index + 1);
    setPicked(null);
    setHintOpen(false);
  };

  const restart = () => {
    setIndex(0);
    setPicked(null);
    setScore(0);
    setHintOpen(false);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-[#F8FAFC] p-8 text-center dark:border-slate-700 dark:bg-slate-800/50">
        <Trophy className="mx-auto size-12 text-[#FFC928]" aria-hidden="true" />
        <h4 className="mt-3 text-xl font-extrabold text-[#041A5A] dark:text-white">Kamu menjawab {score} dari {TASKS.length} soal dengan benar</h4>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          {score === TASKS.length
            ? 'Sempurna! Kamu berpikir seperti seorang programmer.'
            : 'Setiap jawaban yang salah adalah petunjuk. Coba lagi dan lihat apakah kamu bisa menang.'}
        </p>
        <button type="button" onClick={restart} className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#1870FF] px-5 text-sm font-bold text-white transition-colors hover:bg-[#1059D4]">
          <RotateCcw className="size-4" aria-hidden="true" /> Main lagi
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 dark:border-slate-700 dark:bg-slate-800/50">
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="rounded-full bg-[#FFC928] px-3 py-1 text-xs font-black uppercase tracking-wider text-[#041A5A]">{task.topic}</span>
        <span className="text-xs font-bold text-slate-500">Soal {index + 1} dari {TASKS.length}</span>
      </div>
      <div className="mb-4 flex gap-1.5" aria-hidden="true">
        {TASKS.map((_, i) => (
          <span key={i} className={`h-1.5 flex-1 rounded-full ${i < index || (i === index && answered) ? 'bg-[#1870FF]' : 'bg-slate-200'}`} />
        ))}
      </div>

      <h4 className="text-base font-extrabold text-[#041A5A] dark:text-white">{task.title}</h4>
      <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{task.story}</p>
      {task.visual && <div className="my-5 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">{task.visual}</div>}

      <div className="mt-4 grid gap-2 sm:grid-cols-2" role="group" aria-label="Pilihan jawaban">
        {task.options.map((option, i) => {
          const isAnswer = answered && i === task.answer;
          const isWrongPick = answered && i === picked && !correct;
          return (
            <button
              key={option}
              type="button"
              disabled={answered}
              aria-pressed={picked === i}
              onClick={() => choose(i)}
              className={`min-h-11 rounded-xl border px-4 py-2.5 text-left text-sm font-semibold transition-all ${
                isAnswer
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                  : isWrongPick
                    ? 'border-rose-400 bg-rose-50 text-rose-800'
                    : 'border-slate-200 bg-white text-slate-800 hover:border-[#1870FF] hover:bg-[#F4F8FF] disabled:hover:border-slate-200 disabled:hover:bg-white dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>

      {!answered && (
        <div className="mt-4">
          <button type="button" onClick={() => setHintOpen(!hintOpen)} aria-expanded={hintOpen} className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1870FF] hover:underline">
            <Lightbulb className="size-4" aria-hidden="true" /> {hintOpen ? 'Sembunyikan petunjuk' : 'Perlu petunjuk?'}
          </button>
          {hintOpen && <p className="mt-2 rounded-xl bg-[#FFF8DC] p-3 text-xs leading-relaxed text-slate-700">{task.hint}</p>}
        </div>
      )}

      {answered && (
        <div role="status" className={`mt-4 flex items-start gap-2.5 rounded-xl border p-4 text-xs sm:text-sm ${correct ? 'border-emerald-200 bg-emerald-50 text-emerald-800' : 'border-rose-200 bg-rose-50 text-rose-800'}`}>
          {correct ? <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-600" aria-hidden="true" /> : <XCircle className="mt-0.5 size-5 shrink-0 text-rose-600" aria-hidden="true" />}
          <div>
            <p className="font-bold">{correct ? 'Benar!' : `Belum tepat. Jawabannya: ${task.options[task.answer]}`}</p>
            <p className="mt-1 text-xs leading-relaxed">{task.explain}</p>
          </div>
        </div>
      )}

      {answered && (
        <button type="button" onClick={next} className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#1870FF] px-5 text-sm font-bold text-white transition-colors hover:bg-[#1059D4]">
          {index === TASKS.length - 1 ? 'Lihat hasil' : 'Soal berikutnya'} <ArrowRight className="size-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
};
