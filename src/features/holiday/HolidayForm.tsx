import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Loader2, MessageCircle, Send } from 'lucide-react';
import { SPI_CONFIG } from '../../constants/config';
import { CheckField, Field, inputClass, primaryButtonClass, secondaryButtonClass, textareaClass } from '../growth/ui';
import { newSubmissionId } from '../growth/api';
import {
  AI_EXPERIENCE,
  EMAIL_PATTERN,
  GRADES,
  HOLIDAY,
  MARKETING_SOURCES,
  PROGRAMMING_EXPERIENCE,
  PROGRAMS,
  PROGRAM_IDS,
  STUDENT_STATUS,
  buildHolidayWhatsAppUrl,
  formatIdr,
  isPastOrTodayDate,
  normalizeIdPhone,
  type ProgramId,
} from './content';
import { captureAttribution, setLastRegistration, track } from './tracking';

const UNAVAILABLE = 'Pendaftaran belum berhasil diproses. Silakan coba kembali beberapa saat lagi atau hubungi tim SPI melalui WhatsApp.';
const DUPLICATE = 'Pendaftaran serupa mungkin sudah diterima. Silakan hubungi tim SPI apabila membutuhkan bantuan.';

interface Values {
  student_name: string;
  nickname: string;
  date_of_birth: string;
  school: string;
  grade: string;
  domicile: string;
  student_status: string;
  spi_branch: string;
  parent_name: string;
  whatsapp: string;
  email: string;
  programming_experience: string;
  ai_experience: string;
  learning_expectation: string;
  marketing_source: string;
  marketing_source_other: string;
  referral_code: string;
  payment_agreement: boolean;
  early_bird_agreement: boolean;
  data_consent: boolean;
  marketing_consent: boolean;
  website_hp: string;
}
type Errors = Partial<Record<keyof Values | 'program', string>>;

const EMPTY: Values = {
  student_name: '', nickname: '', date_of_birth: '', school: '', grade: '', domicile: '', student_status: '', spi_branch: '',
  parent_name: '', whatsapp: '', email: '', programming_experience: '', ai_experience: '', learning_expectation: '',
  marketing_source: '', marketing_source_other: '', referral_code: '',
  payment_agreement: false, early_bird_agreement: false, data_consent: false, marketing_consent: false, website_hp: '',
};

const STEPS = ['Program', 'Peserta', 'Orang tua', 'Pengalaman', 'Informasi', 'Persetujuan', 'Tinjau'];

/** Which fields each step owns, so a server message can send the visitor back to the right step. */
const STEP_FIELDS: Array<Array<keyof Values | 'program'>> = [
  ['program'],
  ['student_name', 'nickname', 'date_of_birth', 'school', 'grade', 'domicile', 'student_status', 'spi_branch'],
  ['parent_name', 'whatsapp', 'email'],
  ['programming_experience', 'ai_experience', 'learning_expectation'],
  ['marketing_source', 'marketing_source_other', 'referral_code'],
  ['payment_agreement', 'early_bird_agreement', 'data_consent', 'marketing_consent'],
  [],
];

