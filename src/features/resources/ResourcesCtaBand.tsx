import React from 'react';
import { ArrowRight } from 'lucide-react';
import { RESOURCES, coverUrl } from './data';
import { GROWTH_ENABLED, RESOURCES_PATH } from '../growth/api';
import { primaryButtonClass } from '../growth/ui';

/** A slim call to action for relevant landing pages. Renders nothing where the growth features are switched off. */
export const ResourcesCtaBand: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  if (!GROWTH_ENABLED) return null;
  return (
    <section className="py-10 sm:py-14 bg-white dark:bg-[#070D18]" aria-labelledby="resources-band-title">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="rounded-3xl bg-[#041A5A] text-white p-6 sm:p-9 grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] items-center gap-6 overflow-hidden relative">
          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.14em] text-[#FFC928]">Free Resources</p>
            <h2 id="resources-band-title" className="mt-2 text-2xl sm:text-3xl font-extrabold leading-tight">Mulai proyek coding pertama anak di rumah</h2>
            <p className="mt-2 text-blue-100 max-w-xl">Scratch, robotika, AI, Python, dan web. Unduh PDF-nya dan mulai eksplorasi di rumah.</p>
            <button type="button" onClick={() => onNavigate(RESOURCES_PATH)} className={`${primaryButtonClass} mt-5`}>
              Pilih panduan gratis <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
          <div className="isolate flex items-center justify-center px-3 py-4" aria-hidden="true">
            {RESOURCES.slice(0, 3).map((r, i) => (
              <img key={r.id} src={coverUrl(r)} alt="" loading="lazy" className="w-[37%] shrink-0 rounded-lg object-contain shadow-[0_14px_24px_-10px_rgba(0,0,0,0.6)]" style={{ marginLeft: i ? '-7%' : undefined, zIndex: i === 1 ? 1 : 0, transform: `rotate(${(i - 1) * 6}deg)` }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};


