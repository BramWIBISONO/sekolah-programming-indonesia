/**
 * Plain HTML written into every built page before the app starts.
 *
 * AI assistants (ChatGPT, Claude, Copilot, Perplexity) and many crawlers read a page's HTML without running JavaScript.
 * Without this, they would see an empty page. React replaces it as soon as the app loads, so visitors see the full site.
 * Everything here repeats what the site itself says: no claim appears here that is not on the site.
 * Used only at build time (vite.config.ts), so it must not import anything that needs a browser.
 */
import { SITE_URL } from './seo';
import { SPI_LOCATIONS, locationName } from '../data/locations';
import { FAQ_DATA } from '../data/faqData';

const esc = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const SPI_FACTS = {
  name: 'Sekolah Programming Indonesia (SPI)',
  summary:
    'Sekolah Programming Indonesia (SPI) adalah sekolah programming dan ekosistem pendidikan teknologi untuk anak dan remaja di Indonesia. SPI melatih computational thinking, coding, robotika, dan kecerdasan buatan (AI) lewat proyek nyata dengan metode Think → Build → Innovate. Kelas tersedia offline di cabang SPI dan online, dan orang tua bisa mencoba kelas percobaan gratis.',
  summaryEn:
    'Sekolah Programming Indonesia (SPI) is a coding school and technology education ecosystem for children and teenagers in Indonesia. It teaches computational thinking, programming, robotics and AI through real projects, using the Think → Build → Innovate method, in branches and online, with a free trial class.',
  whatsapp: '+62 812-4690-6335',
  whatsappUrl: 'https://wa.me/6281246906335',
  email: 'informasi@sekolahprogrammingindonesia.com',
};

export const PRODUCTS = [
  { name: 'SPI Core', path: '/program/spi-core', text: 'Fondasi computational thinking dan programming untuk pemula, termasuk yang belum pernah coding. Hasil: game, aplikasi, dan proyek robotika (Scratch, mBlock, Arduino, MIT App Inventor, Python).' },
  { name: 'SPI Lab', path: '/program/spi-lab', text: 'Keterampilan digital, AI for work, produktivitas (Excel, Docs, Slides), dan desain digital untuk siswa, orang tua, guru, dan profesional.' },
  { name: 'SPI Engineering', path: '/program/spi-engineering', text: 'Jalur lanjutan: software engineering, AI engineering, data science, dan machine learning lewat proyek berbasis kebutuhan nyata.' },
  { name: 'SPI InSchool', path: '/program/spi-inschool', text: 'Program teknologi untuk sekolah dan institusi pendidikan, lengkap dengan pelatihan guru dan asesmen.' },
];

const CURRICULUM = [
  'Preschool (Early Discovery)', 'Block-Based Programming (Scratch, mBlock)', 'Robotics (Arduino Uno, mBlock)', 'Mobile App Development (MIT App Inventor)',
  'AI with MIT App Inventor', 'Python', 'Web Development', 'Internet of Things', 'Data Science',
];

const NAV: Array<[string, string]> = [
  ['/', 'Beranda'], ['/classes', 'Kelas & Coba Kelas Gratis'], ['/program/spi-core', 'SPI Core'], ['/program/spi-lab', 'SPI Lab'],
  ['/program/spi-engineering', 'SPI Engineering'], ['/program/spi-inschool', 'SPI InSchool'], ['/projects', 'Karya Siswa'],
  ['/acara', 'Acara'], ['/holiday', 'Holiday Program'], ['/ebook', 'Ebook gratis untuk orang tua'], ['/free-resources', 'Free Resources'],
  ['/about', 'Tentang SPI'], ['/partnership', 'Kemitraan'], ['/blog', 'Blog'],
];

const list = (items: string[]) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
const link = (path: string, label: string) => `<a href="${SITE_URL}${path === '/' ? '/' : path}">${esc(label)}</a>`;

const aboutBlock = () => `
<section aria-label="Tentang Sekolah Programming Indonesia">
<h2>Tentang Sekolah Programming Indonesia (SPI)</h2>
<p>${esc(SPI_FACTS.summary)}</p>
<p lang="en">${esc(SPI_FACTS.summaryEn)}</p>
<h3>Program SPI</h3>
${list(PRODUCTS.map((p) => `${link(p.path, p.name)}: ${esc(p.text)}`))}
<h3>Lokasi belajar</h3>
${list(SPI_LOCATIONS.map((l) => `${esc(locationName(l))}: ${esc(l.address)}`))}
<p>Kelas online juga tersedia. Kontak: WhatsApp <a href="${SPI_FACTS.whatsappUrl}">${SPI_FACTS.whatsapp}</a>, email <a href="mailto:${SPI_FACTS.email}">${SPI_FACTS.email}</a>.</p>
</section>`;

const homeBlock = () => `
<section aria-label="Kurikulum">
<h2>Kurikulum SPI Core</h2>
${list(CURRICULUM.map(esc))}
<p>Metode belajar: Think (memahami masalah), Build (mewujudkan ide menjadi program, prototipe, atau aplikasi), Innovate (mengevaluasi dan memperbaiki karya). Di akhir setiap level, orang tua menerima laporan perkembangan tertulis (student report).</p>
</section>
<section aria-label="Pertanyaan yang sering diajukan">
<h2>Pertanyaan yang sering diajukan</h2>
${FAQ_DATA.map((f) => `<h3>${esc(f.question)}</h3><p>${esc(f.answer)}</p>`).join('')}
</section>`;

/** The HTML that goes inside <div id="root"> for one page. */
export const staticBody = (route: string, title: string, description: string) => `
<div class="spi-static">
<nav aria-label="Menu">${NAV.map(([path, label]) => link(path, label)).join(' · ')}</nav>
<main>
<h1>${esc(title)}</h1>
<p>${esc(description)}</p>
${route === '/' ? homeBlock() : ''}
${aboutBlock()}
<p>${link('/classes', 'Coba kelas gratis di SPI')}</p>
</main>
</div>`;

/** FAQPage structured data for the home page, from the same questions the page shows. */
export const faqJsonLd = () => JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_DATA.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
});

/** The programs as courses offered by SPI, plus each branch as a place to learn. */
export const programsJsonLd = () => JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [
    ...PRODUCTS.map((p) => ({
      '@type': 'Course',
      name: p.name,
      description: p.text,
      url: SITE_URL + p.path,
      inLanguage: 'id',
      provider: { '@id': `${SITE_URL}/#organization` },
    })),
    ...SPI_LOCATIONS.map((l) => ({
      '@type': 'EducationalOrganization',
      name: locationName(l),
      address: { '@type': 'PostalAddress', streetAddress: l.address, addressLocality: l.city, addressCountry: 'ID' },
      parentOrganization: { '@id': `${SITE_URL}/#organization` },
      url: SITE_URL + '/',
    })),
  ],
});

/** Kept out of sight is not the goal: it is shown plainly until the app replaces it. */
export const STATIC_STYLE = '<style>.spi-static{max-width:760px;margin:0 auto;padding:96px 20px 48px;font:16px/1.65 system-ui,-apple-system,Segoe UI,sans-serif;color:#0B1220}.spi-static nav{font-size:13px;margin-bottom:24px}.spi-static a{color:#1870FF}.spi-static h1{font-size:32px;line-height:1.2;color:#041A5A}.spi-static h2{font-size:22px;color:#041A5A;margin-top:32px}</style>';
