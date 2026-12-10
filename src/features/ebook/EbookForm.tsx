import React, { useRef, useState } from 'react';
import { ArrowRight, BookOpen, Loader2, Lock, Mail, MailCheck, MessageCircle, Send } from 'lucide-react';
import { SPI_CONFIG } from '../../constants/config';
import { useLanguage } from '../../i18n/LanguageContext';
import { CheckField, Field, inputClass, primaryButtonClass, secondaryButtonClass } from '../growth/ui';
import { newSubmissionId } from '../growth/api';
import { captureAttribution } from '../holiday/tracking';
import { EBOOK, EMAIL_PATTERN, ebookWhatsAppUrl, normalizeOptionalPhone } from './content';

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
type MailLang = 'id' | 'en' | 'zh';

const EMPTY: Values = { name: '', email: '', whatsapp: '', child_age: '', data_consent: false, marketing_consent: false, website_hp: '' };

/** The form speaks the visitor's language, and the email that comes back is written in the same one. */
const COPY = {
  id: {
    name: 'Nama Anda', namePh: 'Contoh: Budi Santoso', email: 'Email untuk menerima ebook', emailPh: 'nama@email.com', emailHint: 'PDF dikirim ke email ini dalam beberapa menit.',
    wa: 'Nomor WhatsApp', age: 'Usia anak', optional: 'opsional',
    ages: [['', 'Pilih usia'], ['6-8', '6–8 tahun'], ['9-12', '9–12 tahun'], ['Lainnya', 'Lainnya']],
    consent: 'Saya setuju data saya dipakai untuk mengirim ebook ini.', marketing: 'Kirimi saya info program SPI lainnya.',
    submit: 'Kirim Ebook ke Email Saya', sending: 'Mengirim...', trust: 'Gratis · Tanpa spam · Data Anda aman',
    errName: 'Nama wajib diisi.', errEmailEmpty: 'Email wajib diisi.', errEmail: 'Format email belum benar. Contoh: nama@email.com',
    errPhone: 'Nomor belum benar. Contoh: 081234567890', errConsent: 'Centang persetujuan ini agar ebook bisa dikirim.',
    errLimit: 'Ebook sudah beberapa kali dikirim ke email ini. Cek folder Spam atau Promosi.',
    errBusy: 'Terlalu banyak permintaan. Coba lagi sebentar lagi.',
    unavailable: 'Ebook belum bisa dikirim saat ini. Silakan coba lagi beberapa saat lagi.', waAlt: 'Atau minta lewat WhatsApp',
    sentTitle: 'Ebook sudah dikirim! 🎉', alreadyTitle: 'Ebook sudah dikirim tadi', failedTitle: 'Data Anda sudah kami terima',
    sentText: (email: string) => <>Kami mengirim <strong className="text-[#041A5A]">{EBOOK.title}</strong> ke <strong className="break-all text-[#041A5A]">{email}</strong>. Cek Kotak Masuk, atau folder Spam dan Promosi jika belum terlihat.</>,
    failedText: 'Pengiriman email tertunda. Tim SPI akan mengirimkan ebook secepatnya.',
    next: 'Lihat kelas dan Trial Gratis SPI', another: 'Kirim ke email lain',
  },
  en: {
    name: 'Your name', namePh: 'e.g. Sarah Tan', email: 'Email to receive the ebook', emailPh: 'name@email.com', emailHint: 'The PDF arrives at this address within minutes.',
    wa: 'WhatsApp number', age: "Child's age", optional: 'optional',
    ages: [['', 'Choose an age'], ['6-8', '6–8 years'], ['9-12', '9–12 years'], ['Lainnya', 'Other']],
    consent: 'I agree that my details are used to send this ebook.', marketing: 'Send me news about other SPI programs.',
    submit: 'Send the Ebook to My Email', sending: 'Sending...', trust: 'Free · No spam · Your data stays safe',
    errName: 'Please enter your name.', errEmailEmpty: 'Please enter your email.', errEmail: 'That email does not look right. Example: name@email.com',
    errPhone: 'That number does not look right. Example: 081234567890', errConsent: 'Please tick this box so we can send the ebook.',
    errLimit: 'The ebook has already been sent to this address several times. Please check Spam or Promotions.',
    errBusy: 'Too many requests. Please try again in a moment.',
    unavailable: 'The ebook cannot be sent right now. Please try again in a few moments.', waAlt: 'Or ask for it on WhatsApp',
    sentTitle: 'Your ebook is on its way! 🎉', alreadyTitle: 'We sent it a moment ago', failedTitle: 'We have your request',
    sentText: (email: string) => <>We sent <strong className="text-[#041A5A]">{EBOOK.title}</strong> to <strong className="break-all text-[#041A5A]">{email}</strong>. Check your inbox, or Spam and Promotions if you cannot see it yet.</>,
    failedText: 'The email is delayed. The SPI team will send the ebook as soon as possible.',
    next: 'See SPI classes and the free trial', another: 'Send to another email',
  },
  zh: {
    name: '您的姓名', namePh: '例如：王小明', email: '接收电子书的邮箱', emailPh: 'name@email.com', emailHint: 'PDF 会在几分钟内发送到这个邮箱。',
    wa: 'WhatsApp 号码', age: '孩子年龄', optional: '选填',
    ages: [['', '请选择'], ['6-8', '6–8 岁'], ['9-12', '9–12 岁'], ['Lainnya', '其他']],
    consent: '我同意使用我的资料来发送这本电子书。', marketing: '我愿意接收 SPI 其他课程的信息。',
    submit: '把电子书发到我的邮箱', sending: '发送中...', trust: '免费 · 无垃圾邮件 · 资料安全',
    errName: '请填写姓名。', errEmailEmpty: '请填写邮箱。', errEmail: '邮箱格式不正确。例如：name@email.com',
    errPhone: '号码格式不正确。例如：081234567890', errConsent: '请勾选此项，我们才能发送电子书。',
    errLimit: '这本电子书已多次发送到该邮箱。请查看垃圾邮件或推广邮件文件夹。',
    errBusy: '请求过多，请稍后再试。',
    unavailable: '暂时无法发送电子书，请稍后再试。', waAlt: '或通过 WhatsApp 索取',
    sentTitle: '电子书已发送！🎉', alreadyTitle: '刚才已经发送过了', failedTitle: '我们已收到您的资料',
    sentText: (email: string) => <>我们已将<strong className="text-[#041A5A]">《{EBOOK.title}》</strong>发送到 <strong className="break-all text-[#041A5A]">{email}</strong>。请查看收件箱；如果没看到，请检查垃圾邮件或推广邮件文件夹。</>,
    failedText: '邮件发送延迟。SPI 团队会尽快把电子书发给您。',
    next: '查看 SPI 课程和免费体验课', another: '发送到其他邮箱',
  },
} as const;

