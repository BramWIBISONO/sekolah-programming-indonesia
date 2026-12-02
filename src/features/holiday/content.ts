/**
 * SPI Holiday Program 2026: program facts, prices, WhatsApp templates and the rules shared by the form and the tests.
 *
 * This file imports nothing, so scripts/test-holiday.mjs can run it as it is.
 * Facts the management has not confirmed (venue, learning mode, age range, certificate, refund policy) are left out
 * on purpose: nothing here may state them. Add them to UNCONFIRMED_DETAILS once confirmed and the page shows them.
 */

export type ProgramId = 'PYTHON' | 'AI';

export interface HolidayProgram {
  id: ProgramId;
  slug: 'python' | 'ai';
  name: string;
  headline: string;
  description: string;
  outcomes: string[];
  earlyBird: number;
  normal: number;
  earlyBirdQuota: number;
  /** Used in the registration ID: SPI-HOL26-PY-XXXXXX. */
  idPrefix: 'PY' | 'AI';
  /** Short label for chips and the review step. */
  shortName: string;
}

export const HOLIDAY = {
  campaign: 'spi_holiday_2026',
  name: 'SPI Holiday Program 2026',
  tagline: 'Empowering Imagination. Inspiring Innovation.',
  headline: 'Make Your Holiday More Meaningful with Technology!',
  subheadline: 'Explore Python and Artificial Intelligence in an exciting 3-day learning experience.',
  description:
    'Sekolah Programming Indonesia menghadirkan Holiday Program 2026 untuk membantu anak-anak dan remaja mengembangkan kreativitas, computational thinking, dan keterampilan teknologi melalui pembelajaran interaktif berbasis project selama tiga hari.',
  schedule: {
    startDate: '2026-12-21',
    endDate: '2026-12-23',
    displayDate: '21–23 Desember 2026',
    displayTime: '13.00 WIB',
    totalDays: 3,
  },
  /** Version of the consent wording below. Stored with every registration. */
  consentVersion: 'holiday-2026-v1',
  contactName: 'Official SPI Indonesia',
  /** Digits only. Only this number may ever be a WhatsApp destination. */
  whatsappNumber: '6281246906335',
  whatsappDisplay: '+62 812-4690-6335',
  earlyBirdNotice:
    'Harga Early Bird berlaku untuk 10 peserta pertama pada masing-masing program, mengikuti ketersediaan kuota dan konfirmasi pembayaran oleh tim SPI.',
  pricingNotice: 'Harga final dan ketersediaan Early Bird akan dikonfirmasi oleh tim SPI.',
} as const;

export const PROGRAMS: Record<ProgramId, HolidayProgram> = {
  PYTHON: {
    id: 'PYTHON',
    slug: 'python',
    name: 'Python Bootcamp',
    shortName: 'Python',
    idPrefix: 'PY',
    headline: 'Turn Ideas into Real Python Projects in Just 3 Days!',
    description: 'Belajar Python dari dasar, membuat project, serta mengembangkan kemampuan problem-solving dan computational thinking.',
    outcomes: ['Learn Python from Zero', 'Build Your Own Project', 'Develop Problem-Solving Skills', 'Develop Computational Thinking'],
    earlyBird: 199000,
    normal: 229000,
    earlyBirdQuota: 10,
  },
  AI: {
    id: 'AI',
    slug: 'ai',
    name: 'AI Bootcamp',
    shortName: 'AI',
    idPrefix: 'AI',
    headline: 'Create, Explore, and Build with Artificial Intelligence in Just 3 Days!',
    description: 'Mengenal cara kerja AI, membuat project dengan AI, serta menggunakan AI secara kreatif dan bertanggung jawab.',
    outcomes: [
      'Understand How AI Works in Everyday Life',
      'Try and Create Your Own AI Project',
      'Generate Images with AI',
      'Write with AI',
      'Create Content with AI',
      'Use AI Creatively and Responsibly',
    ],
    earlyBird: 199000,
    normal: 229000,
    earlyBirdQuota: 10,
  },
};

