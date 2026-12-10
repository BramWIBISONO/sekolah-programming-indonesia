import React, { useEffect, useRef, useState } from 'react';
import {
  Baby, Ban, Cookie, Database, FileCheck2, Globe2, HardDrive, Info, Lock, Mail, MessageCircle, RefreshCw, Share2, ShieldCheck,
  UserCheck, Workflow,
} from 'lucide-react';
import { SPI_CONFIG } from '../../constants/config';

const POLICY_ITEMS = [
  { id: 'pendahuluan', label: 'Pendahuluan', icon: Info },
  { id: 'data-yang-dikumpulkan', label: 'Data yang dikumpulkan', icon: Database },
  { id: 'cara-pengumpulan', label: 'Cara pengumpulan', icon: Workflow },
  { id: 'penggunaan-data', label: 'Penggunaan data', icon: FileCheck2 },
  { id: 'privasi-anak', label: 'Privasi anak', icon: Baby },
  { id: 'pembagian-data', label: 'Pembagian data', icon: Share2 },
  { id: 'penyimpanan-retensi', label: 'Penyimpanan dan retensi', icon: HardDrive },
  { id: 'penyimpanan-browser', label: 'Penyimpanan browser dan statistik', icon: Cookie },
  { id: 'keamanan', label: 'Keamanan data', icon: Lock },
  { id: 'layanan-pihak-ketiga', label: 'Layanan pihak ketiga', icon: Globe2 },
  { id: 'hak-pengguna', label: 'Hak pengguna', icon: UserCheck },
  { id: 'perubahan-kebijakan', label: 'Perubahan kebijakan', icon: RefreshCw },
  { id: 'kontak', label: 'Kontak', icon: Mail },
] as const;

/** The policy in four lines, each taken from the sections below. */
const SUMMARY = [
  { icon: Ban, title: 'Data tidak dijual', text: 'SPI tidak menjual data pribadi. Akses hanya untuk yang perlu menindaklanjuti.', href: '#pembagian-data' },
  { icon: Baby, title: 'Data anak lewat orang tua', text: 'Data siswa sebaiknya diberikan oleh orang tua atau wali, atau dengan persetujuan mereka.', href: '#privasi-anak' },
  { icon: Cookie, title: 'Tanpa ID pengunjung', text: 'Penghitung klik tidak mengirim isi formulir, cookie pengenal, atau ID pengunjung.', href: '#penyimpanan-browser' },
  { icon: UserCheck, title: 'Anda tetap memegang kendali', text: 'Anda bisa meminta informasi, perbaikan, atau penghapusan data Anda.', href: '#hak-pengguna' },
] as const;

const ICON_OF: Record<string, React.ElementType> = Object.fromEntries(POLICY_ITEMS.map((i) => [i.id, i.icon]));

const Section: React.FC<{
  id: string;
  number: number;
  title: string;
  children: React.ReactNode;
}> = ({ id, number, title, children }) => (
  <section id={id} data-policy-section className="scroll-mt-36 rounded-3xl bg-white p-6 ring-1 ring-[#E3EAF8] sm:p-8 lg:scroll-mt-28">
    <div className="mb-4 flex items-center gap-3">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-[#EAF2FF] text-[#1870FF]">
        {React.createElement(ICON_OF[id] ?? Info, { className: 'h-5 w-5', 'aria-hidden': true })}
      </span>
      <div>
        <p className="text-[11px] font-black uppercase tracking-[0.16em] text-[#1870FF]">Bagian {String(number).padStart(2, '0')}</p>
        <h2 className="text-lg font-black leading-tight text-[#041A5A] sm:text-xl">{title}</h2>
      </div>
    </div>
    <div className="space-y-4 text-[15px] leading-7 text-slate-600">{children}</div>
  </section>
);

const PolicyList: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ul className="space-y-3 pl-1">{children}</ul>
);

const PolicyItem: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <li className="flex items-start gap-3">
    <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1870FF]" aria-hidden="true" />
    <span>{children}</span>
  </li>
);

