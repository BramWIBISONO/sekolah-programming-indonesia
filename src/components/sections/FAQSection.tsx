import React, { useId, useMemo, useState } from 'react';
import { BookOpen, ChevronDown, GraduationCap, HelpCircle, LayoutGrid, MapPin, MessageCircle, School, Search, Sparkles } from 'lucide-react';
import { FAQ_DATA } from '../../data/faqData';
import { useLanguage } from '../../i18n';
import { openSpiWhatsApp } from '../../utils/whatsapp';

/** Which help-centre tab each question sits under. */
const CATEGORY_OF: Record<string, CategoryKey> = {
  'faq-1': 'about', 'faq-2': 'about', 'faq-10': 'about', 'faq-11': 'about', 'faq-17': 'about',
  'faq-3': 'program', 'faq-4': 'program', 'faq-5': 'program', 'faq-6': 'program', 'faq-7': 'program', 'faq-8': 'program', 'faq-14': 'program',
  'faq-9': 'learn', 'faq-20': 'learn', 'faq-21': 'learn', 'faq-22': 'learn', 'faq-24': 'learn',
  'faq-15': 'join', 'faq-18': 'join', 'faq-19': 'join', 'faq-23': 'join',
  'faq-12': 'school', 'faq-13': 'school', 'faq-16': 'school',
};

type CategoryKey = 'all' | 'about' | 'program' | 'learn' | 'join' | 'school';
const CATEGORIES: Array<{ key: CategoryKey; icon: React.ElementType }> = [
  { key: 'all', icon: LayoutGrid },
  { key: 'about', icon: Sparkles },
  { key: 'program', icon: BookOpen },
  { key: 'learn', icon: GraduationCap },
  { key: 'join', icon: MapPin },
  { key: 'school', icon: School },
];

/** Questions shown before "show all", so the section stays calm. */
const FIRST_VIEW = 8;
/** Phones start with fewer questions; "see all" opens the rest. */
const PHONE_FIRST_VIEW = 5;

