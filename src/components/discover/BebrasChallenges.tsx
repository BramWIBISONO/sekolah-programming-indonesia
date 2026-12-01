import React, { useRef, useState } from 'react';
import { CheckCircle2, Lightbulb, RotateCcw, XCircle, ArrowRight, Trophy } from 'lucide-react';

import { riverTasks, type BebrasTask } from './riverTasks';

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

const primary = 'min-h-11 rounded-xl bg-[#041A5A] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#1059D4] focus-visible:outline-2 focus-visible:outline-[#1870FF] disabled:opacity-50';
const secondary = 'min-h-11 rounded-xl border border-slate-300 px-4 text-sm font-bold focus-visible:outline-2 focus-visible:outline-[#1870FF] dark:border-slate-600';

export function BebrasChallenges({ workbook = false }: { workbook?: boolean }) {
  const tasks = workbook ? riverTasks : TASKS;
  const [index,setIndex] = useState(0);
  const [answers,setAnswers] = useState<Record<number,number>>({});
  const [choice,setChoice] = useState<number | null>(null);
  const [hintOpen,setHintOpen] = useState(false);
  const [finished,setFinished] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const task = tasks[index];
  const submitted = answers[index];
  const answered = submitted !== undefined;
  const correct = submitted === task.answer;
  const count = Object.keys(answers).length;
  const score = tasks.filter((item,i)=>answers[i]===item.answer).length;

  function navigate(i:number) {
    setIndex(i);
    setChoice(null);
    setHintOpen(false);
    setFinished(false);
    title.current?.focus();
  }

  if (finished) return <div className="mx-auto max-w-2xl rounded-2xl bg-[#F4F8FF] p-6 text-[#041A5A] dark:bg-slate-800 dark:text-white">
    <Trophy aria-hidden="true" className="mb-3 size-8 text-[#1870FF]"/>
    <h4 className="text-2xl font-extrabold">Hasil latihan · {score} dari {tasks.length} benar</h4>
    <ul className="my-4 divide-y divide-[#DCE7FB]">{tasks.map((item,i)=><li key={item.title}><button className="flex min-h-11 w-full items-center justify-between gap-3 text-left text-sm" onClick={()=>navigate(i)}><strong>{item.title}</strong><span>{answers[i]===item.answer?'Benar':'Lihat pembahasan'}</span></button></li>)}</ul>
    <button type="button" className={primary} onClick={()=>{setAnswers({});navigate(0);}}><RotateCcw className="mr-2 inline size-4" aria-hidden="true"/>Ulangi latihan</button>
  </div>;

  return <div className="text-[#041A5A] dark:text-white">
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <label className="grid max-w-full gap-1 text-sm font-bold">Pilih soal
        <select value={index} onChange={e=>navigate(Number(e.target.value))} className={secondary+' max-w-full bg-white dark:bg-slate-900'}>
          {tasks.map((item,i)=><option value={i} key={item.title}>{i+1}. {item.title}</option>)}
        </select>
      </label>
      <span className="text-sm font-semibold">{count} dari {tasks.length} terjawab</span>
    </div>
    <div className="grid overflow-hidden rounded-2xl border border-[#DCE7FB] dark:border-slate-700 lg:grid-cols-[1.15fr_1fr]">
      <div className="min-w-0 bg-[#F4F8FF] p-4 sm:p-6 dark:bg-slate-800">
        <p className="text-sm font-bold text-[#1059D4] dark:text-blue-200">Soal {index+1} · {task.topic}</p>
        <h4 ref={title} tabIndex={-1} className="mt-2 scroll-mt-24 text-2xl font-extrabold">{task.title}</h4>
        <p className="mt-3 leading-relaxed">{task.story}</p>
        {task.visual && <div className="mt-5 rounded-xl border border-[#DCE7FB] bg-white p-3 text-[#041A5A] sm:p-4">{task.visual}</div>}
      </div>
      <div className="min-w-0 p-4 sm:p-6">
        <fieldset disabled={answered}><legend className="mb-3 text-lg font-extrabold">{task.question??'Pilih jawabanmu'}</legend>
          <div className="grid gap-2">{task.options.map((option,i)=><label key={option} className={`flex min-h-11 items-center gap-3 rounded-xl border px-3 py-2.5 text-sm font-semibold focus-within:ring-2 focus-within:ring-[#1870FF] ${answered&&i===task.answer?'border-[#1870FF] bg-[#EEF4FF] text-[#041A5A]': 'border-slate-300 dark:border-slate-600'} ${answered?'':'cursor-pointer'}`}>
            <input type="radio" name={task.title} checked={(answered?submitted:choice)===i} onChange={()=>setChoice(i)} className="size-4 shrink-0 accent-[#1870FF]"/>
            {option}
          </label>)}</div>
        </fieldset>
        {!answered && <><div className="mt-4 flex flex-wrap gap-2">
          <button type="button" className={primary} disabled={choice===null} onClick={()=>{if(choice!==null)setAnswers({...answers,[index]:choice});}}>Periksa jawaban</button>
          <button type="button" className={secondary} aria-expanded={hintOpen} onClick={()=>setHintOpen(!hintOpen)}><Lightbulb aria-hidden="true" className="mr-1 inline size-4"/>{hintOpen?'Tutup petunjuk':'Petunjuk'}</button>
        </div>{hintOpen&&<p className="mt-3 rounded-xl bg-[#F4F8FF] p-3 text-sm leading-relaxed text-[#041A5A]">{task.hint}</p>}</>}
        {answered && <><div role="status" className="mt-4 border-l-4 border-[#FFC928] pl-4 text-sm leading-relaxed">
          <p className="font-extrabold">{correct?<><CheckCircle2 aria-hidden="true" className="mr-1 inline size-4"/>Benar!</>:<><XCircle aria-hidden="true" className="mr-1 inline size-4"/>Jawaban yang tepat adalah {task.options[task.answer]}.</>}</p>
          <p className="mt-1">{task.explain}</p></div>
          <button type="button" className={primary+' mt-4'} onClick={()=>{
            if(count===tasks.length){setFinished(true);return;}
            let next=(index+1)%tasks.length;
            while(answers[next]!==undefined)next=(next+1)%tasks.length;
            navigate(next);
          }}>{count===tasks.length?'Lihat hasil':'Soal berikutnya'} <ArrowRight aria-hidden="true" className="ml-1 inline size-4"/></button>
        </>}
      </div>
    </div>
  </div>;
}
