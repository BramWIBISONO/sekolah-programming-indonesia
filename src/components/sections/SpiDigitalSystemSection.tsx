import React from 'react';
import { LayoutDashboard, Users, CheckCircle2, MessageSquare, ArrowRight, ShieldCheck, Laptop } from 'lucide-react';
import { m as motion } from 'motion/react';
import { openSpiWhatsApp } from '../../utils/whatsapp';

interface SpiDigitalSystemSectionProps {
  onNavigate?: (path: string) => void;
}

export const SpiDigitalSystemSection: React.FC<SpiDigitalSystemSectionProps> = ({ onNavigate }) => {
  const handleConsultation = () => {
    openSpiWhatsApp('Halo tim SPI, saya ingin bertanya lebih lanjut mengenai sistem pemantauan belajar SPI Digital System.');
  };

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-white via-slate-50/50 to-white dark:from-[#070D18] dark:via-[#0A1222] dark:to-[#070D18] border-b border-slate-100 dark:border-slate-800/60 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#1870FF]/10 text-[#1870FF] dark:bg-[#1870FF]/20 dark:text-[#89BEFF] mb-4 self-start">
              <Laptop className="w-4 h-4" />
              Learning Management System
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#041A5A] dark:text-white tracking-tight leading-tight">
              Perkembangan Belajar yang Bisa Dipantau
            </h2>
            
            <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Melalui <span className="font-semibold text-[#1870FF] dark:text-[#89BEFF]">SPI Digital System</span>, orang tua dan siswa dapat mengikuti perkembangan belajar, melihat progres, dan berkomunikasi dengan guru. Proses belajar menjadi lebih transparan dan terarah.
            </p>

            {/* Feature List */}
            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="mt-1 w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">Pemantauan Progres Nyata</h4>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                    Laporan berkala hasil latihan, milestone project, dan capaian konsep logika anak di setiap sesi.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="mt-1 w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">Komunikasi Terarah dengan Guru</h4>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                    Orang tua dapat berdiskusi dan mendapatkan feedback konstruktif langsung dari instruktur pembimbing.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="mt-1 w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">Transparansi Kurikulum</h4>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                    Jadwal, materi modul pembelajaran, dan dokumentasi hasil karya tersimpan rapi.
                  </p>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href="http://203.83.43.95:8085/"
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 px-6 rounded-xl bg-[#1870FF] hover:bg-[#1059D4] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors"
              >
                Masuk ke SPI Digital System <ArrowRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={handleConsultation}
                className="h-12 px-5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-sm hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-[#1870FF]" />
                Tanya Sistem ke SPI
              </button>
            </div>
          </div>

          <aside className="lg:col-span-6 rounded-3xl bg-[#041A5A] p-6 sm:p-10 text-white shadow-xl">
            <p className="text-sm font-bold uppercase tracking-widest text-blue-200">Contoh pertanyaan refleksi</p>
            <h3 className="mt-2 text-2xl font-extrabold">Cara membaca laporan proyek</h3>
            <p className="mt-3 text-sm leading-relaxed text-blue-100">Lihat proses berpikir di balik karya, dari pilihan komponen sampai pengujian.</p>
            <dl className="mt-6 grid gap-3">
              <div className="rounded-2xl bg-white/10 p-4"><dt className="font-bold text-blue-200">01 · Pengolahan data</dt><dd className="mt-1 text-sm leading-relaxed">Bagaimana siswa mengubah masukan sensor menjadi keluaran yang diinginkan?</dd></div>
              <div className="rounded-2xl bg-white/10 p-4"><dt className="font-bold text-blue-200">02 · Pengujian</dt><dd className="mt-1 text-sm leading-relaxed">Bagaimana siswa menguji dan memperbaiki sistem agar alat bekerja?</dd></div>
              <div className="rounded-2xl bg-white/10 p-4"><dt className="font-bold text-blue-200">03 · Pemilihan komponen</dt><dd className="mt-1 text-sm leading-relaxed">Mengapa komponen elektronika yang dipilih sesuai dengan tujuan proyek?</dd></div>
            </dl>
          </aside>

        </div>
      </div>
    </section>
  );
};
