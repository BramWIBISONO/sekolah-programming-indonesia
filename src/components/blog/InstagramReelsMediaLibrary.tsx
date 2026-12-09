import React, { useState } from 'react';
import { Play, ExternalLink, Video, Sparkles, Lightbulb } from 'lucide-react';
import { m as motion } from 'motion/react';
import { openSpiWhatsApp } from '../../utils/whatsapp';

interface ReelItem {
  id: string;
  category: 'Informasi & Edukasi' | 'Tips & Trik';
  title: string;
  summary: string;
  url: string;
}

const CURATED_REELS: ReelItem[] = [
  // 6 Educational reels
  {
    id: 'edu-1',
    category: 'Informasi & Edukasi',
    title: 'Eksplorasi Computational Thinking Sejak Dini',
    summary: 'Bagaimana mengenalkan pola pikir pemecahan masalah kepada anak tanpa rasa takut.',
    url: 'https://www.instagram.com/reel/Df4PDMHzDPQ/?bqrl=Y3Q4d2Z6dXBoenJk'
  },
  {
    id: 'edu-2',
    category: 'Informasi & Edukasi',
    title: 'AI Literacy: Memahami Cara Kerja Model Cerdas',
    summary: 'Mengenalkan batasan dan etika kecerdasan buatan kepada generasi muda.',
    url: 'https://www.instagram.com/reel/Df84FFChk9r/?avpt=MXhmbXQ4cWp1Y3ZkbA=='
  },
  {
    id: 'edu-3',
    category: 'Informasi & Edukasi',
    title: 'Project-Based Learning: Dari Ide ke Karya Nyata',
    summary: 'Tahapan siswa merancang game dan animasi interaktif mandiri di kelas.',
    url: 'https://www.instagram.com/reel/DfytwiQTKw4/?knvt=MWczdHZlZDU4cjhzMw=='
  },
  {
    id: 'edu-4',
    category: 'Informasi & Edukasi',
    title: 'Logika Algoritma Dasar Melalui Visual Blocks',
    summary: 'Konsep percabangan dan perulangan menggunakan Scratch dan mBlock.',
    url: 'https://www.instagram.com/reel/Dfmbo5GBv0x/?avpt=MWI5M2FsaWJwMHkwcQ=='
  },
  {
    id: 'edu-5',
    category: 'Informasi & Edukasi',
    title: 'Menghubungkan Hardware & Software Sederhana',
    summary: 'Pengenalan sensor fisik dan aktuator dalam robotika edukatif.',
    url: 'https://www.instagram.com/reel/DHkadehTLqI/?avpt=bTN5Z2M2aDA1ODVm'
  },
  {
    id: 'edu-6',
    category: 'Informasi & Edukasi',
    title: 'Mempersiapkan Karier Teknologi Masa Depan',
    summary: 'Wawasan kebutuhan industri dan relevansi kompetensi komputasi sejak usia sekolah.',
    url: 'https://www.instagram.com/reel/Dfg64dCuSX-/?avpt=OXluZmx6ejgweGFs'
  },

  // 7 Tips and tricks reels
  {
    id: 'tips-1',
    category: 'Tips & Trik',
    title: 'Tips Debugging Cepat untuk Pemula',
    summary: 'Cara menelusuri bug logika kode tanpa panik dengan metode langkah demi langkah.',
    url: 'https://www.instagram.com/reel/DfypKVuzICw/?lqvp=M2V4NDU3bjZieW82'
  },
  {
    id: 'tips-2',
    category: 'Tips & Trik',
    title: 'Menjaga Screen Time Positif & Produktif',
    summary: 'Panduan bagi orang tua untuk mengarahkan waktu layar anak menjadi ajang berkarya.',
    url: 'https://www.instagram.com/reel/DftS8gtPgcs/?avpt=MmRtczI4ZDVwMWkx'
  },
  {
    id: 'tips-3',
    category: 'Tips & Trik',
    title: 'Trik Prompt AI yang Tepat dan Akurat',
    summary: 'Menyusun instruksi yang jelas agar AI memberikan referensi yang relevan.',
    url: 'https://www.instagram.com/reel/DfqzJjlhe5X/?bqrl=OW5jMHAwc21vaDRr'
  },
  {
    id: 'tips-4',
    category: 'Tips & Trik',
    title: 'Cara Memilih Proyek Coding Pertama Anak',
    summary: 'Memulai dari topik yang sesuai dengan hobi: game, musik, atau cerita animasi.',
    url: 'https://www.instagram.com/reel/DfoQVI9BzcQ/?jplx=cmlrdTJ4bnhjZDJo'
  },
  {
    id: 'tips-5',
    category: 'Tips & Trik',
    title: 'Melatih Logika Pemrograman Tanpa Komputer',
    summary: 'Aktivitas unplugged sederhana yang bisa dimainkan bersama anak di rumah.',
    url: 'https://www.instagram.com/reel/DfjL2MdCoLH/?hvrq=MXdiZXVjdDUyMGkxaQ=='
  },
  {
    id: 'tips-6',
    category: 'Tips & Trik',
    title: 'Menata Struktur Proyek yang Rapi',
    summary: 'Kebiasaan memberi nama variabel yang bermakna dan mengorganisasi file.',
    url: 'https://www.instagram.com/reel/DfYyjDuhrId/?hvrq=MzA2YXRxazVtMTYy'
  },
  {
    id: 'tips-7',
    category: 'Tips & Trik',
    title: 'Mempresentasikan Hasil Karya dengan Percaya Diri',
    summary: 'Teknik bercerita (storytelling) mengenai proses dan tantangan saat coding.',
    url: 'https://www.instagram.com/reel/DfWwdh2hMQV/?avpt=MWFwMmFrcnlnaTZteA=='
  }
];

