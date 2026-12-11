import React, { useState } from 'react';
import { ArrowRight, BookOpen, Check, Download } from 'lucide-react';
import { Dialog } from '../growth/Dialog';
import { asset } from '../../constants/assets';
import { Book3D } from './Book3D';
import { EbookRequestPanel } from './EbookRequestPanel';
import { EBOOK } from './content';

const POINTS = ['30 halaman, bisa dibaca dalam satu sore', '6 aktivitas tanpa komputer untuk anak 6–12 tahun', 'Gratis, dikirim ke email dalam bentuk PDF'];

/** A band on the home page: the free ebook shown as a real book, with the request form one tap away. */
export const EbookCtaBand: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  const [open, setOpen] = useState(false);
  const go = (path: string) => { setOpen(false); onNavigate(path); };
  return (
    <section className="mx-auto max-w-6xl px-4 py-5 sm:px-6 sm:py-14" aria-labelledby="ebook-band-title" data-track-section="Ebook gratis">
      {/* Phones: book and text side by side on a light card */}
      <div className="flex items-center gap-4 overflow-hidden rounded-2xl bg-[#EEF4FF] p-4 sm:hidden dark:bg-white/5">
        <button type="button" onClick={() => setOpen(true)} aria-label={`Dapatkan ebook ${EBOOK.title}`} className="shrink-0 cursor-pointer pl-1">
          <Book3D cover={EBOOK.coverSmall} alt={`Sampul ebook ${EBOOK.title}`} widthClass="w-[88px]" />
        </button>
        <div className="min-w-0 flex-1">
          <p className="text-[11.5px] font-bold text-[#1870FF]">{EBOOK.eyebrow}</p>
          <h2 className="mt-0.5 text-[16px] font-black leading-tight text-[#041A5A] dark:text-white">{EBOOK.title}</h2>
          <p className="mt-1 text-[12.5px] leading-snug text-slate-600 dark:text-slate-300">30 halaman, 6 aktivitas tanpa komputer.</p>
          <div className="mt-3 flex items-center gap-3">
            <button type="button" data-track="Ebook gratis (beranda HP): minta" onClick={() => setOpen(true)} className="h-10 cursor-pointer rounded-full bg-[#1870FF] px-4 text-[12.5px] font-bold text-white transition-transform active:scale-[0.98]">Minta ebook</button>
            <button type="button" data-track="Ebook gratis (beranda HP): lihat isi" onClick={() => onNavigate('/ebook')} className="h-10 cursor-pointer text-[12.5px] font-bold text-[#1870FF]">Lihat isi</button>
          </div>
        </div>
      </div>

      <div className="relative hidden items-center gap-8 overflow-hidden rounded-[28px] sm:grid bg-gradient-to-br from-[#0B3FA8] via-[#1059D4] to-[#1870FF] px-6 pb-8 pt-10 text-white sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-12 sm:p-12">
        <span aria-hidden="true" className="absolute -left-20 -top-24 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
        <span aria-hidden="true" className="absolute -bottom-28 right-10 h-72 w-72 rounded-full bg-[#FFC928]/15 blur-3xl" />

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Dapatkan ebook ${EBOOK.title}`}
          className="relative mx-auto cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:ml-4"
        >
          <Book3D cover={EBOOK.coverSmall} alt={`Sampul ebook ${EBOOK.title}`} widthClass="w-[160px] sm:w-[200px] lg:w-[220px]" />
          <span className="absolute -right-4 -top-3 rotate-12 rounded-full bg-[#FFC928] px-3 py-1.5 text-xs font-black uppercase tracking-wider text-[#041A5A] shadow-lg">Gratis</span>
        </button>

        <div className="relative text-center sm:text-left">
          <p className="inline-flex rounded-full bg-[#FFC928] px-3 py-1.5 text-xs font-black uppercase tracking-[0.14em] text-[#041A5A]">{EBOOK.eyebrow}</p>
          <h2 id="ebook-band-title" className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-balance sm:text-4xl">{EBOOK.title}</h2>
          <p className="mt-2 text-base leading-relaxed text-blue-100 sm:text-lg">{EBOOK.subtitle}.</p>
          <ul className="mx-auto mt-4 grid max-w-md gap-2 text-left sm:mx-0">
            {POINTS.map((p) => (
              <li key={p} className="flex items-start gap-2.5 text-[15px] text-white/95">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-white/20"><Check className="size-3.5" aria-hidden="true" /></span>
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-6 grid gap-2.5 sm:flex sm:flex-wrap sm:items-center">
            <button
              type="button"
              data-track="Ebook gratis (beranda): minta"
              onClick={() => setOpen(true)}
              className="inline-flex h-13 min-h-12 items-center justify-center gap-2 rounded-xl bg-[#FFC928] px-7 text-base font-extrabold text-[#041A5A] shadow-[0_14px_28px_-14px_rgba(0,0,0,0.6)] transition-colors hover:bg-yellow-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1870FF]"
            >
              <Download className="size-5" aria-hidden="true" /> Dapatkan Ebook Gratis
            </button>
            <button
              type="button"
              data-track="Ebook gratis (beranda): lihat isi"
              onClick={() => onNavigate('/ebook')}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/40 px-5 text-[15px] font-bold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <BookOpen className="size-4" aria-hidden="true" /> Lihat isi buku <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {open && (
        <Dialog titleId="ebook-band-dialog-title" onClose={() => setOpen(false)} maxWidth="max-w-lg">
          <div data-track-section="Ebook gratis (beranda): form">
            <EbookRequestPanel titleId="ebook-band-dialog-title" onNavigate={go} />
          </div>
        </Dialog>
      )}
    </section>
  );
};
