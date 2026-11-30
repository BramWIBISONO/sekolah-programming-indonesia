// Server-side validation and cleaning for the two public forms. The browser checks the same rules for the visitor's
// convenience, but nothing here trusts it.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const CATALOG = JSON.parse(
  fs.readFileSync(path.join(__dirname, '..', '..', 'src', 'data', 'resources.json'), 'utf8')
);
export const RESOURCES = CATALOG.resources;
export const findResource = (id) => RESOURCES.find((r) => r.id === id);

export const CHILD_GRADES = ['TK', 'Kelas 1-3 SD', 'Kelas 4-6 SD', 'SMP', 'SMA', 'Belum memiliki anak / lainnya'];
export const INTERESTS = [...RESOURCES.map((r) => r.title), 'Masih ingin mengenal lebih jauh'];

export const OCCUPATIONS = ['Pelajar / Mahasiswa', 'Karyawan', 'Freelancer', 'Entrepreneur', 'Ibu Rumah Tangga', 'Lainnya'];
export const MARKETING_EXPERIENCE = ['Belum ada pengalaman', 'Kurang dari 1 tahun', '1-3 tahun', 'Lebih dari 3 tahun'];
export const MARKETING_CHANNELS = [
  'Personal Network / Relasi', 'Instagram', 'TikTok', 'WhatsApp', 'Komunitas', 'Sekolah', 'Digital Marketing', 'Lainnya',
];

export const LEAD_FOLLOW_UP = ['Not Contacted', 'Contacted', 'Interested', 'Trial Booked', 'Not Interested', 'Unreachable'];
export const LEAD_ENROLLMENT = ['Not Enrolled', 'Trial', 'Enrolled', 'Declined'];

export const APPLICATION_STATUSES = [
  'Pending Confirmation', 'Pending Review', 'Contacted', 'Interview Scheduled', 'Approved', 'Rejected', 'Withdrawn',
];
export const VERIFICATION_STATUSES = ['Not Verified', 'Verified', 'Needs More Information'];
export const APPROVAL_STATUSES = ['Pending Review', 'Approved', 'Rejected'];

export const HOC_GRADES = [
  ...[1, 2, 3, 4, 5, 6].map((n) => `Kelas ${n} SD`),
  ...[7, 8, 9].map((n) => `Kelas ${n} SMP`),
  ...[10, 11, 12].map((n) => `Kelas ${n} SMA`),
];

/** Competition category named on the poster, from the school level. */
export const hocCategory = (grade) =>
  grade.endsWith('SD') ? 'Primary / Elementary' : grade.endsWith('SMP') ? 'Secondary / Middle School' : 'High School';

/** Hour of Code 2026 registration: child email, full name, class, parent email, parent phone. */
export const validateHoc = (body) => {
  const b = body && typeof body === 'object' ? body : {};
  const errors = {};

  const childEmail = clean(b.childEmail, 254).toLowerCase();
  if (!EMAIL.test(childEmail)) errors.childEmail = 'Masukkan email anak yang valid.';

  const fullName = clean(b.fullName, 100);
  if (fullName.length < 2) errors.fullName = 'Nama lengkap wajib diisi.';

  const grade = clean(b.grade, 30);
  if (!HOC_GRADES.includes(grade)) errors.grade = 'Pilih kelas.';

  const parentEmail = clean(b.parentEmail, 254).toLowerCase();
  if (!EMAIL.test(parentEmail)) errors.parentEmail = 'Masukkan email orang tua yang valid.';

  const parentPhone = normalizePhone(b.parentPhone);
  if (!parentPhone) errors.parentPhone = 'Masukkan nomor HP orang tua yang valid, misalnya 0812xxxxxxxx.';

  const submissionId = clean(b.submissionId, 64);
  if (!SUBMISSION_ID.test(submissionId)) errors.submissionId = 'Permintaan tidak valid.';

  if (Object.keys(errors).length) return { errors };
  return { value: { submissionId, childEmail, fullName, grade, category: hocCategory(grade), parentEmail, parentPhone } };
};

export const TERMS_VERSION = 'Draft 1.0';
export const PRIVACY_VERSION = 'Draft 1.0';

