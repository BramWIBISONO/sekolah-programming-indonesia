import { ArrowRight, BookOpen } from 'lucide-react';
import { SPI_ARTICLES } from '../../data/spiArticles';
import { SpiIcon } from '../illustrations/SpiIcon';

export function BulletinPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <div className="bg-white pb-20 text-[#041A5A]">
      <section className="bg-[#F4F8FF] py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 md:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-[#1870FF]">Sekolah Programming Indonesia</p>
            <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">Buletin SPI Indonesia</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">Bacaan tentang cara berpikir, pendidikan teknologi, dan ide untuk mendampingi anak belajar.</p>
            <a href="#bacaan-buletin" className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#1870FF] px-5 font-bold text-white hover:bg-[#1059D4]">Jelajahi bacaan <ArrowRight size={18} /></a>
          </div>
          <div className="rounded-3xl bg-[#041A5A] p-8 text-white sm:p-10">
            <BookOpen className="size-10 text-[#FFC928]" aria-hidden="true" />
            <p className="mt-6 text-sm font-bold uppercase tracking-widest text-blue-200">Pilihan bacaan SPI</p>
            <p className="mt-3 text-2xl font-extrabold leading-snug">Ide untuk belajar, berkarya, dan memahami teknologi.</p>
            <p className="mt-4 text-sm leading-relaxed text-blue-100">Artikel pilihan dari koleksi wawasan SPI.</p>
          </div>
        </div>
      </section>
      <section id="bacaan-buletin" className="mx-auto max-w-6xl scroll-mt-24 px-4 pt-16 sm:px-6 sm:pt-20">
        <h2 className="text-3xl font-black">Bacaan pilihan</h2>
        <p className="mt-2 text-slate-600">Pilih topik yang ingin Anda jelajahi.</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SPI_ARTICLES.map(article => (
            <article key={article.slug} className="flex flex-col rounded-3xl border border-[#E3EAF8] bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-4"><span className="rounded-full bg-[#F4F8FF] px-3 py-1 text-xs font-bold text-[#1870FF]">{article.category}</span><SpiIcon name={article.icon || 'think'} size={42} /></div>
              <h3 className="mt-5 text-xl font-extrabold leading-snug">{article.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{article.excerpt}</p>
              <button type="button" onClick={() => onNavigate(`/artikel/${article.slug}`)} className="mt-6 inline-flex min-h-11 w-fit items-center gap-2 font-bold text-[#1870FF] hover:underline">Baca artikel <ArrowRight size={16} /></button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
