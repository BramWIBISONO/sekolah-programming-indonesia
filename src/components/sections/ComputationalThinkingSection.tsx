import React from 'react';
import { ASSETS } from '../../constants/assets';
import { ImageWithFallback } from '../common/ImageWithFallback';
import { YouTubeEmbed } from '../common/YouTubeEmbed';
import { useLanguage } from '../../i18n';
import { ListTree, LayoutGrid, EyeOff, Waypoints, Search, Brain, Hammer, Lightbulb, Trophy } from 'lucide-react';

const FLOW_STEPS = [
  { icon: Search, title: 'Rasa Ingin Tahu', desc: 'Menstimulasi pertanyaan mendasar anak terhadap dunia di sekitarnya.' },
  { icon: Brain, title: 'Think', desc: 'Menguraikan masalah (decomposition) dan merancang pola logika pemecahan.' },
  { icon: Hammer, title: 'Build', desc: 'Merakit logika ke dalam kode atau sirkuit robotika secara bertahap.' },
  { icon: Lightbulb, title: 'Innovate', desc: 'Menguji, mencari kesalahan (debugging), dan menyempurnakan fitur.' },
  { icon: Trophy, title: 'Karya Nyata', desc: 'Mempublikasikan proyek yang bermanfaat dan dapat dicoba langsung oleh keluarga.' },
];

