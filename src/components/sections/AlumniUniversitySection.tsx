import { asset } from '../../constants/assets';

// External study links. This directory does not represent SPI affiliations.
const UNIVERSITY_LINKS = [
  { name: 'Universiti Malaya', url: 'https://www.um.edu.my/', asset: asset('assets/alumni/universities/university-of-malaya.webp') },
  { name: 'National Taiwan University', url: 'https://www.ntu.edu.tw/', asset: asset('assets/alumni/universities/national-university-of-taiwan.webp') },
  { name: 'Wuhan University', url: 'https://en.whu.edu.cn/', asset: asset('assets/alumni/universities/wuhan-university.webp') },
  { name: 'The Hong Kong Polytechnic University', url: 'https://www.polyu.edu.hk/', asset: asset('assets/alumni/universities/hong-kong-polytechnic.webp') },
  { name: 'BINUS University', url: 'https://binus.ac.id/', asset: asset('assets/alumni/universities/binus-university.webp') },
  { name: 'Universitas Bunda Mulia', url: 'https://www.ubm.ac.id/', asset: asset('assets/alumni/universities/universitas-bunda-mulia.webp') },
  { name: 'Zhejiang University', url: 'https://www.zju.edu.cn/english/', asset: asset('assets/alumni/universities/zhejiang-university.webp') },
  { name: 'Zhejiang University of Science and Technology', url: 'https://www.zust.edu.cn/', asset: asset('assets/alumni/universities/zust.webp') },
  { name: 'Singapore University of Technology and Design', url: 'https://www.sutd.edu.sg/', asset: asset('assets/alumni/universities/sutd.webp') },
  { name: 'RMIT University', url: 'https://www.rmit.edu.au/', asset: asset('assets/alumni/universities/rmit.webp') },
  { name: 'National Yang Ming Chiao Tung University', url: 'https://www.nycu.edu.tw/', asset: asset('assets/alumni/universities/national-yang-ming-chiao-tung-university.webp') },
  { name: 'Monash University', url: 'https://www.monash.edu/', asset: asset('assets/alumni/universities/monash-university.webp') },
  { name: 'Anhui University', url: 'https://www.ahu.edu.cn/', asset: asset('assets/alumni/universities/anhui-university.webp') },
  { name: 'Sampoerna University', url: 'https://www.sampoernauniversity.ac.id/', asset: asset('assets/alumni/universities/Logo_USBI.webp') }
];

export function AlumniUniversitySection() {
  return (
    <section
      id="universitas"
      aria-labelledby="university-links-title"
      className="scroll-mt-24 border-y border-slate-200 bg-slate-50 py-14 dark:border-slate-800 dark:bg-slate-950 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-black uppercase tracking-[0.16em] text-[#1870FF]">Jejak alumni</p>
          <h2
            id="university-links-title"
            className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-[#041A5A] text-balance dark:text-white sm:text-4xl"
          >
            Alumni SPI Melanjutkan di Berbagai Universitas Terbaik di Dunia
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Dari Asia Tenggara sampai Asia Timur dan Australia. Klik logo untuk membuka situs resmi kampus.
          </p>
        </div>

        <ul className="mt-10 flex flex-wrap justify-center gap-x-4 gap-y-4 rounded-3xl border border-slate-200 bg-white px-4 py-8 shadow-[0_30px_60px_-46px_rgba(4,26,90,0.5)] dark:border-slate-800 dark:bg-slate-900 sm:px-8 sm:py-10">
          {UNIVERSITY_LINKS.map(university => (
            <li key={university.url} className="w-[calc(50%-0.5rem)] sm:w-[calc(25%-0.75rem)] lg:w-[calc(14.285%-0.875rem)]">
              <a
                href={university.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${university.name} (situs resmi, tab baru)`}
                title={university.name}
                className="group flex h-20 items-center justify-center rounded-2xl px-3 transition-colors hover:bg-[#F4F8FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1870FF] sm:h-24"
              >
                <img
                  src={university.asset}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="max-h-12 w-full object-contain transition duration-300 [@media(hover:hover)]:opacity-70 [@media(hover:hover)]:grayscale group-hover:scale-110 group-hover:!opacity-100 group-hover:!grayscale-0 group-focus-visible:!opacity-100 group-focus-visible:!grayscale-0 sm:max-h-14"
                />
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-center text-xs text-slate-500 dark:text-slate-400">
          Logo menunjukkan tujuan studi alumni dan bukan pernyataan kemitraan resmi dengan kampus tersebut.
        </p>
      </div>
    </section>
  );
}
