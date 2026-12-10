import React, { useState } from 'react';
import { ArrowRight, Check, ChevronDown, Compass, MapPin, MessageCircle, Monitor, Navigation } from 'lucide-react';
import { CITY_PAGES, CORE_CLASSES, HOW_TO_START, type CityPage as CityPageData } from '../../data/cityPages';
import { locationName, mapsSearchUrl } from '../../data/locations';
import { openSpiWhatsApp } from '../../utils/whatsapp';

interface CityPageProps {
  page: CityPageData;
  onOpenTrial: () => void;
  onNavigate: (path: string) => void;
}

/** Landing page for one SPI branch ("kursus coding anak di {kota}"). Indonesian, like the articles. */
export const CityPage: React.FC<CityPageProps> = ({ page, onOpenTrial, onNavigate }) => {
  const [openFaq, setOpenFaq] = useState(0);
  const city = page.location.city;
  const others = CITY_PAGES.filter((p) => p.slug !== page.slug);
  const wa = () => openSpiWhatsApp(`Halo SPI ${city}, saya ingin tahu jadwal kelas coding/robotik anak dan mencoba kelas gratis.`);

  return (
    <div className="bg-white text-[#0B1220] dark:bg-[#070D18] dark:text-slate-100">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#041A5A] via-[#0B3C95] to-[#1870FF] px-4 pb-16 pt-12 text-white sm:px-6 sm:pb-20 sm:pt-20">
        <div aria-hidden="true" className="absolute -right-24 -top-24 size-80 rounded-full bg-[#38BDF8]/25 blur-3xl" />
        <div className="relative mx-auto max-w-5xl">
          <nav aria-label="Breadcrumb" className="text-xs font-semibold text-blue-100/80">
            <button type="button" onClick={() => onNavigate('/')} className="cursor-pointer hover:text-white">Beranda</button>
            <span className="mx-2">/</span>
            <span>Lokasi</span>
            <span className="mx-2">/</span>
            <span className="text-white">{city}</span>
          </nav>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-black uppercase tracking-wider ring-1 ring-white/25">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> SPI {city} · {page.area}
          </p>
          <h1 className="mt-4 max-w-3xl text-balance text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl">{page.h1}</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-blue-50/90 sm:text-lg">{page.intro}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <button type="button" data-track={`Coba Gratis (kota ${city})`} onClick={onOpenTrial} className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#FFC928] px-6 font-black text-[#041A5A] shadow-lg hover:bg-yellow-300">
              Coba Kelas Gratis <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button type="button" data-track={`WhatsApp (kota ${city})`} onClick={wa} className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-2xl border border-white/40 bg-white/10 px-6 font-bold hover:bg-white/20">
              <MessageCircle className="h-4 w-4" aria-hidden="true" /> Tanya jadwal via WhatsApp
            </button>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-5xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.35fr_1fr] lg:py-20">
        <div className="space-y-12">
          <section>
            <h2 className="text-2xl font-black text-[#041A5A] dark:text-white sm:text-3xl">Yang dipelajari anak di SPI {city}</h2>
            <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-300">Kurikulum SPI Core bertahap: dari logika tanpa layar, coding berbasis blok, robotik, aplikasi HP, sampai Python, web, Internet of Things, dan data science.</p>
            <ol className="mt-6 space-y-3">
              {CORE_CLASSES.map((c, i) => (
                <li key={c.name} className="flex gap-3 rounded-2xl bg-[#F4F8FF] p-4 dark:bg-white/5">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-[#1870FF] text-xs font-black text-white">{i + 1}</span>
                  <div>
                    <h3 className="font-black text-[#041A5A] dark:text-white">{c.name}</h3>
                    {c.desc && <p className="mt-0.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{c.desc}</p>}
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
              Untuk remaja dan dewasa juga ada <button type="button" onClick={() => onNavigate('/program/spi-lab')} className="cursor-pointer font-bold text-[#1870FF] hover:underline">SPI Lab</button> (AI for work, produktivitas, desain) dan <button type="button" onClick={() => onNavigate('/program/spi-engineering')} className="cursor-pointer font-bold text-[#1870FF] hover:underline">SPI Engineering</button> (software, AI, data).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-[#041A5A] dark:text-white sm:text-3xl">Cara mulai belajar</h2>
            <ol className="mt-5 space-y-3">
              {HOW_TO_START.map((step, i) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-500 text-white"><Check className="h-3.5 w-3.5" aria-hidden="true" /></span>
                  <p className="leading-relaxed text-slate-700 dark:text-slate-200"><span className="font-black">Langkah {i + 1}.</span> {step}</p>
                </li>
              ))}
            </ol>
            <button type="button" onClick={() => onNavigate('/discover')} className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-2xl border border-blue-200 px-5 py-3 text-sm font-bold text-[#1870FF] hover:border-[#1870FF] dark:border-slate-700">
              <Compass className="h-4 w-4" aria-hidden="true" /> Belum yakin kelas mana? Coba Penasihat Program
            </button>
          </section>

          <section>
            <h2 className="text-2xl font-black text-[#041A5A] dark:text-white sm:text-3xl">Pertanyaan orang tua di {city}</h2>
            <div className="mt-5 divide-y divide-slate-100 rounded-2xl border border-slate-100 dark:divide-slate-800 dark:border-slate-800">
              {page.faq.map((f, i) => (
                <div key={f.q}>
                  <h3>
                    <button type="button" aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? -1 : i)} className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left font-bold text-[#041A5A] dark:text-white">
                      {f.q}
                      <ChevronDown className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} aria-hidden="true" />
                    </button>
                  </h3>
                  {openFaq === i && <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{f.a}</p>}
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-[0_24px_50px_-34px_rgba(4,26,90,0.45)] dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-black uppercase tracking-wider text-[#1870FF]">Alamat cabang</p>
            <p className="mt-2 font-black text-[#041A5A] dark:text-white">{locationName(page.location)}</p>
            <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{page.location.address}</p>
            <a href={mapsSearchUrl(page.location)} target="_blank" rel="noopener noreferrer" data-track={`Maps (kota ${city})`} className="mt-4 inline-flex h-11 items-center gap-2 rounded-xl bg-[#EAF1FF] px-4 text-sm font-bold text-[#1870FF] hover:bg-[#dbe8ff]">
              <Navigation className="h-4 w-4" aria-hidden="true" /> Buka di Google Maps
            </a>
          </div>
          <div className="rounded-3xl bg-[#F4F8FF] p-6 dark:bg-white/5">
            <p className="flex items-center gap-2 font-black text-[#041A5A] dark:text-white"><Monitor className="h-4 w-4 text-[#1870FF]" aria-hidden="true" /> Bisa juga online</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">Rumah jauh dari cabang? Kelas online memakai kurikulum yang sama.</p>
          </div>
          <div>
            <p className="text-xs font-black uppercase tracking-wider text-slate-500">Cabang SPI lainnya</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {others.map((p) => (
                <li key={p.slug}>
                  <a href={p.path} onClick={(e) => { e.preventDefault(); onNavigate(p.path); }} className="inline-flex rounded-full border border-slate-200 px-3 py-1.5 text-sm font-bold text-[#041A5A] hover:border-[#1870FF] hover:text-[#1870FF] dark:border-slate-700 dark:text-slate-200">
                    {p.location.city}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
};
