import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Download, ZoomIn, ZoomOut } from 'lucide-react';
import { m as motion, useReducedMotion } from 'motion/react';
import { CATEGORIES, RESOURCES, coverUrl, type Resource } from './data';
import { ResourceRegistrationModal } from './ResourceRegistrationModal';
import { asset } from '../../constants/assets';
import { Dialog } from '../growth/Dialog';
import { PARTNER_PATH } from '../growth/api';
import { primaryButtonClass } from '../growth/ui';

interface Props {
  onNavigate: (path: string) => void;
}

const ALL = 'All Resources';

/** /free-resources: the library of free guides. Browsing needs no registration; the form opens only to download. */
export const FreeResourcesPage: React.FC<Props> = ({ onNavigate }) => {
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState(ALL);
  const [selected, setSelected] = useState<Resource | null>(null);
  const [preview, setPreview] = useState<Resource | null>(null);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const visible = useMemo(() => (filter === ALL ? RESOURCES : RESOURCES.filter((r) => r.category === filter)), [filter]);

  return (
    <div className="pt-20 bg-[#F7F8FC] dark:bg-[#070D18]">
      <section className="relative overflow-hidden bg-[#041A5A] text-white">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#1870FF]/40 blur-2xl" aria-hidden="true" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <span className="inline-block rounded-full bg-[#FFC928] text-[#041A5A] text-xs font-black uppercase tracking-[0.14em] px-3 py-1.5">SPI Free Resources</span>
          <h1 className="mt-5 text-4xl sm:text-6xl font-extrabold tracking-tight">Explore. Learn. Create.</h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-blue-100 leading-relaxed">
            Discover free educational guides to help children explore programming, robotics, artificial intelligence, and digital creativity.
          </p>
          <p className="mt-3 text-sm text-blue-200/90">Lihat semua panduan tanpa perlu mendaftar. Data baru diminta saat Anda mengunduh.</p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14" aria-labelledby="library-title">
        <h2 id="library-title" className="sr-only">Perpustakaan panduan gratis</h2>

        <div role="group" aria-label="Filter kategori" className="flex flex-wrap gap-2 mb-8">
          {[ALL, ...CATEGORIES].map((c) => {
            const active = filter === c;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                aria-pressed={active}
                className={`h-10 px-4 rounded-full text-sm font-bold border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1870FF] focus-visible:ring-offset-2 ${
                  active ? 'bg-[#1870FF] border-[#1870FF] text-white' : 'bg-white dark:bg-white/5 border-[#DCE7FB] dark:border-white/10 text-[#041A5A] dark:text-slate-200 hover:border-[#1870FF]'
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>

        <ul className="grid grid-cols-1 min-[440px]:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-7">
          {visible.map((r, i) => (
            <motion.li
              key={r.id}
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: Math.min(i, 5) * 0.04 }}
              className="group flex flex-col rounded-3xl bg-white dark:bg-[#0B1424] border border-[#E3EAF8] dark:border-white/10 p-3 sm:p-4 shadow-[0_1px_2px_rgba(4,26,90,0.04)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_26px_44px_-26px_rgba(4,26,90,0.45)]"
            >
              <img
                src={coverUrl(r)}
                alt={`Sampul panduan ${r.title}`}
                loading="lazy"
                decoding="async"
                width={600}
                height={800}
                className="w-full aspect-[3/4] rounded-2xl object-cover bg-slate-100"
              />
              <div className="flex flex-col flex-1 pt-4 px-1 sm:px-2 pb-1">
                <div className="flex flex-wrap gap-1.5">
                  <span className="rounded-full bg-[#EAF1FF] dark:bg-[#1870FF]/20 text-[#1870FF] dark:text-[#8FB5FF] text-[11px] font-bold px-2.5 py-1">{r.level}</span>
                  <span className="rounded-full bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 text-[11px] font-bold px-2.5 py-1">{r.audience}</span>
                </div>
                <h3 className="mt-3 text-lg font-extrabold leading-snug text-[#041A5A] dark:text-white">{r.title}</h3>
                <p className="text-sm font-semibold text-[#1870FF]">{r.subtitle}</p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-1">{r.description}</p>
                <button type="button" onClick={() => { setZoomed(false); setPreview(r); }}
                  aria-label={`Pratinjau PDF ${r.title}`}
                  className="mt-3 min-h-11 w-full rounded-xl border border-blue-300 px-2 text-sm font-bold text-blue-700 hover:bg-blue-50 dark:text-blue-200 dark:hover:bg-slate-800">
                  Pratinjau PDF
                </button>
                <button
                  type="button"
                  onClick={() => setSelected(r)}
                  aria-label={`Get Free PDF: ${r.title}`}
                  className={`${primaryButtonClass} mt-4 w-full h-11 text-sm`}
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  Get Free PDF
                </button>
              </div>
            </motion.li>
          ))}
        </ul>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <div className="rounded-3xl bg-white dark:bg-[#0B1424] border border-[#E3EAF8] dark:border-white/10 p-6 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#041A5A] dark:text-white">Suka berbagi ilmu dan membangun relasi?</h2>
            <p className="mt-1 text-slate-600 dark:text-slate-300">Jadilah SPI Freelance Marketing Partner dan dapatkan komisi dari pendaftaran siswa.</p>
          </div>
          <button type="button" onClick={() => onNavigate(PARTNER_PATH)} className={`${primaryButtonClass} shrink-0`}>
            Lihat programnya <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </section>

      {preview && (
        <Dialog titleId="guide-preview-title" onClose={() => setPreview(null)} maxWidth="max-w-4xl">
          <div className="p-4 sm:p-6">
            <h2 id="guide-preview-title" className="pr-12 text-xl font-bold">{preview.title}</h2>
            <div className="my-3 flex flex-wrap items-center gap-x-4">
              <p className="text-sm">Halaman pertama</p>
              <button type="button" aria-pressed={zoomed} onClick={() => setZoomed(!zoomed)} className="inline-flex min-h-11 items-center gap-2 font-semibold">
                {zoomed ? <ZoomOut size={18} aria-hidden="true" /> : <ZoomIn size={18} aria-hidden="true" />}
                {zoomed ? 'Sesuaikan lebar' : 'Perbesar'}
              </button>
            </div>
            <div tabIndex={zoomed ? 0 : undefined} aria-label="Halaman pratinjau PDF" className="max-h-[65dvh] overflow-auto rounded-xl bg-slate-100 dark:bg-slate-900">
              <img src={asset(`resources/previews/${preview.filename.replace(/\.pdf$/i, '.webp')}`)}
                alt={`Halaman pertama panduan ${preview.title}`}
                className={zoomed ? 'mx-auto w-[880px] max-w-none' : 'mx-auto w-full max-w-xl'} />
            </div>
          </div>
        </Dialog>
      )}
      {selected && <ResourceRegistrationModal resource={selected} onClose={() => setSelected(null)} />}
    </div>
  );
};

