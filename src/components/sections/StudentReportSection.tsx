import React, { useRef, useState } from 'react';
import { ArrowRight, BookOpen, ChevronLeft, ChevronRight, FileText, ZoomIn } from 'lucide-react';
import { asset } from '../../constants/assets';
import { Dialog } from '../../features/growth/Dialog';

interface Report { id: string; tab: string; level: string; project: string; tone: string; total: number }

/**
 * Four real SPI student reports. Student names and the student's photo are blurred in every page image.
 * Every page of each report is shown: assets/student-reports/full/<id>-NN.webp, with a small <id>-NN-sm.webp for the strip.
 */
const REPORTS: Report[] = [
  {
    id: 'scratch',
    tab: 'Scratch',
    level: 'Foundation 1.0',
    project: 'Proyek akhir: game Virtual Pet dengan Scratch',
    tone: 'from-[#E8F3FF] to-[#D3E6FF]',
    total: 17,
  },
  {
    id: 'arduino',
    tab: 'Box.dot',
    level: 'Foundation 1.1',
    project: 'Proyek akhir: Box.dot, sensor dan rangkaian elektronik',
    tone: 'from-[#F3ECFF] to-[#E4D6FB]',
    total: 5,
  },
  {
    id: 'dustbin-master',
    tab: 'Dustbin · Master',
    level: 'Foundation 1.1',
    project: 'Proyek akhir: Mini Smart Dustbin · hasil penilaian Master',
    tone: 'from-[#F3ECFF] to-[#E4D6FB]',
    total: 5,
  },
  {
    id: 'dustbin-developing',
    tab: 'Dustbin · Developing',
    level: 'Foundation 1.1',
    project: 'Proyek akhir: Mini Smart Dustbin · hasil penilaian Developing',
    tone: 'from-[#F3ECFF] to-[#E4D6FB]',
    total: 5,
  },
];

const WHAT = [
  { t: 'Level proyek', d: 'Dari Beginner sampai Master, dinilai dari proyek akhir anak.' },
  { t: '7 aspek penilaian', d: 'Berpikir komputasional, logika, desain, sampai ide inovatif.' },
  { t: 'Langkah berikutnya', d: 'Materi lanjutan yang siap diikuti anak.' },
];

const pageFile = (id: string, n: number) => `assets/student-reports/full/${id}-${String(n).padStart(2, '0')}`;
const fullPage = (id: string, n: number) => asset(`${pageFile(id, n)}.webp`);
const thumbPage = (id: string, n: number) => asset(`${pageFile(id, n)}-sm.webp`);

