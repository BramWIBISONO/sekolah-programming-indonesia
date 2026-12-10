/**
 * One page per SPI branch: "kursus coding anak di {kota}".
 * Parents search by city, so each real branch gets a page with its address, what is taught there, how to start, and
 * answers to the questions parents ask. Everything here repeats what the site already says (programs, curriculum,
 * free trial, online classes, student report); the only city-specific facts are the branch address and its district.
 * Pure data with type-only imports, so the build (vite.config.ts) can use it to write the static HTML too.
 */
import { SPI_LOCATIONS, type SpiLocation } from './locations';
import { CURRICULUM } from './curriculum';

export interface CityFaq { q: string; a: string }
export interface CityPage {
  slug: string;
  path: string;
  location: SpiLocation;
  /** District and region taken from the branch address. */
  area: string;
  region: string;
  postalCode: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  /** Instagram reel from this branch, shown in the hero. */
  videoUrl?: string;
  /** Short line about where the branch is, shown next to the map. */
  placeNote: string;
  faq: CityFaq[];
}

const AREA: Record<string, { area: string; region: string; postalCode: string; placeNote: string; videoUrl?: string }> = {
  'spi-jakarta': { area: 'Kalideres', region: 'DKI Jakarta', postalCode: '11830', placeNote: 'Ruko di Jl. Taman Surya 5, Pegadungan, Kalideres, Jakarta Barat.', videoUrl: 'https://www.instagram.com/reel/DgcG4uQzKBj/' },
  'spi-surabaya': { area: 'Dukuhpakis (Lagoon Avenue Mall Sungkono)', region: 'Jawa Timur', postalCode: '60225', placeNote: 'Di Lagoon Avenue Mall Sungkono, Jl. KH Abdul Wahab Siamin, Dukuhpakis, Surabaya.' },
  'spi-malang': { area: 'Klojen', region: 'Jawa Timur', postalCode: '65115', placeNote: 'Jl. Galunggung No.78b, Gading Kasri, Klojen, Kota Malang.' },
  'spi-solo': { area: 'Pasar Kliwon', region: 'Jawa Tengah', postalCode: '57116', placeNote: 'Jl. Veteran No.2, Pasar Kliwon, Kota Surakarta.' },
  'spi-jogja': { area: 'Gamping, Sleman', region: 'DI Yogyakarta', postalCode: '55293', placeNote: 'Jl. Tata Bumi No.1A, Banyuraden, Gamping, Sleman.' },
};

const slugOf = (city: string) => 'kursus-coding-anak-' + city.toLowerCase().replace(/\s+/g, '-');

export const CITY_PAGES: CityPage[] = SPI_LOCATIONS.map((location) => {
  const { area, region, postalCode, placeNote, videoUrl } = AREA[location.id];
  const city = location.city;
  const slug = slugOf(city);
  return {
    slug,
    path: '/' + slug,
    location,
    area,
    region,
    postalCode,
    title: `Kursus Coding, Robotik & AI Anak di ${city} | Sekolah Programming Indonesia`,
    description: `Kelas coding, robotik, dan AI untuk anak dan remaja di SPI ${city} (${area}). Kurikulum bertahap dari Scratch sampai Python, tatap muka atau online. Coba kelas gratis.`,
    h1: `Kursus Coding & Robotik Anak di ${city}`,
    intro: `SPI ${city} mengajar computational thinking, coding, robotik, dan AI untuk anak dan remaja di ${area}, ${region}. Anak belajar lewat proyek nyata dengan metode Think → Build → Innovate, mulai dari level yang pas, termasuk yang belum pernah coding.`,
    videoUrl,
    placeNote,
    faq: [
      { q: `Di mana alamat SPI ${city}?`, a: `SPI ${city} berada di ${location.address}. Sebelum datang, hubungi WhatsApp SPI di +62 812-4690-6335 untuk mengatur jadwal kunjungan atau kelas percobaan.` },
      { q: `Program apa saja yang bisa diikuti di SPI ${city}?`, a: `SPI punya empat program: SPI Core (coding, robotik, dan AI untuk anak dan remaja), SPI Lab (AI for work, produktivitas, dan desain digital), SPI Engineering (jalur lanjutan software, AI, dan data), serta SPI InSchool untuk sekolah. Jadwal tiap program di cabang ${city} bisa ditanyakan lewat WhatsApp.` },
      { q: 'Apakah anak harus sudah bisa coding?', a: 'Tidak. SPI Core dimulai dari dasar computational thinking dan coding berbasis blok, jadi anak yang belum pernah coding bisa langsung ikut. Anak yang sudah berpengalaman memulai dari level yang lebih tinggi setelah kelas percobaan.' },
      { q: `Apakah ada kelas percobaan gratis di SPI ${city}?`, a: `Ada. Isi formulir Coba Kelas Gratis di situs ini dan pilih cabang ${city}. Tim SPI menghubungi Anda untuk mengatur jadwalnya, tatap muka di cabang atau online.` },
      { q: `Berapa biaya kursus di SPI ${city}?`, a: `Biaya bergantung pada program dan jadwal yang dipilih. Untuk rincian terbaru di cabang ${city}, tanyakan lewat WhatsApp SPI di +62 812-4690-6335. Kelas percobaannya gratis.` },
      { q: `Rumah jauh dari ${city}, bisa belajar online?`, a: 'Bisa. Selain kelas tatap muka di cabang, SPI membuka kelas online dengan kurikulum yang sama, jadi anak tetap bisa naik level dan menerima laporan perkembangan.' },
      { q: 'Bagaimana orang tua tahu perkembangan anak?', a: 'Di akhir setiap level, orang tua menerima laporan perkembangan tertulis (student report) tentang kemampuan dan proyek yang dikerjakan anak.' },
    ],
  };
});