export const ComputationalThinkingSection: React.FC = () => {
  const { t } = useLanguage();

  const concepts = [
    { key: 'decomposition', icon: ListTree },
    { key: 'pattern', icon: LayoutGrid },
    { key: 'abstraction', icon: EyeOff },
    { key: 'algorithm', icon: Waypoints },
  ];

  return (
    <section className="py-8 sm:py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-blue-50 to-transparent rounded-full blur-[120px] opacity-70 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Phones: the five stages as one quiet list card */}
        <div className="mb-10 sm:hidden">
          <p className="text-xs font-bold uppercase tracking-widest text-[#1870FF]">Alur belajar SPI</p>
          <h3 className="mt-1.5 text-[19px] font-black leading-snug text-[#041A5A]">Dari rasa ingin tahu menjadi karya nyata</h3>
          <ol className="mt-4 divide-y divide-slate-100 rounded-2xl bg-white ring-1 ring-slate-100">
            {FLOW_STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <li key={step.title} className="flex items-start gap-3 px-3.5 py-3">
                  <span className={`grid size-9 shrink-0 place-items-center rounded-xl ${i === FLOW_STEPS.length - 1 ? 'bg-[#FFF4CC] text-[#B7791F]' : 'bg-[#EEF4FF] text-[#1870FF]'}`}>
                    <Icon className="size-[18px]" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[13.5px] font-bold text-[#041A5A]"><span className="mr-1.5 text-[#1870FF]">{i + 1}.</span>{step.title}</p>
                    <p className="mt-0.5 text-[12.5px] leading-relaxed text-slate-500">{step.desc}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Filosofi Belajar Visual Flow: Rasa ingin tahu → Think → Build → Innovate → Karya nyata */}
        <div className="relative mb-16 hidden overflow-hidden sm:block rounded-[28px] border border-[#DCE7FB] bg-gradient-to-b from-[#F4F8FF] to-white p-6 shadow-[0_30px_60px_-44px_rgba(4,26,90,0.5)] sm:p-10">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <span className="inline-block rounded-full bg-[#FFC928] px-3 py-1.5 text-xs font-black uppercase tracking-[0.14em] text-[#041A5A]">
              Alur Filosofi Belajar SPI
            </span>
            <h3 className="mt-4 text-3xl font-black leading-tight tracking-tight text-[#041A5A] text-balance sm:text-4xl">
              Dari Rasa Ingin Tahu Menjadi Karya Nyata
            </h3>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Setiap anak dibimbing melalui lima tahap yang terstruktur.
            </p>
          </div>

          <ol className="relative grid gap-5 lg:grid-cols-5 lg:gap-4">
            {/* line that links the stages on desktop */}
            <span aria-hidden="true" className="absolute left-[10%] right-[10%] top-7 hidden h-0 border-t-2 border-dashed border-[#9DBEF7] lg:block" />
            {FLOW_STEPS.map((step, i) => {
              const Icon = step.icon;
              const last = i === FLOW_STEPS.length - 1;
              return (
                <li key={step.title} className="relative flex gap-4 lg:flex-col lg:items-center lg:gap-0 lg:text-center">
                  {/* vertical line on phones */}
                  {!last && <span aria-hidden="true" className="absolute bottom-[-1.25rem] left-7 top-14 w-0 border-l-2 border-dashed border-[#9DBEF7] lg:hidden" />}
                  <span className={`relative z-10 flex size-14 shrink-0 items-center justify-center rounded-2xl shadow-[0_14px_24px_-12px_rgba(24,112,255,0.7)] ring-4 ring-[#F4F8FF] ${last ? 'bg-[#FFC928] text-[#041A5A]' : 'bg-[#1870FF] text-white'}`}>
                    <Icon className="size-7" aria-hidden="true" />
                    <span className="absolute -right-2 -top-2 flex size-6 items-center justify-center rounded-full bg-[#041A5A] text-xs font-black text-white ring-2 ring-white">{i + 1}</span>
                  </span>
                  <div className={`min-w-0 flex-1 rounded-2xl border bg-white p-4 shadow-[0_1px_2px_rgba(4,26,90,0.04)] lg:mt-5 lg:w-full lg:p-5 ${last ? 'border-[#FFC928]' : 'border-[#E3EAF8]'}`}>
                    <h4 className="text-lg font-black text-[#041A5A]">{step.title}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{step.desc}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Phones: heading → video → concepts. Desktop: heading + concepts left, media right. */}
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:grid-rows-[auto_1fr] gap-x-20 gap-y-8 lg:gap-y-10">

          <div className="space-y-4 lg:col-start-1 lg:row-start-1">
            <p className="text-xs sm:text-sm font-bold text-[#1870FF] uppercase tracking-widest">{t('ct.eyebrow')}</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#041A5A] leading-[1.1] tracking-tight text-balance">
              {t('ct.title')}
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl">{t('ct.desc')}</p>
          </div>

          <div className="space-y-6 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:self-center">
            <div className="relative rounded-2xl sm:rounded-[32px] overflow-hidden bg-slate-900 sm:border border-slate-200 sm:shadow-2xl aspect-video">
              <YouTubeEmbed videoId="2XDyRUKSkh4" title={t('ct.title')} autoplayWhenVisible />
            </div>
            <div className="hidden lg:block relative h-[300px] rounded-[32px] overflow-hidden border border-slate-200 shadow-lg bg-slate-100">
              <ImageWithFallback
                src={ASSETS.learning.roboticsClass}
                alt=""
                fallbackLabel={t('ct.title')}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

          {/* Concepts: swipeable on phones, 2×2 grid from sm up */}
          <ul className="lg:col-start-1 lg:row-start-2 flex sm:grid sm:grid-cols-2 gap-4 lg:gap-6 overflow-x-auto sm:overflow-visible snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0 pb-1 hide-scrollbar">
            {concepts.map((concept) => {
              const Icon = concept.icon;
              return (
                <li
                  key={concept.key}
                  className="group w-[72%] shrink-0 snap-start sm:w-auto bg-white p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-[#1870FF]/20 transition-all duration-300 flex flex-col"
                >
                  <div className="w-9 h-9 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center mb-3 sm:mb-5 bg-[#EEF4FF] text-[#1870FF] transition-transform group-hover:scale-110 group-hover:rotate-3">
                    <Icon className="w-[18px] h-[18px] sm:w-7 sm:h-7" aria-hidden="true" />
                  </div>
                  <h3 className="text-[15px] sm:text-lg font-bold text-[#041A5A] mb-1.5 sm:mb-2">{t(`ct.${concept.key}`)}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-3">{t(`ct.${concept.key}_desc`)}</p>
                  <div className="mt-auto rounded-xl bg-[#F4F8FF] p-3">
                    <p className="text-[11px] font-bold text-[#1870FF] uppercase tracking-wider mb-0.5">{t('ct.example_label')}</p>
                    <p className="text-xs text-slate-600 leading-relaxed">{t(`ct.${concept.key}_example`)}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};
