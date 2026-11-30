import React, { useRef, useState } from 'react';
import { Check, Download, Loader2 } from 'lucide-react';
import { Dialog } from '../growth/Dialog';
import { CheckField, Field, inputClass, primaryButtonClass } from '../growth/ui';
import { isEmail, newSubmissionId, normalizeWhatsApp, postJson } from '../growth/api';
import { CHILD_GRADES, INTEREST_OPTIONS, coverUrl, pdfUrl, type Resource } from './data';

interface Props {
  resource: Resource;
  onClose: () => void;
}

interface Values {
  parentName: string;
  whatsapp: string;
  email: string;
  childGrade: string;
  interest: string;
  domicile: string;
  childName: string;
  marketingConsent: boolean;
}

type Errors = Partial<Record<keyof Values, string>>;

const validate = (v: Values): Errors => {
  const e: Errors = {};
  if (v.parentName.trim().length < 2) e.parentName = 'Nama orang tua wajib diisi.';
  if (!v.whatsapp.trim()) e.whatsapp = 'Nomor WhatsApp wajib diisi.';
  else if (!normalizeWhatsApp(v.whatsapp)) e.whatsapp = 'Masukkan nomor WhatsApp Indonesia yang valid, misalnya 0812xxxxxxxx.';
  if (!v.email.trim()) e.email = 'Email wajib diisi.';
  else if (!isEmail(v.email)) e.email = 'Masukkan alamat email yang valid.';
  if (!v.childGrade) e.childGrade = 'Pilih jenjang pendidikan anak.';
  if (!v.interest) e.interest = 'Pilih program yang paling menarik.';
  return e;
};

