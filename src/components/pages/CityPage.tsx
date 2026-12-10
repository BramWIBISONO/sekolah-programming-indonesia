import React, { useState } from 'react';
import {
  ArrowRight, ArrowUpRight, BadgeCheck, Building2, Check, ChevronDown, ClipboardCheck, Compass, FileText, MapPin,
  MessageCircle, Monitor, Navigation, Play, Sparkles,
} from 'lucide-react';
import { CITY_PAGES, CITY_PROGRAMS, HOW_TO_START, type CityPage as CityPageData, type CityProgram } from '../../data/cityPages';
import { locationName, mapsSearchUrl } from '../../data/locations';
import { openSpiWhatsApp } from '../../utils/whatsapp';

interface CityPageProps {
  page: CityPageData;
  onOpenTrial: () => void;
  onNavigate: (path: string) => void;
}

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

type Tone = CityProgram['groups'][number]['tone'];
const TONE: Record<Tone, { chip: string; dot: string; ring: string }> = {
  amber: { chip: 'bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-200', dot: 'bg-amber-500', ring: 'hover:ring-amber-300' },
  blue: { chip: 'bg-blue-100 text-blue-800 dark:bg-blue-400/15 dark:text-blue-200', dot: 'bg-[#1870FF]', ring: 'hover:ring-blue-300' },
  violet: { chip: 'bg-violet-100 text-violet-800 dark:bg-violet-400/15 dark:text-violet-200', dot: 'bg-violet-500', ring: 'hover:ring-violet-300' },
  slate: { chip: 'bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200', dot: 'bg-[#1870FF]', ring: 'hover:ring-blue-300' },
};

const STEP_ICONS = [ClipboardCheck, MessageCircle, Sparkles, FileText];

const mapEmbedUrl = (page: CityPageData) =>
  `https://www.google.com/maps?q=${encodeURIComponent(page.location.address)}&z=16&output=embed`;

const Eyebrow: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="text-xs font-black uppercase tracking-[0.18em] text-[#1870FF]">{children}</p>
);

