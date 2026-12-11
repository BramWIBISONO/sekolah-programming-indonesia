import React from 'react';
import { ASSETS } from '../../constants/assets';
import { MENTORS_DATA } from '../../data/mentorData';
import { ImageWithFallback } from '../common/ImageWithFallback';
import { useLanguage } from '../../i18n';

export const MentorSection: React.FC = () => {
  const { t } = useLanguage();

  const assetMap: Record<string, string> = {
    MENTOR_1: ASSETS.mentors.mentor1,
    MENTOR_2: ASSETS.mentors.mentor2,
    MENTOR_3: ASSETS.mentors.mentor3,
    MENTOR_4: ASSETS.mentors.mentor4,
    MENTOR_5: ASSETS.mentors.mentor5,
    MENTOR_6: ASSETS.mentors.mentor6,
  };

  return (
    <section className="py-8 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 sm:space-y-12">
        <div className="max-w-3xl mx-auto space-y-1.5 sm:space-y-4 sm:text-center">
          <h2 className="text-3xl lg:text-4xl font-black text-[#041A5A]">{t('mentors.title')}</h2>
          <div className="hidden sm:block w-20 h-1 bg-[#1870FF] mx-auto rounded-full" />
          <p className="text-slate-600 text-[13px] sm:text-base">{t('mentors.desc')}</p>
        </div>

        {/* Mobile: horizontal snap carousel · Desktop: unchanged grid */}
        <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory -mx-4 px-4 pb-1 hide-scrollbar sm:mx-0 sm:grid sm:px-0 sm:pb-3 sm:grid-cols-3 sm:gap-5 lg:gap-6">
          {MENTORS_DATA.map((mentor) => (
            <div key={mentor.id} className="w-[150px] shrink-0 snap-start sm:w-auto bg-white rounded-2xl sm:rounded-3xl border border-slate-100 overflow-hidden sm:shadow-sm hover:shadow-xl hover:border-blue-200 transition-all group">
              <div className="aspect-[4/5] bg-slate-50">
                <ImageWithFallback
                  src={assetMap[mentor.photoAssetKey] || ''}
                  alt={mentor.name}
                  loading="lazy"
                  fallbackLabel={mentor.role}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-3 sm:p-5 sm:space-y-3">
                <div>
                  <h3 className="text-[13.5px] sm:text-lg font-bold leading-snug text-[#041A5A] sm:text-slate-800">{mentor.name}</h3>
                  <p className="text-[12px] sm:text-sm font-semibold text-[#1870FF]">{mentor.role === 'Coding Mentor' ? t('mentor.role.coding') : mentor.role}</p>
                </div>
                <p className="mt-1 line-clamp-2 text-[11.5px] leading-snug text-slate-500 sm:hidden">{mentor.skills.join(', ')}</p>
                <div className="hidden sm:flex flex-wrap gap-2">
                  {mentor.skills.map((skill) => (
                    <span key={skill} className="text-xs font-semibold bg-blue-50 text-blue-600 px-2.5 py-1 rounded-lg">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