export const PROGRAM_IDS: ProgramId[] = ['PYTHON', 'AI'];

/** Facts that management has not confirmed. Keep null until confirmed; the page never prints a null. */
export const UNCONFIRMED_DETAILS: Record<string, string | null> = {
  learningMode: null,
  venue: null,
  ageRange: null,
  laptopRequirement: null,
  certificate: null,
  learningMaterials: null,
  refundPolicy: null,
  reschedulePolicy: null,
};

export const confirmedDetails = (): Array<[string, string]> =>
  Object.entries(UNCONFIRMED_DETAILS).filter((entry): entry is [string, string] => typeof entry[1] === 'string' && entry[1].trim() !== '');

export const formatIdr = (amount: number): string => `Rp${Math.round(amount).toLocaleString('id-ID')}`;

export const BENEFITS = [
  { title: 'Learn by Doing', description: 'Belajar melalui praktik langsung dan eksplorasi teknologi.' },
  { title: 'Build Real Projects', description: 'Mengembangkan ide menjadi project nyata.' },
  { title: 'Develop Computational Thinking', description: 'Melatih kemampuan berpikir logis, sistematis, dan kreatif.' },
  { title: 'Explore Future Skills', description: 'Mengenal keterampilan teknologi yang relevan dengan perkembangan dunia.' },
];

export const FAQ = [
  { question: 'Bagaimana cara mendaftar?', answer: 'Isi formulir pendaftaran dan tunggu konfirmasi dari tim SPI melalui WhatsApp.' },
  { question: 'Bagaimana cara mendapatkan harga Early Bird?', answer: 'Harga Early Bird mengikuti ketersediaan kuota dan konfirmasi pembayaran oleh tim SPI.' },
  { question: 'Apakah saya bisa mengikuti kedua program?', answer: 'Saat ini peserta hanya dapat memilih satu program karena kedua program memiliki jadwal yang sama.' },
  { question: 'Kapan pendaftaran dinyatakan resmi?', answer: 'Pendaftaran dinyatakan resmi setelah pembayaran berhasil diverifikasi oleh tim SPI.' },
  { question: 'Bagaimana jika saya membutuhkan informasi tambahan?', answer: 'Silakan menghubungi Official SPI Indonesia melalui WhatsApp.' },
];

/* ------------------------------------------------------------------ form options */

export const GRADES = [
  'TK',
  'SD Kelas 1', 'SD Kelas 2', 'SD Kelas 3', 'SD Kelas 4', 'SD Kelas 5', 'SD Kelas 6',
  'SMP Kelas 7', 'SMP Kelas 8', 'SMP Kelas 9',
  'SMA Kelas 10', 'SMA Kelas 11', 'SMA Kelas 12',
  'Mahasiswa', 'Lainnya',
];

export const STUDENT_STATUS = [
  { label: 'Siswa aktif SPI', value: 'ACTIVE' },
  { label: 'Pernah menjadi siswa SPI', value: 'FORMER' },
  { label: 'Belum pernah menjadi siswa SPI', value: 'NEW' },
] as const;

export const PROGRAMMING_EXPERIENCE = [
  'Belum pernah belajar programming',
  'Pernah belajar Scratch / mBlock',
  'Pernah belajar Python',
  'Pernah belajar bahasa pemrograman lainnya',
];

export const AI_EXPERIENCE = [
  'Belum pernah menggunakan AI',
  'Pernah menggunakan ChatGPT, Gemini, atau AI sejenisnya',
  'Pernah membuat konten menggunakan AI',
  'Pernah membuat project menggunakan AI',
];

export const MARKETING_SOURCES = [
  'Instagram', 'Facebook', 'TikTok', 'WhatsApp', 'Website SPI', 'Google Search', 'Google Maps',
  'Informasi dari sekolah', 'Rekomendasi teman atau keluarga', 'Teacher atau Staff SPI', 'Lainnya',
];

