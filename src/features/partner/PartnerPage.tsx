import React, { useEffect } from 'react';
import { ArrowRight, Check, ChevronDown, Handshake, ShieldCheck } from 'lucide-react';
import { PartnerForm } from './PartnerForm';
import {
  BENEFITS, COMMISSION_POINTS, FAQ, REQUIREMENTS, RESPONSIBILITIES, STEPS, TERMS, TERMS_VERSION,
} from './content';
import { primaryButtonClass } from '../growth/ui';

const scrollToId = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

const Section: React.FC<{ id?: string; tone?: 'plain' | 'soft'; children: React.ReactNode }> = ({ id, tone = 'plain', children }) => (
  <section id={id} className={`py-14 sm:py-20 scroll-mt-20 ${tone === 'soft' ? 'bg-[#F7F8FC] dark:bg-[#0A1220]' : 'bg-white dark:bg-[#070D18]'}`}>
    <div className="max-w-6xl mx-auto px-4 sm:px-6">{children}</div>
  </section>
);

const Heading: React.FC<{ eyebrow: string; title: string; lead?: string }> = ({ eyebrow, title, lead }) => (
  <div className="max-w-3xl mb-9">
    <p className="text-xs font-black uppercase tracking-[0.14em] text-[#1870FF]">{eyebrow}</p>
    <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#041A5A] dark:text-white">{title}</h2>
    {lead && <p className="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed">{lead}</p>}
  </div>
);

