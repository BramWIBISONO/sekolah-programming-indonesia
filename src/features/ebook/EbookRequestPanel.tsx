import React from 'react';
import { FileText, Mail, Sparkles } from 'lucide-react';
import { asset } from '../../constants/assets';
import { useLanguage } from '../../i18n/LanguageContext';
import { EBOOK } from './content';
import { EbookForm } from './EbookForm';

const HEAD = {
  id: { eyebrow: 'Ebook gratis untuk orang tua', lead: 'Isi nama dan email. PDF-nya langsung dikirim ke email Anda.', chips: ['30 halaman', 'PDF', 'Gratis'] },
  en: { eyebrow: 'Free ebook for parents', lead: 'Enter your name and email. The PDF goes straight to your inbox.', chips: ['30 pages', 'PDF', 'Free'] },
  zh: { eyebrow: '送给家长的免费电子书', lead: '填写姓名和邮箱，PDF 会直接发送到您的邮箱。', chips: ['30 页', 'PDF', '免费'] },
} as const;

interface Props {
  titleId: string;
  onNavigate: (path: string) => void;
}

/** The ebook request inside a dialog: a cover header that shows what you get, then the form. */
export const EbookRequestPanel: React.FC<Props> = ({ titleId, onNavigate }) => {
  const { lang } = useLanguage();
  const h = HEAD[lang === 'zh' ? 'zh' : lang === 'id' || lang === 'ms' ? 'id' : 'en'];
  const icons = [FileText, Mail, Sparkles];
  return (
    <div>
      <div className="relative overflow-hidden rounded-t-[inherit] bg-gradient-to-br from-[#0B3FB8] via-[#1870FF] to-[#4C9AFF] px-5 pb-5 pt-6 text-white sm:px-7">
        <span className="pointer-events-none absolute -right-10 -top-16 size-48 rounded-full bg-white/10" aria-hidden="true" />
        <span className="pointer-events-none absolute -bottom-20 left-1/3 size-40 rounded-full bg-[#FFC928]/20 blur-2xl" aria-hidden="true" />
        <div className="relative flex items-center gap-4 pr-10 sm:gap-5">
          <img
            src={asset(EBOOK.coverSmall)}
            alt=""
            width={480}
            height={681}
            className="w-[72px] shrink-0 -rotate-3 rounded-md shadow-[0_16px_30px_-10px_rgba(2,18,70,0.7)] ring-1 ring-white/40 sm:w-20"
          />
          <div className="min-w-0">
            <p className="text-[11px] font-black uppercase tracking-[0.14em] text-[#FFE38A]">{h.eyebrow}</p>
            <h2 id={titleId} className="mt-1 text-xl font-black leading-tight sm:text-2xl">{EBOOK.title}</h2>
            <ul className="mt-2.5 flex flex-wrap gap-1.5">
              {h.chips.map((chip, i) => {
                const Icon = icons[i];
                return (
                  <li key={chip} className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-bold ring-1 ring-white/25">
                    <Icon className="size-3" aria-hidden="true" /> {chip}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
      <div className="p-5 sm:p-7">
        <p className="mb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{h.lead}</p>
        <EbookForm onNavigate={onNavigate} />
      </div>
    </div>
  );
};