export const InstagramReelsMediaLibrary: React.FC = () => {
  const [filter, setFilter] = useState<'ALL' | 'Informasi & Edukasi' | 'Tips & Trik'>('ALL');
  const [activeReel, setActiveReel] = useState<string | null>(null);

  const filteredReels = filter === 'ALL' 
    ? CURATED_REELS 
    : CURATED_REELS.filter(r => r.category === filter);

  return (
    <section className="py-16 bg-[#F8FAFC] dark:bg-[#070D18] border-t border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#1870FF]/10 text-[#1870FF] dark:bg-[#1870FF]/20 dark:text-[#89BEFF] mb-3">
              <Video className="w-3.5 h-3.5" />
              Media Discovery & Reels Edukasi
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#041A5A] dark:text-white tracking-tight">
              Video Edukasi & Tips Praktis SPI
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
              Jelajahi video edukasi singkat seputar computational thinking, programming anak, dan tips teknologi harian langsung dari channel resmi SPI.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex gap-2">
            {(['ALL', 'Informasi & Edukasi', 'Tips & Trik'] as const).map(cat => (
              <button
                key={cat}
                onClick={() => { setFilter(cat); setActiveReel(null); }}
                aria-pressed={filter === cat}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  filter === cat
                    ? 'bg-[#1870FF] text-white shadow-sm'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100'
                }`}
              >
                {cat === 'ALL' ? 'Semua Video' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Video Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReels.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="relative aspect-[9/16] max-h-[560px] rounded-xl overflow-hidden bg-[#041A5A] text-white mb-4">
                  {activeReel === item.id ? (
                    <iframe
                      src={`${item.url.split('?')[0]}embed/`}
                      title={`Instagram Reel: ${item.title}`}
                      className="h-full w-full border-0 bg-white"
                      allow="encrypted-media; picture-in-picture; fullscreen"
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                    />
                  ) : (
                    <button type="button" onClick={() => setActiveReel(item.id)}
                      aria-label={`Putar ${item.title} di halaman ini`}
                      className="flex h-full w-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-[#041A5A] to-[#1870FF] p-6 text-center focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white">
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#1870FF] shadow-lg"><Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" /></span>
                      <span className="text-sm font-bold uppercase tracking-wider text-blue-100">Putar Reel SPI</span>
                      <span className="max-w-xs text-lg font-extrabold">{item.title}</span>
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2 mb-2">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                    item.category === 'Tips & Trik'
                      ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300'
                      : 'bg-blue-100 text-blue-800 dark:bg-blue-950/40 dark:text-blue-300'
                  }`}>
                    {item.category}
                  </span>
                </div>

                <h3 className="font-extrabold text-base text-[#041A5A] dark:text-white leading-snug group-hover:text-[#1870FF] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.summary}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                {activeReel === item.id && <button type="button" onClick={() => setActiveReel(null)} className="min-h-11 text-sm font-bold text-[#041A5A] dark:text-white">Tutup video</button>}
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-[#1870FF] hover:text-[#1059D4] dark:text-[#89BEFF]"
                >
                  <span>Buka di Instagram</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Global Closing CTA Banner */}
        <div className="mt-12 p-8 rounded-3xl bg-gradient-to-r from-[#041A5A] to-[#1870FF] text-white text-center max-w-3xl mx-auto shadow-xl">
          <h3 className="text-xl sm:text-2xl font-extrabold">
            Ingin memahami lebih dalam dan mempraktikkan teknologi, bukan hanya menontonnya?
          </h3>
          <p className="mt-2 text-xs sm:text-sm text-blue-100">
            Jelajahi program belajar interaktif SPI dan ikuti sesi free trial bersama mentor ahli.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href="https://wa.me/6281246906335?text=Halo%20SPI%2C%20saya%20tertarik%20dengan%20program%20belajar%20setelah%20melihat%20video%20edukasi."
              target="_blank"
              rel="noopener noreferrer"
              className="h-11 px-6 rounded-xl bg-[#FFC928] hover:bg-[#e5b320] text-[#041A5A] font-bold text-xs sm:text-sm flex items-center justify-center transition-colors shadow-md"
            >
              Konsultasi Program Belajar
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