export const cityPageByPath = (path: string) => CITY_PAGES.find((p) => p.path === path);

/** Descriptions for SPI Core classes that have none in the curriculum data. */
const EXTRA_DESC: Record<string, string> = {
  'AI with MIT App Inventor': 'Membuat aplikasi HP yang memakai kecerdasan buatan (AI).',
  Python: 'Bahasa pemrograman teks pertama: logika, data, dan otomatisasi.',
};

export interface ProgramItem { name: string; desc: string; soon?: boolean }
export interface CityProgram {
  key: 'core' | 'lab' | 'engineering' | 'inschool';
  name: string;
  path: string;
  audience: string;
  text: string;
  /** Core is shown as stages (Early Discovery, Foundation, Development); the rest as one group. */
  groups: Array<{ label: string; tone: 'amber' | 'blue' | 'violet' | 'slate'; items: ProgramItem[] }>;
}

const coreStage = (stage: string, label: string, tone: 'amber' | 'blue' | 'violet') => ({
  label,
  tone,
  items: CURRICULUM.core.items.filter((i) => i.stage === stage).map((i) => ({
    name: i.name + (i.code ? ` · ${i.code}` : ''),
    desc: i.desc?.id ?? EXTRA_DESC[i.name] ?? '',
  })),
});

/** The four SPI programs, as tabs on each branch page. */
export const CITY_PROGRAMS: CityProgram[] = [
  {
    key: 'core', name: 'SPI Core', path: CURRICULUM.core.link, audience: 'Anak & remaja · mulai dari nol',
    text: 'Fondasi computational thinking dan programming. Hasilnya game, aplikasi, dan proyek robotik.',
    groups: [coreStage('Early Discovery', 'Early Discovery', 'amber'), coreStage('Foundation', 'Foundation', 'blue'), coreStage('Development', 'Development', 'violet')],
  },
  {
    key: 'lab', name: 'SPI Lab', path: CURRICULUM.lab.link, audience: 'Siswa, orang tua, guru, profesional',
    text: 'Keterampilan digital yang langsung terpakai: AI untuk bekerja, produktivitas, dan desain.',
    groups: [{ label: 'Kelas', tone: 'slate', items: CURRICULUM.lab.items.map((i) => ({ name: i.name, desc: i.stage ?? '' })) }],
  },
  {
    key: 'engineering', name: 'SPI Engineering', path: CURRICULUM.engineering.link, audience: 'Jalur lanjutan & persiapan karier',
    text: 'Software, AI, data, dan machine learning lewat proyek berbasis kebutuhan nyata.',
    groups: [{ label: 'Series', tone: 'slate', items: CURRICULUM.engineering.items.map((i) => ({ name: i.name, desc: '', soon: i.soon })) }],
  },
  {
    key: 'inschool', name: 'SPI InSchool', path: CURRICULUM.inschool.link, audience: 'Untuk sekolah & institusi',
    text: 'Program teknologi untuk sekolah, lengkap dengan pelatihan guru dan asesmen.',
    groups: [{ label: 'Layanan', tone: 'slate', items: CURRICULUM.inschool.items.map((i) => ({ name: i.name, desc: '' })) }],
  },
];

/** SPI Core classes with their one-line Indonesian description, for the "what is taught" list. */
export const CORE_CLASSES = CURRICULUM.core.items.map((item) => ({
  name: item.code ? `${item.name} (${item.stage} ${item.code})` : `${item.name} (${item.stage ?? ''})`,
  desc: item.desc?.id ?? EXTRA_DESC[item.name] ?? '',
}));

export const HOW_TO_START = [
  'Isi formulir Coba Kelas Gratis.',
  'Tim SPI menghubungi untuk mengatur jadwal kelas percobaan, tatap muka atau online.',
  'Di kelas percobaan, mentor melihat minat dan kemampuan anak.',
  'Anak mulai dari level yang sesuai, dan orang tua menerima laporan perkembangan di akhir setiap level.',
];
