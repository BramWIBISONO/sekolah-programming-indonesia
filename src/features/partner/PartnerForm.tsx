import React, { useRef, useState } from 'react';
import { AlertTriangle, Check, Loader2, MessageCircle, Send } from 'lucide-react';
import { CheckField, Field, inputClass, primaryButtonClass, textareaClass } from '../growth/ui';
import { isEmail, newSubmissionId, normalizeWhatsApp, postJson } from '../growth/api';
import { SPI_CONFIG } from '../../constants/config';
import { CHANNELS, EXPERIENCE, OCCUPATIONS, TERMS_VERSION } from './content';

interface Values {
  fullName: string;
  birthDate: string;
  whatsapp: string;
  email: string;
  domicile: string;
  occupation: string;
  marketingExperience: string;
  marketingChannels: string[];
  motivation: string;
  additionalExperience: string;
  informationAccuracy: boolean;
  termsAgreement: boolean;
  privacyAgreement: boolean;
}

type Errors = Partial<Record<keyof Values, string>>;

const EMPTY: Values = {
  fullName: '', birthDate: '', whatsapp: '', email: '', domicile: '', occupation: '', marketingExperience: '',
  marketingChannels: [], motivation: '', additionalExperience: '',
  informationAccuracy: false, termsAgreement: false, privacyAgreement: false,
};

const pad = (n: number) => String(n).padStart(2, '0');
const isoDate = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

/** The latest birth date that is 18 or older today. */
const latestAdultBirthDate = () => {
  const d = new Date();
  d.setFullYear(d.getFullYear() - 18);
  return isoDate(d);
};

const validate = (v: Values): Errors => {
  const e: Errors = {};
  if (v.fullName.trim().length < 2) e.fullName = 'Nama lengkap wajib diisi.';
  if (!v.birthDate) e.birthDate = 'Tanggal lahir wajib diisi.';
  else if (v.birthDate > latestAdultBirthDate()) e.birthDate = 'Pendaftar minimal berusia 18 tahun.';
  else if (v.birthDate < '1900-01-01') e.birthDate = 'Isi tanggal lahir yang valid.';
  if (!v.whatsapp.trim()) e.whatsapp = 'Nomor WhatsApp wajib diisi.';
  else if (!normalizeWhatsApp(v.whatsapp)) e.whatsapp = 'Masukkan nomor WhatsApp Indonesia yang valid, misalnya 0812xxxxxxxx.';
  if (!v.email.trim()) e.email = 'Email wajib diisi.';
  else if (!isEmail(v.email)) e.email = 'Masukkan alamat email yang valid.';
  if (v.domicile.trim().length < 2) e.domicile = 'Kota domisili wajib diisi.';
  if (!v.occupation) e.occupation = 'Pilih status pekerjaan.';
  if (!v.marketingExperience) e.marketingExperience = 'Pilih pengalaman marketing atau sales.';
  if (v.marketingChannels.length === 0) e.marketingChannels = 'Pilih minimal satu media pemasaran.';
  if (v.motivation.trim().length < 20) e.motivation = 'Ceritakan motivasi Anda (minimal 20 karakter).';
  if (!v.informationAccuracy) e.informationAccuracy = 'Pernyataan ini wajib disetujui.';
  if (!v.termsAgreement) e.termsAgreement = 'Pernyataan ini wajib disetujui.';
  if (!v.privacyAgreement) e.privacyAgreement = 'Pernyataan ini wajib disetujui.';
  return e;
};

const SectionTitle: React.FC<{ letter: string; children: React.ReactNode }> = ({ letter, children }) => (
  <h3 className="flex items-center gap-3 text-lg font-extrabold text-[#041A5A] dark:text-white">
    <span className="w-8 h-8 rounded-full bg-[#1870FF] text-white text-sm flex items-center justify-center" aria-hidden="true">{letter}</span>
    {children}
  </h3>
);

interface Submitted { applicationId: string; fullName: string; email: string; whatsapp: string }