const Bullets: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="space-y-3">
    {items.map((item) => (
      <li key={item} className="flex items-start gap-3 text-slate-700 dark:text-slate-200 leading-relaxed">
        <span className="mt-0.5 w-6 h-6 shrink-0 rounded-full bg-[#EAF1FF] dark:bg-[#1870FF]/20 text-[#1870FF] flex items-center justify-center">
          <Check className="w-4 h-4" strokeWidth={3} aria-hidden="true" />
        </span>
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const Disclosure: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <details className="group rounded-2xl bg-white dark:bg-[#0B1424] border border-[#E3EAF8] dark:border-white/10 open:shadow-[0_18px_34px_-24px_rgba(4,26,90,0.5)]">
    <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-5 py-4 font-bold text-[#041A5A] dark:text-white rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1870FF] [&::-webkit-details-marker]:hidden">
      {title}
      <ChevronDown className="w-5 h-5 shrink-0 text-[#1870FF] transition-transform group-open:rotate-180" aria-hidden="true" />
    </summary>
    <div className="px-5 pb-5 text-slate-700 dark:text-slate-200 leading-relaxed">{children}</div>
  </details>
);

/** /careers/freelance-marketing-partner: recruitment page for independent marketing partners. */
export const PartnerPage: React.FC = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="pt-16">
      <section className="relative overflow-hidden bg-[#041A5A] text-white">
        <div className="absolute -left-28 -bottom-28 h-96 w-96 rounded-full bg-[#1870FF]/35 blur-3xl" aria-hidden="true" />
        <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-white/5 to-transparent" aria-hidden="true" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3 py-1.5 text-xs font-bold tracking-wide">
            <Handshake className="w-4 h-4 text-[#FFC928]" aria-hidden="true" /> SPI Freelance Marketing Partner
          </span>
          <h1 className="mt-5 max-w-3xl text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.05]">
            Bantu Lebih Banyak Anak Mengenal Dunia Teknologi
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg text-blue-100 leading-relaxed">
            Bangun jaringan, kenalkan program belajar SPI kepada keluarga dan sekolah, serta tumbuh bersama ekosistem pendidikan teknologi.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <button type="button" onClick={() => scrollToId('partner-form')} className={primaryButtonClass}>
              Pelajari Cara Bergabung <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => scrollToId('how-it-works')} className="inline-flex items-center justify-center h-12 px-6 rounded-xl border-2 border-white/40 hover:bg-white hover:text-[#041A5A] font-bold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#041A5A]">
              Diskusikan Peluang Kemitraan
            </button>
          </div>
          <p className="mt-5 text-sm text-blue-200/90">Peluang kontribusi fleksibel bersama jaringan pendidikan teknologi SPI.</p>
        </div>
      </section>

      <Section id="about">
        <Heading eyebrow="About the program" title="What Is an SPI Freelance Marketing Partner?" />
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-14">
          <p className="text-slate-700 dark:text-slate-200 leading-relaxed text-lg">
            SPI Freelance Marketing Partner is an independent partnership opportunity for individuals who want to help introduce SPI
            educational programs to potential customers. Partners can promote SPI through their personal networks, communities, and
            digital platforms, and may receive commissions from successful enrollments according to SPI&apos;s applicable commission policy.
          </p>
          <div>
            <p className="font-bold text-[#041A5A] dark:text-white mb-4">Why join SPI</p>
            <Bullets items={BENEFITS} />
          </div>
        </div>
      </Section>

      <Section id="how-it-works" tone="soft">
        <Heading eyebrow="How it works" title="Six steps from application to promotion" />
        <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {STEPS.map((s, i) => (
            <li key={s.title} className="rounded-2xl bg-white dark:bg-[#0B1424] border border-[#E3EAF8] dark:border-white/10 p-5 sm:p-6">
              <span className="w-10 h-10 rounded-full bg-[#1870FF] text-white font-black flex items-center justify-center tabular-nums" aria-hidden="true">{i + 1}</span>
              <h3 className="mt-4 font-extrabold text-[#041A5A] dark:text-white">{s.title}</h3>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{s.description}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="responsibilities">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          <div>
            <Heading eyebrow="Responsibilities" title="What partners do" />
            <Bullets items={RESPONSIBILITIES} />
          </div>
          <div>
            <Heading eyebrow="Requirements" title="Who can apply" />
            <Bullets items={REQUIREMENTS} />
          </div>
        </div>
      </Section>

      <Section id="commission" tone="soft">
        <Heading
          eyebrow="Commission structure"
          title="Performance-based, and transparent about what is not yet fixed"
          lead="Penghasilan berasal dari komisi atas pendaftaran siswa yang memenuhi syarat dan terverifikasi."
        />
        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-6">
          <div className="rounded-3xl bg-white dark:bg-[#0B1424] border border-[#E3EAF8] dark:border-white/10 p-6 sm:p-8">
            <Bullets items={COMMISSION_POINTS} />
          </div>
          <div className="rounded-3xl bg-[#041A5A] text-white p-6 sm:p-8 flex flex-col">
            <ShieldCheck className="w-8 h-8 text-[#FFC928]" aria-hidden="true" />
            <p className="mt-4 text-xl font-extrabold leading-snug">Besaran komisi diinformasikan resmi oleh SPI sebelum aktivasi.</p>
            <p className="mt-3 text-sm text-blue-100 leading-relaxed">Mitra tidak boleh menjanjikan nominal komisi yang belum dikonfirmasi secara resmi.</p>
          </div>
        </div>
      </Section>

      <Section id="terms">
        <Heading
          eyebrow={`Terms and Conditions | ${TERMS_VERSION}`}
          title="SPI Freelance Marketing Partner - Terms and Conditions"
          lead="Ketentuan awal yang diusulkan dan masih menunggu peninjauan serta persetujuan manajemen SPI. Versi terbaru yang disetujui berlaku untuk kemitraan aktif."
        />
        <div className="space-y-3 max-w-4xl">
          {TERMS.map((section) => (
            <Disclosure key={section.title} title={section.title}>
              <ul className="list-disc pl-5 space-y-2 marker:text-[#1870FF]">
                {section.clauses.map((c) => <li key={c}>{c}</li>)}
              </ul>
            </Disclosure>
          ))}
        </div>
        <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">Sekolah Programming Indonesia | Developing Computational Thinking for the AI-Native Generation</p>
      </Section>

      <Section id="partner-form" tone="soft">
        <Heading
          eyebrow="Application form"
          title="Become an SPI Freelance Marketing Partner"
          lead="Tell us about yourself. Our team will review your application and contact you for the next steps."
        />
        <div className="max-w-4xl">
          <PartnerForm />
        </div>
      </Section>

      <Section id="faq">
        <Heading eyebrow="FAQ" title="Pertanyaan yang sering diajukan" />
        <div className="space-y-3 max-w-4xl">
          {FAQ.map((item) => (
            <Disclosure key={item.q} title={item.q}>
              <p>{item.a}</p>
            </Disclosure>
          ))}
        </div>
      </Section>

      <section className="bg-[#1870FF] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Ready to grow with SPI?</h2>
            <p className="mt-2 text-blue-100 max-w-xl">Kirim pendaftaran Anda hari ini. Tim SPI akan menghubungi Anda untuk langkah berikutnya.</p>
          </div>
          <button type="button" onClick={() => scrollToId('partner-form')} className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-xl bg-white text-[#041A5A] font-bold hover:bg-[#FFC928] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1870FF] shrink-0">
            Apply as Marketing Partner <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
};
