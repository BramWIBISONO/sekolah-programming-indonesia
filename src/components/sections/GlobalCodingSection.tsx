import React from 'react';
import { ArrowDown, ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import { m as motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../../i18n';
import { SpiIcon, type SpiIconName } from '../illustrations/SpiIcon';

/**
 * "From Curiosity to Creation": SPI's learning philosophy. The flow is the
 * Think → Build → Innovate method, bookended by curiosity and real work.
 * Product names never appear as stages here; the four products live in their
 * own gallery (#programs-section) because they are not a sequence.
 */
interface Node {
  key: string;
  icon: SpiIconName;
  title: string;
  desc: string;
  /** Think / Build / Innovate sit inside the framework band. */
  method?: boolean;
}

/** Arrow between the steps: right on wide screens, down on phones. */
const Connector: React.FC = () => (
  <div className="flex items-center justify-center text-[#1870FF]" aria-hidden="true">
    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EEF4FF] ring-4 ring-white">
      <ArrowDown className="h-4 w-4 lg:-rotate-90" />
    </span>
  </div>
);

const EndCard: React.FC<{ node: Node; reduce: boolean; delay: number; highlight?: boolean }> = ({ node, reduce, delay, highlight }) => (
  <motion.div
    initial={reduce ? false : { opacity: 0, y: 16 }}
    whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration: 0.5, delay: reduce ? 0 : delay }}
    className={`group flex lg:flex-col items-start lg:items-center gap-4 rounded-[28px] p-5 lg:py-8 lg:text-center border ${
      highlight ? 'bg-[#FFF8DD] border-[#FFE38A]' : 'bg-[#F4F8FF] border-[#DCE7FB]'
    }`}
  >
    <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm transition-transform duration-300 group-hover:-translate-y-1">
      <SpiIcon name={node.icon} size={44} animate="hover" />
    </span>
    <div className="min-w-0 space-y-1">
      <h3 className="text-lg font-black text-[#041A5A]">{node.title}</h3>
      <p className="text-sm leading-relaxed text-slate-600">{node.desc}</p>
    </div>
  </motion.div>
);

export const GlobalCodingSection: React.FC<{ onOpenTrial?: (program: string) => void }> = ({ onOpenTrial }) => {
  const { t } = useLanguage();
  const reduce = useReducedMotion();

  const nodes: Node[] = [
    { key: 'start', icon: 'curiosity', title: t('path.start.title'), desc: t('path.start.desc') },
    { key: 'think', icon: 'think', title: 'Think', desc: t('phil.think'), method: true },
    { key: 'build', icon: 'build', title: 'Build', desc: t('phil.build'), method: true },
    { key: 'innovate', icon: 'innovate', title: 'Innovate', desc: t('phil.innovate'), method: true },
    { key: 'end', icon: 'projects', title: t('path.end.title'), desc: t('path.end.desc') },
  ];

  const scrollToProducts = () =>
    document.getElementById('programs-section')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });

  return (
    <section id="learning-pathway" className="py-16 sm:py-20 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-12 items-end mb-14 sm:mb-16">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs sm:text-sm font-bold text-[#1870FF] uppercase tracking-widest">{t('phil.eyebrow')}</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#041A5A] tracking-tight leading-[1.08] text-balance">{t('path.title')}</h2>
          </div>
          <p className="lg:col-span-5 text-base sm:text-lg text-slate-600 leading-relaxed">{t('phil.desc')}</p>
        </div>

        {/* Curiosity → [Think → Build → Innovate] → Real creations. The method sits in its own panel, because it repeats. */}
        <div className="relative grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,3.3fr)_auto_minmax(0,1fr)] lg:items-stretch">
          <EndCard node={nodes[0]} reduce={!!reduce} delay={0} />
          <Connector />

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: reduce ? 0 : 0.15 }}
            className="relative rounded-[28px] bg-gradient-to-br from-[#1870FF] to-[#0F4FBF] p-3 sm:p-4 text-white shadow-[0_30px_60px_-34px_rgba(24,112,255,0.9)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 px-2 pb-3 pt-1">
              <span className="text-[11px] font-black uppercase tracking-[0.18em] text-[#FFE38A]">Think → Build → Innovate</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold">
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /> {t('phil.loop')}
              </span>
            </div>
            <ol className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {nodes.slice(1, 4).map((node, i) => (
                <li key={node.key} className="group relative flex sm:flex-col items-start gap-4 rounded-[22px] bg-white p-4 sm:p-5 text-[#041A5A]">
                  <span className="absolute right-4 top-4 font-mono text-xs font-bold text-[#1870FF]/50" aria-hidden="true">0{i + 1}</span>
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#EEF4FF] transition-transform duration-300 group-hover:-translate-y-1">
                    <SpiIcon name={node.icon} size={44} animate="hover" />
                  </span>
                  <div className="min-w-0 space-y-1">
                    <h3 className="text-lg font-black text-[#1870FF]">{node.title}</h3>
                    <p className="text-sm leading-relaxed text-slate-600">{node.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </motion.div>

          <Connector />
          <EndCard node={nodes[4]} reduce={!!reduce} delay={0.3} highlight />
        </div>

        {/* closing quote: a large blue panel, so the words are the focal point of the section */}
        <div className="relative mt-12 lg:mt-16 overflow-hidden rounded-[32px] bg-gradient-to-br from-[#1870FF] via-[#1565E6] to-[#0F4FBF] px-6 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16 text-white shadow-[0_34px_70px_-40px_rgba(24,112,255,0.8)]">
          <div
            className="absolute inset-0 opacity-[0.12] [mask-image:radial-gradient(ellipse_at_top_right,black_20%,transparent_75%)]"
            style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '36px 36px' }}
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute -left-2 -top-12 select-none text-[160px] font-black leading-none text-white/15 sm:-top-16 sm:text-[220px]"
            aria-hidden="true"
          >
            “
          </span>

          <div className="relative grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
            <blockquote className="lg:col-span-8">
              <p className="text-balance text-2xl font-black leading-snug tracking-tight sm:text-3xl lg:text-[2.6rem] lg:leading-[1.25]">
                {t('path.closing')}
              </p>
              <span className="mt-6 block h-1.5 w-16 rounded-full bg-[#FFC928]" aria-hidden="true" />
            </blockquote>

            <div className="space-y-4 lg:col-span-4 lg:text-right">
              <p className="text-sm text-blue-100">{t('phil.products_note')}</p>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
              {onOpenTrial && (
                <button
                  type="button"
                  data-track="Filosofi: coba kelas gratis"
                  onClick={() => onOpenTrial('SPI Core')}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#FFC928] px-5 py-3 text-sm font-black text-[#041A5A] shadow-lg transition-colors hover:bg-[#FFD54F] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Sparkles className="w-4 h-4" aria-hidden="true" /> {t('products.help_cta')}
                </button>
              )}
              <button
                type="button"
                onClick={scrollToProducts}
                className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-bold text-[#1870FF] shadow-lg transition-colors hover:bg-blue-50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1870FF]"
              >
                <span>{t('products.title')}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