const validateStep = (step: number, v: Values, program: ProgramId | ''): Errors => {
  const e: Errors = {};
  if (step === 0 && !program) e.program = 'Pilih salah satu program.';
  if (step === 1) {
    if (v.student_name.trim().length < 2) e.student_name = 'Nama lengkap peserta wajib diisi.';
    if (!v.date_of_birth) e.date_of_birth = 'Tanggal lahir wajib diisi.';
    else if (!isPastOrTodayDate(v.date_of_birth)) e.date_of_birth = 'Tanggal lahir belum benar dan tidak boleh di masa depan.';
    if (!v.school.trim()) e.school = 'Asal sekolah wajib diisi.';
    if (!v.grade) e.grade = 'Pilih kelas saat ini.';
    if (!v.domicile.trim()) e.domicile = 'Domisili wajib diisi.';
    if (!v.student_status) e.student_status = 'Pilih status peserta.';
    if ((v.student_status === 'ACTIVE' || v.student_status === 'FORMER') && !v.spi_branch.trim()) e.spi_branch = 'Cabang SPI wajib diisi.';
  }
  if (step === 2) {
    if (v.parent_name.trim().length < 2) e.parent_name = 'Nama orang tua / wali wajib diisi.';
    if (!v.whatsapp.trim()) e.whatsapp = 'Nomor WhatsApp wajib diisi.';
    else if (!normalizeIdPhone(v.whatsapp)) e.whatsapp = 'Nomor belum benar. Contoh: 081234567890';
    if (v.email.trim() && !EMAIL_PATTERN.test(v.email.trim())) e.email = 'Format email belum benar. Contoh: nama@email.com';
  }
  if (step === 3) {
    if (program === 'PYTHON' && !v.programming_experience) e.programming_experience = 'Pilih salah satu jawaban.';
    if (program === 'AI' && !v.ai_experience) e.ai_experience = 'Pilih salah satu jawaban.';
  }
  if (step === 4) {
    if (!v.marketing_source) e.marketing_source = 'Pilih sumber informasi.';
    if (v.marketing_source === 'Lainnya' && !v.marketing_source_other.trim()) e.marketing_source_other = 'Tuliskan sumber informasi Anda.';
  }
  if (step === 5) {
    if (!v.payment_agreement) e.payment_agreement = 'Persetujuan ini diperlukan untuk mendaftar.';
    if (!v.early_bird_agreement) e.early_bird_agreement = 'Persetujuan ini diperlukan untuk mendaftar.';
    if (!v.data_consent) e.data_consent = 'Persetujuan orang tua / wali diperlukan untuk mendaftar.';
  }
  return e;
};

