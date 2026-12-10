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
  faq: CityFaq[];
}

const AREA: Record<string, { area: string; region: string; postalCode: string }> = {
  'spi-jakarta': { area: 'Kalideres', region: 'DKI Jakarta', postalCode: '11830' },
  'spi-surabaya': { area: 'Dukuhpakis (Lagoon Avenue Mall Sungkono)', region: 'Jawa Timur', postalCode: '60225' },
  'spi-malang': { area: 'Klojen', region: 'Jawa Timur', postalCode: '65115' },
  'spi-solo': { area: 'Pasar Kliwon', region: 'Jawa Tengah', postalCode: '57116' },
  'spi-jogja': { area: 'Gamping, Sleman', region: 'DI Yogyakarta', postalCode: '55293' },
};

const slugOf = (city: string) => 'kursus-coding-anak-' + city.toLowerCase().replace(/\s+/g, '-');

export const CITY_PAGES: CityPage[] = SPI_LOCATIONS.map((location) => {
  const { area, region, postalCode } = AREA[location.id];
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
    intro: `Sekolah Programming Indonesia (SPI) ${city} mengajar computational thinking, coding, robotik, dan kecerdasan buatan (AI) untuk anak dan remaja, di cabang ${area}, ${region}. Anak belajar lewat proyek nyata dengan metode Think → Build → Innovate, mulai dari level yang sesuai kemampuannya, termasuk yang belum pernah coding sama sekali.`,
    faq: [
      { q: `Di mana alamat SPI ${city}?`, a: `SPI ${city} berada di ${location.address}. Hubungi WhatsApp SPI di +62 812-4690-6335 untuk jadwal kunjungan dan kelas.` },
      { q: 'Apakah anak harus sudah bisa coding?', a: 'Tidak. SPI Core dimulai dari dasar computational thinking dan coding berbasis blok, jadi anak yang belum pernah coding bisa langsung ikut. Anak yang sudah berpengalaman memulai dari level yang lebih tinggi.' },
      { q: `Apakah ada kelas percobaan gratis di SPI ${city}?`, a: 'Ya. Orang tua bisa mendaftarkan anak untuk kelas percobaan gratis lewat formulir Coba Kelas Gratis di situs SPI. Tim SPI akan menghubungi untuk mengatur jadwalnya.' },
      { q: `Apakah bisa belajar online kalau rumah jauh dari ${city}?`, a: 'Bisa. Selain kelas tatap muka di cabang, SPI juga membuka kelas online dengan kurikulum yang sama.' },
      { q: 'Program mana yang cocok untuk anak saya?', a: 'Gunakan Penasihat Program SPI di halaman Jelajahi SPI: jawab beberapa pertanyaan singkat tentang usia, minat, dan pengalaman anak, lalu dapatkan rekomendasi kelas untuk memulai beserta alasannya.' },
      { q: 'Bagaimana orang tua tahu perkembangan anak?', a: 'Di akhir setiap level, orang tua menerima laporan perkembangan tertulis (student report) tentang kemampuan dan proyek yang dikerjakan anak.' },
    ],
  };
});

export const cityPageByPath = (path: string) => CITY_PAGES.find((p) => p.path === path);

/** SPI Core classes with their one-line Indonesian description, for the "what is taught" list. */
export const CORE_CLASSES = CURRICULUM.core.items.map((item) => ({
  name: item.code ? `${item.name} (${item.stage} ${item.code})` : `${item.name} (${item.stage ?? ''})`,
  desc: item.desc?.id ?? '',
}));

export const HOW_TO_START = [
  'Isi formulir Coba Kelas Gratis.',
  'Tim SPI menghubungi untuk mengatur jadwal kelas percobaan, tatap muka atau online.',
  'Di kelas percobaan, mentor melihat minat dan kemampuan anak.',
  'Anak mulai dari level yang sesuai, dan orang tua menerima laporan perkembangan di akhir setiap level.',
];