const mailLang = (lang: string): MailLang => (lang === 'zh' ? 'zh' : lang === 'id' || lang === 'ms' ? 'id' : 'en');

type Outcome = { kind: 'sent' | 'already' | 'mailFailed'; email: string };

interface Props {
  onNavigate: (path: string) => void;
  /** Short version for the opening pop-up: name, email and the one required consent. */
  compact?: boolean;
}

/** The request form: name and email, and the PDF arrives by email in the visitor's language. */
export const EbookForm: React.FC<Props> = ({ onNavigate, compact = false }) => {
  const { lang } = useLanguage();
  const ml = mailLang(lang);
  const c = COPY[ml];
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

  const validate = (v: Values): Errors => {
    const e: Errors = {};
    if (v.name.trim().length < 2) e.name = c.errName;
    if (!v.email.trim()) e.email = c.errEmailEmpty;
    else if (!EMAIL_PATTERN.test(v.email.trim())) e.email = c.errEmail;
    if (normalizeOptionalPhone(v.whatsapp) === null) e.whatsapp = c.errPhone;
    if (!v.data_consent) e.data_consent = c.errConsent;
    return e;
  };

  if (outcome) {
    const failed = outcome.kind === 'mailFailed';
    return (
      <div role="status" className="text-center">
        <span className={`mx-auto flex size-16 items-center justify-center rounded-3xl text-white shadow-lg ${failed ? 'bg-[#F59E0B]' : 'bg-gradient-to-br from-[#22C55E] to-[#16A34A]'}`} aria-hidden="true">
          {failed ? <MessageCircle className="size-8" /> : <MailCheck className="size-8" />}
        </span>
        <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-[#041A5A]">
          {outcome.kind === 'sent' && c.sentTitle}
          {outcome.kind === 'already' && c.alreadyTitle}
          {failed && c.failedTitle}
        </h3>
        <p className="mt-3 text-base leading-relaxed text-slate-600">{failed ? c.failedText : c.sentText(outcome.email)}</p>
        <div className="mt-6 flex flex-col gap-3">
          <button type="button" data-track="Ebook terkirim: lihat kelas" className={`${primaryButtonClass} w-full`} onClick={() => onNavigate('/classes')}>
            <BookOpen className="size-4" aria-hidden="true" /> {c.next}
          </button>
          <button type="button" className={`${secondaryButtonClass} w-full`} onClick={() => { setOutcome(null); setValues(EMPTY); key.current = newSubmissionId(); startedAt.current = Date.now(); }}>
            {c.another}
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
    if (!url) {
      setFormError(c.unavailable);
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
      landing_page: typeof window !== 'undefined' ? window.location.pathname.slice(0, 200) : '/ebook',
      idempotency_key: key.current,
      website_hp: values.website_hp,
      elapsed_ms: Date.now() - startedAt.current,
      lang: ml,
    };
    let body: { ok?: boolean; code?: string; email_status?: string; already_sent?: boolean; fields?: Record<string, string> } | null = null;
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
    if (body && body.fields) {
      const f = body.fields;
      setErrors({
        name: f.name && c.errName,
        email: f.email && c.errEmail,
        whatsapp: f.whatsapp && c.errPhone,
        data_consent: f.data_consent && c.errConsent,
      });
    }
    setFormError(body?.code === 'LIMIT_REACHED' ? c.errLimit : body?.code === 'RATE_LIMITED' ? c.errBusy : c.unavailable);
  };

  return (
    <form noValidate onSubmit={submit} data-track-section="Form ebook" lang={ml}>
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>-<input tabIndex={-1} autoComplete="off" value={values.website_hp} onChange={(e) => set('website_hp', e.target.value)} /></label>
      </div>
      <div className="grid gap-4">
        <Field id="eb-name" label={c.name} required error={errors.name}>
          {(p) => <input {...p} type="text" autoComplete="name" maxLength={100} placeholder={c.namePh} className={inputClass(!!errors.name)} value={values.name} onChange={(e) => set('name', e.target.value)} />}
        </Field>
        <Field id="eb-email" label={c.email} required error={errors.email} hint={compact ? undefined : c.emailHint}>
          {(p) => (
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#8A9BB8]" aria-hidden="true" />
              <input {...p} type="email" inputMode="email" autoComplete="email" maxLength={254} placeholder={c.emailPh} className={`${inputClass(!!errors.email)} pl-10`} value={values.email} onChange={(e) => set('email', e.target.value)} />
            </div>
          )}
        </Field>
        {!compact && <div className="grid gap-4 sm:grid-cols-2">
          <Field id="eb-whatsapp" label={c.wa} optionalLabel={c.optional} error={errors.whatsapp}>
            {(p) => <input {...p} type="tel" inputMode="tel" autoComplete="tel" placeholder="08xxxxxxxxxx" className={inputClass(!!errors.whatsapp)} value={values.whatsapp} onChange={(e) => set('whatsapp', e.target.value)} />}
          </Field>
          <Field id="eb-age" label={c.age} optionalLabel={c.optional} error={errors.child_age}>
            {(p) => (
              <select {...p} className={inputClass(!!errors.child_age)} value={values.child_age} onChange={(e) => set('child_age', e.target.value)}>
                {c.ages.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
            )}
          </Field>
        </div>}
        <CheckField id="eb-data" checked={values.data_consent} onChange={(v) => set('data_consent', v)} error={errors.data_consent}>
          {c.consent}
        </CheckField>
        {!compact && (
          <CheckField id="eb-marketing" checked={values.marketing_consent} onChange={(v) => set('marketing_consent', v)}>
            {c.marketing} <span className="text-slate-500">({c.optional})</span>
          </CheckField>
        )}
      </div>

      {formError && (
        <div role="alert" className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-800">
          {formError}
          <a href={ebookWhatsAppUrl()} target="_blank" rel="noopener noreferrer" data-track="Minta ebook via WhatsApp (cadangan)" className="mt-2 flex items-center gap-1.5 text-[#1870FF] underline">
            <MessageCircle className="size-4" aria-hidden="true" /> {c.waAlt}
          </a>
        </div>
      )}

      <button type="submit" disabled={submitting} data-track="Kirim ebook ke email" className={`${primaryButtonClass} group mt-5 h-14 w-full text-base`}>
        {submitting
          ? (<><Loader2 className="size-5 animate-spin" aria-hidden="true" /> {c.sending}</>)
          : (<><Send className="size-5" aria-hidden="true" /> {c.submit} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></>)}
      </button>
      <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs font-medium text-slate-500">
        <Lock className="size-3.5" aria-hidden="true" /> {c.trust}
      </p>
    </form>
  );
};