/** The confirmation message the applicant sends to SPI. Placeholders follow the program's message template. */
export const buildConfirmationMessage = (s: Submitted) =>
  `Halo Tim SPI, saya telah mengisi formulir pendaftaran SPI Freelance Marketing Partner melalui website. Nama: ${s.fullName}. Email: ${s.email}. Nomor WhatsApp: ${s.whatsapp}. Application ID: ${s.applicationId}. Saya ingin mengonfirmasi pendaftaran dan mengetahui proses selanjutnya.`;

/** A WhatsApp link, or '' when the official number is not configured (so no broken link is ever rendered). */
export const confirmationLink = (message: string): string => {
  const digits = String(SPI_CONFIG.PARTNER_WHATSAPP_NUMBER || '').replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) return '';
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
};

export const PartnerForm: React.FC = () => {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<Submitted | null>(null);
  const submissionId = useRef(newSubmissionId());
  const busy = useRef(false);

  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const toggleChannel = (channel: string) => {
    set('marketingChannels', values.marketingChannels.includes(channel)
      ? values.marketingChannels.filter((c) => c !== channel)
      : [...values.marketingChannels, channel]);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy.current) return;
    const found = validate(values);
    setErrors(found);
    setServerError('');
    const firstBad = Object.keys(found)[0];
    if (firstBad) {
      const el = document.getElementById(`pf-${firstBad}`) || document.querySelector<HTMLElement>(`[data-field="${firstBad}"]`);
      el?.scrollIntoView({ block: 'center', behavior: 'smooth' });
      el?.focus({ preventScroll: true });
      return;
    }
    busy.current = true;
    setSubmitting(true);
    const result = await postJson<{ applicationId: string }>('/api/partner-applications', {
      ...values,
      submissionId: submissionId.current,
    });
    busy.current = false;
    setSubmitting(false);
    if (result.ok) {
      setSubmitted({
        applicationId: result.data.applicationId,
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        whatsapp: normalizeWhatsApp(values.whatsapp),
      });
      document.getElementById('partner-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (result.fields) setErrors(result.fields as Errors);
    setServerError(result.message);
  };

  if (submitted) {
    const link = confirmationLink(buildConfirmationMessage(submitted));
    return (
      <div role="status" className="rounded-3xl bg-white dark:bg-[#0B1424] border border-[#E3EAF8] dark:border-white/10 p-6 sm:p-10">
        <span className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
          <Check className="w-7 h-7" strokeWidth={3} aria-hidden="true" />
        </span>
        <h3 className="mt-4 text-2xl sm:text-3xl font-extrabold text-[#041A5A] dark:text-white">Application Successfully Submitted!</h3>
        <p className="mt-2 text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
          Thank you for your interest in becoming an SPI Freelance Marketing Partner. Your application has been recorded.
          The next step is to confirm your registration with our team through WhatsApp.
        </p>
        <p className="mt-4 inline-block rounded-lg bg-[#EAF1FF] dark:bg-[#1870FF]/20 px-3 py-1.5 text-sm font-bold text-[#041A5A] dark:text-white">
          Application ID: <span className="tabular-nums">{submitted.applicationId}</span>
        </p>
        <ol className="mt-6 space-y-3 max-w-2xl">
          {[
            'Your application has been recorded.',
            'Contact SPI through the official WhatsApp number.',
            'Wait for application verification.',
            'The SPI team will communicate the next steps.',
          ].map((s, i) => (
            <li key={s} className="flex items-start gap-3 text-slate-700 dark:text-slate-200">
              <span className="w-7 h-7 shrink-0 rounded-full bg-[#1870FF] text-white text-sm font-bold flex items-center justify-center" aria-hidden="true">{i + 1}</span>
              <span className="pt-0.5">{s}</span>
            </li>
          ))}
        </ol>

        {link ? (
          <a href={link} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A] focus-visible:ring-offset-2">
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            Confirm Registration via WhatsApp
          </a>
        ) : (
          <p role="alert" className="mt-7 flex items-start gap-3 rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-sm text-amber-900 max-w-2xl">
            <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            <span>Nomor WhatsApp resmi SPI belum dikonfigurasi, sehingga tombol konfirmasi belum tersedia. Simpan Application ID di atas dan hubungi tim SPI melalui kanal resmi.</span>
          </p>
        )}
        <p className="mt-5 text-sm text-slate-500 dark:text-slate-400 max-w-2xl">
          Pendaftaran belum berarti diterima. Keputusan akhir ada pada manajemen SPI, dan akun mitra tidak dibuat otomatis.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="rounded-3xl bg-white dark:bg-[#0B1424] border border-[#E3EAF8] dark:border-white/10 p-6 sm:p-10 space-y-8">
      <section className="space-y-4" aria-labelledby="pf-a">
        <span id="pf-a"><SectionTitle letter="A">Personal Information</SectionTitle></span>
        <Field id="pf-fullName" label="Nama Lengkap" required error={errors.fullName}>
          {(p) => <input {...p} className={inputClass(!!errors.fullName)} autoComplete="name" maxLength={100} value={values.fullName} onChange={(e) => set('fullName', e.target.value)} />}
        </Field>
        <div className="grid sm:grid-cols-2 gap-4">
          <Field id="pf-birthDate" label="Tanggal Lahir" required error={errors.birthDate} hint="Minimal berusia 18 tahun.">
            {(p) => <input {...p} type="date" max={latestAdultBirthDate()} min="1900-01-01" className={inputClass(!!errors.birthDate)} autoComplete="bday" value={values.birthDate} onChange={(e) => set('birthDate', e.target.value)} />}
          </Field>
          <Field id="pf-domicile" label="Kota Domisili" required error={errors.domicile}>
            {(p) => <input {...p} className={inputClass(!!errors.domicile)} autoComplete="address-level2" maxLength={100} value={values.domicile} onChange={(e) => set('domicile', e.target.value)} />}
          </Field>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <Field id="pf-whatsapp" label="Nomor WhatsApp Aktif" required error={errors.whatsapp}>
            {(p) => <input {...p} type="tel" inputMode="tel" placeholder="0812xxxxxxxx" className={inputClass(!!errors.whatsapp)} autoComplete="tel" value={values.whatsapp} onChange={(e) => set('whatsapp', e.target.value)} />}
          </Field>
          <Field id="pf-email" label="Email Aktif" required error={errors.email}>
            {(p) => <input {...p} type="email" className={inputClass(!!errors.email)} autoComplete="email" maxLength={254} value={values.email} onChange={(e) => set('email', e.target.value)} />}
          </Field>
        </div>
      </section>

      <section className="space-y-4" aria-labelledby="pf-b">
        <span id="pf-b"><SectionTitle letter="B">Background</SectionTitle></span>
        <div className="grid sm:grid-cols-2 gap-4">
          <Field id="pf-occupation" label="Status Pekerjaan" required error={errors.occupation}>
            {(p) => (
              <select {...p} className={inputClass(!!errors.occupation)} value={values.occupation} onChange={(e) => set('occupation', e.target.value)}>
                <option value="">Pilih status</option>
                {OCCUPATIONS.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            )}
          </Field>
          <Field id="pf-marketingExperience" label="Pengalaman Marketing atau Sales" required error={errors.marketingExperience}>
            {(p) => (
              <select {...p} className={inputClass(!!errors.marketingExperience)} value={values.marketingExperience} onChange={(e) => set('marketingExperience', e.target.value)}>
                <option value="">Pilih pengalaman</option>
                {EXPERIENCE.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            )}
          </Field>
        </div>

        <fieldset aria-describedby={errors.marketingChannels ? 'pf-channels-error' : undefined} data-field="marketingChannels" tabIndex={-1} className="outline-none">
          <legend className="text-[13px] font-bold text-[#0B1220] dark:text-slate-100 mb-2">
            Media Pemasaran yang Ingin Digunakan <span className="text-red-500" aria-hidden="true">*</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {CHANNELS.map((c) => {
              const on = values.marketingChannels.includes(c);
              return (
                <label key={c} className={`inline-flex items-center gap-2 h-10 px-3.5 rounded-full border text-sm font-semibold cursor-pointer transition-colors focus-within:ring-2 focus-within:ring-[#1870FF] focus-within:ring-offset-2 ${on ? 'bg-[#1870FF] border-[#1870FF] text-white' : 'bg-[#F3F7FF] dark:bg-white/5 border-[#DCE7FB] dark:border-white/10 text-[#041A5A] dark:text-slate-200 hover:border-[#1870FF]'}`}>
                  <input type="checkbox" className="sr-only" checked={on} onChange={() => toggleChannel(c)} />
                  {on && <Check className="w-4 h-4" strokeWidth={3} aria-hidden="true" />}
                  {c}
                </label>
              );
            })}
          </div>
          {errors.marketingChannels && <p id="pf-channels-error" role="alert" className="mt-1.5 text-xs font-semibold text-red-600">{errors.marketingChannels}</p>}
        </fieldset>

        <Field id="pf-motivation" label="Mengapa tertarik bergabung dengan SPI?" required error={errors.motivation} hint={`${values.motivation.length}/1000 karakter`}>
          {(p) => <textarea {...p} className={textareaClass(!!errors.motivation)} maxLength={1000} value={values.motivation} onChange={(e) => set('motivation', e.target.value)} />}
        </Field>
        <Field id="pf-additionalExperience" label="Pengalaman atau informasi tambahan" error={errors.additionalExperience}>
          {(p) => <textarea {...p} className={textareaClass(false)} maxLength={1000} value={values.additionalExperience} onChange={(e) => set('additionalExperience', e.target.value)} />}
        </Field>
      </section>

      <section className="space-y-4" aria-labelledby="pf-c">
        <span id="pf-c"><SectionTitle letter="C">Agreement</SectionTitle></span>
        <div id="pf-informationAccuracy" tabIndex={-1} className="outline-none">
          <CheckField id="pf-informationAccuracy-box" checked={values.informationAccuracy} onChange={(v) => set('informationAccuracy', v)} error={errors.informationAccuracy}>
            Saya menyatakan bahwa informasi yang diberikan benar.
          </CheckField>
        </div>
        <div id="pf-termsAgreement" tabIndex={-1} className="outline-none">
          <CheckField id="pf-termsAgreement-box" checked={values.termsAgreement} onChange={(v) => set('termsAgreement', v)} error={errors.termsAgreement}>
            Saya telah membaca dan memahami syarat dan ketentuan awal SPI Freelance Marketing Partner ({TERMS_VERSION}).
          </CheckField>
        </div>
        <div id="pf-privacyAgreement" tabIndex={-1} className="outline-none">
          <CheckField id="pf-privacyAgreement-box" checked={values.privacyAgreement} onChange={(v) => set('privacyAgreement', v)} error={errors.privacyAgreement}>
            Saya menyetujui pemrosesan data pribadi untuk keperluan pendaftaran dan verifikasi kemitraan.
          </CheckField>
        </div>
        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          Data Anda dipakai untuk rekrutmen, verifikasi, komunikasi, dan administrasi kemitraan, dan dipisahkan dari data pemasaran.
          Anda dapat meminta koreksi atau penghapusan data melalui tim SPI. Persetujuan dicatat bersama waktu dan versi ketentuan.
        </p>
      </section>

      {serverError && (
        <p role="alert" className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm font-semibold text-red-700">{serverError}</p>
      )}

      <button type="submit" disabled={submitting} className={`${primaryButtonClass} w-full sm:w-auto`}>
        {submitting ? (<><Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" /> Submitting Application...</>) : (<><Send className="w-5 h-5" aria-hidden="true" /> Submit Application</>)}
      </button>
    </form>
  );
};
