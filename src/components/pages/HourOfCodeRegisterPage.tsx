import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Calendar, Check, ExternalLink, Loader2, MessageCircle, Send, Trophy } from 'lucide-react';
import { asset } from '../../constants/assets';
import { SPI_CONFIG } from '../../constants/config';
import { SPI_EVENTS } from '../../data/spiEvents';
import { openSpiWhatsApp } from '../../utils/whatsapp';
import { DotField3D } from '../illustrations/DotField3D';
import { Field, inputClass, primaryButtonClass } from '../../features/growth/ui';
import { GROWTH_ENABLED, isEmail, newSubmissionId, normalizeWhatsApp, postJson } from '../../features/growth/api';

const EVENT_ID = 'hour-of-code-2026';
const OFFICIAL_URL = 'https://codementum.com/hour-of-code';

const HOC_URL = SPI_CONFIG.HOC_API_URL;
/** Online registration works when the Google Sheet endpoint is set, or when the local server is available (development). */
const REGISTRATION_READY = HOC_URL !== '' || GROWTH_ENABLED;
const UNAVAILABLE = 'Pendaftaran sementara tidak dapat diproses. Silakan coba kembali beberapa saat lagi atau hubungi tim SPI melalui WhatsApp.';

interface SendResult { ok: boolean; id?: string; category?: string; message?: string; fields?: Record<string, string> }

/** Sends one registration: to the Google Sheet (Apps Script) when configured, otherwise to the local server. */
const sendRegistration = async (payload: Record<string, unknown>): Promise<SendResult> => {
  if (HOC_URL) {
    try {
      // text/plain keeps this a simple cross-origin request; the script reads the JSON body itself.
      const res = await fetch(HOC_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: 'register', ...payload }) });
      const body = await res.json();
      if (body && body.ok === true && typeof body.registration_id === 'string') return { ok: true, id: body.registration_id, category: body.category };
      return { ok: false, message: (body && body.message) || UNAVAILABLE, fields: body && body.fields };
    } catch {
      return { ok: false, message: UNAVAILABLE };
    }
  }
  const r = await postJson<{ registrationId: string; category: string }>('/api/hour-of-code-registrations', payload);
  if (r.ok && r.data) return { ok: true, id: r.data.registrationId, category: r.data.category };
  return { ok: false, message: r.message, fields: r.fields };
};

/** Class options. The competition category on the poster follows from the school level. */
const GRADES = [
  ...[1, 2, 3, 4, 5, 6].map((n) => `Kelas ${n} SD`),
  ...[7, 8, 9].map((n) => `Kelas ${n} SMP`),
  ...[10, 11, 12].map((n) => `Kelas ${n} SMA`),
];
const categoryOf = (grade: string) =>
  grade.endsWith('SD') ? 'Primary / Elementary' : grade.endsWith('SMP') ? 'Secondary / Middle School' : grade.endsWith('SMA') ? 'High School' : '';

interface Values {
  childEmail: string;
  fullName: string;
  grade: string;
  parentEmail: string;
  parentPhone: string;
  website_hp: string;
}
type Errors = Partial<Record<keyof Values, string>>;

const EMPTY: Values = { childEmail: '', fullName: '', grade: '', parentEmail: '', parentPhone: '', website_hp: '' };

const validate = (v: Values): Errors => {
  const e: Errors = {};
  if (!v.childEmail.trim()) e.childEmail = 'Email anak wajib diisi.';
  else if (!isEmail(v.childEmail)) e.childEmail = 'Format email belum benar. Contoh: nama@email.com';
  if (v.fullName.trim().length < 2) e.fullName = 'Nama lengkap wajib diisi.';
  if (!v.grade) e.grade = 'Pilih kelas.';
  if (!v.parentEmail.trim()) e.parentEmail = 'Email orang tua wajib diisi.';
  else if (!isEmail(v.parentEmail)) e.parentEmail = 'Format email belum benar. Contoh: nama@email.com';
  if (!v.parentPhone.trim()) e.parentPhone = 'Nomor HP orang tua wajib diisi.';
  else if (!normalizeWhatsApp(v.parentPhone)) e.parentPhone = 'Nomor HP belum benar. Contoh: 081234567890';
  return e;
};

const FACTS = [
  { label: 'Biaya', value: 'Gratis' },
  { label: 'Tantangan', value: '20 tantangan' },
  { label: 'Bahasa', value: 'Block, Python, JavaScript' },
  { label: 'Kategori', value: 'SD, SMP, SMA' },
];

