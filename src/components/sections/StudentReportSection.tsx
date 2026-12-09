import React, { useState } from 'react';
import { ArrowRight, BookOpen, ChevronLeft, ChevronRight, FileText, ZoomIn } from 'lucide-react';
import { asset } from '../../constants/assets';
import { Dialog } from '../../features/growth/Dialog';

interface Page { file: string; label: string }
interface Report { id: string; tab: string; level: string; project: string; tone: string; total: number; pages: Page[] }

/**
 * Four real SPI student reports. Student names and the student's photo are blurred in every page image.
 * `pages` are the three shown on the home page (pages 1 to 3); the full report is assets/student-reports/full/<id>-NN.webp.
 */
const REPORTS: Report[] = [
  {
    id: 'scratch',
    tab: 'Scratch',
    level: 'Foundation 1.0',
    project: 'Proyek akhir: game Virtual Pet dengan Scratch',
    tone: 'from-[#E8F3FF] to-[#D3E6FF]',
    total: 17,
    pages: [
      { file: 'scratch-cover', label: 'Sampul laporan' },
      { file: 'scratch-assessment', label: 'Level proyek dan aspek penilaian' },
      { file: 'scratch-project', label: 'Proyek akhir dan contoh kode' },
    ],
  },
  {
    id: 'arduino',
    tab: 'Box.dot',
    level: 'Foundation 1.1',
    project: 'Proyek akhir: Box.dot, sensor dan rangkaian elektronik',
    tone: 'from-[#F3ECFF] to-[#E4D6FB]',
    total: 5,
    pages: [
      { file: 'arduino-cover', label: 'Sampul laporan' },
      { file: 'arduino-assessment', label: 'Penilaian 7 aspek berpikir komputasional' },
      { file: 'arduino-result', label: 'Kemampuan dan materi berikutnya' },
    ],
  },
  {
    id: 'larry',
    tab: 'Dustbin · Master',
    level: 'Foundation 1.1',
    project: 'Proyek akhir: Mini Smart Dustbin · hasil penilaian Master',
    tone: 'from-[#F3ECFF] to-[#E4D6FB]',
    total: 5,
    pages: [
      { file: 'larry-cover', label: 'Sampul laporan' },
      { file: 'larry-assessment', label: 'Penilaian 7 aspek berpikir komputasional' },
      { file: 'larry-result', label: 'Kemampuan dan materi berikutnya' },
    ],
  },
  {
    id: 'fillbert',
    tab: 'Dustbin · Developing',
    level: 'Foundation 1.1',
    project: 'Proyek akhir: Mini Smart Dustbin · hasil penilaian Developing',
    tone: 'from-[#F3ECFF] to-[#E4D6FB]',
    total: 5,
    pages: [
      { file: 'fillbert-cover', label: 'Sampul laporan' },
      { file: 'fillbert-assessment', label: 'Penilaian 7 aspek berpikir komputasional' },
      { file: 'fillbert-result', label: 'Kemampuan dan materi berikutnya' },
    ],
  },
];

const WHAT = [
  { t: 'Level proyek', d: 'Dari Beginner sampai Master, dinilai dari proyek akhir anak.' },
  { t: '7 aspek penilaian', d: 'Berpikir komputasional, logika, desain, sampai ide inovatif.' },
  { t: 'Langkah berikutnya', d: 'Materi lanjutan yang siap diikuti anak.' },
];

const src = (file: string) => asset(`assets/student-reports/${file}-sm.webp`);
const fullPage = (id: string, n: number) => asset(`assets/student-reports/full/${id}-${String(n).padStart(2, '0')}.webp`);

