import React, { useEffect, useRef, useState } from 'react';
import {
  BadgeCheck, BookOpen, Briefcase, Gift, Handshake, Info, Trophy, CalendarDays, ChevronRight, Code2, Cpu, Gamepad2, MapPin, Newspaper, School, Search,
} from 'lucide-react';
import { useLanguage } from '../../i18n';
import { ASSETS } from '../../constants/assets';

interface Props {
  onOpenTrial: () => void;
  onNavigate: (path: string) => void;
}

const scrollToId = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

/**
 * Phones and tablets: the top of the home page as a shopping-app home screen (small heading, a search-style entry,
 * swipeable banners, an icon menu), instead of a full-screen hero. Desktop keeps the big hero.
 */
export const MobileHomeTop: React.FC<Props> = ({ onOpenTrial, onNavigate }) => {
  const { t } = useLanguage();
  const rail = useRef<HTMLDivElement>(null);
  const [slide, setSlide] = useState(0);
  const touched = useRef(false);

  const banners = [
    { key: 'b1', img: ASSETS.homepage.hero, act: onOpenTrial, track: 'Banner HP - Coba Gratis' },
    { key: 'b2', img: ASSETS.discover.heroBackground, act: () => onNavigate('/discover'), track: 'Banner HP - Penasihat' },
    { key: 'b3', img: `${import.meta.env.BASE_URL}assets/ebook/berpikir-seperti-programmer-cover-sm.webp`, act: () => onNavigate('/ebook'), track: 'Banner HP - Ebook', book: true },
    { key: 'b4', img: ASSETS.homepage.experienceSpi, act: () => onNavigate('/projects'), track: 'Banner HP - Karya' },
  ];

  const menu = [
    { icon: Code2, label: 'SPI Core', go: () => onNavigate('/program/spi-core') },
    { icon: Briefcase, label: 'SPI Lab', go: () => onNavigate('/program/spi-lab') },
    { icon: Cpu, label: 'Engineering', go: () => onNavigate('/program/spi-engineering') },
    { icon: School, label: 'InSchool', go: () => onNavigate('/program/spi-inschool') },
    { icon: Gamepad2, label: t('mhome.menu.codeverse'), go: () => onNavigate('/discover') },
    { icon: MapPin, label: t('mhome.menu.locations'), go: () => scrollToId('find-spi-section') },
    { icon: CalendarDays, label: t('mhome.menu.events'), go: () => onNavigate('/acara') },
    { icon: Newspaper, label: t('mhome.menu.articles'), go: () => onNavigate('/blog') },
  ];

  // Which banner is showing, from the scroll position.
  const onScroll = () => {
    const el = rail.current;
    if (!el) return;
    const w = (el.firstElementChild as HTMLElement | null)?.offsetWidth ?? el.clientWidth;
    setSlide(Math.round(el.scrollLeft / (w + 10)));
  };

  // Slow auto-advance until the visitor touches the banners; off for reduced motion.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      const el = rail.current;
      if (!el || touched.current || document.hidden) return;
      const card = el.firstElementChild as HTMLElement | null;
      if (!card) return;
      const next = (Math.round(el.scrollLeft / (card.offsetWidth + 10)) + 1) % banners.length;
      el.scrollTo({ left: next * (card.offsetWidth + 10), behavior: 'smooth' });
    }, 5000);
    return () => window.clearInterval(id);
  }, [banners.length]);

  return (
    <section aria-labelledby="mhome-title" className="bg-white px-4 pb-5 pt-3 lg:hidden dark:bg-[#070D18]">
      <h1 id="mhome-title" className="text-[17px] font-black leading-snug text-[#041A5A] dark:text-white">{t('mhome.title')}</h1>
      <p className="mt-0.5 text-[12px] font-medium text-slate-500">{t('mhome.sub')}</p>

      {/* Search-style entry into the program advisor */}
      <button
        type="button"
        data-track="HP - Cari kelas"
        onClick={() => onNavigate('/discover')}
        className="mt-3 flex h-11 w-full cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 bg-[#F6F8FC] px-3.5 text-left text-[13px] text-slate-500 dark:border-slate-700 dark:bg-white/5"
      >
        <Search className="h-4 w-4 shrink-0 text-[#1870FF]" aria-hidden="true" />
        <span className="flex-1 truncate">{t('mhome.search')}</span>
        <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
      </button>

      {/* Banners */}
      <div
        ref={rail}
        onScroll={onScroll}
        onPointerDown={() => { touched.current = true; }}
        className="-mx-4 mt-3 flex snap-x snap-mandatory gap-2.5 overflow-x-auto scroll-px-4 px-4 [scrollbar-width:none]"
      >
        {banners.map((b) => (
          <button
            key={b.key}
            type="button"
            data-track={b.track}
            onClick={b.act}
            className="relative flex aspect-[2.25/1] w-[88%] shrink-0 cursor-pointer snap-start overflow-hidden rounded-2xl bg-gradient-to-br from-[#041A5A] via-[#0B3C95] to-[#1870FF] text-left text-white sm:w-[60%] md:w-[48%]"
          >
            <span className="relative z-10 flex w-[58%] flex-col justify-center p-3.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-200">{t(`mhome.${b.key}.eyebrow`)}</span>
              <span className="mt-1 text-[15px] font-black leading-tight">{t(`mhome.${b.key}.title`)}</span>
              <span className="mt-2.5 inline-flex w-fit items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-[#1870FF]">
                {t(`mhome.${b.key}.cta`)} <ChevronRight className="h-3 w-3" aria-hidden="true" />
              </span>
            </span>
            {b.book ? (
              <img src={b.img} alt="" loading="lazy" className="absolute bottom-2 right-4 top-2 h-[calc(100%-1rem)] rotate-3 rounded-md object-contain shadow-xl" />
            ) : (
              <span className="absolute inset-y-0 right-0 w-[52%]">
                <img src={b.img} alt="" loading={b.key === 'b1' ? 'eager' : 'lazy'} className="h-full w-full object-cover" />
                <span className="absolute inset-0 bg-gradient-to-r from-[#0B3C95] via-[#0B3C95]/30 to-transparent" />
              </span>
            )}
          </button>
        ))}
      </div>
      <div className="mt-2 flex justify-center gap-1" aria-hidden="true">
        {banners.map((b, i) => (
          <span key={b.key} className={`h-1.5 rounded-full transition-all ${i === slide ? 'w-4 bg-[#1870FF]' : 'w-1.5 bg-slate-300'}`} />
        ))}
      </div>

      {/* Icon menu */}
      <nav aria-label="Menu cepat" className="mt-4">
        <ul className="grid grid-cols-4 gap-y-3.5 sm:grid-cols-8">
          {menu.map(({ icon: Icon, label, go }) => (
            <li key={label}>
              <button type="button" data-track={`HP menu - ${label}`} onClick={go} className="flex w-full cursor-pointer flex-col items-center gap-1.5">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#EEF4FF] text-[#1870FF] dark:bg-white/10">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="w-full truncate text-center text-[11px] font-semibold text-slate-700 dark:text-slate-300">{label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Trust strip */}
      <ul className="mt-4 flex items-center justify-between gap-2 rounded-xl bg-[#F6F8FC] px-3 py-2.5 text-[11px] font-semibold text-slate-600 dark:bg-white/5 dark:text-slate-300">
        {[t('mhome.trust.trial'), t('mhome.trust.online'), t('mhome.trust.report')].map((x) => (
          <li key={x} className="flex items-center gap-1"><BadgeCheck className="h-3.5 w-3.5 shrink-0 text-[#1870FF]" aria-hidden="true" />{x}</li>
        ))}
      </ul>
    </section>
  );
};

/** Phones: a short list of links to the pages whose long home sections are hidden on phones. */
export const MobileMoreLinks: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const rows = [
    { icon: BookOpen, label: t('mhome.more.curriculum'), path: '/program/spi-core' },
    { icon: Trophy, label: t('mhome.more.projects'), path: '/projects' },
    { icon: Gift, label: t('mhome.more.resources'), path: '/free-resources' },
    { icon: Info, label: t('mhome.more.about'), path: '/about' },
    { icon: Handshake, label: t('mhome.more.partner'), path: '/partnership' },
  ];
  return (
    <section aria-labelledby="mhome-more" className="bg-white px-4 py-6 lg:hidden dark:bg-[#070D18]">
      <h2 id="mhome-more" className="text-[15px] font-black text-[#041A5A] dark:text-white">{t('mhome.more.title')}</h2>
      <ul className="mt-3 divide-y divide-slate-100 overflow-hidden rounded-2xl ring-1 ring-slate-100 dark:divide-slate-800 dark:ring-slate-800">
        {rows.map(({ icon: Icon, label, path }) => (
          <li key={path}>
            <a href={import.meta.env.BASE_URL.replace(/\/$/, '') + path} onClick={(e) => { e.preventDefault(); onNavigate(path); }} className="flex items-center gap-3 px-4 py-3 text-[13px] font-semibold text-slate-700 active:bg-slate-50 dark:text-slate-200">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-[#EEF4FF] text-[#1870FF] dark:bg-white/10"><Icon className="h-4 w-4" aria-hidden="true" /></span>
              <span className="flex-1">{label}</span>
              <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
};
