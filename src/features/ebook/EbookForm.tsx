import React, { useRef, useState } from 'react';
import { BookOpen, CheckCircle2, Loader2, MailCheck, MessageCircle } from 'lucide-react';
import { SPI_CONFIG } from '../../constants/config';
import { CheckField, Field, inputClass, primaryButtonClass, secondaryButtonClass } from '../growth/ui';
import { newSubmissionId } from '../growth/api';
import { captureAttribution } from '../holiday/tracking';
import { AGE_OPTIONS, EBOOK, EMAIL_PATTERN, ebookWhatsAppUrl, normalizeOptionalPhone } from './content';

interface Values {
  name: string;
  email: string;
  whatsapp: string;
  child_age: string;
  data_consent: boolean;
  marketing_consent: boolean;
  website_hp: string;
}
type Errors = Partial<Record<keyof Values, string>>;

const EMPTY: Values = { name: '', email: '', whatsapp: '', child_age: '', data_consent: false, marketing_consent: false, website_hp: '' };
const UNAVAILABLE = 'Ebook belum bisa dikirim saat ini. Silakan coba lagi beberapa saat lagi atau minta lewat WhatsApp.';

const validate = (v: Values): Errors => {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = 'Nama wajib diisi.';
  if (!v.email.trim()) e.email = 'Email wajib diisi.';
  else if (!EMAIL_PATTERN.test(v.email.trim())) e.email = 'Format email belum benar. Contoh: nama@email.com';
  if (normalizeOptionalPhone(v.whatsapp) === null) e.whatsapp = 'Nomor belum benar. Contoh: 081234567890';
  if (!v.data_consent) e.data_consent = 'Persetujuan ini diperlukan untuk mengirim ebook.';
  return e;
};

type Outcome = { kind: 'sent' | 'already' | 'mailFailed'; email: string };

interface Props {
  onNavigate: (path: string) => void;
  /** Short version for the opening pop-up: name, email and the one required consent. */
  compact?: boolean;
}