/* ------------------------------------------------------------------ validation (the Apps Script repeats these rules) */

export const EMAIL_PATTERN = /^[A-Za-z0-9._%+'-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

/** +62xxxxxxxxxx (E.164) for a valid Indonesian mobile number, otherwise ''. */
export const normalizeIdPhone = (raw: string): string => {
  const cleaned = String(raw || '').replace(/[\s\-().]/g, '');
  const m = cleaned.match(/^(?:\+62|62|0)(8[1-9][0-9]{7,10})$/);
  return m ? `+62${m[1]}` : '';
};

/** True for a real calendar date written yyyy-mm-dd that is not in the future (today counts). */
export const isPastOrTodayDate = (value: string, today: Date = new Date()): boolean => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!m) return false;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const date = new Date(Date.UTC(y, mo - 1, d));
  if (date.getUTCFullYear() !== y || date.getUTCMonth() !== mo - 1 || date.getUTCDate() !== d) return false;
  if (y < 1950) return false;
  const t = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  return date.getTime() <= t;
};

/** Age in whole years on the first day of the program. */
export const ageAtProgramStart = (dateOfBirth: string, start: string = HOLIDAY.schedule.startDate): number => {
  const [y, m, d] = dateOfBirth.split('-').map(Number);
  const [sy, sm, sd] = start.split('-').map(Number);
  let age = sy - y;
  if (sm < m || (sm === m && sd < d)) age -= 1;
  return age;
};

/* ------------------------------------------------------------------ WhatsApp deep links */

export type WhatsAppTemplateId =
  | 'registration_received'
  | 'payment_instruction'
  | 'payment_confirmed'
  | 'bootcamp_reminder'
  | 'program_completion'
  | 'general_inquiry';

export const WHATSAPP_TEMPLATES: Record<WhatsAppTemplateId, { required: string[]; message: string }> = {
  registration_received: {
    required: ['registration_id', 'student_name', 'parent_name', 'program_name'],
    message:
      'Halo Tim Sekolah Programming Indonesia! 👋\n\nSaya telah melakukan pendaftaran SPI Holiday Program 2026 melalui website SPI.\n\n*DETAIL PENDAFTARAN*\nRegistration ID: {{registration_id}}\nNama Peserta: {{student_name}}\nNama Orang Tua: {{parent_name}}\nProgram: {{program_name}}\nJadwal: {{program_schedule}}\nWaktu: {{program_time}}\n\nMohon informasi mengenai ketersediaan kuota, harga Early Bird, dan prosedur pembayaran selanjutnya.\n\nTerima kasih.',
  },
  payment_instruction: {
    required: ['registration_id', 'student_name', 'program_name', 'price_category', 'formatted_amount_due'],
    message:
      'Halo Tim SPI! 👋\n\nSaya telah menerima informasi pembayaran SPI Holiday Program 2026.\n\n*DETAIL PENDAFTARAN*\nRegistration ID: {{registration_id}}\nNama Peserta: {{student_name}}\nProgram: {{program_name}}\nKategori Harga: {{price_category}}\nNominal Pembayaran: {{formatted_amount_due}}\n\nSaya ingin melakukan konfirmasi mengenai pembayaran program tersebut.\n\nTerima kasih.',
  },
  payment_confirmed: {
    required: ['registration_id', 'student_name', 'program_name'],
    message:
      'Halo Tim SPI! 👋\n\nSaya telah menerima konfirmasi resmi pendaftaran SPI Holiday Program 2026.\n\n*DETAIL PESERTA*\nRegistration ID: {{registration_id}}\nNama Peserta: {{student_name}}\nProgram: {{program_name}}\nStatus Pembayaran: Lunas\n\nMohon informasi mengenai persiapan sebelum mengikuti Bootcamp.\n\nTerima kasih.',
  },
  bootcamp_reminder: {
    required: ['registration_id', 'student_name', 'program_name'],
    message:
      'Halo Tim SPI! 👋\n\nSaya telah menerima reminder SPI Holiday Program 2026.\n\nRegistration ID: {{registration_id}}\nNama Peserta: {{student_name}}\nProgram: {{program_name}}\n\nSaya ingin menanyakan informasi mengenai persiapan dan pelaksanaan Bootcamp.\n\nTerima kasih.',
  },
  program_completion: {
    required: ['registration_id', 'student_name', 'program_name'],
    message:
      'Halo Tim SPI! 👋\n\nTerima kasih atas pelaksanaan SPI Holiday Program 2026.\n\nRegistration ID: {{registration_id}}\nNama Peserta: {{student_name}}\nProgram: {{program_name}}\n\nSaya ingin mengetahui informasi mengenai program pembelajaran SPI selanjutnya.\n\nTerima kasih.',
  },
  general_inquiry: {
    required: [],
    message:
      'Halo Tim Sekolah Programming Indonesia! 👋\n\nSaya mendapatkan informasi mengenai SPI Holiday Program 2026 melalui website SPI.\n\nSaya tertarik untuk mengetahui lebih lanjut mengenai Python Bootcamp dan AI Bootcamp.\n\nMohon informasi mengenai program, jadwal, harga, dan prosedur pendaftaran.\n\nTerima kasih.',
  },
};

