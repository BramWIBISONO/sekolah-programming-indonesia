import React, { useState } from 'react';
import { BookOpen, Check, ChevronDown, Clock, FileText } from 'lucide-react';
import { asset } from '../../constants/assets';
import { EbookForm } from './EbookForm';
import { CONTENTS, EBOOK, FACTS, FAQ, HOW_TO_USE, PILLARS } from './content';

interface Props {
  onNavigate: (path: string) => void;
}

const scrollToForm = () => {
  const el = document.getElementById('ebook-form');
  if (!el) return;
  el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
};

const FaqItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const [open, setOpen] = useState(false);
  const id = `eb-faq-${question.length}-${question.charCodeAt(0)}`;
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

export const EbookPage: React.FC<Props> = ({ onNavigate }) => (
  <div className="bg-white text-[#101828]" data-track-section="Ebook">
    {/* Hero: the book and the form are on the first screens, because most visitors arrive on a phone */}
    <section className="relative isolate overflow-hidden bg-[#F4F8FF] pb-12 pt-20 sm:pb-20 sm:pt-28">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-60 [mask-image:linear-gradient(to_bottom_right,black,transparent_70%)]"
        style={{ backgroundImage: 'radial-gradient(#9DBEF7 1px, transparent 1px)', backgroundSize: '24px 24px' }}
      />
      <div className="mx-auto grid max-w-6xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:gap-14">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-[#FFC928] px-3 py-1.5 text-xs font-black uppercase tracking-[0.14em] text-[#041A5A]">
            <BookOpen className="size-4" aria-hidden="true" /> {EBOOK.eyebrow}
          </p>
          <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-tight text-[#041A5A] text-balance sm:text-5xl lg:text-6xl">{EBOOK.title}</h1>
          <p className="mt-3 text-lg font-bold leading-snug text-[#1870FF] sm:text-xl">{EBOOK.subtitle}</p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Cara sederhana melatih anak berpikir logis dan memecahkan masalah. {EBOOK.summary} Cukup 10–15 menit untuk satu aktivitas.
          </p>

          <button
            type="button"
            data-track="Ebook: ke formulir (atas)"
            onClick={scrollToForm}
            className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#1870FF] px-6 text-[15px] font-bold text-white shadow-[0_12px_24px_-12px_rgba(24,112,255,0.8)] transition-colors hover:bg-[#1059D4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1870FF] focus-visible:ring-offset-2 sm:w-auto lg:hidden"
          >
            Minta ebook gratis
          </button>

          <div className="mt-6 flex items-center gap-5">
            <img
              src={asset(EBOOK.coverSmall)}
              srcSet={`${asset(EBOOK.coverSmall)} 480w, ${asset(EBOOK.cover)} 900w`}
              sizes="(min-width: 1024px) 240px, 170px"
              width={480}
              height={681}
              alt={`Sampul ebook ${EBOOK.title}`}
              className="w-[150px] shrink-0 rounded-xl shadow-[0_24px_40px_-20px_rgba(4,26,90,0.55)] ring-1 ring-black/5 sm:w-[200px] lg:w-[240px]"
              fetchPriority="high"
            />
            <ul className="grid gap-2.5">
              {PILLARS.map((p) => (
                <li key={p.title} className="flex items-start gap-2 text-sm font-semibold text-[#041A5A] sm:text-base">
                  <Check className="mt-0.5 size-4 shrink-0 text-[#1870FF]" aria-hidden="true" /> {p.title}
                </li>
              ))}
            </ul>
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {FACTS.map((f) => (
              <div key={f.label} className="rounded-xl border border-[#DCE7FB] bg-white px-3 py-3 text-center">
                <dt className="sr-only">{f.label}</dt>
                <dd className="text-2xl font-black text-[#1870FF]">{f.value}<span className="mt-0.5 block text-xs font-bold text-slate-600">{f.label}</span></dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Form card */}
        <div id="ebook-form" className="scroll-mt-20 rounded-3xl border border-[#DCE7FB] bg-white p-5 shadow-[0_18px_40px_-28px_rgba(4,26,90,0.45)] sm:p-8 lg:sticky lg:top-24">
          <h2 className="text-2xl font-extrabold tracking-tight text-[#041A5A]">Kirim ebook ke email Anda</h2>
          <p className="mt-1.5 mb-5 text-sm leading-relaxed text-slate-600">Gratis. Isi tiga data di bawah, lalu ebook PDF dikirim sebagai lampiran email.</p>
          <EbookForm onNavigate={onNavigate} />
        </div>
      </div>
    </section>

    {/* What is inside */}
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20" aria-labelledby="contents-title">
      <p className="text-xs font-black uppercase tracking-[0.14em] text-[#1870FF]">Isi ebook</p>
      <h2 id="contents-title" className="mt-2 text-3xl font-extrabold leading-tight tracking-tight text-[#041A5A] text-balance sm:text-4xl">Apa yang ada di dalamnya</h2>
      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <ol className="divide-y divide-[#E3EAF8] overflow-hidden rounded-2xl border border-[#E3EAF8] bg-white">
          {CONTENTS.map((c) => (
            <li key={c.title} className="flex items-center gap-3 px-4 py-3.5">
              <span className="w-24 shrink-0 text-xs font-black uppercase tracking-wider text-[#1870FF]">{c.label}</span>
              <span className="min-w-0 flex-1 text-sm font-bold leading-snug text-[#041A5A] sm:text-base">{c.title}</span>
              <span className="shrink-0 text-xs font-semibold text-slate-500">hal. {c.page}</span>
            </li>
          ))}
        </ol>
        <div className="grid content-start gap-4">
          <div className="rounded-2xl bg-[#041A5A] p-6 text-white">
            <p className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#FFC928]"><Clock className="size-4" aria-hidden="true" /> Cara memakai</p>
            <ol className="mt-4 grid gap-3">
              {HOW_TO_USE.map((step, i) => (
                <li key={step} className="flex gap-3 text-sm leading-relaxed text-blue-100 sm:text-base">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#FFC928] text-sm font-black text-[#041A5A]" aria-hidden="true">{i + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-2xl border border-[#E3EAF8] bg-[#F7F9FE] p-5">
            <p className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#1870FF]"><FileText className="size-4" aria-hidden="true" /> Tentang ebook</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Diterbitkan oleh {EBOOK.publisher}. Penulis: {EBOOK.author}. {EBOOK.edition}. {EBOOK.license}
            </p>
          </div>
        </div>
      </div>
      <div className="mt-8 text-center">
        <button
          type="button"
          data-track="Ebook: ke formulir"
          onClick={scrollToForm}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#1870FF] px-6 text-[15px] font-bold text-white shadow-[0_12px_24px_-12px_rgba(24,112,255,0.8)] transition-colors hover:bg-[#1059D4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1870FF] focus-visible:ring-offset-2"
        >
          Minta ebook gratis
        </button>
      </div>
    </section>

    {/* The four ideas */}
    <section className="bg-[#F4F8FF] py-12 sm:py-20" aria-labelledby="pillars-title">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-black uppercase tracking-[0.14em] text-[#1870FF]">Empat fondasi</p>
        <h2 id="pillars-title" className="mt-2 text-3xl font-extrabold leading-tight tracking-tight text-[#041A5A] text-balance sm:text-4xl">Cara berpikir yang dipakai programmer</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, i) => (
            <li key={p.title} className="flex flex-col rounded-2xl border border-[#DCE7FB] bg-white p-5">
              <span className="flex size-10 items-center justify-center rounded-xl bg-[#1870FF] text-base font-black text-white" aria-hidden="true">{i + 1}</span>
              <h3 className="mt-4 text-lg font-black text-[#041A5A]">{p.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>

    {/* FAQ */}
    <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-20" aria-labelledby="eb-faq-title">
      <p className="text-xs font-black uppercase tracking-[0.14em] text-[#1870FF]">FAQ</p>
      <h2 id="eb-faq-title" className="mt-2 text-3xl font-extrabold leading-tight tracking-tight text-[#041A5A] text-balance sm:text-4xl">Pertanyaan yang sering diajukan</h2>
      <div className="mt-8 grid gap-3">
        {FAQ.map((item) => <FaqItem key={item.question} {...item} />)}
      </div>
      <div className="mt-8 rounded-[28px] bg-[#F4F8FF] p-6 text-center ring-1 ring-[#DCE7FB] sm:p-10">
        <h2 className="text-2xl font-extrabold tracking-tight text-[#041A5A]">Siap mulai dari meja makan?</h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">Ebook-nya gratis dan dikirim ke email Anda.</p>
        <button
          type="button"
          data-track="Ebook: ke formulir (bawah)"
          onClick={scrollToForm}
          className="mt-5 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#1870FF] px-6 text-[15px] font-bold text-white shadow-[0_12px_24px_-12px_rgba(24,112,255,0.8)] transition-colors hover:bg-[#1059D4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1870FF] focus-visible:ring-offset-2"
        >
          Minta ebook gratis
        </button>
      </div>
    </section>
  </div>
);
