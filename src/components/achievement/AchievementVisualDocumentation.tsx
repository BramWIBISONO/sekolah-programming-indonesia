import React, { useState } from 'react';
import { Camera, Image as ImageIcon, ZoomIn, X, ChevronLeft, ChevronRight, Award } from 'lucide-react';
import { asset } from '../../constants/assets';

// Curated authentic visual documentation photos from ACHIEVEMENT-01
const ACHIEVEMENT_DOCUMENTATION_PHOTOS = [
  {
    id: 'ach-1',
    src: asset('assets/gallery/0b4f6cdfda6f6c07.webp'),
    thumb: asset('assets/gallery/0b4f6cdfda6f6c07.webp'),
    caption: 'Dokumentasi kegiatan siswa dalam merancang dan menguji solusi teknologi di SPI.',
    category: 'Kegiatan Pembelajaran'
  },
  {
    id: 'ach-2',
    src: asset('assets/gallery/2ca19bb1b0c12d1a.webp'),
    thumb: asset('assets/gallery/0c9e76921aeb28b5-thumb.webp'),
    caption: 'Sesi presentasi proyek dan demonstrasi logika komputasional.',
    category: 'Showcase Proyek'
  },
  {
    id: 'ach-3',
    src: asset('assets/gallery/66ad5b2c77ea4644.webp'),
    thumb: asset('assets/gallery/0bf76265280289b1-thumb.webp'),
    caption: 'Aktivitas eksplorasi algoritma dan kolaborasi antar siswa.',
    category: 'Kerjasama Tim'
  },
  {
    id: 'ach-4',
    src: asset('assets/gallery/07047997e17ab235-thumb.webp'),
    thumb: asset('assets/gallery/07047997e17ab235-thumb.webp'),
    caption: 'Bimbingan mentor dalam proses penyempurnaan karya komputasi.',
    category: 'Pendampingan Mentor'
  },
  {
    id: 'ach-5',
    src: asset('assets/gallery/7ffd43264603a16a-thumb.webp'),
    thumb: asset('assets/gallery/7ffd43264603a16a-thumb.webp'),
    caption: 'Dokumentasi perjalanan belajar dan evaluasi proyek siswa.',
    category: 'Perjalanan Belajar'
  },
  {
    id: 'ach-6',
    src: asset('assets/gallery/e2be4e0608cada47-thumb.webp'),
    thumb: asset('assets/gallery/e2be4e0608cada47-thumb.webp'),
    caption: 'Antusiasme siswa dalam menyelesaikan tantangan logika dan problem solving.',
    category: 'Kegiatan Pembelajaran'
  }
];

export const AchievementVisualDocumentation: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const openLightbox = (idx: number) => setSelectedIdx(idx);
  const closeLightbox = () => setSelectedIdx(null);
  const nextPhoto = () => {
    if (selectedIdx !== null) {
      setSelectedIdx((selectedIdx + 1) % ACHIEVEMENT_DOCUMENTATION_PHOTOS.length);
    }
  };
  const prevPhoto = () => {
    if (selectedIdx !== null) {
      setSelectedIdx((selectedIdx - 1 + ACHIEVEMENT_DOCUMENTATION_PHOTOS.length) % ACHIEVEMENT_DOCUMENTATION_PHOTOS.length);
    }
  };

  return (
    <section className="py-16 sm:py-20 bg-slate-50 dark:bg-slate-900/40 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#1870FF]/10 text-[#1870FF] dark:bg-[#1870FF]/20 dark:text-[#89BEFF] mb-3">
            <Camera className="w-3.5 h-3.5" />
            Dokumentasi Visual Kegiatan
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#041A5A] dark:text-white tracking-tight">
            Perjalanan, Dedikasi, dan Karya Nyata Siswa
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Setiap pencapaian lahir dari proses belajar yang konsisten, rasa ingin tahu yang terus diasah, dan bimbingan terarah di kelas.
          </p>
        </div>

        {/* Masonry / Responsive Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {ACHIEVEMENT_DOCUMENTATION_PHOTOS.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => openLightbox(idx)}
              className="group relative rounded-2xl overflow-hidden bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xl transition-all cursor-pointer aspect-[4/3]"
            >
              <img
                src={item.src}
                alt={item.caption}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#041A5A]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white/20 text-white backdrop-blur-sm self-start mb-1">
                  {item.category}
                </span>
                <p className="text-xs font-semibold text-white line-clamp-2">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Instagram Reel Showcase link card (PROJECTS-01) */}
        <div className="mt-12 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#1870FF] to-pink-500 text-white flex items-center justify-center shadow-md shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-[#041A5A] dark:text-white">Dokumentasi Video Pencapaian Siswa di Instagram</h4>
              <p className="text-xs text-slate-500 mt-0.5">Saksikan liputan kegiatan dan pencapaian siswa langsung di akun resmi SPI.</p>
            </div>
          </div>
          <a
            href="https://www.instagram.com/reel/DHm586eTECC/?hvrq=OWJsdmxvaWo5Nnlt"
            target="_blank"
            rel="noopener noreferrer"
            className="h-10 px-5 rounded-xl bg-[#1870FF] hover:bg-[#1059D4] text-white font-bold text-xs flex items-center gap-2 shrink-0 transition-colors shadow-sm"
          >
            Buka di Instagram →
          </a>
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedIdx !== null && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-xs">
          <button
            onClick={closeLightbox}
            className="absolute right-4 top-4 z-20 p-2 text-white/80 hover:text-white rounded-full bg-white/10 hover:bg-white/20"
          >
            <X className="w-6 h-6" />
          </button>
          
          <button
            onClick={prevPhoto}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-2 text-white/80 hover:text-white rounded-full bg-white/10 hover:bg-white/20"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextPhoto}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-white/80 hover:text-white rounded-full bg-white/10 hover:bg-white/20"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="max-w-4xl max-h-[85vh] flex flex-col items-center">
            <img
              src={ACHIEVEMENT_DOCUMENTATION_PHOTOS[selectedIdx].src}
              alt=""
              className="max-h-[70vh] w-auto object-contain rounded-xl shadow-2xl"
            />
            <p className="mt-4 text-sm text-center text-white/90 max-w-xl">
              {ACHIEVEMENT_DOCUMENTATION_PHOTOS[selectedIdx].caption}
            </p>
          </div>
        </div>
      )}

    </section>
  );
};
