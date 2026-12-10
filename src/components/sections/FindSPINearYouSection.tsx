import React, { useState } from 'react';
import { ArrowUpRight, Check, MapPin, MessageCircle, Monitor, Navigation } from 'lucide-react';
import { useLanguage } from '../../i18n';
import { SPI_LOCATIONS, locationName, mapsSearchUrl } from '../../data/locations';
import { CITY_PAGES } from '../../data/cityPages';
import { openSpiWhatsApp } from '../../utils/whatsapp';

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

const LOCATIONS = SPI_LOCATIONS.map((loc) => {
  const page = CITY_PAGES.find((c) => c.location.id === loc.id);
  return {
    id: loc.id,
    city: loc.city,
    name: locationName(loc),
    address: loc.address,
    area: page?.area ?? loc.city,
    path: page?.path,
    mapsHref: mapsSearchUrl(loc),
    embed: `https://www.google.com/maps?q=${encodeURIComponent(loc.address)}&z=16&output=embed`,
  };
});

interface Props {
  onNavigate?: (path: string) => void;
}

/** Store-locator style: pick a city, see it on the map with directions, its branch page and WhatsApp. */
export const FindSPINearYouSection: React.FC<Props> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const [selectedId, setSelectedId] = useState<string>(LOCATIONS[0].id);
  const loc = LOCATIONS.find((l) => l.id === selectedId) ?? LOCATIONS[0];

  return (
    <section id="find-spi-section" className="scroll-mt-20 bg-white py-8 sm:py-20 dark:bg-[#0A1222]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-3 sm:gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-[#1870FF]">
              <MapPin className="h-4 w-4" aria-hidden="true" /> {t('find.eyebrow')}
            </p>
            <h2 className="mt-2 text-3xl font-black leading-tight tracking-tight text-[#041A5A] sm:text-4xl dark:text-white">{t('find.heading')}</h2>
            <p className="mt-1 text-[13px] leading-relaxed text-slate-500 sm:mt-2 sm:text-base dark:text-slate-400">{t('find.desc')}</p>
          </div>
          <dl className="hidden shrink-0 gap-2 sm:flex">
            <div className="rounded-2xl bg-[#F1F6FF] px-4 py-2.5 dark:bg-white/5">
              <dt className="sr-only">{t('find.stat_branches')}</dt>
              <dd className="text-lg font-black leading-none text-[#1870FF]">{LOCATIONS.length} <span className="text-xs font-bold text-slate-500">{t('find.stat_branches')}</span></dd>
            </div>
            <div className="flex items-center gap-1.5 rounded-2xl bg-[#F1F6FF] px-4 py-2.5 text-xs font-bold text-[#041A5A] dark:bg-white/5 dark:text-slate-200">
              <Monitor className="h-4 w-4 text-[#1870FF]" aria-hidden="true" /> {t('find.stat_online')}
            </div>
          </dl>
        </div>

        <div className="mt-4 grid gap-3 sm:mt-8 sm:gap-4 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-6">
          {/* City picker: chips on phones, a list on desktop */}
          <div role="tablist" aria-label={t('find.heading')} className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0 lg:flex-col lg:gap-2 lg:overflow-visible">
            {LOCATIONS.map((l) => {
              const active = l.id === selectedId;
              return (
                <button
                  key={l.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedId(l.id)}
                  className={`group flex shrink-0 cursor-pointer items-center gap-3 rounded-full px-3.5 py-1.5 text-left transition lg:rounded-2xl lg:p-4 ${active ? 'bg-[#1870FF] text-white shadow-[0_14px_30px_-18px_rgba(24,112,255,0.9)] lg:bg-[#F1F6FF] lg:text-[#041A5A] lg:shadow-none lg:ring-2 lg:ring-[#1870FF] dark:lg:bg-white/5 dark:lg:text-white' : 'bg-[#F6F8FC] text-[#041A5A] ring-1 ring-slate-200 hover:ring-[#1870FF] lg:bg-white dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-700'}`}
                >
                  <span className={`hidden h-10 w-10 shrink-0 place-items-center rounded-xl lg:grid ${active ? 'bg-[#1870FF] text-white' : 'bg-[#F1F6FF] text-[#1870FF] dark:bg-white/10'}`}>
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block whitespace-nowrap text-[13px] font-bold sm:text-sm sm:font-black lg:text-[15px]">SPI {l.city}</span>
                    <span className={`hidden truncate text-xs lg:block ${active ? 'text-[#1870FF]' : 'text-slate-500'}`}>{l.area}</span>
                  </span>
                  <ArrowUpRight className={`ml-auto hidden h-4 w-4 shrink-0 transition lg:block ${active ? 'text-[#1870FF]' : 'text-slate-300 group-hover:text-[#1870FF]'}`} aria-hidden="true" />
                </button>
              );
            })}
            <p className="hidden items-start gap-2 rounded-2xl p-3 text-xs leading-relaxed text-slate-500 lg:flex">
              <Monitor className="mt-0.5 h-4 w-4 shrink-0 text-[#1870FF]" aria-hidden="true" /> {t('find.online_note')}
            </p>
          </div>

          {/* Selected branch */}
          <div role="tabpanel" key={loc.id} className="spi-panel-in overflow-hidden rounded-2xl sm:rounded-3xl bg-white sm:shadow-[0_30px_60px_-40px_rgba(4,26,90,0.45)] ring-1 ring-slate-100 dark:bg-slate-900 dark:ring-slate-800">
            <div className="relative bg-[#EAF1FF]">
              <iframe src={loc.embed} title={`Peta ${loc.name}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="block h-40 w-full border-0 sm:h-72" />
            </div>
            <div className="p-4 sm:p-7">
              <div className="flex flex-wrap gap-1.5">
                {[t('find.tag_inperson'), t('find.stat_online'), t('find.tag_trial')].map((tag) => (
                  <span key={tag} className="inline-flex items-center gap-1 rounded-full bg-[#F1F6FF] px-2.5 py-1 text-[11px] font-bold text-[#1870FF] dark:bg-white/10 dark:text-blue-200">
                    <Check className="h-3 w-3" aria-hidden="true" /> {tag}
                  </span>
                ))}
              </div>
              <h3 className="mt-2.5 text-[15px] font-black leading-snug text-[#041A5A] sm:mt-3 sm:text-2xl dark:text-white">{loc.name}</h3>
              <p className="mt-1 text-[12.5px] leading-relaxed text-slate-500 sm:mt-1.5 sm:text-sm sm:text-slate-600 dark:text-slate-300">{loc.address}</p>
              <div className="mt-3.5 grid grid-cols-2 gap-2 sm:mt-5 sm:grid-cols-3 max-sm:[&>*]:h-10! max-sm:[&>*]:text-[12.5px]! max-sm:[&>*]:px-2! max-sm:[&>*]:whitespace-nowrap [&>*:first-child]:col-span-2 sm:[&>*:first-child]:col-span-1">
                <a href={loc.mapsHref} target="_blank" rel="noopener noreferrer" data-track={`Lokasi - Maps ${loc.city}`} className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#1870FF] px-4 text-sm font-bold text-white transition hover:bg-[#1059D4]">
                  <Navigation className="h-4 w-4" aria-hidden="true" /> {t('find.directions')}
                </a>
                {loc.path && (
                  <a
                    href={BASE + loc.path}
                    onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate(loc.path!); } }}
                    data-track={`Lokasi - Halaman ${loc.city}`}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#F1F6FF] px-4 text-sm font-bold text-[#1870FF] ring-1 ring-blue-100 transition hover:ring-[#1870FF] dark:bg-white/10 dark:text-blue-200 dark:ring-white/10"
                  >
                    {t('find.branch_page')} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
                <button type="button" data-track={`Lokasi - WhatsApp ${loc.city}`} onClick={() => openSpiWhatsApp(`Halo SPI ${loc.city}, saya ingin tahu jadwal kelas dan mencoba kelas gratis.`)} className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-4 text-sm font-bold text-[#041A5A] ring-1 ring-slate-200 transition hover:ring-[#1870FF] dark:bg-transparent dark:text-white dark:ring-slate-700">
                  <MessageCircle className="h-4 w-4 text-[#1870FF]" aria-hidden="true" /> {t('find.ask')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
