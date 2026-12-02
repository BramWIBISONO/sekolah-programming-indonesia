import React, { useEffect } from 'react';
import { Database, FileCheck2, Mail, MessageCircle, ShieldCheck } from 'lucide-react';
import { SPI_CONFIG } from '../../constants/config';

const POLICY_ITEMS = [
  { id: 'pendahuluan', label: 'Pendahuluan' },
  { id: 'data-yang-dikumpulkan', label: 'Data yang dikumpulkan' },
  { id: 'cara-pengumpulan', label: 'Cara pengumpulan' },
  { id: 'penggunaan-data', label: 'Penggunaan data' },
  { id: 'privasi-anak', label: 'Privasi anak' },
  { id: 'pembagian-data', label: 'Pembagian data' },
  { id: 'penyimpanan-retensi', label: 'Penyimpanan dan retensi' },
  { id: 'penyimpanan-browser', label: 'Penyimpanan browser dan statistik' },
  { id: 'keamanan', label: 'Keamanan data' },
  { id: 'layanan-pihak-ketiga', label: 'Layanan pihak ketiga' },
  { id: 'hak-pengguna', label: 'Hak pengguna' },
  { id: 'perubahan-kebijakan', label: 'Perubahan kebijakan' },
  { id: 'kontak', label: 'Kontak' },
] as const;

const Section: React.FC<{
  id: string;
  number: number;
  title: string;
  children: React.ReactNode;
}> = ({ id, number, title, children }) => (
  <section id={id} className="scroll-mt-28 border-t border-[#E3EAF8] py-9 first:border-t-0 first:pt-0 sm:py-11">
    <div className="mb-5 flex items-start gap-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#EAF2FF] text-sm font-black text-[#1870FF]">
        {String(number).padStart(2, '0')}
      </span>
      <h2 className="pt-1 text-xl font-black leading-tight text-[#041A5A] sm:text-2xl">{title}</h2>
    </div>
    <div className="space-y-4 text-base leading-8 text-slate-600">{children}</div>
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
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const whatsappUrl = `https://wa.me/${SPI_CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent('Halo SPI, saya ingin bertanya mengenai Kebijakan Privasi dan pengelolaan data pribadi.')}`;

  return (
    <div className="min-h-screen bg-white text-[#0B1220]" data-track-section="Kebijakan Privasi">
      <header className="relative overflow-hidden border-b border-[#E3EAF8] bg-[#F4F8FF] pb-14 pt-28 sm:pb-20 sm:pt-32">
        <div
          className="pointer-events-none absolute inset-0 opacity-55"
          style={{
            backgroundImage: 'linear-gradient(#D8E6FF 1px, transparent 1px), linear-gradient(90deg, #D8E6FF 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            maskImage: 'linear-gradient(to bottom, black, transparent 88%)',
          }}
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute -right-24 top-16 h-72 w-72 rounded-full bg-[#FFC928]/25 blur-3xl" aria-hidden="true" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:px-8">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-[#1870FF]">Legal &amp; Privasi</p>
            <h1 id="privacy-title" className="mt-4 max-w-3xl text-4xl font-black leading-[1.08] tracking-tight text-[#041A5A] sm:text-5xl lg:text-6xl">
              Kebijakan Privasi
            </h1>
            <p className="mt-6 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">
              Kebijakan ini menjelaskan cara Sekolah Programming Indonesia (SPI) mengumpulkan, menggunakan, menyimpan, dan melindungi data ketika Anda menggunakan website, mendaftar program, atau menghubungi tim SPI.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#C9DAF7] bg-white px-4 py-2 text-sm font-bold text-[#041A5A] shadow-sm">
              <FileCheck2 className="h-4 w-4 text-[#1870FF]" aria-hidden="true" />
              Terakhir diperbarui: <time dateTime="2026-12-02">2 Desember 2026</time>
            </p>
          </div>

          <div className="mx-auto w-full max-w-[340px]" aria-hidden="true">
            <div className="relative rounded-[28px] border border-[#C9DAF7] bg-white p-6 shadow-[0_24px_60px_-34px_rgba(4,26,90,0.45)] sm:p-8">
              <div className="flex items-center justify-between">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1870FF] text-white shadow-[0_14px_28px_-14px_rgba(24,112,255,0.75)]">
                  <ShieldCheck className="h-7 w-7" />
                </span>
                <span className="rounded-full bg-[#FFC928] px-3 py-1.5 text-sm font-black text-[#041A5A]">SPI</span>
              </div>
              <div className="mt-8 space-y-3">
                <span className="block h-3 w-4/5 rounded-full bg-[#041A5A]" />
                <span className="block h-2.5 w-full rounded-full bg-[#DCE8FA]" />
                <span className="block h-2.5 w-11/12 rounded-full bg-[#DCE8FA]" />
                <span className="block h-2.5 w-3/4 rounded-full bg-[#DCE8FA]" />
              </div>
              <div className="mt-8 grid grid-cols-3 gap-3">
                {[ShieldCheck, Database, FileCheck2].map((Icon, index) => (
                  <span key={index} className="flex h-14 items-center justify-center rounded-2xl bg-[#F4F8FF] text-[#1870FF]">
                    <Icon className="h-5 w-5" />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      <main aria-labelledby="privacy-title" className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[280px_minmax(0,1fr)] lg:items-start lg:px-8">
        <aside className="rounded-3xl border border-[#E3EAF8] bg-[#F4F8FF] p-5 lg:sticky lg:top-24" aria-label="Daftar isi kebijakan privasi">
          <p className="px-3 text-sm font-black uppercase tracking-[0.14em] text-[#041A5A]">Isi Kebijakan</p>
          <nav className="mt-4">
            <ol className="grid gap-1 sm:grid-cols-2 lg:grid-cols-1">
              {POLICY_ITEMS.map((item, index) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="flex min-h-11 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold leading-5 text-slate-600 transition-colors hover:bg-white hover:text-[#1870FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1870FF] focus-visible:ring-offset-2"
                  >
                    <span className="text-[#1870FF]">{String(index + 1).padStart(2, '0')}</span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <article className="min-w-0 rounded-3xl border border-[#E3EAF8] bg-white p-6 shadow-[0_24px_60px_-42px_rgba(4,26,90,0.32)] sm:p-10">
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
