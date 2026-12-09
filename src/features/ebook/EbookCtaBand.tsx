import React from 'react';
import { ArrowRight } from 'lucide-react';
import { asset } from '../../constants/assets';
import { EBOOK } from './content';

/** A band on the home page that sends parents to the free ebook page. */
export const EbookCtaBand: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => (
  <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14" aria-labelledby="ebook-band-title" data-track-section="Ebook gratis">
    <div className="grid items-center gap-6 overflow-hidden rounded-[28px] bg-gradient-to-br from-[#1059D4] to-[#1870FF] p-6 text-white sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-10 sm:p-10">
      <img
        src={asset(EBOOK.coverSmall)}
        width={480}
        height={681}
        loading="lazy"
        decoding="async"
        alt={`Sampul ebook ${EBOOK.title}`}
        className="mx-auto w-[150px] rounded-xl shadow-[0_24px_40px_-18px_rgba(0,0,0,0.55)] ring-1 ring-white/20 sm:w-[190px]"
      />
      <div className="text-center sm:text-left">
        <p className="inline-flex rounded-full bg-[#FFC928] px-3 py-1.5 text-xs font-black uppercase tracking-[0.14em] text-[#041A5A]">{EBOOK.eyebrow}</p>
        <h2 id="ebook-band-title" className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-balance sm:text-4xl">{EBOOK.title}</h2>
        <p className="mt-2 text-base leading-relaxed text-blue-100 sm:text-lg">
          {EBOOK.subtitle}. {EBOOK.summary}
        </p>
        <button
          type="button"
          data-track="Ebook gratis (beranda)"
          onClick={() => onNavigate('/ebook')}
          className="mt-5 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#FFC928] px-6 text-[15px] font-bold text-[#041A5A] transition-colors hover:bg-yellow-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1870FF]"
        >
          Dapatkan ebook gratis <ArrowRight className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  </section>
);
