import React from 'react';
import { ArrowRight } from 'lucide-react';
import { asset } from '../../constants/assets';
import { RESOURCES, coverUrl } from '../../features/resources/data';
import { RESOURCES_PATH } from '../../features/growth/api';

/** Two more slides for the opening pop-up, built like the AI Literacy slide: a picture on top, then label, title, text, one clear action. */

const EYEBROW = 'inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-[#1870FF] sm:text-xs';
const TITLE = 'text-3xl font-black leading-[1.08] tracking-tight text-[#041A5A] sm:text-4xl';
const BODY = 'text-sm leading-relaxed text-slate-600 sm:text-base';
const CTA =
  'group inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#1870FF] px-6 font-bold text-white shadow-[0_18px_36px_-16px_rgba(24,112,255,0.85)] transition-colors hover:bg-[#1059D4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1870FF] focus-visible:ring-offset-2';

const Eyebrow: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className={EYEBROW}>
    <span className="h-[3px] w-5 rounded-full bg-[#1870FF]" aria-hidden="true" />
    {children}
  </p>
);

/** Free learning guides: three covers fanned over a blue scene. */
export const ResourcesSlide: React.FC<{ onClose: () => void; onNavigate: (path: string) => void }> = ({ onClose, onNavigate }) => {
  const covers = RESOURCES.slice(0, 3);
  return (
    <>
      <div className="relative h-[218px] overflow-hidden bg-gradient-to-br from-[#041A5A] via-[#0A2C86] to-[#1870FF] sm:h-[246px]" aria-hidden="true">
        <div className="absolute -right-10 -top-12 size-52 rounded-full bg-white/10" />
        <div className="absolute -bottom-16 -left-10 size-56 rounded-full bg-[#22D3EE]/20 blur-2xl" />
        <div className="absolute inset-0 flex items-center justify-center">
          {covers.map((r, i) => (
            <img
              key={r.id}
              src={coverUrl(r)}
              alt=""
              className="h-[84%] w-auto rounded-lg object-contain shadow-[0_18px_28px_-10px_rgba(0,0,0,0.65)]"
              style={{ marginLeft: i ? '-2.2rem' : 0, zIndex: i === 1 ? 2 : 1, transform: `rotate(${(i - 1) * 7}deg) translateY(${i === 1 ? '-4px' : '6px'})` }}
            />
          ))}
        </div>
      </div>
      <div className="space-y-4 px-6 pb-6 pt-5 sm:px-8">
        <Eyebrow>Free Resources</Eyebrow>
        <div className="space-y-3">
          <h2 id="resources-popup-title" className={TITLE}>Panduan belajar gratis untuk anak Anda</h2>
          <p className={BODY}>Pilih panduan Scratch, robotika, atau AI. Unduh PDF-nya dan mulai belajar bersama anak di rumah.</p>
        </div>
        <button type="button" className={CTA} onClick={() => { onClose(); onNavigate(RESOURCES_PATH); }}>
          Lihat panduan gratis
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </button>
      </div>
    </>
  );
};

/** The Free Trial poster, shown whole on a soft background so none of its text is cropped. */
export const TrialPosterSlide: React.FC<{ onClose: () => void; onOpenTrial: () => void }> = ({ onClose, onOpenTrial }) => (
  <>
    <div className="flex h-[clamp(176px,33dvh,350px)] items-center justify-center overflow-hidden bg-gradient-to-b from-[#F5F9FF] to-[#DCE8FF] px-6 pt-4 sm:h-[300px] sm:pt-5">
      <img
        src={asset('assets/brand/prepare-tomorrows-innovators.webp')}
        alt="SPI Free Trial: Siapkan anak untuk masa depan. Promo, diskon 50% biaya pendaftaran, dan diskon pembayaran SPP."
        className="h-full w-auto max-w-full rounded-t-2xl object-contain object-top shadow-[0_24px_40px_-18px_rgba(4,26,90,0.55)]"
        width={1092}
        height={1440}
      />
    </div>
    <div className="space-y-3 px-5 pb-5 pt-4 sm:space-y-4 sm:px-8 sm:pb-6 sm:pt-5">
      <Eyebrow>Free Trial</Eyebrow>
      <div className="space-y-3">
        <h2 id="trial-popup-title" className={TITLE}>Coba kelas gratis di SPI</h2>
        <p className={BODY}>Kenali cara belajar SPI lebih dulu. Dapatkan promo, diskon 50% biaya pendaftaran, dan diskon pembayaran SPP.</p>
      </div>
      <button type="button" className={CTA} onClick={() => { onClose(); onOpenTrial(); }}>
        Daftar trial gratis
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </button>
    </div>
  </>
);