/** "Your Free Learning Guide Awaits!": a compact form, then the download button. */
export const ResourceRegistrationModal: React.FC<Props> = ({ resource, onClose }) => {
  const [values, setValues] = useState<Values>({
    parentName: '', whatsapp: '', email: '', childGrade: '', interest: resource.title,
    domicile: '', childName: '', marketingConsent: false,
  });
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  // One id for this form session: a second send of the same form cannot create a second record.
  const submissionId = useRef(newSubmissionId());
  const busy = useRef(false);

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
    const firstBad = Object.keys(found)[0];
    if (firstBad) {
      document.getElementById(`res-${firstBad}`)?.focus();
      return;
    }
    busy.current = true;
    setSubmitting(true);
    const result = await postJson('/api/leads', {
      ...values,
      resourceId: resource.id,
      submissionId: submissionId.current,
      campaign: 'Free Resources Library',
    });
    busy.current = false;
    setSubmitting(false);
    if (result.ok) {
      setDone(true);
      return;
    }
    if (result.fields) setErrors(result.fields as Errors);
    setServerError(result.message);
  };

  return (
    <Dialog titleId="res-title" onClose={onClose} initialFocusId="res-parentName" maxWidth="max-w-3xl">
      <div className="grid md:grid-cols-[240px_1fr]">
        <div className="relative flex md:flex-col items-center md:justify-center gap-4 p-5 md:p-7 pr-16 md:pr-7 bg-gradient-to-br from-[#EAF1FF] to-[#DCE8FF] dark:from-[#0F1C36] dark:to-[#0B1424]">
          <img
            src={coverUrl(resource)}
            alt={`Sampul panduan ${resource.title}`}
            className="w-20 md:w-44 aspect-[3/4] rounded-xl object-cover shadow-[0_18px_30px_-14px_rgba(4,26,90,0.55)]"
          />
          <div className="md:text-center">
            <p className="text-[11px] font-black uppercase tracking-[0.14em] text-[#1870FF]">Panduan gratis</p>
            <p className="font-bold text-[#041A5A] dark:text-white leading-snug">{resource.title}</p>
            <p className="text-xs text-slate-600 dark:text-slate-300">{resource.subtitle}</p>
          </div>
        </div>

        {done ? (
          <div className="p-6 sm:p-9 flex flex-col justify-center" role="status">
            <span className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
              <Check className="w-7 h-7" strokeWidth={3} aria-hidden="true" />
            </span>
            <h2 id="res-title" className="text-2xl font-extrabold text-[#041A5A] dark:text-white">Your Learning Guide Is Ready!</h2>
            <p className="mt-2 text-slate-600 dark:text-slate-300 leading-relaxed">
              Thank you for your interest in SPI. Panduan <strong>{resource.title}</strong> siap diunduh.
            </p>
            <a
              id="res-download"
              href={pdfUrl(resource)}
              download={resource.filename}
              className={`${primaryButtonClass} mt-6 w-full sm:w-auto`}
            >
              <Download className="w-5 h-5" aria-hidden="true" />
              Download Your Free PDF
            </a>
            <button type="button" onClick={onClose} className="mt-3 self-start text-sm font-semibold text-slate-500 hover:text-[#1870FF] cursor-pointer">
              Tutup
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="p-6 sm:p-8 space-y-4">
            <div>
              <h2 id="res-title" className="text-2xl font-extrabold text-[#041A5A] dark:text-white pr-8">Your Free Learning Guide Awaits!</h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Isi data singkat berikut, lalu unduh panduannya.</p>
            </div>

            <Field id="res-parentName" label="Nama Orang Tua" required error={errors.parentName}>
              {(p) => <input {...p} className={inputClass(!!errors.parentName)} autoComplete="name" value={values.parentName} onChange={(e) => set('parentName', e.target.value)} maxLength={100} />}
            </Field>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field id="res-whatsapp" label="Nomor WhatsApp" required error={errors.whatsapp}>
                {(p) => <input {...p} type="tel" inputMode="tel" className={inputClass(!!errors.whatsapp)} autoComplete="tel" placeholder="0812xxxxxxxx" value={values.whatsapp} onChange={(e) => set('whatsapp', e.target.value)} />}
              </Field>
              <Field id="res-email" label="Email" required error={errors.email}>
                {(p) => <input {...p} type="email" className={inputClass(!!errors.email)} autoComplete="email" value={values.email} onChange={(e) => set('email', e.target.value)} maxLength={254} />}
              </Field>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field id="res-childGrade" label="Jenjang Pendidikan Anak" required error={errors.childGrade}>
                {(p) => (
                  <select {...p} className={inputClass(!!errors.childGrade)} value={values.childGrade} onChange={(e) => set('childGrade', e.target.value)}>
                    <option value="">Pilih jenjang</option>
                    {CHILD_GRADES.map((g) => <option key={g} value={g}>{g}</option>)}
                  </select>
                )}
              </Field>
              <Field id="res-interest" label="Program yang Paling Menarik" required error={errors.interest}>
                {(p) => (
                  <select {...p} className={inputClass(!!errors.interest)} value={values.interest} onChange={(e) => set('interest', e.target.value)}>
                    {INTEREST_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                )}
              </Field>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field id="res-domicile" label="Domisili" error={errors.domicile}>
                {(p) => <input {...p} className={inputClass(false)} autoComplete="address-level2" value={values.domicile} onChange={(e) => set('domicile', e.target.value)} maxLength={100} />}
              </Field>
              <Field id="res-childName" label="Nama Anak" error={errors.childName}>
                {(p) => <input {...p} className={inputClass(false)} value={values.childName} onChange={(e) => set('childName', e.target.value)} maxLength={100} />}
              </Field>
            </div>

            <CheckField id="res-marketingConsent" checked={values.marketingConsent} onChange={(v) => set('marketingConsent', v)}>
              Saya bersedia menerima informasi edukasi dan program SPI melalui WhatsApp atau email.
            </CheckField>
            <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Data digunakan untuk memproses permintaan download dan, jika disetujui, komunikasi pemasaran SPI.
              Anda dapat meminta koreksi atau penghapusan data kapan saja melalui tim SPI.
            </p>

            {serverError && (
              <p role="alert" className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm font-semibold text-red-700">{serverError}</p>
            )}

            <button type="submit" disabled={submitting} className={`${primaryButtonClass} w-full`}>
              {submitting ? (<><Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" /> Memproses...</>) : (<><Download className="w-5 h-5" aria-hidden="true" /> Get Free PDF</>)}
            </button>
          </form>
        )}
      </div>
    </Dialog>
  );
};