/** Home page: what parents receive at the end of each level, shown with sample report pages. */
export const StudentReportSection: React.FC<{ onOpenTrial: () => void }> = ({ onOpenTrial }) => {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState<number | null>(null);
  const report = REPORTS[active];
  const pages = Array.from({ length: report.total }, (_, i) => i + 1);
  const stripRef = useRef<HTMLUListElement>(null);
  const scrollStrip = (dir: number) => stripRef.current?.scrollBy({ left: dir * stripRef.current.clientWidth * 0.8, behavior: 'smooth' });
  const pick = (i: number) => { setActive(i); stripRef.current?.scrollTo({ left: 0 }); };

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-16" aria-labelledby="student-report-title" data-track-section="Contoh student report">
      <div className="mx-auto max-w-2xl sm:text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-[#1870FF] sm:font-black sm:tracking-[0.16em]">Laporan perkembangan</p>
        <h2 id="student-report-title" className="mt-1.5 text-3xl font-black leading-tight sm:mt-2 sm:font-extrabold tracking-tight text-[#041A5A] dark:text-white text-balance sm:text-4xl">
          Contoh Student Report SPI
        </h2>
        <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600 dark:text-slate-300 sm:mt-3 sm:text-lg">
          Di akhir setiap level, orang tua menerima laporan tertulis: proyek apa yang dibuat anak, seberapa kuat kemampuannya, dan materi apa yang siap ia pelajari berikutnya.
        </p>
      </div>

      <div role="tablist" aria-label="Pilih contoh laporan" className="mt-4 flex w-fit max-w-full gap-1 sm:mx-auto sm:mt-7 overflow-x-auto rounded-full bg-[#EEF3FF] p-1 dark:bg-white/10 [scrollbar-width:none]">
        {REPORTS.map((r, i) => (
          <button
            key={r.id}
            type="button"
            role="tab"
            aria-selected={active === i}
            aria-controls="student-report-panel"
            onClick={() => pick(i)}
            className={`shrink-0 rounded-full px-3.5 py-2 text-[13px] font-bold sm:px-4 sm:py-2.5 sm:text-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1870FF] ${
              active === i ? 'bg-white text-[#041A5A] shadow dark:bg-[#1870FF] dark:text-white' : 'text-slate-600 hover:text-[#041A5A] dark:text-slate-300'
            }`}
          >
            {r.tab}
          </button>
        ))}
      </div>

      <div id="student-report-panel" role="tabpanel" className={`mt-3 overflow-hidden rounded-2xl bg-gradient-to-br ${report.tone} p-4 sm:mt-6 sm:rounded-[28px] sm:p-10 dark:from-[#0F1E3A] dark:to-[#0B1424]`}>
        {/* every page of the report, in order: a swipe row on phones, a scroll row with arrows on larger screens */}
        <div className="relative">
          <ul ref={stripRef} aria-label={`Semua ${report.total} halaman laporan`} className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 sm:gap-4 sm:pb-3 sm:mx-0 sm:px-0 [scrollbar-width:thin]">
            {pages.map((n) => (
              <li key={`${report.id}-${n}`} className="w-[42%] shrink-0 snap-start sm:w-[30%] lg:w-[23%]">
                <button
                  type="button"
                  onClick={() => setZoom(n - 1)}
                  className="group relative block w-full cursor-zoom-in overflow-hidden rounded-xl bg-white shadow-[0_20px_40px_-22px_rgba(4,26,90,0.55)] ring-1 ring-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1870FF]"
                  aria-label={`Buka halaman ${n} dari ${report.total}`}
                >
                  <img
                    src={thumbPage(report.id, n)}
                    srcSet={`${thumbPage(report.id, n)} 360w, ${fullPage(report.id, n)} 900w`}
                    sizes="(min-width: 1024px) 260px, (min-width: 640px) 30vw, 42vw"
                    alt={`Student report SPI ${report.level}, halaman ${n} dari ${report.total}`}
                    width={360}
                    height={509}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[595/842] w-full object-cover"
                  />
                  <span className="absolute bottom-2 right-2 grid size-9 place-items-center rounded-full bg-[#041A5A]/80 text-white opacity-90 transition-opacity group-hover:opacity-100"><ZoomIn className="size-4" aria-hidden="true" /></span>
                </button>
                <p className="mt-2 hidden text-center text-sm font-bold tabular-nums text-[#041A5A] sm:block dark:text-slate-200">Halaman {n}</p>
              </li>
            ))}
          </ul>
          <div className="mt-2 hidden items-center justify-center gap-3 sm:flex">
            <button type="button" onClick={() => scrollStrip(-1)} aria-label="Halaman sebelumnya" className="grid size-10 cursor-pointer place-items-center rounded-full bg-white text-[#041A5A] shadow ring-1 ring-black/5 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1870FF]"><ChevronLeft className="size-5" aria-hidden="true" /></button>
            <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">{report.total} halaman, geser untuk melihat semuanya</span>
            <button type="button" onClick={() => scrollStrip(1)} aria-label="Halaman berikutnya" className="grid size-10 cursor-pointer place-items-center rounded-full bg-white text-[#041A5A] shadow ring-1 ring-black/5 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1870FF]"><ChevronRight className="size-5" aria-hidden="true" /></button>
          </div>
        </div>
        <p className="mt-3 text-center text-[13px] font-bold text-[#041A5A] sm:mt-4 sm:text-sm dark:text-white">{report.project}</p>
        <div className="mt-2.5 flex justify-center sm:mt-4">
          <button
            type="button"
            data-track={`Student report: buka lengkap ${report.id}`}
            onClick={() => setZoom(0)}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#1870FF] px-5 text-[13px] font-bold text-white transition-colors sm:min-h-12 sm:bg-[#041A5A] sm:px-6 sm:text-[15px] sm:font-extrabold sm:shadow-[0_14px_28px_-16px_rgba(4,26,90,0.8)] sm:hover:bg-[#0B2A7A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1870FF] focus-visible:ring-offset-2"
          >
            <BookOpen className="size-5" aria-hidden="true" /> Baca dari halaman 1 ({report.total} halaman)
          </button>
        </div>
        <p className="mt-2 text-center text-[11.5px] text-slate-600 sm:mt-1 sm:text-xs sm:text-slate-500 dark:text-slate-400">Laporan asli siswa SPI. Nama dan foto siswa disamarkan.</p>
      </div>

      <div className="mt-3 grid gap-6 sm:mt-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
        <ul className="grid max-sm:divide-y max-sm:divide-slate-100 max-sm:rounded-2xl max-sm:ring-1 max-sm:ring-slate-100 sm:grid-cols-3 sm:gap-3">
          {WHAT.map((w) => (
            <li key={w.t} className="flex gap-3 px-4 py-3 sm:rounded-2xl sm:border sm:border-[#E3EAF8] sm:bg-white sm:p-4 sm:dark:border-white/10 sm:dark:bg-[#0B1424]">
              <FileText className="mt-0.5 size-5 shrink-0 text-[#1870FF]" aria-hidden="true" />
              <div>
                <p className="text-[13.5px] font-bold text-[#041A5A] sm:text-base sm:font-extrabold dark:text-white">{w.t}</p>
                <p className="mt-0.5 text-[12.5px] leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">{w.d}</p>
              </div>
            </li>
          ))}
        </ul>
        <button
          type="button"
          data-track="Student report: coba kelas gratis"
          onClick={onOpenTrial}
          className="hidden min-h-12 items-center justify-center gap-2 rounded-xl bg-[#1870FF] px-7 text-base sm:inline-flex font-extrabold text-white shadow-[0_14px_28px_-14px_rgba(24,112,255,0.8)] transition-colors hover:bg-[#1059D4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1870FF] focus-visible:ring-offset-2"
        >
          Coba Kelas Gratis <ArrowRight className="size-5" aria-hidden="true" />
        </button>
      </div>

      {zoom !== null && (
        <Dialog titleId="report-zoom-title" onClose={() => setZoom(null)} maxWidth="max-w-3xl">
          <div
            className="p-4 sm:p-6"
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight' && zoom < report.total - 1) setZoom(zoom + 1);
              if (e.key === 'ArrowLeft' && zoom > 0) setZoom(zoom - 1);
            }}
          >
            <h3 id="report-zoom-title" className="pr-12 text-lg font-bold text-[#041A5A] dark:text-white">
              Student Report SPI · {report.level}
            </h3>
            <p className="text-sm text-slate-500" aria-live="polite">Halaman {zoom + 1} dari {report.total} · nama dan foto siswa disamarkan</p>
            <div className="mt-3 max-h-[68dvh] overflow-y-auto rounded-xl bg-slate-100 p-2 dark:bg-slate-900" tabIndex={0} aria-label="Halaman laporan">
              <img
                key={zoom}
                src={fullPage(report.id, zoom + 1)}
                alt={`Student report SPI ${report.level}, halaman ${zoom + 1} dari ${report.total}`}
                width={900}
                height={1273}
                className="mx-auto w-full max-w-2xl rounded-lg bg-white"
              />
              {zoom < report.total - 1 && <link rel="prefetch" href={fullPage(report.id, zoom + 2)} />}
            </div>
            <div className="mt-3 flex items-center justify-between gap-2">
              <button type="button" disabled={zoom === 0} onClick={() => setZoom(zoom - 1)} className="inline-flex min-h-11 items-center gap-1 rounded-xl px-3 font-bold text-[#1870FF] disabled:opacity-30">
                <ChevronLeft className="size-5" aria-hidden="true" /> Sebelumnya
              </button>
              <span className="text-sm font-bold tabular-nums text-slate-500">{zoom + 1}/{report.total}</span>
              <button type="button" disabled={zoom === report.total - 1} onClick={() => setZoom(zoom + 1)} className="inline-flex min-h-11 items-center gap-1 rounded-xl px-3 font-bold text-[#1870FF] disabled:opacity-30">
                Berikutnya <ChevronRight className="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Dialog>
      )}
    </section>
  );
};