export type WhatsAppVars = Partial<Record<string, string>>;

/**
 * The one place that builds Holiday Program WhatsApp links.
 * A template whose required values are missing falls back to the general inquiry, so no `{{variable}}` is ever shown.
 * Date of birth and any other value that is not a template variable can never reach the message.
 */
export const buildHolidayWhatsAppUrl = (templateId: WhatsAppTemplateId, vars: WhatsAppVars = {}): string => {
  const template = WHATSAPP_TEMPLATES[templateId] || WHATSAPP_TEMPLATES.general_inquiry;
  const clean = (v: unknown) => String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').replace(/\s+/g, ' ').trim().slice(0, 150);
  const values: Record<string, string> = {
    program_schedule: HOLIDAY.schedule.displayDate,
    program_time: HOLIDAY.schedule.displayTime,
  };
  Object.keys(vars).forEach((key) => {
    const v = clean(vars[key]);
    if (v) values[key] = v;
  });
  const usable = template.required.every((key) => values[key]);
  const chosen = usable ? template : WHATSAPP_TEMPLATES.general_inquiry;
  const text = chosen.message
    .replace(/\{\{(\w+)\}\}/g, (_, key: string) => values[key] || '')
    .replace(/[ \t]+\n/g, '\n');
  return `https://wa.me/${HOLIDAY.whatsappNumber}?text=${encodeURIComponent(text)}`;
};

/* ------------------------------------------------------------------ marketing links (used by the QR script) */

export const SITE = 'https://www.sekolahprogrammingindonesia.com';

export const trackingLink = (path: string, params: Record<string, string>): string => {
  const ordered: Record<string, string> = { utm_source: params.utm_source, utm_medium: params.utm_medium, utm_campaign: HOLIDAY.campaign };
  Object.keys(params).forEach((k) => { if (!(k in ordered)) ordered[k] = params[k]; });
  const qs = Object.entries(ordered)
    .filter(([, v]) => v)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&');
  return `${SITE}${path}?${qs}`;
};

export const QR_TARGETS = [
  { filename: 'spi-holiday-2026-qr', name: 'SPI Holiday Program General', url: `${SITE}/holiday` },
  {
    filename: 'spi-python-bootcamp-2026-qr',
    name: 'Python Bootcamp',
    url: trackingLink('/holiday/python', { utm_source: 'poster', utm_medium: 'qr', utm_content: 'python_bootcamp' }),
  },
  {
    filename: 'spi-ai-bootcamp-2026-qr',
    name: 'AI Bootcamp',
    url: trackingLink('/holiday/ai', { utm_source: 'poster', utm_medium: 'qr', utm_content: 'ai_bootcamp' }),
  },
];
