import React from 'react';
import { ArrowRight, ChevronRight, Compass, Sparkles, Trophy, Users } from 'lucide-react';
import { m as motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../i18n';
import { ASSETS } from '../constants/assets';

interface ProgramSectionProps {
  onSelectProgram: (path: string) => void;
  onOpenTrial?: (programName: string) => void;
}

interface ProgramCard {
  id: string;
  key: 'core' | 'lab' | 'engineering' | 'inschool';
  link: string;
  /** SPI's original program illustration. */
  image: string;
}

/** One colour per product: the illustration's backdrop, the tag and the button. */
const TONES: Record<ProgramCard['key'], { bg: string; ink: string }> = {
  core: { bg: 'from-[#DCEBFF] to-[#B9D5FF]', ink: '#1870FF' },
  lab: { bg: 'from-[#DCEBFF] to-[#B9D5FF]', ink: '#1870FF' },
  engineering: { bg: 'from-[#DCEBFF] to-[#B9D5FF]', ink: '#1870FF' },
  inschool: { bg: 'from-[#DCEBFF] to-[#B9D5FF]', ink: '#1870FF' },
};

export const ProgramSection: React.FC<ProgramSectionProps> = ({ onSelectProgram, onOpenTrial }) => {
  const { t } = useLanguage();
  const reduce = useReducedMotion();

  const programs: ProgramCard[] = [
    { id: 'spi-core', key: 'core', link: '/program/spi-core', image: ASSETS.programs.spiCore },
    { id: 'spi-lab', key: 'lab', link: '/program/spi-lab', image: ASSETS.programs.spiLab },
    { id: 'spi-engineering', key: 'engineering', link: '/program/spi-engineering', image: ASSETS.programs.spiEngineering },
    { id: 'spi-inschool', key: 'inschool', link: '/program/spi-inschool', image: ASSETS.programs.spiInSchool },
  ];

  return (
    <section id="programs-section" className="py-8 sm:py-24 bg-[#F7F8FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-1.5 sm:gap-4 lg:gap-12 items-end mb-4 sm:mb-14">
          <div className="lg:col-span-7 space-y-1.5 sm:space-y-4">
            <p className="text-xs sm:text-sm font-bold text-[#1870FF] uppercase tracking-widest">{t('products.eyebrow')}</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#041A5A] tracking-tight leading-[1.08]">
              {t('products.title')}
            </h2>
          </div>
          <p className="lg:col-span-5 text-slate-600 text-[13px] sm:text-base leading-relaxed">{t('products.desc')}</p>
        </div>

        {/* Phones: a calm list, like a store's product rows, all in SPI blue */}
        <ul className="divide-y divide-slate-100 overflow-hidden rounded-2xl bg-white ring-1 ring-slate-100 sm:hidden">
          {programs.map((prog) => (
            <li key={prog.id}>
              <button
                type="button"
                data-track={`HP produk - ${prog.key}`}
                onClick={() => onSelectProgram(prog.link)}
                className="flex w-full cursor-pointer items-center gap-3 p-3 text-left active:bg-slate-50"
              >
                <span className="relative h-[68px] w-[84px] shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-[#DCEBFF] to-[#B9D5FF]">
                  <img src={prog.image} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full scale-110 object-cover" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#1870FF]">{t(`products.tag.${prog.key}`)}</span>
                  <span className="block text-[14.5px] font-black text-[#041A5A]">{t(`prog.${prog.key}.short`)}</span>
                  <span className="mt-0.5 line-clamp-2 block text-[12px] leading-snug text-slate-500">{t(`prog.${prog.key}.audience`)}</span>
                </span>
                <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>

        {/* sm+: grid. Each product has its own colour, so the four are easy to tell apart. */}
        <div className="hidden sm:grid sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {programs.map((prog, i) => {
            const tone = TONES[prog.key];
            return (
              <motion.article
                key={prog.id}
                id={`program-card-${prog.id}`}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group relative w-[284px] shrink-0 snap-start sm:w-auto flex flex-col rounded-[28px] bg-white p-2 ring-1 ring-[#E3ECFA] shadow-[0_24px_48px_-36px_rgba(4,26,90,0.5)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-[0_36px_60px_-30px_rgba(4,26,90,0.5)]"
              >
                {/* Original SPI illustration on the product's colour */}
                <div className={`relative aspect-[4/3] overflow-hidden rounded-[22px] bg-gradient-to-br ${tone.bg}`}>
                  <motion.img
                    src={prog.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    initial={reduce ? false : { scale: 1.2 }}
                    whileInView={reduce ? undefined : { scale: 1.1 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.9, delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    style={reduce ? { scale: 1.1 } : undefined}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:!scale-[1.16]"
                  />
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-black uppercase tracking-wider shadow-sm" style={{ color: tone.ink }}>
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: tone.ink }} aria-hidden="true" />
                    {t(`products.tag.${prog.key}`)}
                  </span>
                  <span className="absolute right-3 top-3 font-mono text-xs font-bold text-white/90 drop-shadow" aria-hidden="true">0{i + 1}</span>
                </div>

                <div className="flex flex-col flex-1 px-3 pt-4 pb-3 gap-4">
                  <div className="space-y-1.5">
                    <h3 className="text-xl font-black text-[#041A5A] tracking-tight">{t(`prog.${prog.key}.short`)}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{t(`prog.${prog.key}.purpose`)}</p>
                  </div>

                  <dl className="grid gap-2 text-[13px] leading-snug">
                    <div className="flex gap-2.5 rounded-2xl bg-[#F5F8FE] p-3">
                      <Users className="mt-0.5 h-4 w-4 shrink-0" style={{ color: tone.ink }} aria-hidden="true" />
                      <div>
                        <dt className="font-bold text-[#041A5A]">{t('programs.for')}</dt>
                        <dd className="text-slate-600">{t(`prog.${prog.key}.audience`)}</dd>
                      </div>
                    </div>
                    <div className="flex gap-2.5 rounded-2xl bg-[#F5F8FE] p-3">
                      <Trophy className="mt-0.5 h-4 w-4 shrink-0" style={{ color: tone.ink }} aria-hidden="true" />
                      <div>
                        <dt className="font-bold text-[#041A5A]">{t('programs.output')}</dt>
                        <dd className="text-slate-600">{t(`prog.${prog.key}.output`)}</dd>
                      </div>
                    </div>
                  </dl>

                  <button
                    id={`btn-learn-more-${prog.id}`}
                    type="button"
                    onClick={() => onSelectProgram(prog.link)}
                    className="mt-auto w-full h-12 pl-5 pr-1.5 rounded-2xl text-white font-bold text-sm inline-flex items-center justify-between gap-2 transition-[filter,transform] cursor-pointer hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 active:translate-y-px after:absolute after:inset-0 after:rounded-[28px] after:content-['']"
                    style={{ background: tone.ink }}
                  >
                    <span>{prog.key === 'inschool' ? t('prog.inschool.cta') : t('products.explore').replace('{name}', t(`prog.${prog.key}.short`))}</span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20">
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Not sure yet: the free class is the way in */}
        <div className="sm:hidden mt-3 flex items-center gap-3 rounded-2xl bg-[#EEF4FF] p-3.5">
          <Compass className="h-5 w-5 shrink-0 text-[#1870FF]" aria-hidden="true" />
          <p className="min-w-0 flex-1 text-[12.5px] font-semibold leading-snug text-[#041A5A]">{t('products.help_title')}</p>
          {onOpenTrial && (
            <button
              type="button"
              data-track="Produk HP: coba kelas gratis"
              onClick={() => onOpenTrial('SPI Core')}
              className="shrink-0 cursor-pointer rounded-full bg-[#1870FF] px-3.5 py-2 text-[12px] font-bold text-white"
            >
              {t('products.help_cta')}
            </button>
          )}
        </div>
        <div className="hidden sm:flex mt-8 sm:mt-10 flex-col gap-5 rounded-[28px] bg-[#041A5A] p-6 sm:p-8 text-white md:flex-row md:items-center md:justify-between relative overflow-hidden">
          <span className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-[#1870FF]/40 blur-3xl" aria-hidden="true" />
          <div className="relative flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFC928] text-[#041A5A]" aria-hidden="true">
              <Compass className="h-6 w-6" />
            </span>
            <div>
              <p className="text-lg sm:text-xl font-black tracking-tight">{t('products.help_title')}</p>
              <p className="mt-1 max-w-xl text-sm sm:text-base text-blue-100/90 leading-relaxed">{t('products.help_desc')}</p>
            </div>
          </div>
          <div className="relative flex flex-col sm:flex-row gap-3 shrink-0">
            {onOpenTrial && (
              <button
                type="button"
                data-track="Produk: coba kelas gratis"
                onClick={() => onOpenTrial('SPI Core')}
                className="h-12 px-6 rounded-2xl bg-[#FFC928] text-[#041A5A] font-black text-sm inline-flex items-center justify-center gap-2 shadow-[0_14px_28px_-14px_rgba(255,201,40,0.9)] hover:bg-[#FFD54F] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" /> {t('products.help_cta')}
              </button>
            )}
            <button
              type="button"
              onClick={() => onSelectProgram('/classes')}
              className="h-12 px-6 rounded-2xl border border-white/40 text-white font-bold text-sm inline-flex items-center justify-center gap-2 hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {t('products.help_all')} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
