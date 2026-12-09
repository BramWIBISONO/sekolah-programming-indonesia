import React from 'react';
import { ArrowRight } from 'lucide-react';
import { asset } from '../../constants/assets';
import { EbookForm } from './EbookForm';
import { EBOOK } from './content';

/**
 * The first slide of the opening pop-up: the free ebook, with a short form right here, so a visitor can ask for the book
 * without leaving the page they came to see.
 * The cover sits beside the title, so the fields and the button are on the first screen on a phone as well as on a laptop.
 */
export const EbookSlide: React.FC<{ onClose: () => void; onNavigate: (path: string) => void }> = ({ onClose, onNavigate }) => {
  const go = (path: string) => {
    onClose();
    onNavigate(path);
  };
  return (
    <div data-track-section="Popup ebook">
      <div className="px-5 pb-4 pt-5 sm:px-8 sm:pb-6 sm:pt-7">
        <div className="flex items-center gap-4 pr-10 sm:gap-5 sm:pr-8">
          <img
            src={asset(EBOOK.coverSmall)}
            alt={`Sampul ebook ${EBOOK.title}`}
            width={480}
            height={681}
            className="w-[84px] shrink-0 rounded-lg shadow-[0_14px_24px_-12px_rgba(4,26,90,0.6)] sm:w-[120px] sm:rounded-xl"
          />
          <div className="min-w-0 space-y-1.5 sm:space-y-2.5">
            <p className="inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-[#1870FF] sm:text-xs">
              <span className="h-[3px] w-5 rounded-full bg-[#1870FF]" aria-hidden="true" />
              {EBOOK.eyebrow}
            </p>
            <h2 id="ebook-popup-title" className="text-2xl font-black leading-[1.1] tracking-tight text-[#041A5A] sm:text-3xl">{EBOOK.title}</h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              {EBOOK.summary}
            </p>
          </div>
        </div>
        <div className="mt-4 sm:mt-5">
          <EbookForm compact onNavigate={go} />
        </div>
        <button
          type="button"
          data-track="Popup ebook: lihat isi"
          onClick={() => go('/ebook')}
          className="mx-auto mt-1 flex min-h-11 cursor-pointer items-center gap-1.5 rounded text-sm font-bold text-[#1870FF] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1870FF]"
        >
          Lihat isi ebook <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
