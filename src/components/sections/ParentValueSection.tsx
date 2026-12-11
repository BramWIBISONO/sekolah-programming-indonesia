import React from 'react';
import { Brain, Hammer, Users, TrendingUp, Laptop } from 'lucide-react';
import { useLanguage } from '../../i18n';

export const ParentValueSection: React.FC = () => {
  const { t } = useLanguage();

  const cards = [
    { key: 'card1', icon: Brain },
    { key: 'card2', icon: Hammer },
    { key: 'card3', icon: Users },
    { key: 'card4', icon: TrendingUp },
    { key: 'card5', icon: Laptop },
  ];

  return (
    <section className="py-12 sm:py-20 bg-gradient-to-b from-blue-50/60 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl lg:text-4xl font-black text-[#041A5A] tracking-tight text-balance">{t('parent.title')}</h2>
          <p className="text-slate-600 text-base sm:text-lg font-medium">{t('parent.subtitle')}</p>
        </div>

        {/* flex-wrap so a short last row sits in the middle instead of leaving a hole (5 cards: 2+2+1 on tablets, one row of 5 on desktop) */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 lg:gap-4">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.key} className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc((100%-4rem)/5)] bg-white rounded-3xl p-6 lg:p-5 border border-[#E3EAF8] flex items-start gap-4 lg:flex-col transition-colors hover:border-[#1870FF]/40">
                <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-12 lg:h-12 shrink-0 rounded-2xl bg-[#EEF4FF] text-[#1870FF] flex items-center justify-center">
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <div className="space-y-1.5 min-w-0">
                  <h3 className="text-lg lg:text-base font-extrabold leading-snug text-[#041A5A]">{t(`parent.${card.key}_title`)}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{t(`parent.${card.key}_desc`)}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