/** Home page: what parents receive at the end of each level, shown with sample report pages. */
export const StudentReportSection: React.FC<{ onOpenTrial: () => void }> = ({ onOpenTrial }) => {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState<number | null>(null);
  const report = REPORTS[active];
  const pages = report.pages;

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16" aria-labelledby="student-report-title" data-track-section="Contoh student report">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-black uppercase tracking-[0.16em] text-[#1870FF]">Laporan perkembangan</p>
        <h2 id="student-report-title" className="mt-2 text-3xl font-extrabold leading-tight tracking-tight text-[#041A5A] dark:text-white text-balance sm:text-4xl">
          Contoh Student Report SPI
        </h2>
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
          Di akhir setiap level, orang tua menerima laporan tertulis: proyek apa yang dibuat anak, seberapa kuat kemampuannya, dan materi apa yang siap ia pelajari berikutnya.
        </p>
      </div>

      <div role="tablist" aria-label="Pilih contoh laporan" className="mx-auto mt-7 flex w-fit max-w-full gap-1 overflow-x-auto rounded-full bg-[#EEF3FF] p-1 dark:bg-white/10 [scrollbar-width:none]">
        {REPORTS.map((r, i) => (
          <button
            key={r.id}
            type="button"
            role="tab"
            aria-selected={active === i}
            aria-controls="student-report-panel"
            onClick={() => setActive(i)}
            className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-bold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1870FF] ${
              active === i ? 'bg-white text-[#041A5A] shadow dark:bg-[#1870FF] dark:text-white' : 'text-slate-600 hover:text-[#041A5A] dark:text-slate-300'
            }`}
          >
            {r.tab}
          </button>
        ))}
      </div>

      <div id="student-report-panel" role="tabpanel" className={`mt-6 overflow-hidden rounded-[28px] bg-gradient-to-br ${report.tone} p-5 sm:p-10 dark:from-[#0F1E3A] dark:to-[#0B1424]`}>
        {/* fanned pages: a horizontal swipe row on phones, an overlapping spread from sm up */}
        <ul className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:justify-center sm:gap-0 sm:overflow-visible sm:px-0 [scrollbar-width:none]">
          {pages.map((pg, i) => (
            <li
              key={pg.file}
              className={`w-[68%] shrink-0 snap-center sm:w-[30%] lg:w-[25%] ${
                i === 0 ? 'sm:[transform:rotate(-4deg)_translateY(10px)] sm:z-10' : i === 1 ? 'sm:z-20 sm:-mx-3' : 'sm:[transform:rotate(4deg)_translateY(10px)] sm:z-10'
              } transition-transform duration-300 sm:hover:z-30 sm:hover:[transform:rotate(0deg)_translateY(-6px)]`}
            >
              <button
                type="button"
                onClick={() => setZoom(i)}
                className="group relative block w-full cursor-zoom-in overflow-hidden rounded-xl bg-white shadow-[0_24px_44px_-22px_rgba(4,26,90,0.55)] ring-1 ring-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1870FF]"
                aria-label={`Perbesar halaman: ${pg.label}`}
              >
                <img src={src(pg.file)} srcSet={`${src(pg.file)} 360w, ${fullPage(report.id, i + 1)} 900w`} sizes="(min-width: 640px) 300px, 68vw" alt={`Contoh student report SPI ${report.level}: ${pg.label}`} width={360} height={509} loading="lazy" decoding="async" className="aspect-[595/842] w-full object-cover" />
                <span className="absolute bottom-2 right-2 grid size-9 place-items-center rounded-full bg-[#041A5A]/80 text-white opacity-90 transition-opacity group-hover:opacity-100"><ZoomIn className="size-4" aria-hidden="true" /></span>
              </button>
              <p className="mt-3 text-center text-sm font-semibold text-[#041A5A] dark:text-slate-200">{pg.label}</p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-center text-sm font-bold text-[#041A5A] dark:text-white">{report.project}</p>
        <div className="mt-4 flex justify-center">
          <button
            type="button"
            data-track={`Student report: buka lengkap ${report.id}`}
            onClick={() => setZoom(0)}
            className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#041A5A] px-6 text-[15px] font-extrabold text-white shadow-[0_14px_28px_-16px_rgba(4,26,90,0.8)] transition-colors hover:bg-[#0B2A7A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1870FF] focus-visible:ring-offset-2"
          >
            <BookOpen className="size-5" aria-hidden="true" /> Buka laporan lengkap ({report.total} halaman)
          </button>
        </div>
        <p className="mt-1 text-center text-xs text-slate-500 dark:text-slate-400">Laporan asli siswa SPI. Nama dan foto siswa disamarkan.</p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
        <ul className="grid gap-3 sm:grid-cols-3">
          {WHAT.map((w) => (
            <li key={w.t} className="flex gap-3 rounded-2xl border border-[#E3EAF8] bg-white p-4 dark:border-white/10 dark:bg-[#0B1424]">
              <FileText className="mt-0.5 size-5 shrink-0 text-[#1870FF]" aria-hidden="true" />
              <div>
                <p className="font-extrabold text-[#041A5A] dark:text-white">{w.t}</p>
                <p className="mt-0.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{w.d}</p>
              </div>
            </li>
          ))}
        </ul>
        <button
          type="button"
          data-track="Student report: coba kelas gratis"
          onClick={onOpenTrial}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#1870FF] px-7 text-base font-extrabold text-white shadow-[0_14px_28px_-14px_rgba(24,112,255,0.8)] transition-colors hover:bg-[#1059D4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1870FF] focus-visible:ring-offset-2"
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
