/**
 * Text for the SPI Freelance Marketing Partner page.
 * The terms are an initial draft (version below) and must be reviewed and approved by SPI management before the
 * page is published. No commission amount or percentage appears anywhere: those are management and finance decisions.
 */
export const TERMS_VERSION = 'Draft 1.0';

export const BENEFITS = [
  'Flexible working arrangements.',
  'Opportunity to develop marketing and communication skills.',
  'Access to official SPI promotional materials after approval.',
  'Opportunity to earn performance-based commissions.',
  'Become part of an educational technology ecosystem.',
];

export const STEPS = [
  { title: 'Submit Your Application', description: 'Complete the registration form on the SPI website.' },
  { title: 'Confirm Through WhatsApp', description: 'Contact the official SPI team to confirm your application.' },
  { title: 'Application Verification', description: 'The SPI team reviews your information and may arrange further communication.' },
  { title: 'Approval', description: 'The management team determines whether your application is accepted.' },
  { title: 'Account Creation', description: 'Approved partners receive their partner account and relevant onboarding information.' },
  { title: 'Start Promoting SPI', description: 'Access approved promotional materials and begin introducing SPI programs.' },
];

export const RESPONSIBILITIES = [
  'Introduce SPI educational programs to potential customers.',
  'Share approved SPI information and marketing materials.',
  'Help connect interested parents, students, schools, or organizations with SPI.',
  'Provide accurate information about SPI programs.',
  'Maintain professional communication.',
  'Respect customer privacy and preferences.',
];

export const REQUIREMENTS = [
  'Indonesian citizen or otherwise legally eligible to participate in the program.',
  'At least 18 years old.',
  'Accurate and verifiable personal information.',
  'An active WhatsApp number and email address.',
  'Good communication and relationship-building skills.',
  'Interest in education, technology, or marketing.',
  'Marketing or sales experience is an advantage but is not mandatory.',
];

export const COMMISSION_POINTS = [
  'Partners may receive commissions from eligible successful enrollments attributed to their verified marketing activity.',
  'Commission amounts and calculation methods are communicated separately by SPI before activation.',
  'Eligibility, payment schedules, refund adjustments, and verification requirements follow the approved commission policy.',
  'SPI may verify referrals and enrollment records before processing payments.',
  'No fixed salary or guaranteed income is provided under this independent partnership program.',
];

export interface TermsSection { title: string; clauses: string[] }