const RadioList: React.FC<{
  name: string;
  value: string;
  options: Array<{ label: string; value: string }>;
  onChange: (value: string) => void;
  invalid?: boolean;
  describedBy?: string;
}> = ({ name, value, options, onChange, invalid, describedBy }) => (
  <div role="radiogroup" aria-invalid={invalid} aria-describedby={describedBy} className="grid gap-2">
    {options.map((o) => {
      const active = value === o.value;
      return (
        <label
          key={o.value}
          className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm font-semibold transition-colors focus-within:ring-2 focus-within:ring-[#1870FF] ${
            active ? 'border-[#1870FF] bg-[#EEF4FF] text-[#041A5A]' : 'border-[#DCE7FB] bg-white text-slate-700 hover:border-[#A9C6FF]'
          }`}
        >
          <input type="radio" name={name} value={o.value} checked={active} onChange={() => onChange(o.value)} className="size-4 accent-[#1870FF]" />
          {o.label}
        </label>
      );
    })}
  </div>
);

interface Props {
  program: ProgramId | '';
  onProgramChange: (program: ProgramId | '') => void;
  onNavigate: (path: string) => void;
}

export const HolidayForm: React.FC<Props> = (props) => {
  // Without the address of the registration script nothing could be saved, so no form is shown.
  if (!SPI_CONFIG.HOLIDAY_API_URL) {
    return (
      <div className="text-center">
        <p className="rounded-xl bg-[#FFF8E1] px-4 py-3 text-sm leading-relaxed text-[#6B4E00]">
          Pendaftaran online lewat situs ini belum dibuka. Hubungi tim SPI lewat WhatsApp untuk mendaftar.
        </p>
        <a
          href={buildHolidayWhatsAppUrl('general_inquiry')}
          target="_blank"
          rel="noopener noreferrer"
          className={`${primaryButtonClass} mt-5`}
          onClick={() => track('holiday_whatsapp_clicked', { cta_location: 'form_unavailable', message_template_id: 'general_inquiry' })}
        >
          <MessageCircle className="size-4" aria-hidden="true" /> Daftar lewat WhatsApp
        </a>
      </div>
    );
  }
  return <HolidayFormSteps {...props} />;
};

const HolidayFormSteps: React.FC<Props> = ({ program, onProgramChange, onNavigate }) => {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [duplicate, setDuplicate] = useState(false);
  // One key per form session: a retry or a double click sends the same key, and the server answers with the first registration.
  const submissionKey = useRef(newSubmissionId());
  const busy = useRef(false);
  const startedAt = useRef(Date.now());
  const started = useRef(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const markStarted = () => {
    if (started.current) return;
    started.current = true;
    track('holiday_registration_started', { program_id: program });
  };

  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    markStarted();
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  // Keep keyboard and screen reader users oriented when the step changes.
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step]);

  const next = () => {
    const found = validateStep(step, values, program);
    if (Object.keys(found).length) {
      setErrors(found);
      return;
    }
    track('holiday_registration_step_completed', { program_id: program, step: step + 1 });
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  const back = () => setStep((s) => Math.max(s - 1, 0));

  const submit = async () => {
    if (busy.current) return;
    // Check every step again before sending, in case a value changed.
    for (let i = 0; i < STEPS.length - 1; i += 1) {
      const found = validateStep(i, values, program);
      if (Object.keys(found).length) {
        setErrors(found);
        setStep(i);
        return;
      }
    }
    busy.current = true;
    setSubmitting(true);
    setFormError('');
    setDuplicate(false);
    track('holiday_registration_submitted', { program_id: program });

    const attribution = captureAttribution();
    const payload = {
      action: 'holiday_register',
      program,
      student_name: values.student_name.trim(),
      nickname: values.nickname.trim(),
      date_of_birth: values.date_of_birth,
      school: values.school.trim(),
      grade: values.grade,
      domicile: values.domicile.trim(),
      student_status: values.student_status,
      spi_branch: values.student_status === 'NEW' ? '' : values.spi_branch.trim(),
      parent_name: values.parent_name.trim(),
      whatsapp: normalizeIdPhone(values.whatsapp),
      email: values.email.trim(),
      programming_experience: program === 'PYTHON' ? values.programming_experience : '',
      ai_experience: program === 'AI' ? values.ai_experience : '',
      learning_expectation: values.learning_expectation.trim(),
      marketing_source: values.marketing_source,
      marketing_source_other: values.marketing_source === 'Lainnya' ? values.marketing_source_other.trim() : '',
      referral_code: values.referral_code.trim(),
      payment_agreement: values.payment_agreement,
      early_bird_agreement: values.early_bird_agreement,
      data_consent: values.data_consent,
      marketing_consent: values.marketing_consent,
      consent_version: HOLIDAY.consentVersion,
      ...attribution,
      idempotency_key: submissionKey.current,
      website_hp: values.website_hp,
      elapsed_ms: Date.now() - startedAt.current,
    };

    let body: { ok?: boolean; registration_id?: string; email_status?: string; code?: string; message?: string; fields?: Record<string, string> } | null = null;
    try {
      // text/plain keeps this a simple cross-origin request; the Apps Script reads the JSON body itself.
      const res = await fetch(SPI_CONFIG.HOLIDAY_API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) });
      body = await res.json();
    } catch {
      body = null;
    }
    busy.current = false;
    setSubmitting(false);

    if (body && body.ok === true && typeof body.registration_id === 'string') {
      const emailStatus = body.email_status === 'SENT' || body.email_status === 'FAILED' || body.email_status === 'UNKNOWN' ? body.email_status : 'NOT_PROVIDED';
      setLastRegistration({
        registrationId: body.registration_id,
        programId: program as ProgramId,
        programName: PROGRAMS[program as ProgramId].name,
        studentName: values.student_name.trim(),
        parentName: values.parent_name.trim(),
        emailStatus,
      });
      track('holiday_registration_success', { program_id: program });
      // New key for any later registration in this tab; this one is finished.
      submissionKey.current = newSubmissionId();
      onNavigate('/holiday/success');
      return;
    }

    track('holiday_registration_error', { program_id: program });
    if (body && body.code === 'DUPLICATE_REGISTRATION') {
      setDuplicate(true);
      setFormError(DUPLICATE);
      return;
    }
    if (body && body.fields) {
      const mapped = body.fields as Errors;
      setErrors(mapped);
      const target = STEP_FIELDS.findIndex((fields) => fields.some((f) => mapped[f]));
      if (target >= 0) setStep(target);
    }
    setFormError((body && body.message) || UNAVAILABLE);
  };

  const a11y = (key: keyof Values | 'program') => ({
    'aria-invalid': !!errors[key],
    'aria-describedby': errors[key] ? `hol-${key}-error` : undefined,
  });

  const price = program ? PROGRAMS[program] : null;
  const showBranch = values.student_status === 'ACTIVE' || values.student_status === 'FORMER';

  return (
    <div>
      <div className="mb-6">
        <div className="flex items-center justify-between gap-3 text-xs font-bold uppercase tracking-wider text-[#1870FF]">
          <span>Langkah {step + 1} dari {STEPS.length}</span>
          <span className="text-slate-500">{STEPS[step]}</span>
        </div>
        <div
          className="mt-2 h-2 overflow-hidden rounded-full bg-[#E3EAF8]"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={STEPS.length}
          aria-valuenow={step + 1}
          aria-label="Kemajuan pendaftaran"
        >
          <div className="h-full rounded-full bg-[#1870FF] transition-all duration-300" style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
        </div>
      </div>

      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          if (step === STEPS.length - 1) void submit();
          else next();
        }}
      >
        {/* Honeypot: people never see or fill this. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>Jangan diisi<input tabIndex={-1} autoComplete="off" value={values.website_hp} onChange={(e) => set('website_hp', e.target.value)} /></label>
        </div>

        <h3 ref={headingRef} tabIndex={-1} className="text-xl font-extrabold tracking-tight text-[#041A5A] outline-none">
          {step === 0 && 'Pilih program'}
          {step === 1 && 'Data peserta'}
          {step === 2 && 'Data orang tua / wali'}
          {step === 3 && 'Pengalaman belajar'}
          {step === 4 && 'Informasi tambahan'}
          {step === 5 && 'Persetujuan pendaftaran'}
          {step === 6 && 'Tinjau pendaftaran'}
        </h3>

        <div className="mt-5 grid gap-5">
          {step === 0 && (
            <div>
              <div role="radiogroup" aria-label="Program yang ingin diikuti" {...a11y('program')} className="grid gap-3 sm:grid-cols-2">
                {PROGRAM_IDS.map((id) => {
                  const p = PROGRAMS[id];
                  const active = program === id;
                  return (
                    <label
                      key={id}
                      className={`relative flex cursor-pointer flex-col rounded-2xl border-2 p-5 transition-colors focus-within:ring-2 focus-within:ring-[#1870FF] ${
                        active ? 'border-[#1870FF] bg-[#EEF4FF]' : 'border-[#DCE7FB] bg-white hover:border-[#A9C6FF]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="program"
                        value={id}
                        checked={active}
                        onChange={() => {
                          markStarted();
                          onProgramChange(id);
                          setErrors((prev) => ({ ...prev, program: undefined }));
                          track('holiday_program_selected', { program_id: id, cta_location: 'form' });
                        }}
                        className="sr-only"
                      />
                      <span className={`absolute right-4 top-4 flex size-6 items-center justify-center rounded-full border-2 ${active ? 'border-[#1870FF] bg-[#1870FF] text-white' : 'border-slate-300'}`} aria-hidden="true">
                        {active && <Check className="size-4" />}
                      </span>
                      <span className="text-lg font-black text-[#041A5A]">{p.name}</span>
                      <span className="mt-1 text-sm leading-relaxed text-slate-600">{p.description}</span>
                      <span className="mt-3 text-sm font-bold text-[#1870FF]">Early Bird {formatIdr(p.earlyBird)}</span>
                    </label>
                  );
                })}
              </div>
              {errors.program && <p id="hol-program-error" role="alert" className="mt-2 text-xs font-semibold text-red-600">{errors.program}</p>}
              <p className="mt-3 text-xs text-slate-500">Satu pendaftaran untuk satu program. Kedua program berjalan di jadwal yang sama.</p>
            </div>
          )}

          {step === 1 && (
            <>
              <Field id="hol-student_name" label="Nama lengkap peserta" required error={errors.student_name}>
                {(p) => <input {...p} type="text" autoComplete="off" maxLength={150} className={inputClass(!!errors.student_name)} value={values.student_name} onChange={(e) => set('student_name', e.target.value)} />}
              </Field>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="hol-nickname" label="Nama panggilan" error={errors.nickname}>
                  {(p) => <input {...p} type="text" autoComplete="off" maxLength={100} className={inputClass(!!errors.nickname)} value={values.nickname} onChange={(e) => set('nickname', e.target.value)} />}
                </Field>
                <Field id="hol-date_of_birth" label="Tanggal lahir" required error={errors.date_of_birth}>
                  {(p) => <input {...p} type="date" max={new Date().toISOString().slice(0, 10)} className={inputClass(!!errors.date_of_birth)} value={values.date_of_birth} onChange={(e) => set('date_of_birth', e.target.value)} />}
                </Field>
              </div>
              <Field id="hol-school" label="Asal sekolah" required error={errors.school}>
                {(p) => <input {...p} type="text" autoComplete="off" maxLength={200} className={inputClass(!!errors.school)} value={values.school} onChange={(e) => set('school', e.target.value)} />}
              </Field>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="hol-grade" label="Kelas saat ini" required error={errors.grade}>
                  {(p) => (
                    <select {...p} className={inputClass(!!errors.grade)} value={values.grade} onChange={(e) => set('grade', e.target.value)}>
                      <option value="">Pilih kelas</option>
                      {GRADES.map((g) => <option key={g} value={g}>{g}</option>)}
                    </select>
                  )}
                </Field>
                <Field id="hol-domicile" label="Domisili" required error={errors.domicile}>
                  {(p) => <input {...p} type="text" autoComplete="off" maxLength={150} placeholder="Kota atau Kabupaten" className={inputClass(!!errors.domicile)} value={values.domicile} onChange={(e) => set('domicile', e.target.value)} />}
                </Field>
              </div>
              <div>
                <p className="mb-1.5 text-[13px] font-bold text-[#0B1220]">Status peserta <span className="text-red-500" aria-hidden="true">*</span></p>
                <RadioList name="student_status" value={values.student_status} options={STUDENT_STATUS.map((s) => ({ label: s.label, value: s.value }))} onChange={(v) => set('student_status', v)} invalid={!!errors.student_status} describedBy={errors.student_status ? 'hol-student_status-error' : undefined} />
                {errors.student_status && <p id="hol-student_status-error" role="alert" className="mt-1.5 text-xs font-semibold text-red-600">{errors.student_status}</p>}
              </div>
              {showBranch && (
                <Field id="hol-spi_branch" label="Cabang SPI" required error={errors.spi_branch}>
                  {(p) => <input {...p} type="text" autoComplete="off" maxLength={100} className={inputClass(!!errors.spi_branch)} value={values.spi_branch} onChange={(e) => set('spi_branch', e.target.value)} />}
                </Field>
              )}
            </>
          )}

          {step === 2 && (
            <>
              <Field id="hol-parent_name" label="Nama orang tua / wali" required error={errors.parent_name}>
                {(p) => <input {...p} type="text" autoComplete="name" maxLength={150} className={inputClass(!!errors.parent_name)} value={values.parent_name} onChange={(e) => set('parent_name', e.target.value)} />}
              </Field>
              <Field id="hol-whatsapp" label="Nomor WhatsApp aktif" required error={errors.whatsapp} hint="Tim SPI akan menghubungi nomor ini.">
                {(p) => <input {...p} type="tel" inputMode="tel" autoComplete="tel" placeholder="08xxxxxxxxxx" className={inputClass(!!errors.whatsapp)} value={values.whatsapp} onChange={(e) => set('whatsapp', e.target.value)} />}
              </Field>
              <Field id="hol-email" label="Alamat email" error={errors.email} hint="Jika diisi, konfirmasi pendaftaran juga dikirim ke email ini.">
                {(p) => <input {...p} type="email" inputMode="email" autoComplete="email" maxLength={254} className={inputClass(!!errors.email)} value={values.email} onChange={(e) => set('email', e.target.value)} />}
              </Field>
            </>
          )}

          {step === 3 && (
            <>
              {program === 'PYTHON' && (
                <div>
                  <p className="mb-1.5 text-[13px] font-bold text-[#0B1220]">Apakah peserta pernah belajar programming? <span className="text-red-500" aria-hidden="true">*</span></p>
                  <RadioList name="programming_experience" value={values.programming_experience} options={PROGRAMMING_EXPERIENCE.map((o) => ({ label: o, value: o }))} onChange={(v) => set('programming_experience', v)} invalid={!!errors.programming_experience} describedBy={errors.programming_experience ? 'hol-programming_experience-error' : undefined} />
                  {errors.programming_experience && <p id="hol-programming_experience-error" role="alert" className="mt-1.5 text-xs font-semibold text-red-600">{errors.programming_experience}</p>}
                </div>
              )}
              {program === 'AI' && (
                <div>
                  <p className="mb-1.5 text-[13px] font-bold text-[#0B1220]">Apakah peserta pernah menggunakan Artificial Intelligence? <span className="text-red-500" aria-hidden="true">*</span></p>
                  <RadioList name="ai_experience" value={values.ai_experience} options={AI_EXPERIENCE.map((o) => ({ label: o, value: o }))} onChange={(v) => set('ai_experience', v)} invalid={!!errors.ai_experience} describedBy={errors.ai_experience ? 'hol-ai_experience-error' : undefined} />
                  {errors.ai_experience && <p id="hol-ai_experience-error" role="alert" className="mt-1.5 text-xs font-semibold text-red-600">{errors.ai_experience}</p>}
                </div>
              )}
              <Field id="hol-learning_expectation" label="Apa yang ingin dipelajari dari program ini?" error={errors.learning_expectation}>
                {(p) => <textarea {...p} maxLength={1000} rows={4} className={textareaClass(!!errors.learning_expectation)} value={values.learning_expectation} onChange={(e) => set('learning_expectation', e.target.value)} />}
              </Field>
            </>
          )}

          {step === 4 && (
            <>
              <Field id="hol-marketing_source" label="Dari mana mengetahui Holiday Program SPI?" required error={errors.marketing_source}>
                {(p) => (
                  <select {...p} className={inputClass(!!errors.marketing_source)} value={values.marketing_source} onChange={(e) => set('marketing_source', e.target.value)}>
                    <option value="">Pilih sumber informasi</option>
                    {MARKETING_SOURCES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                )}
              </Field>
              {values.marketing_source === 'Lainnya' && (
                <Field id="hol-marketing_source_other" label="Sumber informasi lainnya" required error={errors.marketing_source_other}>
                  {(p) => <input {...p} type="text" autoComplete="off" maxLength={150} className={inputClass(!!errors.marketing_source_other)} value={values.marketing_source_other} onChange={(e) => set('marketing_source_other', e.target.value)} />}
                </Field>
              )}
              <Field id="hol-referral_code" label="Kode referral atau promo jika ada" error={errors.referral_code} hint="Kode promo dicek dan dikonfirmasi oleh tim SPI.">
                {(p) => <input {...p} type="text" autoComplete="off" maxLength={100} className={inputClass(!!errors.referral_code)} value={values.referral_code} onChange={(e) => set('referral_code', e.target.value)} />}
              </Field>
            </>
          )}

          {step === 5 && (
            <>
              <CheckField id="hol-payment_agreement" checked={values.payment_agreement} onChange={(v) => set('payment_agreement', v)} error={errors.payment_agreement}>
                Saya memahami bahwa pendaftaran resmi setelah pembayaran diverifikasi oleh tim SPI.
              </CheckField>
              <CheckField id="hol-early_bird_agreement" checked={values.early_bird_agreement} onChange={(v) => set('early_bird_agreement', v)} error={errors.early_bird_agreement}>
                Saya memahami bahwa harga Early Bird mengikuti ketersediaan kuota.
              </CheckField>
              <CheckField id="hol-data_consent" checked={values.data_consent} onChange={(v) => set('data_consent', v)} error={errors.data_consent}>
                Saya sebagai orang tua atau wali yang berwenang menyetujui penggunaan data peserta untuk keperluan administrasi dan pelaksanaan program.
              </CheckField>
              <CheckField id="hol-marketing_consent" checked={values.marketing_consent} onChange={(v) => set('marketing_consent', v)}>
                Saya bersedia menerima informasi program SPI lainnya. <span className="text-slate-500">(opsional)</span>
              </CheckField>
              <p className="text-xs leading-relaxed text-slate-500">
                Data peserta disimpan oleh Sekolah Programming Indonesia hanya untuk administrasi dan pelaksanaan program. Persetujuan informasi program lain bersifat opsional dan terpisah.
              </p>
            </>
          )}

          {step === 6 && price && (
            <div className="grid gap-3">
              <dl className="divide-y divide-[#E3EAF8] rounded-2xl border border-[#E3EAF8] bg-[#F7F9FE]">
                {[
                  ['Program', price.name],
                  ['Nama peserta', values.student_name.trim()],
                  ['Sekolah', values.school.trim()],
                  ['Kelas', values.grade],
                  ['Orang tua / wali', values.parent_name.trim()],
                  ['WhatsApp', normalizeIdPhone(values.whatsapp)],
                  ['Jadwal', `${HOLIDAY.schedule.displayDate}, ${HOLIDAY.schedule.displayTime}`],
                  ['Harga', `Early Bird ${formatIdr(price.earlyBird)} · Normal ${formatIdr(price.normal)}`],
                ].map(([label, value]) => (
                  <div key={label} className="grid gap-0.5 px-4 py-3 sm:grid-cols-[150px_1fr] sm:gap-4">
                    <dt className="text-xs font-black uppercase tracking-wider text-[#1870FF]">{label}</dt>
                    <dd className="break-words text-sm font-semibold text-[#041A5A]">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="rounded-xl bg-[#FFF8E1] px-4 py-3 text-sm leading-relaxed text-[#6B4E00]">{HOLIDAY.pricingNotice}</p>
            </div>
          )}
        </div>

        {formError && (
          <div role="alert" className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
            {formError}
            {duplicate && (
              <a
                href={buildHolidayWhatsAppUrl('general_inquiry')}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-[#1870FF] underline"
                onClick={() => track('holiday_whatsapp_clicked', { cta_location: 'form_duplicate', message_template_id: 'general_inquiry' })}
              >
                <MessageCircle className="size-4" aria-hidden="true" /> Hubungi tim SPI
              </a>
            )}
          </div>
        )}

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
          {step > 0 ? (
            <button type="button" onClick={back} disabled={submitting} className={secondaryButtonClass}>
              <ArrowLeft className="size-4" aria-hidden="true" /> Kembali
            </button>
          ) : <span />}
          {step < STEPS.length - 1 ? (
            <button type="submit" className={primaryButtonClass}>
              Lanjut <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          ) : (
            <button type="submit" disabled={submitting} className={primaryButtonClass}>
              {submitting ? (<><Loader2 className="size-4 animate-spin" aria-hidden="true" /> Submitting Registration...</>) : (<><Send className="size-4" aria-hidden="true" /> Submit Registration</>)}
            </button>
          )}
        </div>
      </form>
    </div>
  );
};
