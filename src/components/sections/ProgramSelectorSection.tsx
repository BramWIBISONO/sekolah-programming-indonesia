import React, { useState } from 'react';
import { ArrowRight, Bot, Code2, Compass, Cpu, Gamepad2, Shuffle, type LucideIcon } from 'lucide-react';
import { useLanguage } from '../../i18n';
import { ASSETS } from '../../constants/assets';
import { AdvisorFlow } from '../../features/discover/AdvisorFlow';
import type { Interest } from '../../features/discover/recommender';
import { DiscoverInteractiveWorld } from '../discover/DiscoverInteractiveWorld';

interface ProgramSelectorSectionProps {
  onNavigate?: (path: string) => void;
  onOpenTrial?: (program: string) => void;
}

type Step = 'landing' | 'interest' | 'advisor';

const INTEREST_OPTIONS: Array<{ id: Interest; icon: LucideIcon }> = [
  { id: 'game', icon: Gamepad2 },
  { id: 'coding', icon: Code2 },
  { id: 'ai', icon: Bot },
  { id: 'robotics', icon: Cpu },
];

export const ProgramSelectorSection: React.FC<ProgramSelectorSectionProps> = ({ onNavigate, onOpenTrial }) => {
  const { t } = useLanguage();
  const [step, setStep] = useState<Step>('landing');
  const [studentName, setStudentName] = useState('');
  const [interest, setInterest] = useState<Interest | null>(null);
  const [runId, setRunId] = useState(0);

  const beginDiscovery = (value: Interest) => {
    setInterest(value);
    setRunId((n) => n + 1);
    setStep('advisor');
  };

  const surpriseMe = () => {
    beginDiscovery(INTEREST_OPTIONS[Math.floor(Math.random() * INTEREST_OPTIONS.length)].id);
  };

  return (
    <section id="discover-spi" className="py-16 sm:py-24 bg-gradient-to-b from-[#F4F8FF] via-white to-slate-50 dark:from-[#070D18] dark:via-[#091526] dark:to-[#070D18] transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Heading matching Gambar 2 */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1870FF]/10 dark:bg-[#1870FF]/20 text-[#1870FF] text-xs font-black uppercase tracking-widest">
            <Compass className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t('disc.eyebrow')}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#041A5A] dark:text-white tracking-tight">
            {t('disc.heading')}
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
            {t('disc.desc')}
          </p>
        </div>

        {/* Top 4 Core Interest Pills matching Gambar 2 */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-3xl mx-auto">
          {INTEREST_OPTIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => beginDiscovery(item.id)}
              className="flex items-center justify-center gap-2.5 px-4 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-[#1870FF] hover:-translate-y-0.5 transition-all text-sm font-bold text-[#0B2454] dark:text-white cursor-pointer group"
            >
              <item.icon className="w-5 h-5 text-[#1870FF] group-hover:scale-110 transition-transform" aria-hidden="true" />
              <span>{t(`disc.interest.${item.id}`)}</span>
            </button>
          ))}
        </div>

        {/* Step: Welcome Landing with Hero Background Container matching Gambar 2 */}
        {step === 'landing' && (
          <div className="relative overflow-hidden rounded-[32px] border border-blue-100/80 shadow-[0_40px_80px_-44px_rgba(4,26,90,0.6)]">
            {/* The illustration is shown whole (16:9), so nothing in it is cropped */}
            <img
              src={ASSETS.discover.heroBackground}
              alt=""
              width={1600}
              height={900}
              className="block h-auto w-full"
              loading="lazy"
              decoding="async"
              draggable={false}
            />

            {/* Card: under the picture on phones, over its empty centre on desktop */}
            <div className="relative z-10 mx-4 -mt-14 lg:absolute lg:bottom-[13%] lg:left-1/2 lg:mx-0 lg:mt-0 lg:w-[min(340px,40%)] lg:-translate-x-1/2">
              <div className="rounded-[24px] border border-white/80 bg-white/95 p-5 text-center shadow-[0_30px_60px_-26px_rgba(4,26,90,0.45)] backdrop-blur-xl">
                <h3 className="text-balance text-xl font-black leading-snug tracking-tight text-[#0B2454] sm:text-2xl">
                  {t('disc.card_title')}
                </h3>
                {/* on desktop the picture already carries the short intro, so the card stays compact */}
                <p className="mx-auto mt-2 max-w-sm text-xs leading-relaxed text-slate-600 sm:text-sm lg:hidden">
                  {t('disc.card_desc')}
                </p>

                <div className="mt-3 space-y-1.5 text-left">
                  <label htmlFor="discover-name" className="block text-xs font-black text-[#0B2454]">
                    {t('disc.name_label')}
                  </label>
                  <input
                    id="discover-name"
                    name="discover-name"
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder={t('disc.name_placeholder')}
                    maxLength={60}
                    autoComplete="name"
                    required
                    className="h-11 w-full rounded-xl border border-[#D5E4F8] bg-white px-4 text-sm font-semibold text-[#0B2454] placeholder:text-slate-400 transition-all focus:border-[#1870FF] focus:outline-none focus:ring-2 focus:ring-[#1870FF]/20"
                  />
                </div>

                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setStep('interest')}
                    disabled={!studentName.trim()}
                    className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-[#1870FF] px-3 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-500/25 transition-all hover:bg-[#1059D4] disabled:cursor-not-allowed disabled:bg-[#1870FF]/40"
                  >
                    <span>{t('selector.start_exploring') || 'Mulai Eksplorasi'}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={surpriseMe}
                    disabled={!studentName.trim()}
                    className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-[#C9DAF7] bg-white px-3 py-2.5 text-sm font-bold text-[#1870FF] transition-all hover:border-[#1870FF] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <Shuffle className="h-4 w-4" aria-hidden="true" />
                    <span>{t('selector.surprise_me') || 'Kejutkan Saya'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step: Explore the four SPI worlds */}
        {step === 'interest' && (
          <div className="space-y-6">
            <DiscoverInteractiveWorld
              onStartExploration={(suggested) => {
                if (suggested) beginDiscovery(suggested);
              }}
            />
            <div className="text-center">
              <button
                type="button"
                onClick={() => setStep('landing')}
                className="text-xs font-bold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white transition-colors cursor-pointer"
              >
                ← {t('disc.back_name')}
              </button>
            </div>
          </div>
        )}

        {/* Step: the advisor (adaptive questions, then one precise recommendation) */}
        {step === 'advisor' && interest && (
          <AdvisorFlow
            key={interest + runId}
            interest={interest}
            studentName={studentName}
            onExit={() => setStep('interest')}
            onOpenTrial={onOpenTrial}
            onNavigate={onNavigate}
          />
        )}

      </div>
    </section>
  );
};