export const PrivacyPolicyPage: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const tocRef = useRef<HTMLOListElement>(null);

  // On phones the contents are one scrolling row: keep the current section's chip in view.
  useEffect(() => {
    const list = tocRef.current;
    const chip = list?.children[activeIndex] as HTMLElement | undefined;
    if (!list || !chip || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({ left: chip.offsetLeft - list.clientWidth / 2 + chip.clientWidth / 2, behavior: 'smooth' });
  }, [activeIndex]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Highlight the section being read in the table of contents.
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-policy-section]'));
    if (!sections.length || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (visible) setActiveIndex(POLICY_ITEMS.findIndex((i) => i.id === visible.target.id));
    }, { rootMargin: '-25% 0px -65% 0px' });
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const whatsappUrl = `https://wa.me/${SPI_CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent('Halo SPI, saya ingin bertanya mengenai Kebijakan Privasi dan pengelolaan data pribadi.')}`;

  return (
    <div className="min-h-screen bg-[#F6F8FC] text-[#0B1220]" data-track-section="Kebijakan Privasi">
      <header className="relative overflow-hidden bg-gradient-to-br from-[#041A5A] via-[#0B3C95] to-[#1870FF] pb-28 pt-24 text-white sm:pt-32">
        <div className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:44px_44px]" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-20 -top-10 h-80 w-80 rounded-full bg-[#38BDF8]/30 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-8">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold ring-1 ring-white/20 backdrop-blur">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" /> Legal &amp; Privasi
            </p>
            <h1 id="privacy-title" className="mt-4 text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl">Kebijakan Privasi</h1>
            <p className="mt-4 text-base leading-relaxed text-blue-50/85 sm:text-lg">
              Kebijakan ini menjelaskan cara Sekolah Programming Indonesia (SPI) mengumpulkan, menggunakan, menyimpan, dan melindungi data ketika Anda menggunakan website, mendaftar program, atau menghubungi tim SPI.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2 text-xs font-bold">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-2 ring-1 ring-white/20 backdrop-blur">
              <FileCheck2 className="h-4 w-4" aria-hidden="true" /> Diperbarui <time dateTime="2026-12-02">2 Des 2026</time>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-2 ring-1 ring-white/20 backdrop-blur">
              <Info className="h-4 w-4" aria-hidden="true" /> 13 bagian · ±8 menit baca
            </span>
          </div>
        </div>
      </header>

      {/* The policy at a glance */}
      <div className="relative z-10 mx-auto -mt-20 max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="mb-3 text-xs font-black uppercase tracking-[0.16em] text-blue-100">Ringkasan singkat</p>
        <ul className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
          {SUMMARY.map(({ icon: Icon, title, text, href }) => (
            <li key={title} className="w-[78%] shrink-0 snap-start sm:w-auto">
              <a href={href} className="group flex h-full flex-col rounded-3xl bg-white p-5 shadow-[0_24px_50px_-34px_rgba(4,26,90,0.55)] ring-1 ring-[#E3EAF8] transition hover:-translate-y-0.5 hover:ring-[#1870FF]">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[#1870FF] text-white"><Icon className="h-5 w-5" aria-hidden="true" /></span>
                <span className="mt-4 font-black text-[#041A5A]">{title}</span>
                <span className="mt-1 text-sm leading-relaxed text-slate-600">{text}</span>
                <span className="mt-auto pt-3 text-xs font-bold text-[#1870FF] group-hover:underline">Baca bagian ini →</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <main aria-labelledby="privacy-title" className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-4 px-4 pb-16 pt-8 sm:px-6 sm:pb-24 lg:grid-cols-[270px_minmax(0,1fr)] lg:items-start lg:gap-8 lg:px-8 lg:pt-12">
        <aside className="sticky top-0 z-20 -mx-4 min-w-0 bg-[#F6F8FC]/95 shadow-[0_8px_16px_-14px_rgba(4,26,90,0.35)] lg:shadow-none px-4 py-2 backdrop-blur lg:top-24 lg:mx-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none" aria-label="Daftar isi kebijakan privasi">
          <div className="lg:rounded-3xl lg:bg-white lg:p-3 lg:ring-1 lg:ring-[#E3EAF8]">
            <div className="hidden items-center justify-between px-3 pb-2 pt-1 lg:flex">
              <p className="text-xs font-black uppercase tracking-[0.14em] text-[#041A5A]">Isi kebijakan</p>
              <span className="text-xs font-bold text-[#1870FF]">{activeIndex + 1}/{POLICY_ITEMS.length}</span>
            </div>
            <div className="mx-3 mb-2 hidden h-1 overflow-hidden rounded-full bg-[#EAF2FF] lg:block" aria-hidden="true">
              <div className="h-full rounded-full bg-[#1870FF] transition-[width] duration-300" style={{ width: `${((activeIndex + 1) / POLICY_ITEMS.length) * 100}%` }} />
            </div>
            <nav>
              <ol ref={tocRef} className="relative flex gap-1.5 overflow-x-auto [scrollbar-width:none] lg:flex-col lg:gap-0.5">
                {POLICY_ITEMS.map((item, index) => {
                  const active = index === activeIndex;
                  return (
                    <li key={item.id} className="shrink-0">
                      <a
                        href={`#${item.id}`}
                        aria-current={active ? 'location' : undefined}
                        className={`flex items-center gap-2.5 whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-bold transition-colors lg:whitespace-normal lg:rounded-xl lg:py-2 ${active ? 'bg-[#1870FF] text-white lg:bg-[#EAF2FF] lg:text-[#1870FF]' : 'bg-white text-slate-600 ring-1 ring-[#E3EAF8] hover:text-[#1870FF] lg:bg-transparent lg:ring-0 lg:hover:bg-[#F4F8FF]'}`}
                      >
                        <span className={`hidden text-[11px] lg:inline ${active ? 'text-[#1870FF]' : 'text-slate-400'}`}>{String(index + 1).padStart(2, '0')}</span>
                        <span>{item.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ol>
            </nav>
          </div>
        </aside>

        <article className="min-w-0 space-y-4">
          <Section id="pendahuluan" number={1} title="Pendahuluan">
            <p>
              Kebijakan Privasi ini berlaku bagi pengunjung website, orang tua atau wali, siswa, peserta acara, calon peserta, mitra, pelamar, serta pihak lain yang berinteraksi dengan layanan digital SPI.
            </p>
            <p>
              Dengan mengirimkan data melalui formulir atau berkomunikasi dengan SPI, Anda menyatakan telah membaca kebijakan ini. Jika Anda memberikan data anak atau pihak lain, Anda menyatakan memiliki kewenangan atau persetujuan yang diperlukan untuk melakukannya.
            </p>
          </Section>

          <Section id="data-yang-dikumpulkan" number={2} title="Data yang Kami Kumpulkan">
            <h3 className="font-extrabold text-[#041A5A]">Data yang Anda berikan</h3>
            <p>Jenis data bergantung pada layanan atau formulir yang digunakan dan dapat mencakup:</p>
            <PolicyList>
              <PolicyItem>nama, alamat email, nomor telepon atau WhatsApp, kota atau domisili;</PolicyItem>
              <PolicyItem>nama orang tua atau wali dan informasi kontaknya;</PolicyItem>
              <PolicyItem>nama siswa, tanggal lahir, jenjang atau kelas, sekolah, cabang, serta status peserta;</PolicyItem>
              <PolicyItem>program yang diminati, pengalaman belajar, kebutuhan, tujuan, jawaban asesmen, atau tanggapan kuesioner;</PolicyItem>
              <PolicyItem>informasi pekerjaan, organisasi, bidang aktivitas, dan kanal pemasaran untuk pendaftaran kemitraan;</PolicyItem>
              <PolicyItem>persetujuan, sumber informasi, kode referal, isi pesan, serta informasi lain yang Anda kirimkan secara sukarela.</PolicyItem>
            </PolicyList>

            <h3 className="pt-2 font-extrabold text-[#041A5A]">Data teknis dan interaksi</h3>
            <p>
              Infrastruktur website dapat memproses informasi teknis seperti alamat IP, perangkat, browser, waktu akses, halaman yang dibuka, serta catatan kesalahan atau keamanan. Jika penghitung internal SPI diaktifkan, sistem hanya mengirim jumlah kunjungan atau klik beserta path halaman, nama bagian, dan nama tombol atau tautan. Penghitung tersebut tidak mengirim isi formulir, cookie pengenal, atau ID pengunjung.
            </p>
          </Section>

          <Section id="cara-pengumpulan" number={3} title="Cara Kami Mengumpulkan Data">
            <p>Data dapat diperoleh melalui:</p>
            <PolicyList>
              <PolicyItem>formulir trial, pendaftaran kelas, acara, program liburan, literasi AI, sumber belajar, atau kemitraan;</PolicyItem>
              <PolicyItem>komunikasi melalui WhatsApp, email, telepon, media sosial, atau percakapan langsung dengan tim SPI;</PolicyItem>
              <PolicyItem>pilihan dan aktivitas yang Anda lakukan di website;</PolicyItem>
              <PolicyItem>penyimpanan browser untuk preferensi dan kelanjutan pengalaman penggunaan;</PolicyItem>
              <PolicyItem>penyedia infrastruktur, sistem formulir, atau layanan keamanan yang mendukung operasional website.</PolicyItem>
            </PolicyList>
          </Section>

          <Section id="penggunaan-data" number={4} title="Cara Kami Menggunakan Data">
            <p>SPI dapat menggunakan data untuk:</p>
            <PolicyList>
              <PolicyItem>menanggapi pertanyaan, memberikan konsultasi, dan mengirim informasi yang Anda minta;</PolicyItem>
              <PolicyItem>memproses pendaftaran, menentukan program atau kategori yang sesuai, serta mengelola keikutsertaan;</PolicyItem>
              <PolicyItem>menghubungi orang tua, wali, peserta, mitra, atau pelamar mengenai proses yang sedang dijalankan;</PolicyItem>
              <PolicyItem>mengirim materi edukasi atau informasi program jika Anda meminta atau menyetujuinya;</PolicyItem>
              <PolicyItem>melakukan verifikasi, mencegah pendaftaran ganda, penyalahgunaan, spam, atau aktivitas yang mengganggu keamanan;</PolicyItem>
              <PolicyItem>menjalankan administrasi internal, evaluasi layanan, dan perbaikan pengalaman website berdasarkan statistik agregat;</PolicyItem>
              <PolicyItem>memenuhi kewajiban hukum atau menanggapi permintaan resmi yang sah.</PolicyItem>
            </PolicyList>
          </Section>

          <Section id="privasi-anak" number={5} title="Privasi Anak dan Persetujuan Orang Tua">
            <p>
              Sebagian layanan SPI ditujukan untuk anak dan remaja. Karena itu, formulir tertentu dapat meminta data siswa yang diperlukan untuk pendaftaran, penempatan kelas, komunikasi program, atau pelaksanaan kegiatan.
            </p>
            <p>
              Data anak sebaiknya diberikan oleh orang tua atau wali, atau dengan sepengetahuan dan persetujuan mereka. SPI tidak bermaksud menggunakan data anak untuk pemasaran langsung tanpa persetujuan yang sesuai. Jika Anda mengetahui bahwa data anak telah dikirimkan tanpa kewenangan yang tepat, hubungi SPI agar data tersebut dapat ditinjau dan ditangani.
            </p>
          </Section>

          <Section id="pembagian-data" number={6} title="Pembagian dan Pengungkapan Data">
            <p>SPI dapat memberikan akses terbatas kepada:</p>
            <PolicyList>
              <PolicyItem>anggota tim, pengelola program, atau cabang SPI yang perlu menindaklanjuti kebutuhan Anda;</PolicyItem>
              <PolicyItem>penyedia hosting, database, formulir, email, komunikasi, spreadsheet, dan dukungan teknologi;</PolicyItem>
              <PolicyItem>mitra pelaksana kegiatan apabila diperlukan untuk menjalankan layanan yang Anda ikuti;</PolicyItem>
              <PolicyItem>penasihat profesional atau instansi berwenang jika diperlukan untuk kepentingan hukum, keamanan, atau permintaan resmi yang sah.</PolicyItem>
            </PolicyList>
            <p>
              SPI tidak menjual data pribadi. Akses diberikan sesuai kebutuhan pelaksanaan tugas dan diharapkan mengikuti kewajiban kerahasiaan serta keamanan yang berlaku.
            </p>
          </Section>

          <Section id="penyimpanan-retensi" number={7} title="Penyimpanan dan Retensi Data">
            <p>
              Data dapat disimpan pada sistem SPI atau penyedia layanan yang digunakan untuk formulir, database, spreadsheet, email, dan komunikasi. Lamanya penyimpanan disesuaikan dengan tujuan pengumpulan, kebutuhan administrasi, penyelesaian komunikasi, keamanan, serta kewajiban yang berlaku.
            </p>
            <p>
              Data yang tidak lagi diperlukan dapat dihapus, dianonimkan, atau dibatasi penggunaannya, kecuali penyimpanan masih diperlukan untuk memenuhi kewajiban yang sah, menyelesaikan sengketa, atau menjaga integritas catatan transaksi dan pendaftaran.
            </p>
          </Section>

          <Section id="penyimpanan-browser" number={8} title="Cookie, Penyimpanan Browser, dan Statistik">
            <p>
              Website menggunakan penyimpanan lokal atau sesi browser untuk fungsi seperti pilihan bahasa, tema, status popup, kelanjutan laporan atau permainan, serta atribusi pendaftaran sementara. Data ini dapat dihapus melalui pengaturan browser.
            </p>
            <p>
              SPI tidak menggunakan penyimpanan tersebut untuk membaca isi yang Anda ketik di formulir. Penghitung klik internal, jika diaktifkan, menghormati sinyal Do Not Track dan Global Privacy Control serta tidak berjalan pada halaman tertentu yang menampilkan data pribadi pengguna.
            </p>
            <p>
              Menonaktifkan atau menghapus penyimpanan browser dapat menyebabkan preferensi tidak tersimpan atau beberapa pengalaman harus dimulai kembali.
            </p>
          </Section>

          <Section id="keamanan" number={9} title="Keamanan Data">
            <p>
              SPI menerapkan langkah teknis dan organisasional yang wajar untuk membantu melindungi data dari akses, perubahan, pengungkapan, kehilangan, atau penggunaan tanpa kewenangan. Akses administratif dan data operasional dibatasi sesuai kebutuhan tugas.
            </p>
            <p>
              Tidak ada pengiriman data melalui internet atau penyimpanan elektronik yang dapat dijamin sepenuhnya aman. Anda sebaiknya tidak mengirim kata sandi, dokumen identitas, atau informasi sensitif lain melalui formulir umum kecuali diminta melalui jalur resmi yang telah diverifikasi.
            </p>
          </Section>

          <Section id="layanan-pihak-ketiga" number={10} title="Tautan dan Layanan Pihak Ketiga">
            <p>
              Website dapat terhubung dengan layanan pihak ketiga seperti WhatsApp, Google, platform video, peta, media sosial, penyedia hosting, atau website penyelenggara kegiatan. Ketika Anda menggunakan layanan tersebut, pemrosesan data juga tunduk pada kebijakan dan pengaturan privasi masing-masing penyedia.
            </p>
            <p>
              Sebagian penyedia dapat mengoperasikan infrastruktur di berbagai negara. SPI tidak mengendalikan praktik privasi atau keamanan pada website dan layanan pihak ketiga yang Anda buka secara mandiri.
            </p>
          </Section>

          <Section id="hak-pengguna" number={11} title="Hak dan Pilihan Anda">
            <p>Sesuai ketentuan yang berlaku, Anda dapat menghubungi SPI untuk:</p>
            <PolicyList>
              <PolicyItem>meminta informasi mengenai data pribadi yang dikelola SPI;</PolicyItem>
              <PolicyItem>meminta perbaikan data yang tidak akurat atau tidak lengkap;</PolicyItem>
              <PolicyItem>meminta penghapusan atau pembatasan penggunaan data tertentu;</PolicyItem>
              <PolicyItem>menarik persetujuan komunikasi pemasaran untuk penggunaan berikutnya;</PolicyItem>
              <PolicyItem>menyampaikan pertanyaan, keberatan, atau keluhan mengenai pemrosesan data.</PolicyItem>
            </PolicyList>
            <p>
              SPI dapat meminta informasi tambahan untuk memverifikasi identitas dan kewenangan pemohon. Permintaan dapat dibatasi apabila data masih diperlukan untuk kewajiban hukum, keamanan, penyelesaian sengketa, atau kepentingan sah lainnya.
            </p>
          </Section>

          <Section id="perubahan-kebijakan" number={12} title="Perubahan Kebijakan Privasi">
            <p>
              Kebijakan ini dapat diperbarui untuk menyesuaikan perubahan layanan, teknologi, alur operasional, atau ketentuan yang berlaku. Versi terbaru akan ditampilkan pada halaman ini beserta tanggal pembaruannya.
            </p>
            <p>Kami menyarankan Anda meninjau halaman ini secara berkala untuk memahami cara SPI mengelola data.</p>
          </Section>

          <Section id="kontak" number={13} title="Kontak">
            <p>Untuk pertanyaan, permintaan, atau keluhan mengenai Kebijakan Privasi dan pemrosesan data, hubungi tim SPI melalui:</p>
            <address className="grid gap-4 not-italic sm:grid-cols-2">
              <a
                href={`mailto:${SPI_CONFIG.EMAIL}`}
                data-track="Privasi - Email"
                className="flex min-h-20 items-center gap-4 rounded-2xl border border-[#E3EAF8] bg-[#F4F8FF] p-4 font-bold text-[#041A5A] transition-colors hover:border-[#1870FF] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1870FF] focus-visible:ring-offset-2"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#1870FF]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 break-all">{SPI_CONFIG.EMAIL}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-track="Privasi - WhatsApp"
                className="flex min-h-20 items-center gap-4 rounded-2xl border border-[#E3EAF8] bg-[#F4F8FF] p-4 font-bold text-[#041A5A] transition-colors hover:border-[#1870FF] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1870FF] focus-visible:ring-offset-2"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#1870FF]">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>WhatsApp SPI</span>
              </a>
            </address>
          </Section>
        </article>
      </main>
    </div>
  );
};
