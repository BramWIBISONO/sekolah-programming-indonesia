import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, BellRing, BookOpen, Check, Clock, Download, Eye } from 'lucide-react';
import { m as motion, useReducedMotion } from 'motion/react';
import { CATEGORIES, RESOURCES, coverUrl, type Resource } from './data';
import { ResourceRegistrationModal } from './ResourceRegistrationModal';
import { asset } from '../../constants/assets';
import { Dialog } from '../growth/Dialog';
import { GROWTH_ENABLED, PARTNER_PATH } from '../growth/api';
import { primaryButtonClass } from '../growth/ui';
import { EbookRequestPanel } from '../ebook/EbookRequestPanel';
import { EBOOK, FACTS } from '../ebook/content';

interface Props {
  onNavigate: (path: string) => void;
}

const ALL = 'All Resources';
const WA_NUMBER = EBOOK.whatsappNumber;
const EBOOK_PREVIEWS = [
  { src: EBOOK.cover, label: 'Sampul' },
  { src: 'resources/previews/berpikir-seperti-programmer-p3.webp', label: 'Pengantar' },
  { src: 'resources/previews/berpikir-seperti-programmer-p4.webp', label: 'Daftar isi' },
];

const notifyUrl = (r: Resource) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`Halo SPI, saya ingin dikabari saat panduan gratis "${r.title}: ${r.subtitle}" sudah tersedia.`)}`;

/**
 * /free-resources: the library of free guides.
 * The ebook "Berpikir Seperti Programmer" is available now and is sent by email (the same form as /ebook).
 * The other guides are still being written: their cards say "Segera hadir" and offer a WhatsApp message to be told
 * when they are out. When a guide's PDF is ready, set "available": true in src/data/resources.json.
 */
export const FreeResourcesPage: React.FC<Props> = ({ onNavigate }) => {
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState(ALL);
  const [selected, setSelected] = useState<Resource | null>(null);
  const [ebookOpen, setEbookOpen] = useState(false);
  const [ebookPreview, setEbookPreview] = useState(false);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const visible = useMemo(() => (filter === ALL ? RESOURCES : RESOURCES.filter((r) => r.category === filter)), [filter]);
  const goFromDialog = (path: string) => { setEbookOpen(false); setEbookPreview(false); onNavigate(path); };

  return (
    <div className="bg-[#F7F8FC] dark:bg-[#070D18]">
      {/* Cover: the library at a glance, with the books themselves on the right */}
      <section className="relative isolate overflow-hidden bg-[#041A5A] text-white">
        <div
          className="absolute inset-0 -z-10 opacity-[0.14] [mask-image:radial-gradient(ellipse_at_70%_40%,black_10%,transparent_70%)]"
          style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}
          aria-hidden="true"
        />
        <div className="absolute -right-32 -top-32 -z-10 h-[28rem] w-[28rem] rounded-full bg-[#1870FF]/50 blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-40 left-[-10%] -z-10 h-80 w-80 rounded-full bg-[#7C5CFF]/30 blur-3xl" aria-hidden="true" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-24 pb-14 sm:pt-32 sm:pb-20 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#FFC928] text-[#041A5A] text-xs font-black uppercase tracking-[0.14em] px-3 py-1.5">
              <BookOpen className="w-4 h-4" aria-hidden="true" /> SPI Free Resources
            </span>
            <h1 className="mt-5 text-[44px] leading-[1.02] sm:text-6xl lg:text-7xl font-black tracking-tight">
              Explore.<br />Learn. <span className="bg-gradient-to-r from-[#FFE38A] to-[#FFC928] bg-clip-text text-transparent">Create.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base sm:text-lg text-blue-100 leading-relaxed">
              Panduan belajar gratis dari SPI untuk orang tua dan anak: pemrograman, robotika, kecerdasan buatan, dan kreativitas digital.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                data-track="Free resources (cover): dapatkan ebook"
                onClick={() => setEbookOpen(true)}
                className="h-13 min-h-12 px-6 rounded-2xl bg-[#FFC928] text-[#041A5A] font-black text-[15px] inline-flex items-center justify-center gap-2 shadow-[0_16px_32px_-14px_rgba(255,201,40,0.9)] hover:bg-[#FFD54F] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Download className="w-4 h-4" aria-hidden="true" /> Dapatkan Ebook Gratis
              </button>
              <button
                type="button"
                onClick={() => document.getElementById('library-title')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })}
                className="cursor-pointer min-h-12 px-6 rounded-2xl border border-white/40 text-white font-bold text-[15px] inline-flex items-center justify-center gap-2 hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Lihat semua panduan <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <dl className="mt-8 grid max-w-md grid-cols-3 gap-3">
              {[
                ['1', 'ebook siap diunduh'],
                [String(RESOURCES.length), 'panduan segera hadir'],
                ['100%', 'gratis'],
              ].map(([value, label]) => (
                <div key={label} className="rounded-2xl bg-white/10 px-3 py-3 ring-1 ring-white/15 backdrop-blur">
                  <dt className="sr-only">{label}</dt>
                  <dd className="text-2xl font-black">{value}<span className="mt-0.5 block text-[11px] font-semibold leading-tight text-blue-100">{label}</span></dd>
                </div>
              ))}
            </dl>
          </div>

          {/* A fan of covers: the ebook in front, upcoming guides behind */}
          <div className="relative mx-auto hidden h-[400px] w-full max-w-[460px] sm:block" aria-hidden="true">
            {RESOURCES.slice(0, 3).map((r, i) => (
              <img
                key={r.id}
                src={coverUrl(r)}
                alt=""
                className="absolute top-8 w-[190px] rounded-2xl shadow-[0_24px_44px_-18px_rgba(0,0,0,0.6)] ring-1 ring-white/20"
                style={{ left: `${[2, 58, 46][i]}%`, transform: `translateX(-${[0, 50, 0][i]}%) rotate(${[-14, 0, 13][i]}deg)`, top: [70, 10, 76][i], opacity: 0.9 }}
              />
            ))}
            <motion.img
              src={asset(EBOOK.coverSmall)}
              alt=""
              width={480}
              height={681}
              initial={reduce ? false : { y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-1/2 top-[64px] w-[210px] -translate-x-1/2 rounded-lg shadow-[0_34px_60px_-20px_rgba(0,0,0,0.75)] ring-1 ring-white/40"
            />
            <span className="absolute left-[54%] top-[44px] rotate-6 rounded-full bg-[#FFC928] px-3 py-1 text-xs font-black text-[#041A5A] shadow-lg">GRATIS</span>
            <span className="absolute bottom-6 left-2 inline-flex items-center gap-2 rounded-2xl bg-white px-3 py-2 text-xs font-bold text-[#041A5A] shadow-xl">
              <Check className="w-4 h-4 text-[#16A34A]" /> Dikirim ke email dalam bentuk PDF
            </span>
          </div>
        </div>
      </section>

      {/* Available now: the ebook */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12" aria-labelledby="ebook-feature-title" data-track-section="Free resources: ebook">
        <div className="overflow-hidden rounded-3xl bg-white dark:bg-[#0B1424] border border-[#E3EAF8] dark:border-white/10 shadow-[0_26px_50px_-34px_rgba(4,26,90,0.5)] grid md:grid-cols-[minmax(0,340px)_1fr]">
          <div className="flex items-center justify-center bg-gradient-to-b from-[#F5F9FF] to-[#DCE8FF] dark:from-[#0F1E3A] dark:to-[#0B1424] px-8 pt-8 pb-6 md:py-10">
            <img
              src={asset(EBOOK.coverSmall)}
              alt={`Sampul ebook ${EBOOK.title}`}
              width={480}
              height={681}
              className="w-[min(220px,56vw)] md:w-[250px] rounded-xl shadow-[0_28px_44px_-20px_rgba(4,26,90,0.6)]"
            />
          </div>
          <div className="p-5 sm:p-8 md:p-10">
            <div className="flex flex-wrap gap-1.5">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#E5F8EE] text-[#0F7A43] text-[11px] font-black uppercase tracking-wider px-2.5 py-1">
                <Check className="w-3.5 h-3.5" aria-hidden="true" /> Tersedia sekarang
              </span>
              <span className="rounded-full bg-[#EAF1FF] dark:bg-[#1870FF]/20 text-[#1870FF] dark:text-[#8FB5FF] text-[11px] font-bold px-2.5 py-1">Untuk orang tua</span>
              <span className="rounded-full bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 text-[11px] font-bold px-2.5 py-1">Anak 6–12 tahun</span>
            </div>
            <h2 id="ebook-feature-title" className="mt-4 text-3xl sm:text-4xl font-black leading-[1.1] tracking-tight text-[#041A5A] dark:text-white">{EBOOK.title}</h2>
            <p className="mt-2 text-base font-semibold text-[#1870FF]">{EBOOK.subtitle}</p>
            <p className="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed">{EBOOK.summary}</p>
            <ul className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2" aria-label="Ringkasan ebook">
              {FACTS.map((f) => (
                <li key={f.label} className="rounded-2xl bg-[#F5F8FF] dark:bg-white/5 px-3 py-2.5">
                  <p className="text-lg font-black text-[#041A5A] dark:text-white leading-none">{f.value}</p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-snug">{f.label}</p>
                </li>
              ))}
            </ul>
            <div className="mt-6 grid gap-2.5 sm:flex sm:flex-wrap">
              <button type="button" data-track="Free resources: minta ebook" onClick={() => setEbookOpen(true)} className={`${primaryButtonClass} h-12 sm:px-7`}>
                <Download className="w-4 h-4" aria-hidden="true" /> Dapatkan Ebook Gratis
              </button>
              <button type="button" data-track="Free resources: pratinjau ebook" onClick={() => setEbookPreview(true)}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-blue-300 px-5 text-sm font-bold text-blue-700 hover:bg-blue-50 dark:text-blue-200 dark:hover:bg-slate-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1870FF]">
                <Eye className="w-4 h-4" aria-hidden="true" /> Pratinjau
              </button>
              <button type="button" onClick={() => onNavigate('/ebook')}
                className="inline-flex h-12 items-center justify-center gap-1.5 rounded-xl px-3 text-sm font-bold text-[#1870FF] hover:underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1870FF]">
                Lihat isi lengkap <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">Gratis. Ebook dikirim ke email Anda dalam bentuk PDF.</p>
          </div>
        </div>
      </section>

      {/* Coming soon: the guide library */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14" aria-labelledby="library-title" data-track-section="Free resources: panduan">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 id="library-title" className="scroll-mt-24 text-2xl sm:text-3xl font-extrabold text-[#041A5A] dark:text-white">Panduan belajar berikutnya</h2>
            <p className="mt-1 text-slate-600 dark:text-slate-300">Sedang kami siapkan. Tekan "Kabari saya" agar Anda dihubungi saat panduannya terbit.</p>
          </div>
        </div>

        <div role="group" aria-label="Filter kategori" className="-mx-4 px-4 sm:mx-0 sm:px-0 flex gap-2 mb-7 overflow-x-auto sm:flex-wrap [scrollbar-width:none]">
          {[ALL, ...CATEGORIES].map((c) => {
            const active = filter === c;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                aria-pressed={active}
                className={`shrink-0 h-10 px-4 rounded-full text-sm font-bold border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1870FF] focus-visible:ring-offset-2 ${
                  active ? 'bg-[#1870FF] border-[#1870FF] text-white' : 'bg-white dark:bg-white/5 border-[#DCE7FB] dark:border-white/10 text-[#041A5A] dark:text-slate-200 hover:border-[#1870FF]'
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>

        <ul className="grid grid-cols-1 min-[440px]:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-7">
          {visible.map((r, i) => {
            const ready = r.available && GROWTH_ENABLED;
            return (
              <motion.li
                key={r.id}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: Math.min(i, 5) * 0.04 }}
                className="flex flex-col rounded-3xl bg-white dark:bg-[#0B1424] border border-[#E3EAF8] dark:border-white/10 p-3 sm:p-4 shadow-[0_1px_2px_rgba(4,26,90,0.04)]"
              >
                <div className="relative">
                  <img
                    src={coverUrl(r)}
                    alt={`Sampul panduan ${r.title}`}
                    loading="lazy"
                    decoding="async"
                    width={600}
                    height={800}
                    className={`w-full aspect-[3/4] rounded-2xl object-cover bg-slate-100 ${ready ? '' : 'opacity-90'}`}
                  />
                  {!ready && (
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-[#041A5A]/90 text-white text-[11px] font-black uppercase tracking-wider px-2.5 py-1">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" /> Segera hadir
                    </span>
                  )}
                </div>
                <div className="flex flex-col flex-1 pt-4 px-1 sm:px-2 pb-1">
                  <div className="flex flex-wrap gap-1.5">
                    <span className="rounded-full bg-[#EAF1FF] dark:bg-[#1870FF]/20 text-[#1870FF] dark:text-[#8FB5FF] text-[11px] font-bold px-2.5 py-1">{r.level}</span>
                    <span className="rounded-full bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 text-[11px] font-bold px-2.5 py-1">{r.audience}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-extrabold leading-snug text-[#041A5A] dark:text-white">{r.title}</h3>
                  <p className="text-sm font-semibold text-[#1870FF]">{r.subtitle}</p>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-1">{r.description}</p>
                  {ready ? (
                    <button type="button" onClick={() => setSelected(r)} aria-label={`Get Free PDF: ${r.title}`} className={`${primaryButtonClass} mt-4 w-full h-11 text-sm`}>
                      <Download className="w-4 h-4" aria-hidden="true" /> Get Free PDF
                    </button>
                  ) : (
                    <a
                      href={notifyUrl(r)}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-track={`Free resources: kabari ${r.id}`}
                      aria-label={`Kabari saya saat panduan ${r.title} tersedia (WhatsApp)`}
                      className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-blue-300 px-3 text-sm font-bold text-blue-700 hover:bg-blue-50 dark:text-blue-200 dark:hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1870FF]"
                    >
                      <BellRing className="w-4 h-4" aria-hidden="true" /> Kabari saya
                    </a>
                  )}
                </div>
              </motion.li>
            );
          })}
        </ul>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <div className="rounded-3xl bg-white dark:bg-[#0B1424] border border-[#E3EAF8] dark:border-white/10 p-6 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#041A5A] dark:text-white">Ingin anak langsung mencoba?</h2>
            <p className="mt-1 text-slate-600 dark:text-slate-300">Ikuti kelas percobaan gratis di SPI dan lihat cara anak belajar berpikir seperti programmer.</p>
          </div>
          <button type="button" onClick={() => onNavigate('/classes')} className={`${primaryButtonClass} shrink-0`}>
            <BookOpen className="w-5 h-5" aria-hidden="true" /> Lihat kelas
          </button>
        </div>
        {GROWTH_ENABLED && (
          <button type="button" onClick={() => onNavigate(PARTNER_PATH)} className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#1870FF] hover:underline">
            Program SPI Freelance Marketing Partner <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </section>

      {ebookOpen && (
        <Dialog titleId="ebook-request-title" onClose={() => setEbookOpen(false)} maxWidth="max-w-lg">
          <div data-track-section="Free resources: form ebook">
            <EbookRequestPanel titleId="ebook-request-title" onNavigate={goFromDialog} />
          </div>
        </Dialog>
      )}

      {ebookPreview && (
        <Dialog titleId="ebook-preview-title" onClose={() => setEbookPreview(false)} maxWidth="max-w-4xl">
          <div className="p-4 sm:p-6">
            <h2 id="ebook-preview-title" className="pr-12 text-xl font-bold text-[#041A5A] dark:text-white">Pratinjau: {EBOOK.title}</h2>
            <p className="mt-1 text-sm text-slate-500">3 dari {EBOOK.pages} halaman</p>
            <div className="mt-4 max-h-[65dvh] overflow-y-auto rounded-xl bg-slate-100 dark:bg-slate-900 p-3 sm:p-4 space-y-4" tabIndex={0} aria-label="Halaman pratinjau ebook">
              {EBOOK_PREVIEWS.map((pg) => (
                <img key={pg.src} src={asset(pg.src)} alt={`Halaman ${pg.label.toLowerCase()} ebook ${EBOOK.title}`} loading="lazy" className="mx-auto w-full max-w-xl rounded-lg shadow" />
              ))}
            </div>
            <button type="button" onClick={() => { setEbookPreview(false); setEbookOpen(true); }} className={`${primaryButtonClass} mt-4 w-full h-12`}>
              <Download className="w-4 h-4" aria-hidden="true" /> Dapatkan versi lengkap gratis
            </button>
          </div>
        </Dialog>
      )}

      {selected && <ResourceRegistrationModal resource={selected} onClose={() => setSelected(null)} />}
    </div>
  );
};