/** The request form. Without a delivery address configured it offers WhatsApp instead, so nobody types data that goes nowhere. */
export const EbookForm: React.FC<Props> = ({ onNavigate, compact = false }) => {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const key = useRef(newSubmissionId());
  const busy = useRef(false);
  const startedAt = useRef(Date.now());
  const url = SPI_CONFIG.EBOOK_API_URL;

  const set = <K extends keyof Values>(k: K, value: Values[K]) => {
    setValues((prev) => ({ ...prev, [k]: value }));
    setErrors((prev) => ({ ...prev, [k]: undefined }));
  };

  if (!url) {
    return (
      <div className="text-center">
        <p className="rounded-xl bg-[#FFF8E1] px-4 py-3 text-sm leading-relaxed text-[#6B4E00]">
          Pengiriman ebook lewat situs ini belum dibuka. Minta ebook-nya lewat WhatsApp dan tim SPI akan mengirimkannya.
        </p>
        <a
          href={ebookWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          data-track="Minta ebook via WhatsApp"
          className={`${primaryButtonClass} mt-5 w-full sm:w-auto`}
        >
          <MessageCircle className="size-4" aria-hidden="true" /> Minta lewat WhatsApp
        </a>
      </div>
    );
  }

  if (outcome) {
    const failed = outcome.kind === 'mailFailed';
    return (
      <div role="status" className="text-center">
        <span className={`mx-auto flex size-14 items-center justify-center rounded-2xl text-white ${failed ? 'bg-[#F59E0B]' : 'bg-[#16A34A]'}`} aria-hidden="true">
          {failed ? <MessageCircle className="size-7" /> : <MailCheck className="size-7" />}
        </span>
        <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-[#041A5A]">
          {outcome.kind === 'sent' && 'Ebook sudah dikirim!'}
          {outcome.kind === 'already' && 'Ebook sudah dikirim tadi'}
          {failed && 'Data Anda sudah kami terima'}
        </h3>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          {failed
            ? 'Pengiriman email belum berhasil. Tim SPI akan mengirimkan ebook secepatnya. Anda juga bisa memintanya langsung lewat WhatsApp.'
            : <>Kami mengirim <strong className="text-[#041A5A]">{EBOOK.title}</strong> ke <strong className="break-all text-[#041A5A]">{outcome.email}</strong>. Cek Kotak Masuk, dan folder Spam atau Promosi jika belum terlihat.</>}
        </p>
        <div className="mt-6 flex flex-col gap-3">
          {failed ? (
            <a href={ebookWhatsAppUrl()} target="_blank" rel="noopener noreferrer" data-track="Minta ebook via WhatsApp (setelah gagal)" className={`${primaryButtonClass} w-full`}>
              <MessageCircle className="size-4" aria-hidden="true" /> Minta lewat WhatsApp
            </a>
          ) : (
            <button type="button" data-track="Ebook terkirim: lihat kelas" className={`${primaryButtonClass} w-full`} onClick={() => onNavigate('/classes')}>
              <BookOpen className="size-4" aria-hidden="true" /> Lihat kelas dan Trial Gratis SPI
            </button>
          )}
          <button type="button" className={`${secondaryButtonClass} w-full`} onClick={() => { setOutcome(null); setValues(EMPTY); key.current = newSubmissionId(); startedAt.current = Date.now(); }}>
            Kirim ke email lain
          </button>
        </div>
      </div>
    );
  }

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (busy.current) return;
    const found = validate(values);
    if (Object.keys(found).length) {
      setErrors(found);
      return;
    }
    busy.current = true;
    setSubmitting(true);
    setFormError('');
    const attribution = captureAttribution();
    const payload = {
      action: 'ebook_request',
      name: values.name.trim(),
      email: values.email.trim().toLowerCase(),
      whatsapp: normalizeOptionalPhone(values.whatsapp) || '',
      child_age: values.child_age,
      data_consent: values.data_consent,
      marketing_consent: values.marketing_consent,
      utm_source: attribution.utm_source,
      utm_medium: attribution.utm_medium,
      utm_campaign: attribution.utm_campaign,
      landing_page: '/ebook',
      idempotency_key: key.current,
      website_hp: values.website_hp,
      elapsed_ms: Date.now() - startedAt.current,
    };
    let body: { ok?: boolean; email_status?: string; already_sent?: boolean; message?: string; fields?: Record<string, string> } | null = null;
    try {
      // text/plain keeps this a simple cross-origin request; the Apps Script reads the JSON body itself.
      const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) });
      body = await res.json();
    } catch {
      body = null;
    }
    busy.current = false;
    setSubmitting(false);
    if (body && body.ok === true) {
      key.current = newSubmissionId();
      setOutcome({ kind: body.email_status === 'FAILED' ? 'mailFailed' : body.already_sent ? 'already' : 'sent', email: payload.email });
      return;
    }
    if (body && body.fields) setErrors(body.fields as Errors);
    setFormError((body && body.message) || UNAVAILABLE);
  };

  return (
    <form noValidate onSubmit={submit} data-track-section="Form ebook">
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Jangan diisi<input tabIndex={-1} autoComplete="off" value={values.website_hp} onChange={(e) => set('website_hp', e.target.value)} /></label>
      </div>
      <div className="grid gap-4">
        <Field id="eb-name" label="Nama Anda" required error={errors.name}>
          {(p) => <input {...p} type="text" autoComplete="name" maxLength={100} className={inputClass(!!errors.name)} value={values.name} onChange={(e) => set('name', e.target.value)} />}
        </Field>
        <Field id="eb-email" label="Email untuk menerima ebook" required error={errors.email} hint={compact ? undefined : 'Ebook dikirim ke email ini.'}>
          {(p) => <input {...p} type="email" inputMode="email" autoComplete="email" maxLength={254} className={inputClass(!!errors.email)} value={values.email} onChange={(e) => set('email', e.target.value)} />}
        </Field>
        {!compact && <div className="grid gap-4 sm:grid-cols-2">
          <Field id="eb-whatsapp" label="Nomor WhatsApp" error={errors.whatsapp}>
            {(p) => <input {...p} type="tel" inputMode="tel" autoComplete="tel" placeholder="08xxxxxxxxxx" className={inputClass(!!errors.whatsapp)} value={values.whatsapp} onChange={(e) => set('whatsapp', e.target.value)} />}
          </Field>
          <Field id="eb-age" label="Usia anak" error={errors.child_age}>
            {(p) => (
              <select {...p} className={inputClass(!!errors.child_age)} value={values.child_age} onChange={(e) => set('child_age', e.target.value)}>
                {AGE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            )}
          </Field>
        </div>}
        <CheckField id="eb-data" checked={values.data_consent} onChange={(v) => set('data_consent', v)} error={errors.data_consent}>
          Saya setuju data saya dipakai untuk mengirim ebook ini.
        </CheckField>
        {!compact && (
          <CheckField id="eb-marketing" checked={values.marketing_consent} onChange={(v) => set('marketing_consent', v)}>
            Saya bersedia menerima info program SPI lainnya. <span className="text-slate-500">(opsional)</span>
          </CheckField>
        )}
      </div>

      {formError && (
        <div role="alert" className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
          {formError}
          <a href={ebookWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="mt-2 flex items-center gap-1.5 text-[#1870FF] underline">
            <MessageCircle className="size-4" aria-hidden="true" /> Minta lewat WhatsApp
          </a>
        </div>
      )}

      <button type="submit" disabled={submitting} data-track="Kirim ebook ke email" className={`${primaryButtonClass} mt-5 w-full`}>
        {submitting ? (<><Loader2 className="size-4 animate-spin" aria-hidden="true" /> Mengirim...</>) : (<><CheckCircle2 className="size-4" aria-hidden="true" /> Kirim Ebook ke Email Saya</>)}
      </button>
      {!compact && <p className="mt-3 text-center text-xs leading-relaxed text-slate-500">Gratis. Tanpa spam: info program lain hanya dikirim jika Anda mencentangnya.</p>}
    </form>
  );
};