/** Landing page for one SPI branch ("kursus coding anak di {kota}"). Indonesian, like the articles. */
export const CityPage: React.FC<CityPageProps> = ({ page, onOpenTrial, onNavigate }) => {
  const [openFaq, setOpenFaq] = useState(0);
  const [tab, setTab] = useState<CityProgram['key']>('core');
  const program = CITY_PROGRAMS.find((p) => p.key === tab) ?? CITY_PROGRAMS[0];
  const staged = program.groups.length > 1;
  const city = page.location.city;
  const others = CITY_PAGES.filter((p) => p.slug !== page.slug);
  const wa = () => openSpiWhatsApp(`Halo SPI ${city}, saya ingin tahu jadwal kelas dan mencoba kelas gratis.`);
  const go = (path: string) => (e: React.MouseEvent) => { e.preventDefault(); onNavigate(path); };

  return (
    <div className="bg-[#F6F8FC] text-[#0B1220] dark:bg-[#070D18] dark:text-slate-100">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#041A5A] text-white">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_80%_at_85%_10%,rgba(56,189,248,0.35),transparent_60%),radial-gradient(50%_60%_at_0%_100%,rgba(24,112,255,0.55),transparent_60%)]" />
        <div aria-hidden="true" className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:44px_44px]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-20 pt-8 sm:px-6 sm:pt-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:pb-28">
          <div>
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-semibold text-blue-100/75">
              <a href={`${BASE}/`} onClick={go('/')} className="hover:text-white">Beranda</a>
              <span aria-hidden="true">/</span>
              <span>Lokasi</span>
              <span aria-hidden="true">/</span>
              <span className="text-white">{city}</span>
            </nav>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold ring-1 ring-white/20 backdrop-blur">
              <MapPin className="h-3.5 w-3.5 text-[#FFC928]" aria-hidden="true" /> SPI {city} · {page.area}
            </p>
            <h1 className="mt-4 text-balance text-4xl font-black leading-[1.06] tracking-tight sm:text-5xl lg:text-[56px]">
              Kursus Coding & Robotik Anak di <span className="text-[#FFC928]">{city}</span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-blue-50/85 sm:text-lg">{page.intro}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button type="button" data-track={`Coba Gratis (kota ${city})`} onClick={onOpenTrial} className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#FFC928] px-6 font-black text-[#041A5A] shadow-[0_12px_30px_-10px_rgba(255,201,40,0.7)] transition hover:-translate-y-0.5 hover:bg-yellow-300">
                Coba Kelas Gratis <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button type="button" data-track={`WhatsApp (kota ${city})`} onClick={wa} className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-2xl bg-white/10 px-6 font-bold ring-1 ring-white/30 backdrop-blur transition hover:bg-white/20">
                <MessageCircle className="h-4 w-4" aria-hidden="true" /> Tanya jadwal via WhatsApp
              </button>
            </div>
            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-blue-50/90">
              {['Kelas percobaan gratis', 'Tatap muka & online', 'Laporan di setiap level'].map((t) => (
                <li key={t} className="flex items-center gap-1.5"><BadgeCheck className="h-4 w-4 text-emerald-300" aria-hidden="true" /> {t}</li>
              ))}
            </ul>
          </div>

          {/* Right: the branch reel when there is one, otherwise a card with the branch and what to expect. */}
          <div className="mx-auto w-full max-w-[340px] lg:max-w-[360px]">
            {page.videoUrl ? (
              <figure className="relative">
                <div aria-hidden="true" className="absolute -inset-4 rounded-[2.6rem] bg-gradient-to-br from-[#FFC928]/40 via-[#38BDF8]/30 to-transparent blur-2xl" />
                <div className="relative overflow-hidden rounded-[2rem] bg-black p-1.5 shadow-2xl ring-1 ring-white/20">
                  <div className="overflow-hidden rounded-[1.6rem] bg-white">
                    <iframe
                      src={`${page.videoUrl}embed/`}
                      title={`Video SPI ${city} di Instagram`}
                      loading="lazy"
                      allow="autoplay; encrypted-media; picture-in-picture"
                      allowFullScreen
                      className="block aspect-[9/16] w-full border-0"
                    />
                  </div>
                </div>
                <figcaption className="relative mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs font-semibold text-blue-100/80">
                  <span className="inline-flex items-center gap-1.5"><Play className="h-3.5 w-3.5" aria-hidden="true" /> Video dari SPI {city}</span>
                  <a href={page.videoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 text-white underline-offset-2 hover:underline">
                    Buka di Instagram <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </figcaption>
              </figure>
            ) : (
              <div className="rounded-[1.75rem] bg-white/10 p-5 ring-1 ring-white/20 backdrop-blur-md sm:p-6">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FFC928]"><MapPin className="h-3.5 w-3.5" aria-hidden="true" /> Cabang {city}</p>
                <p className="mt-2 text-lg font-black leading-snug">{locationName(page.location)}</p>
                <p className="mt-1 text-sm leading-relaxed text-blue-100/85">{page.placeNote}</p>
                <ul className="mt-5 space-y-2.5">
                  {[
                    { icon: Sparkles, t: 'Kelas percobaan gratis untuk melihat level awal anak' },
                    { icon: Building2, t: 'Kelas tatap muka di cabang, atau online' },
                    { icon: FileText, t: 'Student report untuk orang tua di akhir level' },
                  ].map(({ icon: Icon, t }) => (
                    <li key={t} className="flex items-center gap-3 rounded-2xl bg-white/10 p-3 text-sm font-semibold ring-1 ring-white/10">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-white/15"><Icon className="h-4 w-4" aria-hidden="true" /></span>{t}
                    </li>
                  ))}
                </ul>
                <a href={mapsSearchUrl(page.location)} target="_blank" rel="noopener noreferrer" data-track={`Maps hero (kota ${city})`} className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-white text-sm font-bold text-[#041A5A] hover:bg-blue-50">
                  <Navigation className="h-4 w-4" aria-hidden="true" /> Petunjuk arah ke cabang
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Quick facts, overlapping the hero */}
      <div className="relative z-10 mx-auto -mt-12 max-w-6xl px-4 sm:px-6">
        <dl className="grid grid-cols-2 gap-1 rounded-3xl bg-white p-2 shadow-[0_30px_60px_-35px_rgba(4,26,90,0.45)] ring-1 ring-slate-100 dark:bg-slate-900 dark:ring-slate-800 lg:grid-cols-4">
          {[
            { icon: MapPin, label: 'Lokasi', value: page.area },
            { icon: Monitor, label: 'Format', value: 'Tatap muka & online' },
            { icon: Building2, label: 'Program', value: 'Core · Lab · Engineering · InSchool' },
            { icon: Sparkles, label: 'Mulai dari', value: 'Kelas percobaan gratis' },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-start gap-3 rounded-2xl p-3 sm:p-4">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#EAF1FF] text-[#1870FF] dark:bg-white/10"><Icon className="h-4 w-4" aria-hidden="true" /></span>
              <div className="min-w-0">
                <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">{label}</dt>
                <dd className="mt-0.5 text-sm font-bold leading-snug text-[#041A5A] dark:text-white">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>

      {/* Programs, as tabs */}
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 lg:pt-24">
        <div className="max-w-2xl">
          <Eyebrow>Program SPI</Eyebrow>
          <h2 className="mt-2 text-3xl font-black tracking-tight text-[#041A5A] dark:text-white sm:text-4xl">Pilih program yang sesuai</h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300">Empat program dengan tujuan berbeda. Jadwal tiap program di cabang {city} bisa ditanyakan lewat WhatsApp.</p>
        </div>

        <div role="tablist" aria-label="Program SPI" className="-mx-4 mt-7 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0">
          {CITY_PROGRAMS.map((p) => (
            <button
              key={p.key}
              role="tab"
              type="button"
              aria-selected={tab === p.key}
              onClick={() => setTab(p.key)}
              className={`shrink-0 cursor-pointer rounded-2xl px-4 py-2.5 text-left transition ${tab === p.key ? 'bg-[#041A5A] text-white shadow-lg' : 'bg-white text-[#041A5A] ring-1 ring-slate-200 hover:ring-[#1870FF] dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-700'}`}
            >
              <span className="block text-sm font-black">{p.name}</span>
              <span className={`block text-[11px] font-semibold ${tab === p.key ? 'text-blue-200' : 'text-slate-500'}`}>{p.audience}</span>
            </button>
          ))}
        </div>

        <div role="tabpanel" key={program.key} className="spi-panel-in mt-5 rounded-[1.75rem] bg-white p-5 ring-1 ring-slate-100 dark:bg-slate-900 dark:ring-slate-800 sm:p-7">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h3 className="text-xl font-black text-[#041A5A] dark:text-white">{program.name}</h3>
              <p className="mt-1 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">{program.text}</p>
            </div>
            <a href={BASE + program.path} onClick={go(program.path)} className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-[#1870FF] hover:underline">
              Detail {program.name} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className={`mt-6 grid gap-5 ${staged ? 'lg:grid-cols-[0.8fr_1.1fr_1.4fr]' : ''}`}>
            {program.groups.map((g) => (
              <div key={g.label}>
                {staged && (
                  <p className={`mb-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-black uppercase tracking-wider ${TONE[g.tone].chip}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${TONE[g.tone].dot}`} /> {g.label}
                  </p>
                )}
                <ul className={`grid gap-2.5 ${staged ? '' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
                  {g.items.map((item) => (
                    <li key={item.name} className={`rounded-2xl bg-[#F6F8FC] p-3.5 ring-1 ring-transparent transition dark:bg-white/5 ${TONE[g.tone].ring}`}>
                      <p className="flex items-center gap-2 text-sm font-black text-[#041A5A] dark:text-white">
                        <span className={`h-2 w-2 shrink-0 rounded-full ${TONE[g.tone].dot}`} aria-hidden="true" />
                        {item.name}
                        {item.soon && <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">Segera</span>}
                      </p>
                      {item.desc && <p className="mt-1 pl-4 text-xs leading-relaxed text-slate-600 dark:text-slate-400">{item.desc}</p>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to start */}
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 lg:pt-24">
        <Eyebrow>Cara mulai</Eyebrow>
        <h2 className="mt-2 text-3xl font-black tracking-tight text-[#041A5A] dark:text-white sm:text-4xl">Empat langkah, mulai dari kelas gratis</h2>
        <ol className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_TO_START.map((step, i) => {
            const Icon = STEP_ICONS[i] ?? Check;
            return (
              <li key={step} className="relative flex items-center gap-4 rounded-3xl bg-white p-4 ring-1 sm:block sm:p-5 ring-slate-100 dark:bg-slate-900 dark:ring-slate-800">
                <span className="absolute right-5 top-3 text-4xl font-black text-slate-100 dark:text-white/5" aria-hidden="true">{i + 1}</span>
                <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#1870FF] to-[#041A5A] text-white"><Icon className="h-5 w-5" aria-hidden="true" /></span>
                <p className="relative pr-6 text-sm font-semibold sm:mt-4 sm:pr-0 leading-relaxed text-slate-700 dark:text-slate-200">{step}</p>
              </li>
            );
          })}
        </ol>
        <div className="mt-4 flex flex-col items-start justify-between gap-4 rounded-3xl bg-gradient-to-r from-[#EAF1FF] to-white p-5 ring-1 ring-blue-100 dark:from-white/5 dark:to-transparent dark:ring-slate-800 sm:flex-row sm:items-center">
          <p className="flex items-center gap-3 text-sm font-bold text-[#041A5A] dark:text-white">
            <Compass className="h-5 w-5 shrink-0 text-[#1870FF]" aria-hidden="true" /> Belum yakin harus mulai dari kelas mana? Jawab beberapa pertanyaan singkat.
          </p>
          <a href={`${BASE}/discover`} onClick={go('/discover')} className="inline-flex h-10 shrink-0 items-center gap-2 rounded-xl bg-[#1870FF] px-4 text-sm font-bold text-white hover:bg-[#0f5fe0]">
            Coba Penasihat Program <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Location */}
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 lg:pt-24">
        <div className="grid overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-slate-100 dark:bg-slate-900 dark:ring-slate-800 lg:grid-cols-[1.2fr_1fr]">
          <iframe src={mapEmbedUrl(page)} title={`Peta lokasi SPI ${city}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="block h-64 w-full border-0 sm:h-80 lg:h-full lg:min-h-[340px]" />
          <div className="p-6 sm:p-8">
            <Eyebrow>Lokasi cabang</Eyebrow>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-[#041A5A] dark:text-white">{locationName(page.location)}</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{page.location.address}</p>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row lg:flex-col xl:flex-row">
              <a href={mapsSearchUrl(page.location)} target="_blank" rel="noopener noreferrer" data-track={`Maps (kota ${city})`} className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#041A5A] px-4 text-sm font-bold text-white hover:bg-[#0B3C95]">
                <Navigation className="h-4 w-4" aria-hidden="true" /> Petunjuk arah
              </a>
              <button type="button" onClick={wa} className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-50 px-4 text-sm font-bold text-emerald-700 ring-1 ring-emerald-200 hover:bg-emerald-100 dark:bg-emerald-400/10 dark:text-emerald-300 dark:ring-emerald-400/30">
                <MessageCircle className="h-4 w-4" aria-hidden="true" /> Atur kunjungan
              </button>
            </div>
            <p className="mt-6 flex items-start gap-2 rounded-2xl bg-[#F6F8FC] p-4 text-xs leading-relaxed text-slate-600 dark:bg-white/5 dark:text-slate-300">
              <Monitor className="mt-0.5 h-4 w-4 shrink-0 text-[#1870FF]" aria-hidden="true" />
              Rumah jauh dari cabang? Kelas online memakai kurikulum yang sama, lengkap dengan laporan perkembangan.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto grid max-w-6xl gap-8 px-4 pt-16 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:pt-24">
        <div>
          <Eyebrow>Tanya jawab</Eyebrow>
          <h2 className="mt-2 text-3xl font-black tracking-tight text-[#041A5A] dark:text-white sm:text-4xl">Pertanyaan orang tua di {city}</h2>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">Ada pertanyaan lain? Tim SPI {city} siap menjawab lewat WhatsApp.</p>
          <button type="button" onClick={wa} className="mt-5 inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl bg-white px-4 text-sm font-bold text-[#041A5A] ring-1 ring-slate-200 hover:ring-[#1870FF] dark:bg-slate-900 dark:text-white dark:ring-slate-700">
            <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" /> Chat WhatsApp
          </button>
        </div>
        <div className="space-y-2.5">
          {page.faq.map((f, i) => {
            const open = openFaq === i;
            return (
              <div key={f.q} className={`rounded-2xl bg-white ring-1 transition dark:bg-slate-900 ${open ? 'shadow-[0_18px_40px_-30px_rgba(24,112,255,0.6)] ring-[#1870FF]/40' : 'ring-slate-100 dark:ring-slate-800'}`}>
                <h3>
                  <button type="button" aria-expanded={open} onClick={() => setOpenFaq(open ? -1 : i)} className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[#041A5A] dark:text-white sm:text-base">
                    {f.q}
                    <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full transition ${open ? 'rotate-180 bg-[#1870FF] text-white' : 'bg-slate-100 text-slate-500 dark:bg-white/10'}`}>
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>
                </h3>
                <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Other branches + final call to action */}
      <section className="mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 lg:pb-28 lg:pt-24">
        <p className="text-xs font-black uppercase tracking-[0.18em] text-slate-500">Cabang SPI lainnya</p>
        <ul className="mt-4 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
          {others.map((p) => (
            <li key={p.slug}>
              <a href={BASE + p.path} onClick={go(p.path)} className="group flex h-full items-center justify-between gap-2 rounded-2xl bg-white p-4 ring-1 ring-slate-100 transition hover:-translate-y-0.5 hover:ring-[#1870FF] dark:bg-slate-900 dark:ring-slate-800">
                <span className="min-w-0">
                  <span className="block text-sm font-black text-[#041A5A] dark:text-white">SPI {p.location.city}</span>
                  <span className="block truncate text-xs text-slate-500">{p.area}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-[#1870FF]" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>

        <div className="relative mt-10 overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#041A5A] via-[#0B3C95] to-[#1870FF] p-7 text-white sm:p-10">
          <div aria-hidden="true" className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#38BDF8]/30 blur-3xl" />
          <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <h2 className="text-2xl font-black tracking-tight sm:text-3xl">Coba satu kelas di SPI {city}, gratis.</h2>
              <p className="mt-2 max-w-xl text-sm text-blue-100/85 sm:text-base">Mentor melihat minat dan kemampuan anak, lalu menyarankan level yang pas untuk mulai.</p>
            </div>
            <button type="button" data-track={`Coba Gratis bawah (kota ${city})`} onClick={onOpenTrial} className="inline-flex h-12 shrink-0 cursor-pointer items-center gap-2 rounded-2xl bg-[#FFC928] px-6 font-black text-[#041A5A] hover:bg-yellow-300">
              Daftar kelas gratis <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