export const TERMS: TermsSection[] = [
  {
    title: '1. General Provisions',
    clauses: [
      'SPI Freelance Marketing Partner is an independent marketing partnership program organized by Sekolah Programming Indonesia.',
      'The program allows approved individuals to introduce and promote SPI educational products and services.',
      'Submitting an application does not automatically establish an official partnership.',
    ],
  },
  {
    title: '2. Eligibility Requirements',
    clauses: [
      'Applicants must be Indonesian citizens or otherwise legally eligible to participate in the program.',
      'Applicants should be at least 18 years old.',
      'Applicants must provide accurate and verifiable personal information.',
      'Applicants must have an active WhatsApp number and email address.',
      'Applicants should demonstrate good communication and relationship-building skills.',
      'Marketing or sales experience is an advantage but is not mandatory.',
      'Applicants must be interested in education, technology, or marketing.',
    ],
  },
  {
    title: '3. Partner Responsibilities',
    clauses: [
      'Introduce SPI educational programs to potential customers.',
      'Share approved SPI information and marketing materials.',
      'Help connect interested parents, students, schools, or organizations with SPI.',
      'Provide accurate information about SPI programs.',
      'Maintain professional communication.',
      'Respect customer privacy and preferences.',
    ],
  },
  {
    title: '4. Marketing Conduct',
    clauses: [
      'Partners must use accurate and approved promotional information.',
      'Partners must not make unauthorized promises or guarantees.',
      'Partners must not independently modify official pricing or commission policies.',
      'Partners must not use misleading advertisements.',
      'Partners must not conduct spam, fraud, or deceptive marketing.',
      'Partners must not represent themselves as SPI employees or authorized decision-makers.',
    ],
  },
  {
    title: '5. Commission Policy',
    clauses: [
      'Partners may receive commissions from eligible successful enrollments attributed to their verified marketing activity.',
      'Commission amounts and calculation methods will be communicated separately by SPI before activation.',
      'Commission eligibility, payment schedules, refund adjustments, and verification requirements will follow the approved commission policy.',
      'SPI may verify referrals and enrollment records before processing payments.',
      'No fixed salary or guaranteed income is provided under this independent partnership program.',
      'Partners must not promise commission amounts that have not been officially confirmed.',
    ],
  },
  {
    title: '6. Application and Account Activation',
    clauses: [
      'Applicants must complete the official website registration form.',
      'Applicants must confirm their application through the official SPI WhatsApp contact.',
      'SPI may request additional information or conduct an interview.',
      'The management team retains the right to approve or reject applications.',
      'Partner accounts are created manually after approval.',
      'Login credentials and onboarding information are provided through an appropriate communication channel.',
      'Applicants must not assume that they are approved before receiving official confirmation.',
    ],
  },
  {
    title: '7. Independent Partnership Status',
    clauses: [
      'Freelance Marketing Partners are independent partners, not permanent SPI employees.',
      'Partners are not subject to fixed working hours unless separately agreed.',
      'Partners do not receive a fixed monthly salary under this program.',
      'Income is based on eligible commissions under the approved policy.',
      'Partners do not have authority to enter contracts or make operational commitments on behalf of SPI.',
    ],
  },
  {
    title: '8. Confidentiality and Personal Data',
    clauses: [
      'Partners must protect confidential SPI business information.',
      'Partners must not misuse customer or prospect information.',
      'Partners must only process personal information for legitimate and authorized partnership activities.',
      'Partners must follow applicable personal data protection requirements.',
      'SPI will process applicant information for recruitment, verification, communication, and partnership administration.',
    ],
  },
  {
    title: '9. Suspension and Termination',
    clauses: [
      'SPI may suspend or terminate a partnership in cases of fraud, misconduct, policy violations, misuse of brand identity, or misuse of personal data.',
      'Partners may request to discontinue their participation.',
      'Eligible commissions earned before termination remain subject to verification and the approved payment policy.',
    ],
  },
  {
    title: '10. Amendments',
    clauses: [
      'SPI may update program policies and operational procedures.',
      'Material changes will be communicated through an appropriate channel.',
      'The latest approved version of the program terms will apply to active partnerships.',
    ],
  },
];

export const FAQ = [
  {
    q: 'Apakah saya harus berpengalaman di marketing atau sales?',
    a: 'Tidak wajib. Pengalaman marketing atau sales adalah nilai tambah, tetapi yang terpenting Anda tertarik pada pendidikan, teknologi, atau marketing dan nyaman membangun relasi.',
  },
  {
    q: 'Apakah ini pekerjaan tetap di SPI?',
    a: 'Bukan. Marketing Partner adalah mitra independen, bukan karyawan tetap, dan tidak menerima gaji bulanan tetap. Penghasilan berasal dari komisi yang memenuhi syarat sesuai kebijakan yang berlaku.',
  },
  {
    q: 'Berapa besar komisinya?',
    a: 'Besaran dan cara perhitungan komisi dikomunikasikan terpisah oleh SPI sebelum aktivasi. Tidak ada penghasilan yang dijamin, dan mitra tidak boleh menjanjikan nominal komisi yang belum dikonfirmasi resmi.',
  },
  {
    q: 'Setelah mengirim formulir, apa langkah berikutnya?',
    a: 'Konfirmasi pendaftaran Anda melalui WhatsApp resmi SPI. Tim SPI lalu memverifikasi data, dan manajemen menentukan apakah pendaftaran diterima.',
  },
  {
    q: 'Kapan saya mendapat akun mitra?',
    a: 'Akun dibuat secara manual setelah pendaftaran disetujui, lalu informasi onboarding dikirim melalui kanal komunikasi yang sesuai. Jangan menganggap diri Anda diterima sebelum ada konfirmasi resmi dari SPI.',
  },
  {
    q: 'Bolehkah saya mendaftar jika usia saya di bawah 18 tahun?',
    a: 'Pendaftar minimal berusia 18 tahun.',
  },
];

export const OCCUPATIONS = ['Pelajar / Mahasiswa', 'Karyawan', 'Freelancer', 'Entrepreneur', 'Ibu Rumah Tangga', 'Lainnya'];
export const EXPERIENCE = ['Belum ada pengalaman', 'Kurang dari 1 tahun', '1-3 tahun', 'Lebih dari 3 tahun'];
export const CHANNELS = ['Personal Network / Relasi', 'Instagram', 'TikTok', 'WhatsApp', 'Komunitas', 'Sekolah', 'Digital Marketing', 'Lainnya'];