/** Plain text only: control characters removed, runs of spaces collapsed, length capped. */
export const clean = (value, max = 200) =>
  String(value ?? '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[ \t]+/g, ' ')
    .trim()
    .slice(0, max);

/** Same as clean, but keeps line breaks (for longer free-text answers). */
const cleanMultiline = (value, max) =>
  String(value ?? '')
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
    .slice(0, max);

/** 62xxxxxxxxxx for a valid Indonesian mobile number, otherwise ''. Mirrors normalizePhone in the website. */
export const normalizePhone = (raw) => {
  const cleaned = String(raw ?? '').replace(/[\s\-().]/g, '');
  const m = cleaned.match(/^(?:\+62|62|0)(8[1-9][0-9]{7,10})$/);
  return m ? `62${m[1]}` : '';
};

const EMAIL = /^[A-Za-z0-9._%+'-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;
const SUBMISSION_ID = /^[A-Za-z0-9_-]{8,64}$/;

const isRealDate = (iso) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false;
  const d = new Date(`${iso}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === iso;
};

const ageOn = (iso, now = new Date()) => {
  const [y, m, d] = iso.split('-').map(Number);
  let age = now.getFullYear() - y;
  if (now.getMonth() + 1 < m || (now.getMonth() + 1 === m && now.getDate() < d)) age -= 1;
  return age;
};

/** Customer segment from the child's education level. */
export const segmentFor = (grade) => {
  if (grade === 'Kelas 1-3 SD') return 'Alpha';
  if (grade === 'Kelas 4-6 SD') return 'Beta';
  if (grade === 'SMP' || grade === 'SMA') return 'Gamma';
  return 'Unclassified';
};

/** Returns { value } with the cleaned lead fields, or { errors } keyed by field name. */
export const validateLead = (body) => {
  const b = body && typeof body === 'object' ? body : {};
  const errors = {};

  const parentName = clean(b.parentName, 100);
  if (parentName.length < 2) errors.parentName = 'Nama orang tua wajib diisi.';

  const whatsapp = normalizePhone(b.whatsapp);
  if (!whatsapp) errors.whatsapp = 'Masukkan nomor WhatsApp Indonesia yang valid.';

  const email = clean(b.email, 254).toLowerCase();
  if (!EMAIL.test(email)) errors.email = 'Masukkan alamat email yang valid.';

  const childGrade = clean(b.childGrade, 60);
  if (!CHILD_GRADES.includes(childGrade)) errors.childGrade = 'Pilih jenjang pendidikan anak.';

  const interest = clean(b.interest, 80);
  if (!INTERESTS.includes(interest)) errors.interest = 'Pilih program yang paling menarik.';

  const resource = findResource(clean(b.resourceId, 60));
  if (!resource) errors.resourceId = 'Panduan yang dipilih tidak ditemukan.';

  const submissionId = clean(b.submissionId, 64);
  if (!SUBMISSION_ID.test(submissionId)) errors.submissionId = 'Permintaan tidak valid.';

  if (Object.keys(errors).length) return { errors };

  return {
    resource,
    value: {
      submissionId,
      parentName,
      whatsapp,
      email,
      childName: clean(b.childName, 100),
      childGrade,
      domicile: clean(b.domicile, 100),
      segment: segmentFor(childGrade),
      interest,
      downloadedResource: resource.id,
      campaign: clean(b.campaign, 80) || 'Free Resources Library',
      marketingConsent: b.marketingConsent === true,
    },
  };
};

/** Returns { value } with the cleaned partner application fields, or { errors } keyed by field name. */
export const validatePartner = (body) => {
  const b = body && typeof body === 'object' ? body : {};
  const errors = {};

  const fullName = clean(b.fullName, 100);
  if (fullName.length < 2) errors.fullName = 'Nama lengkap wajib diisi.';

  const birthDate = clean(b.birthDate, 10);
  if (!isRealDate(birthDate)) errors.birthDate = 'Isi tanggal lahir yang valid.';
  else if (ageOn(birthDate) < 18) errors.birthDate = 'Pendaftar minimal berusia 18 tahun.';
  else if (ageOn(birthDate) > 100) errors.birthDate = 'Isi tanggal lahir yang valid.';

  const whatsapp = normalizePhone(b.whatsapp);
  if (!whatsapp) errors.whatsapp = 'Masukkan nomor WhatsApp Indonesia yang valid.';

  const email = clean(b.email, 254).toLowerCase();
  if (!EMAIL.test(email)) errors.email = 'Masukkan alamat email yang valid.';

  const domicile = clean(b.domicile, 100);
  if (domicile.length < 2) errors.domicile = 'Kota domisili wajib diisi.';

  const occupation = clean(b.occupation, 60);
  if (!OCCUPATIONS.includes(occupation)) errors.occupation = 'Pilih status pekerjaan.';

  const marketingExperience = clean(b.marketingExperience, 60);
  if (!MARKETING_EXPERIENCE.includes(marketingExperience)) errors.marketingExperience = 'Pilih pengalaman marketing atau sales.';

  const channelsIn = Array.isArray(b.marketingChannels) ? b.marketingChannels.map((c) => clean(c, 60)) : [];
  const marketingChannels = MARKETING_CHANNELS.filter((c) => channelsIn.includes(c));
  if (marketingChannels.length === 0 || marketingChannels.length !== new Set(channelsIn).size) {
    errors.marketingChannels = 'Pilih minimal satu media pemasaran.';
  }

  const motivation = cleanMultiline(b.motivation, 1000);
  if (motivation.length < 20) errors.motivation = 'Ceritakan motivasi Anda (minimal 20 karakter).';

  for (const key of ['informationAccuracy', 'termsAgreement', 'privacyAgreement']) {
    if (b[key] !== true) errors[key] = 'Pernyataan ini wajib disetujui.';
  }

  const submissionId = clean(b.submissionId, 64);
  if (!SUBMISSION_ID.test(submissionId)) errors.submissionId = 'Permintaan tidak valid.';

  if (Object.keys(errors).length) return { errors };

  return {
    value: {
      submissionId,
      fullName,
      birthDate,
      whatsapp,
      email,
      domicile,
      occupation,
      marketingExperience,
      marketingChannels,
      motivation,
      additionalExperience: cleanMultiline(b.additionalExperience, 1000),
      informationAccuracy: true,
      termsAgreement: true,
      privacyAgreement: true,
    },
  };
};