export const FAQSection: React.FC = () => {
  const { t } = useLanguage();
  const baseId = useId();
  const [category, setCategory] = useState<CategoryKey>('all');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(FAQ_DATA[0]?.id ?? null);
  const [showAll, setShowAll] = useState(false);

  const items = useMemo(() => FAQ_DATA.map((item) => ({
    id: item.id,
    category: CATEGORY_OF[item.id] ?? 'about',
    question: t(`${item.id}.q`),
    answer: t(`${item.id}.a`),
  })), [t]);

  const count = (key: CategoryKey) => (key === 'all' ? items.length : items.filter((i) => i.category === key).length);
  const q = query.trim().toLowerCase();
  const filtered = items.filter((i) => (category === 'all' || i.category === category) && (!q || `${i.question} ${i.answer}`.toLowerCase().includes(q)));
  const limited = category === 'all' && !q && !showAll;
  const visible = limited ? filtered.slice(0, FIRST_VIEW) : filtered;

  const pick = (key: CategoryKey) => { setCategory(key); setShowAll(false); };

  return (
    <section id="faq-section" className="scroll-mt-20 bg-[#F6F8FC] py-14 sm:py-20 dark:bg-[#070D18]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header + search */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-[#1870FF]">
              <HelpCircle className="h-4 w-4" aria-hidden="true" /> {t('faq.eyebrow')}
            </p>
            <h2 className="mt-2 text-3xl font-black leading-tight tracking-tight text-[#041A5A] sm:text-4xl dark:text-white">{t('faq.heading')}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-500 sm:text-base dark:text-slate-400">{t('faq.desc')}</p>
          </div>
          <label className="relative block w-full lg:max-w-sm">
            <span className="sr-only">{t('faq.search')}</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('faq.search')}
              className="h-12 w-full rounded-2xl border border-slate-200 bg-white pl-11 pr-4 text-[16px] text-[#041A5A] shadow-sm outline-none transition placeholder:text-slate-400 focus:border-[#1870FF] focus:ring-4 focus:ring-[#1870FF]/10 sm:text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </label>
        </div>

        <div className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-3 sm:mt-8 sm:gap-6 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-8">
          {/* Categories: a sidebar on desktop, a scrolling chip row on phones */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div role="tablist" aria-label={t('faq.eyebrow')} className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0 lg:flex-col lg:gap-1 lg:rounded-3xl lg:bg-white lg:p-2 lg:ring-1 lg:ring-slate-100 dark:lg:bg-slate-900 dark:lg:ring-slate-800">
              {CATEGORIES.map(({ key, icon: Icon }) => {
                const active = category === key;
                return (
                  <button
                    key={key}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => pick(key)}
                    className={`flex shrink-0 cursor-pointer items-center gap-2 rounded-full px-3.5 py-2 text-[13px] font-bold transition sm:gap-2.5 sm:px-4 sm:text-sm lg:rounded-2xl lg:px-3 lg:py-2.5 ${active ? 'bg-[#1870FF] text-white shadow-[0_10px_24px_-14px_rgba(24,112,255,0.9)]' : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:text-[#1870FF] lg:bg-transparent lg:ring-0 lg:hover:bg-[#F1F6FF] dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700'}`}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t(`faq.cat.${key}`)}</span>
                    <span className={`ml-auto rounded-full px-1.5 text-[11px] font-black ${active ? 'bg-white/20' : 'bg-slate-100 text-slate-500 dark:bg-white/10'}`}>{count(key)}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 hidden rounded-3xl bg-gradient-to-br from-[#041A5A] to-[#1870FF] p-5 text-white lg:block">
              <p className="font-black">{t('faq.help.title')}</p>
              <p className="mt-1 text-xs leading-relaxed text-blue-100/85">{t('faq.help.desc')}</p>
              <button type="button" data-track="FAQ - WhatsApp" onClick={() => openSpiWhatsApp('Halo SPI, saya punya pertanyaan tentang program SPI.')} className="mt-4 inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-white text-sm font-bold text-[#041A5A] hover:bg-blue-50">
                <MessageCircle className="h-4 w-4" aria-hidden="true" /> {t('faq.help.cta')}
              </button>
            </div>
          </div>

          {/* Questions */}
          <div>
            <div key={category + q} className="spi-panel-in overflow-hidden rounded-2xl bg-white ring-1 sm:rounded-3xl ring-slate-100 dark:bg-slate-900 dark:ring-slate-800">
              {visible.length === 0 && <p className="p-6 text-sm text-slate-500">{t('faq.none')}</p>}
              <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                {visible.map((item, i) => {
                  const open = openId === item.id;
                  const panelId = `${baseId}-${item.id}`;
                  return (
                    <li key={item.id} className={limited && i >= PHONE_FIRST_VIEW ? 'max-sm:hidden' : undefined}>
                      <h3>
                        <button
                          type="button"
                          aria-expanded={open}
                          aria-controls={panelId}
                          onClick={() => setOpenId(open ? null : item.id)}
                          className="group flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left transition hover:bg-[#F8FAFF] sm:gap-4 sm:px-6 sm:py-4 dark:hover:bg-white/5"
                        >
                          <span className={`min-w-0 text-sm font-bold leading-snug sm:text-[15px] ${open ? 'text-[#1870FF]' : 'text-[#041A5A] dark:text-white'}`}>{item.question}</span>
                          <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full transition ${open ? 'rotate-180 bg-[#1870FF] text-white' : 'bg-[#F1F6FF] text-[#1870FF] group-hover:bg-[#E3EDFF] dark:bg-white/10'}`}>
                            <ChevronDown className="h-4 w-4" aria-hidden="true" />
                          </span>
                        </button>
                      </h3>
                      <div id={panelId} role="region" className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                        <div className="overflow-hidden">
                          <p className="px-4 pb-4 text-[13px] leading-relaxed text-slate-600 sm:px-6 sm:pb-5 sm:text-sm dark:text-slate-300">{item.answer}</p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            {limited && filtered.length > FIRST_VIEW && (
              <button type="button" onClick={() => setShowAll(true)} className="mx-auto mt-4 flex h-11 cursor-pointer items-center gap-2 rounded-full bg-white px-5 text-sm font-bold text-[#1870FF] ring-1 ring-slate-200 hover:ring-[#1870FF] dark:bg-slate-900 dark:ring-slate-700">
                {t('faq.more')} <span className="text-slate-400">· {filtered.length} {t('faq.count')}</span>
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </button>
            )}

            <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-white p-4 ring-1 ring-slate-100 lg:hidden dark:bg-slate-900 dark:ring-slate-800">
              <p className="text-sm font-bold text-[#041A5A] dark:text-white">{t('faq.help.title')}</p>
              <button type="button" data-track="FAQ - WhatsApp" onClick={() => openSpiWhatsApp('Halo SPI, saya punya pertanyaan tentang program SPI.')} className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-[#1870FF] px-4 text-sm font-bold text-white">
                <MessageCircle className="h-4 w-4" aria-hidden="true" /> {t('faq.help.cta')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
