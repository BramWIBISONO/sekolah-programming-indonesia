import React, { useEffect, useState } from 'react';
import { ArrowRight, Calendar, Check, ChevronDown, Clock, MessageCircle, Sparkles, Tag } from 'lucide-react';
import { primaryButtonClass, secondaryButtonClass } from '../growth/ui';
import { HolidayForm } from './HolidayForm';
import { HolidayImage } from './HolidayImage';
import {
  BENEFITS,
  FAQ,
  HOLIDAY,
  PROGRAMS,
  PROGRAM_IDS,
  buildHolidayWhatsAppUrl,
  confirmedDetails,
  formatIdr,
  type ProgramId,
} from './content';
import { captureAttribution, track } from './tracking';

interface Props {
  /** Set by /holiday/python and /holiday/ai: that program starts selected. */
  initialProgram?: ProgramId;
  onNavigate: (path: string) => void;
}

const DETAIL_LABELS: Record<string, string> = {
  learningMode: 'Mode belajar',
  venue: 'Lokasi',
  ageRange: 'Usia peserta',
  laptopRequirement: 'Perangkat',
  certificate: 'Sertifikat',
  learningMaterials: 'Materi',
  refundPolicy: 'Kebijakan pengembalian dana',
  reschedulePolicy: 'Kebijakan penjadwalan ulang',
};

const scrollToId = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
};

const whatsappLabel = (program?: ProgramId) =>
  program === 'PYTHON' ? 'Tanya Python Bootcamp' : program === 'AI' ? 'Tanya AI Bootcamp' : 'Tanya Program via WhatsApp';

const WhatsAppLink: React.FC<{ program?: ProgramId; location: string; className?: string }> = ({ program, location, className = '' }) => (
  <a
    href={buildHolidayWhatsAppUrl('general_inquiry')}
    target="_blank"
    rel="noopener noreferrer"
    className={`${secondaryButtonClass} ${className}`}
    onClick={() => track(program ? 'holiday_program_whatsapp_clicked' : 'holiday_whatsapp_clicked', { program_id: program || '', cta_location: location, message_template_id: 'general_inquiry' })}
  >
    <MessageCircle className="size-4" aria-hidden="true" /> {whatsappLabel(program)}
  </a>
);

const FaqItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const [open, setOpen] = useState(false);
  const id = `faq-${question.length}-${question.charCodeAt(0)}`;
  return (
    <div className="rounded-2xl border border-[#E3EAF8] bg-white">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
          className="flex min-h-14 w-full items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left text-base font-bold text-[#041A5A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1870FF]"
        >
          {question}
          <ChevronDown className={`size-5 shrink-0 text-[#1870FF] transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
        </button>
      </h3>
      <div id={id} hidden={!open} className="px-5 pb-5 text-sm leading-relaxed text-slate-600 sm:text-base">{answer}</div>
    </div>
  );
};

export const HolidayPage: React.FC<Props> = ({ initialProgram, onNavigate }) => {
  const [program, setProgram] = useState<ProgramId | ''>(initialProgram || '');

  useEffect(() => {
    captureAttribution();
    track('holiday_page_view', { program_id: initialProgram || '' });
    if (initialProgram) track('holiday_program_view', { program_id: initialProgram });
    setProgram(initialProgram || '');
  }, [initialProgram]);

  const choose = (id: ProgramId) => {
    setProgram(id);
    track('holiday_program_selected', { program_id: id, cta_location: 'program_card' });
    scrollToId('registration');
  };

  const details = confirmedDetails();
  const focus = initialProgram ? PROGRAMS[initialProgram] : null;

  return (
    <div className="bg-white text-[#101828]">
      {/* Hero */}
      <section data-track-section="Hero" className="relative isolate overflow-hidden bg-[#F4F8FF] pb-14 pt-28 sm:pb-20 sm:pt-32">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 opacity-60 [mask-image:linear-gradient(to_bottom_right,black,transparent_70%)]"
          style={{ backgroundImage: 'radial-gradient(#9DBEF7 1px, transparent 1px)', backgroundSize: '24px 24px' }}
        />
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-[#FFC928] px-3 py-1.5 text-xs font-black uppercase tracking-[0.14em] text-[#041A5A]">
              <Sparkles className="size-4" aria-hidden="true" /> {HOLIDAY.name}
            </p>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-[#041A5A] text-balance sm:text-5xl lg:text-6xl">
              {HOLIDAY.headline}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">{HOLIDAY.subheadline}</p>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {[
                { icon: Calendar, text: HOLIDAY.schedule.displayDate },
                { icon: Clock, text: HOLIDAY.schedule.displayTime },
                { icon: Tag, text: `Early Bird ${formatIdr(PROGRAMS.PYTHON.earlyBird)}` },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="inline-flex items-center gap-2 rounded-full border border-[#DCE7FB] bg-white px-3.5 py-2 text-sm font-bold text-[#041A5A]">
                  <Icon className="size-4 text-[#1870FF]" aria-hidden="true" /> {text}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <button type="button" className={primaryButtonClass} onClick={() => scrollToId('registration')}>
                Daftar Sekarang <ArrowRight className="size-4" aria-hidden="true" />
              </button>
              <button type="button" className={secondaryButtonClass} onClick={() => scrollToId('programs')}>
                Explore Programs
              </button>
            </div>
          </div>
          <div className="relative">
            <HolidayImage id="holiday_hero" eager className="shadow-[0_30px_60px_-40px_rgba(4,26,90,0.55)]" />
            <div className="mt-4 rounded-2xl border border-[#E3EAF8] bg-white p-4 shadow-[0_18px_40px_-28px_rgba(4,26,90,0.45)] sm:absolute sm:-bottom-6 sm:left-6 sm:right-6 sm:mt-0">
              <p className="text-xs font-black uppercase tracking-wider text-[#1870FF]">Dua program, satu jadwal</p>
              <p className="mt-1 text-sm font-bold text-[#041A5A]">Python Bootcamp &amp; AI Bootcamp · {HOLIDAY.schedule.totalDays} hari</p>
            </div>
          </div>
        </div>
      </section>

      {/* Program detail, only on /holiday/python and /holiday/ai */}
      {focus && (
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20" aria-labelledby="program-focus-title">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)]">
            <HolidayImage id={focus.id === 'PYTHON' ? 'python_bootcamp_poster' : 'ai_bootcamp_poster'} className="mx-auto max-w-[320px] shadow-[0_24px_50px_-36px_rgba(4,26,90,0.5)]" />
            <div>
              <p className="text-xs font-black uppercase tracking-[0.14em] text-[#1870FF]">{focus.name}</p>
              <h2 id="program-focus-title" className="mt-2 text-3xl font-extrabold leading-tight tracking-tight text-[#041A5A] text-balance sm:text-4xl">{focus.headline}</h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">{focus.description}</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {focus.outcomes.map((o) => (
                  <li key={o} className="flex items-start gap-3 rounded-xl bg-[#F4F8FF] px-4 py-3 text-sm font-semibold text-[#041A5A]">
                    <Check className="mt-0.5 size-4 shrink-0 text-[#1870FF]" aria-hidden="true" /> {o}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <button type="button" className={primaryButtonClass} onClick={() => choose(focus.id)}>Daftar {focus.name} <ArrowRight className="size-4" aria-hidden="true" /></button>
                <WhatsAppLink program={focus.id} location="program_detail" />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Program comparison */}
      <section id="programs" className="scroll-mt-24 bg-[#F7F8FC] py-14 sm:py-20" aria-labelledby="programs-title">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-xs font-black uppercase tracking-[0.14em] text-[#1870FF]">Programs</p>
          <h2 id="programs-title" className="mt-2 text-3xl font-extrabold leading-tight tracking-tight text-[#041A5A] text-balance sm:text-4xl">Choose Your Holiday Experience</h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">{HOLIDAY.description}</p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {PROGRAM_IDS.map((id) => {
              const p = PROGRAMS[id];
              const selected = program === id;
              return (
                <article key={id} className={`flex h-full flex-col overflow-hidden rounded-3xl border bg-white transition-shadow ${selected ? 'border-[#1870FF] shadow-[0_26px_50px_-34px_rgba(24,112,255,0.7)]' : 'border-[#E3EAF8] shadow-[0_18px_40px_-34px_rgba(4,26,90,0.45)]'}`}>
                  <div className="p-3 pb-0">
                    <HolidayImage id={id === 'PYTHON' ? 'python_bootcamp_cover' : 'ai_bootcamp_cover'} />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-2xl font-black tracking-tight text-[#041A5A]">{p.name}</h3>
                      {selected && <span className="rounded-full bg-[#EEF4FF] px-2.5 py-1 text-xs font-black uppercase tracking-wider text-[#1870FF]">Dipilih</span>}
                    </div>
                    <p className="mt-2 text-sm font-bold leading-snug text-[#1870FF]">{p.headline}</p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{p.description}</p>
                    <ul className="mt-5 grid gap-2">
                      {p.outcomes.map((o) => (
                        <li key={o} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <Check className="mt-0.5 size-4 shrink-0 text-[#1870FF]" aria-hidden="true" /> {o}
                        </li>
                      ))}
                    </ul>
                    <dl className="mt-6 grid grid-cols-2 gap-3 rounded-2xl bg-[#F4F8FF] p-4">
                      <div><dt className="text-xs font-black uppercase tracking-wider text-[#1870FF]">Jadwal</dt><dd className="mt-0.5 text-sm font-bold text-[#041A5A]">{HOLIDAY.schedule.displayDate}, {HOLIDAY.schedule.displayTime}</dd></div>
                      <div><dt className="text-xs font-black uppercase tracking-wider text-[#1870FF]">Early Bird</dt><dd className="mt-0.5 text-sm font-bold text-[#041A5A]">{formatIdr(p.earlyBird)}</dd><dd className="text-xs text-slate-500">Normal {formatIdr(p.normal)}</dd></div>
                    </dl>
                    <div className="mt-auto flex flex-wrap gap-3 pt-6">
                      <button type="button" className={primaryButtonClass} onClick={() => choose(id)}>Daftar {p.shortName} <ArrowRight className="size-4" aria-hidden="true" /></button>
                      <button type="button" className={secondaryButtonClass} onClick={() => onNavigate(`/holiday/${p.slug}`)}>Lihat detail</button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20" aria-labelledby="benefits-title">
        <p className="text-xs font-black uppercase tracking-[0.14em] text-[#1870FF]">Why join</p>
        <h2 id="benefits-title" className="mt-2 text-3xl font-extrabold leading-tight tracking-tight text-[#041A5A] text-balance sm:text-4xl">More Than Just a Holiday</h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((b, i) => (
            <li key={b.title} className="flex flex-col rounded-2xl border border-[#E3EAF8] bg-white p-5">
              <span className="flex size-10 items-center justify-center rounded-xl bg-[#1870FF] text-base font-black text-white" aria-hidden="true">{i + 1}</span>
              <h3 className="mt-4 text-lg font-black text-[#041A5A]">{b.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{b.description}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Schedule and pricing */}
      <section className="bg-[#041A5A] py-14 text-white sm:py-20" aria-labelledby="pricing-title">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-xs font-black uppercase tracking-[0.14em] text-[#FFC928]">Schedule &amp; Investment</p>
          <h2 id="pricing-title" className="mt-2 text-3xl font-extrabold leading-tight tracking-tight text-balance sm:text-4xl">{HOLIDAY.schedule.displayDate}</h2>
          <p className="mt-2 text-lg text-blue-100">{HOLIDAY.schedule.displayTime} · {HOLIDAY.schedule.totalDays} hari</p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {PROGRAM_IDS.map((id) => (
              <div key={id} className="rounded-2xl bg-white/10 p-6 ring-1 ring-white/15">
                <h3 className="text-xl font-black">{PROGRAMS[id].name}</h3>
                <p className="mt-4 text-sm font-bold uppercase tracking-wider text-[#FFC928]">Early Bird</p>
                <p className="text-4xl font-black">{formatIdr(PROGRAMS[id].earlyBird)}</p>
                <p className="mt-2 text-base text-blue-100">Harga normal {formatIdr(PROGRAMS[id].normal)}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-blue-100">{HOLIDAY.earlyBirdNotice}</p>
          {details.length > 0 && (
            <dl className="mt-8 grid gap-3 sm:grid-cols-2">
              {details.map(([key, value]) => (
                <div key={key} className="rounded-xl bg-white/10 px-4 py-3 ring-1 ring-white/15">
                  <dt className="text-xs font-black uppercase tracking-wider text-[#FFC928]">{DETAIL_LABELS[key] || key}</dt>
                  <dd className="mt-0.5 text-sm font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </section>

      {/* Registration */}
      <section id="registration" className="scroll-mt-24 bg-[#F4F8FF] py-14 sm:py-20" aria-labelledby="registration-title">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="text-xs font-black uppercase tracking-[0.14em] text-[#1870FF]">Registration</p>
          <h2 id="registration-title" className="mt-2 text-3xl font-extrabold leading-tight tracking-tight text-[#041A5A] text-balance sm:text-4xl">Register for SPI Holiday Program 2026</h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">Lengkapi informasi berikut untuk mendaftarkan peserta.</p>
          <div className="mt-8 rounded-3xl border border-[#DCE7FB] bg-white p-5 shadow-[0_18px_40px_-28px_rgba(4,26,90,0.45)] sm:p-8">
            <HolidayForm program={program} onProgramChange={setProgram} onNavigate={onNavigate} />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20" aria-labelledby="faq-title">
        <p className="text-xs font-black uppercase tracking-[0.14em] text-[#1870FF]">FAQ</p>
        <h2 id="faq-title" className="mt-2 text-3xl font-extrabold leading-tight tracking-tight text-[#041A5A] text-balance sm:text-4xl">Frequently Asked Questions</h2>
        <div className="mt-8 grid gap-3">
          {FAQ.map((item) => <FaqItem key={item.question} {...item} />)}
        </div>
      </section>

      {/* Contact */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24" aria-labelledby="contact-title">
        <div className="rounded-[28px] bg-[#F4F8FF] p-8 text-center ring-1 ring-[#DCE7FB] sm:p-12">
          <h2 id="contact-title" className="text-3xl font-extrabold tracking-tight text-[#041A5A] sm:text-4xl">Need More Information?</h2>
          <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-slate-600">
            Hubungi {HOLIDAY.contactName} di {HOLIDAY.whatsappDisplay}. Pesan Anda sudah disiapkan, Anda tinggal menekan kirim di WhatsApp.
          </p>
          <div className="mt-6 flex justify-center">
            <WhatsAppLink program={initialProgram} location="contact" />
          </div>
          <p className="mt-4 text-xs text-slate-500">Tombol ini membuka WhatsApp, layanan pihak ketiga. Pesan tidak terkirim otomatis.</p>
        </div>
      </section>
    </div>
  );
};
