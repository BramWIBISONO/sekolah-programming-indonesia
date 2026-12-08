import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../../i18n';

/** True on phones (below 768px). Updates when the window is resized or turned. */
const usePhone = () => {
  const query = '(max-width: 767px)';
  const [phone, setPhone] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches);
  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setPhone(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  return phone;
};

interface Props {
  children: React.ReactNode;
  /** Height of the part shown before "Lihat selengkapnya", in pixels. */
  collapsedHeight?: number;
}

/**
 * On a phone, a long section shows its first part and a "Lihat selengkapnya" button, so the home page is not
 * dozens of screens long. On larger screens the section is shown in full, exactly as before.
 */
export const PhoneCollapse: React.FC<Props> = ({ children, collapsedHeight = 640 }) => {
  const { t } = useLanguage();
  const phone = usePhone();
  const [open, setOpen] = useState(false);
  const top = useRef<HTMLDivElement>(null);

  if (!phone) return <>{children}</>;

  const toggle = () => {
    const next = !open;
    setOpen(next);
    // Closing a long section would leave the visitor far below it: bring its top back into view.
    if (!next) requestAnimationFrame(() => top.current?.scrollIntoView({ block: 'start' }));
  };

  return (
    <div ref={top} className="relative scroll-mt-16">
      <div style={open ? undefined : { maxHeight: collapsedHeight }} className={open ? '' : 'overflow-hidden'}>
        {children}
      </div>
      {!open && <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-[3.75rem] h-16 bg-gradient-to-t from-black/10 to-transparent" />}
      <div className="flex justify-center bg-white px-4 py-3 dark:bg-[#070D18]">
        <button
          type="button"
          onClick={toggle}
          aria-expanded={open}
          className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-[#DCE7FB] bg-white px-5 text-sm font-bold text-[#1870FF] shadow-sm transition-colors hover:border-[#1870FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1870FF] dark:border-slate-700 dark:bg-slate-900"
        >
          {open ? t('common.show_less') : t('common.show_more')}
          <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