interface Props {
  onNavigate: (path: string) => void;
}

/** Registration page for the 6th International Coding Competition: Hour of Code 2026 (organised by Codementum). */
export const HourOfCodeRegisterPage: React.FC<Props> = ({ onNavigate }) => {
  const event = SPI_EVENTS.find((e) => e.id === EVENT_ID);
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState<{ id: string; category: string; name: string } | null>(null);
  const submissionId = useRef(newSubmissionId());
  const busy = useRef(false);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy.current) return;
    const found = validate(values);
    setErrors(found);
    setServerError('');
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(`hoc-${first}`)?.focus();
      return;
    }
    busy.current = true;
    setSubmitting(true);
    const result = await sendRegistration({ ...values, submissionId: submissionId.current });
    busy.current = false;
    setSubmitting(false);
    if (result.ok && result.id) {
      setDone({ id: result.id, category: result.category || categoryOf(values.grade), name: values.fullName.trim() });
      return;
    }
    if (result.fields) setErrors(result.fields as Errors);
    setServerError(result.message || '');
  };

  if (!event) return null;

  return (
    <div className="min-h-screen bg-[#F4F8FF] pb-20 text-[#0B1220]">
      <header className="relative overflow-hidden bg-[#EAF2FF] pb-20 pt-28 text-[#041A5A] sm:pt-32">
        <DotField3D />
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onNavigate('/acara')}
            className="inline-flex cursor-pointer items-center gap-2 rounded text-sm font-bold text-slate-600 hover:text-[#1870FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1870FF]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Kembali ke Acara
          </button>
          <p className="mt-6 flex w-fit items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-black uppercase tracking-widest text-[#1870FF] shadow-sm">
            <Trophy className="h-4 w-4" aria-hidden="true" /> Lomba · Gratis
          </p>
          <h1 className="mt-4 max-w-3xl text-3xl font-black leading-[1.1] tracking-tight text-balance sm:text-5xl">
            Daftar 6th International Coding Competition: Hour of Code 2026
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Selesaikan 20 tantangan coding dan menangkan hadiahnya. Kompetisi ini diselenggarakan oleh Codementum dan terbuka untuk pelajar SD, SMP, dan SMA.
          </p>
        </div>
      </header>

      <div className="relative z-10 mx-auto -mt-12 max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
          <aside className="space-y-4 rounded-3xl border border-[#DCE7FB] bg-white p-5 shadow-[0_18px_40px_-28px_rgba(4,26,90,0.45)] sm:p-6 lg:sticky lg:top-24">
            <img
              src={asset(event.poster ?? '')}
              alt="Poster 6th International Coding Competition Hour of Code 2026, 1 sampai 15 Desember 2026, gratis"
              width={1032}
              height={1280}
              className="aspect-[1032/1280] w-full rounded-2xl bg-[#EAF2FF] object-contain"
            />
            <p className="flex items-start gap-2 text-sm font-semibold text-slate-600">
              <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#1870FF]" aria-hidden="true" />
              1 – 15 Desember 2026
            </p>
            <dl className="grid grid-cols-2 gap-2">
              {FACTS.map((f) => (
                <div key={f.label} className="rounded-xl bg-[#F4F8FF] px-3 py-2.5">
                  <dt className="text-[11px] font-black uppercase tracking-wider text-[#1870FF]">{f.label}</dt>
                  <dd className="mt-0.5 text-sm font-bold text-[#041A5A]">{f.value}</dd>
                </div>
              ))}
            </dl>
            <a
              href={OFFICIAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#DCE7FB] text-sm font-bold text-[#041A5A] transition-colors hover:border-[#1870FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1870FF]"
            >
              <ExternalLink className="h-4 w-4 text-[#1870FF]" aria-hidden="true" />
              Halaman resmi Codementum
            </a>
          </aside>

          <section aria-labelledby="hoc-form-title" className="min-w-0 rounded-3xl border border-[#DCE7FB] bg-white p-6 shadow-[0_18px_40px_-28px_rgba(4,26,90,0.45)] sm:p-8">
            {done ? (
              <div role="status">
                <span className="flex size-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <Check className="size-7" strokeWidth={3} aria-hidden="true" />
                </span>
                <h2 id="hoc-form-title" className="mt-4 text-2xl font-black text-[#041A5A] sm:text-3xl">Pendaftaran tercatat!</h2>
                <p className="mt-2 leading-relaxed text-slate-600">
                  Terima kasih, {done.name}. Tim SPI akan menghubungi orang tua melalui kontak yang Anda daftarkan.
                </p>
                <p className="mt-4 inline-block rounded-lg bg-[#EAF1FF] px-3 py-1.5 text-sm font-bold text-[#041A5A]">
                  ID pendaftaran: <span className="tabular-nums">{done.id}</span> · Kategori: {done.category}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  Lomba dijalankan di platform Codementum. Buka halaman resminya untuk melihat tantangan dan aturan lomba.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer" className={primaryButtonClass}>
                    Buka halaman lomba <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => openSpiWhatsApp(`Halo SPI, saya sudah mendaftar lomba Hour of Code 2026 atas nama ${done.name} (ID ${done.id}).`)}
                    className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-[#1870FF] px-6 font-bold text-[#1870FF] transition-colors hover:bg-[#1870FF] hover:text-white"
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" /> Hubungi SPI
                  </button>
                </div>
              </div>
            ) : !REGISTRATION_READY ? (
              <div>
                <h2 id="hoc-form-title" className="text-2xl font-black text-[#041A5A]">Formulir pendaftaran</h2>
                <p role="status" className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-900">
                  Pendaftaran online lewat situs ini belum dibuka. Hubungi tim SPI lewat WhatsApp untuk mendaftar, atau buka halaman resmi Codementum.
                </p>
                <button
                  type="button"
                  onClick={() => openSpiWhatsApp('Halo SPI, saya ingin mendaftar lomba Hour of Code 2026.')}
                  className={`${primaryButtonClass} mt-5`}
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" /> Daftar lewat WhatsApp
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="space-y-5">
                <div>
                  <h2 id="hoc-form-title" className="text-2xl font-black text-[#041A5A]">Formulir pendaftaran</h2>
                  <p className="mt-1 text-sm text-slate-600">Lima isian saja. Semua wajib diisi.</p>
                </div>

                <Field id="hoc-fullName" label="Nama lengkap" required error={errors.fullName}>
                  {(p) => <input {...p} className={inputClass(!!errors.fullName)} autoComplete="name" maxLength={100} value={values.fullName} onChange={(e) => set('fullName', e.target.value)} />}
                </Field>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id="hoc-childEmail" label="Email anak" required error={errors.childEmail}>
                    {(p) => <input {...p} type="email" className={inputClass(!!errors.childEmail)} autoComplete="email" maxLength={254} value={values.childEmail} onChange={(e) => set('childEmail', e.target.value)} />}
                  </Field>
                  <Field id="hoc-grade" label="Kelas" required error={errors.grade} hint={values.grade ? `Kategori: ${categoryOf(values.grade)}` : undefined}>
                    {(p) => (
                      <select {...p} className={inputClass(!!errors.grade)} value={values.grade} onChange={(e) => set('grade', e.target.value)}>
                        <option value="">Pilih kelas</option>
                        {GRADES.map((g) => <option key={g} value={g}>{g}</option>)}
                      </select>
                    )}
                  </Field>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id="hoc-parentEmail" label="Email orang tua" required error={errors.parentEmail}>
                    {(p) => <input {...p} type="email" className={inputClass(!!errors.parentEmail)} maxLength={254} value={values.parentEmail} onChange={(e) => set('parentEmail', e.target.value)} />}
                  </Field>
                  <Field id="hoc-parentPhone" label="No HP orang tua" required error={errors.parentPhone}>
                    {(p) => <input {...p} type="tel" inputMode="tel" placeholder="0812xxxxxxxx" className={inputClass(!!errors.parentPhone)} value={values.parentPhone} onChange={(e) => set('parentPhone', e.target.value)} />}
                  </Field>
                </div>

                {/* Hidden from people. A bot that fills every field fills this one too. */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                  <label>Jangan diisi<input tabIndex={-1} autoComplete="off" value={values.website_hp} onChange={(e) => set('website_hp', e.target.value)} /></label>
                </div>

                <p className="text-xs leading-relaxed text-slate-500">
                  Data dipakai tim SPI untuk menghubungi orang tua tentang pendaftaran lomba ini. Dengan mengirim formulir, orang tua menyetujui penggunaan data tersebut.
                </p>

                {serverError && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{serverError}</p>}

                <button type="submit" disabled={submitting} className={`${primaryButtonClass} w-full sm:w-auto`}>
                  {submitting ? (<><Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Mengirim...</>) : (<><Send className="h-5 w-5" aria-hidden="true" /> Daftar sekarang</>)}
                </button>
              </form>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
