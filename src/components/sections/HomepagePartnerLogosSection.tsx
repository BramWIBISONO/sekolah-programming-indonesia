import React from 'react';
import { ArrowRight } from 'lucide-react';
import { m as motion } from 'motion/react';
import { useLanguage } from '../../i18n';
import { asset } from '../../constants/assets';

interface HomepagePartnerLogosSectionProps {
  onNavigate?: (path: string) => void;
}

// Sekolah dengan logo paling jelas tampil di depan. Logo yang tipis ada di akhir.
const TRUSTED_SCHOOLS = [
  { name: 'Kidsland International School, Surakarta', asset: asset('assets/partners/schools/kidsland-international-school-surakarta.webp') },
  { name: 'Nola Learning Center, Malang', asset: asset('assets/partners/schools/nola-learning-center.webp') },
  { name: 'Ivy School, Surabaya', asset: asset('assets/partners/schools/ivy-school-surabaya.webp') },
  { name: 'JAC School, Surabaya', asset: asset('assets/partners/schools/jac-school-surabaya.webp') },
  { name: 'SD Kanisius Sengkan, Yogyakarta', asset: asset('assets/partners/schools/sd-kanisius-sengkan.webp') },
  { name: 'SD Kanisius Duwet, Yogyakarta', asset: asset('assets/partners/schools/sd-kanisius-duwet.webp') },
  { name: 'SD Kanisius Kalasan, Yogyakarta', asset: asset('assets/partners/schools/sd-kanisius-kalasan.webp') },
  { name: 'Little Key Montessori Daycare & Preschool, Bekasi', asset: asset('assets/partners/schools/little-key-montessori-bekasi-png.webp') },
  { name: 'Makedonia Christian School, Kabupaten Landak, Kalimantan Barat', asset: asset('assets/partners/schools/makedonia-christian-school.webp') },
  { name: 'SMP St. Aloysius Turi, Yogyakarta', asset: asset('assets/partners/schools/smp-st-aloysius-turi.webp') },
  { name: 'Sekolah Kristen Kalam Kudus, Surakarta', asset: asset('assets/partners/schools/sekolah-kristen-kalam-kudus-surakarta.webp') },
  { name: 'Sekolah Nusantara Baru, Surakarta', asset: asset('assets/partners/schools/sekolah-nusantara-baru-surakarta.webp') },
  { name: 'OASE Learning Center', asset: asset('assets/partners/schools/oase-learning-center.webp') },
  { name: 'Imadeo Learning Center', asset: asset('assets/partners/schools/imadeo-learning-center.webp') },
  { name: 'Sekolah Musik Taman Surya', asset: asset('assets/partners/schools/sekolah-musik-taman-surya.png') },
  { name: 'Sekolah Musik Surabaya by Imadeo Learning Center, Surabaya', asset: asset('assets/partners/schools/sekolah-musik-surabaya-imadeo.webp') },
  { name: 'ICREA (Imadeo Creative)', asset: asset('assets/partners/schools/icrea-imadeo-creative.webp') },
  { name: 'Rumah Belajar Pancasila', asset: asset('assets/partners/schools/rumah-belajar-pancasila.webp') },
  { name: 'INN Indonesia', asset: asset('assets/partners/schools/inn-indonesia.webp') },
  { name: 'Ekasa Technology', asset: asset('assets/partners/schools/ekasa-technology.webp') },
  { name: 'STT El Bethel', asset: asset('assets/partners/stt-el-bethel.webp') },
  { name: 'Yayasan Saluran Berkat Untuk Negeri', asset: asset('assets/partners/yayasan-saluran-berkat-untuk-negeri.webp') },
];

export const HomepagePartnerLogosSection: React.FC<HomepagePartnerLogosSectionProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  // Triple items for seamless loop marquee
  const marqueeItems = [...TRUSTED_SCHOOLS, ...TRUSTED_SCHOOLS, ...TRUSTED_SCHOOLS];

  return (
    <section className="py-7 sm:py-12 bg-[#F8FAFC] dark:bg-[#070D18] overflow-hidden relative border-y border-slate-100/50 dark:border-slate-800/50 transition-colors">
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.3333%); }
        }
        .animate-marquee {
          animation: marquee 45s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-marquee {
            animation: none !important;
            transform: none !important;
          }
          .marquee-container {
            display: grid !important;
            grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)) !important;
            justify-content: center !important;
            width: 100% !important;
            gap: 1.5rem !important;
            padding: 0 1rem !important;
          }
          .marquee-item {
            margin: 0 !important;
          }
        }
      `}</style>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-3 sm:space-y-12 relative z-10">
        <div className="max-w-3xl mx-auto sm:space-y-4 sm:text-center">
          <h2 className="text-3xl sm:text-4xl font-black sm:font-extrabold text-[#041A5A] tracking-tight">
            {t('partners.title')}
          </h2>
          <div className="hidden sm:block w-20 h-1 bg-[#1870FF] mx-auto rounded-full" />
          <p className="hidden sm:block text-slate-500 text-sm sm:text-base font-semibold leading-relaxed">
            {t('partners.desc_long')}
          </p>
        </div>

        {/* Carousel Wrapper with fading masks at edges */}
        <div className="relative w-full overflow-hidden py-1 sm:py-4">
          {/* Gradient Masks */}
          <div className="absolute inset-y-0 left-0 w-8 sm:w-32 bg-gradient-to-r from-[#F8FAFC] via-[#F8FAFC]/90 to-transparent z-20 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-8 sm:w-32 bg-gradient-to-l from-[#F8FAFC] via-[#F8FAFC]/90 to-transparent z-20 pointer-events-none" />

          {/* Marquee Content */}
          <div className="flex w-max gap-2.5 sm:gap-6 animate-marquee marquee-container">
            {marqueeItems.map((school, idx) => (
              <div 
                key={`${school.name}-${idx}`} 
                className="marquee-item flex-shrink-0 w-[92px] h-16 sm:w-44 sm:h-28 bg-[#FFFFFF] rounded-xl sm:rounded-[20px] border border-[#DCE7F5] sm:shadow-sm hover:shadow-[0_12px_30px_rgba(24, 112, 255,0.12)] hover:border-[#1870FF] hover:-translate-y-1 transition-all duration-250 p-2.5 sm:p-6 flex items-center justify-center"
                title={school.name}
              >
                <img
                  src={school.asset}
                  alt={school.name}
                  className="w-full h-full max-w-full max-h-full object-contain object-center"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ))}
          </div>
        </div>

        {onNavigate && (
          <div className="sm:pt-4 sm:text-center">
            <button
              onClick={() => onNavigate('/partnership')}
              className="inline-flex items-center gap-1.5 sm:gap-2 text-[13px] sm:text-sm font-bold text-[#1870FF] hover:text-[#0D47A1] transition-colors cursor-pointer group"
            >
              <span>{t('partners.cta')}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
