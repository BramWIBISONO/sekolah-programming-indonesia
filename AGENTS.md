# AGENTS.md: aturan untuk Codex dan agent AI lain

File ini dibaca otomatis oleh Codex, Cursor, Copilot, dan agent lain. Baca SELURUHNYA sebelum menyentuh kode. Ikuti harfiah. Jika ragu, TANYA pemilik proyek, jangan menebak.

Proyek: situs **Sekolah Programming Indonesia (SPI)**, React 19 + Vite 6 + TypeScript + Tailwind v4. Jalankan lokal dengan `npm run dev`, buka `http://localhost:3000/sekolah-programming-indonesia/`.

Aturan tampilan lengkap ada di **`DESIGN-GUIDE-FOR-CODEX.md`** (wajib dibaca untuk tugas visual). Strategi dan konten di `design.md`. Sistem leads/partner di `GROWTH.md`. Game di `CODEVERSE.md`.

---

## 1. Tiga tingkat izin

### BOLEH langsung (tanpa bertanya)
- Mengubah tampilan, teks, dan tata letak **hanya pada bagian yang diminta**.
- Menambah komponen baru di `src/components/...` yang memakai token dan pola yang sudah ada.
- Menambah data acara di `src/data/spiEvents.ts`, artikel di `src/data/spiArticles.ts`, soal/game di `src/components/discover/`.
- Menambah terjemahan `id`, `en`, `zh` di `src/i18n/translations/`.
- Mengonversi gambar baru ke WebP dan menaruhnya di `public/assets/...`.
- Menjalankan `npm run lint`, `npm run check:i18n`, `npm run build`, `npm run test:growth`.

### TANYA DULU (jelaskan rencana, tunggu jawaban "ya")
- Mengubah route, `src/App.tsx` struktur besar, `Navbar.tsx`, atau urutan section beranda.
- Mengubah alur pendaftaran/formulir, `server/`, `apps-script/`, atau skema data.
- Menghapus komponen, halaman, atau fitur yang sudah ada.
- Menambah dependensi `npm` baru.
- Menulis ulang komponen yang sudah bagus (perluas, jangan ganti).
- Menyalin foto anak atau dokumen siswa ke dalam proyek.
- Mengubah teks yang memuat fakta: harga, diskon, tanggal, nama lomba, nomor telepon, klaim kemitraan.

### DILARANG KERAS
- `git push`, `npm run publish:live`, `npm run deploy`, mengganti branch, `git reset --hard`, `git clean`, menulis ulang riwayat git.
- Menghapus atau menimpa `data/*.json`, `data/*.csv`, `server/database.sqlite`, `.env`.
- Menaruh kata sandi, token, nomor paspor, atau data pribadi anak di kode, commit, atau chat.
- Mengirim formulir di situs live, atau mengirim data uji ke layanan luar (Google Sheet, WhatsApp, email).
- Menaruh file data pribadi (xlsx siswa, PDF laporan, CSV pendaftar, foto asli) di `public/` atau folder yang ikut deploy.
- Mengarang fakta (tanggal, harga, nama, klaim "terbaik se-Indonesia", logo mitra yang tidak terbukti).
- Membuat file `.md` baru yang tidak diminta.

---

## 2. Desain: LAKUKAN dan JANGAN

| LAKUKAN | JANGAN |
| --- | --- |
| Warna hanya dari token: biru `#1870FF`, navy `#041A5A`, kuning `#FFC928`, biru muda `#F4F8FF`, garis `#E3EAF8` | Menambah warna baru (ungu, oranye, hijau neon, gradien pelangi) |
| Font **Plus Jakarta Sans** yang sudah dimuat | Mengimpor font lain |
| Teks isi minimal 14px (`text-sm`), judul `font-extrabold`/`font-black` | `text-xs` untuk kalimat yang harus dibaca, memperkecil teks agar muat |
| Satu pesan, satu tombol utama, satu visual bermakna per blok | Banner kosong: gradien polos + satu tombol |
| Kartu satu baris sama tinggi, radius `rounded-2xl`/`3xl`, bayangan halus | Kartu tinggi tidak sama, bayangan hitam pekat, sudut tajam |
| Ruang putih lapang, `py-14 sm:py-20` antar section | Memadatkan konten |
| Tata letak mobile dulu (390px), lalu `sm:`/`lg:` | Mendesain desktop saja |
| Logo `object-contain`, nama tidak dipotong | `line-clamp` pada nama/judul penting, `object-cover` pada logo |
| Meniru komponen yang ada (lihat bagian 3) | Mengarang gaya baru, mengganti komponen yang sudah bagus |
| Animasi singkat dan halus, hormati `prefers-reduced-motion` | Animasi berat, autoplay suara, efek neon |
| Kesan: edukasi teknologi premium, bersih, terang, ramah anak | Kesan game murahan, template AI generik, emoji berlebihan |
| Aksesibilitas: kontras 4.5:1, fokus keyboard, `alt`, area sentuh 44px | Tombol tanpa label, gambar informatif tanpa `alt` |
| Gambar WebP lewat `asset('assets/...')` | Path mutlak `/assets/...`, PNG/JPG besar |

---

## 3. Pola yang harus ditiru (jangan mengarang)

| Kebutuhan | Tiru ini |
| --- | --- |
| Banner ajakan/teaser dua kolom dengan preview | `CodeverseTeaser` di `src/components/discover/CodeversePage.tsx` |
| Halaman game/katalog dengan hero, kartu, filter | `CodeversePage.tsx` |
| Alur bertahap (stepper) | blok "Alur Filosofi Belajar SPI" di `ComputationalThinkingSection.tsx` |
| Dinding logo | `AlumniUniversitySection.tsx` |
| Halaman pendaftaran acara + formulir | `HourOfCodeRegisterPage.tsx` |
| Video vertikal 9:16 | `AchievementVideoSection.tsx` |
| Popup pembuka dengan slide | `OpeningPopup.tsx` + `InfoSlides.tsx` |
| Modal/dialog | `src/features/growth/Dialog.tsx` |
| Input dan label formulir | `inputClass`, `Field` di `src/features/growth/ui.tsx` |
| Soal interaktif (pilihan, petunjuk, penjelasan) | `src/components/discover/BebrasChallenges.tsx` |
| Halaman landing + formulir + WhatsApp | `src/features/resources/`, `src/features/partner/` |

---

## 4. Template perintah (untuk pemilik proyek, salin lalu isi)

**Ubah tampilan satu bagian**
> Ubah bagian `[NAMA BAGIAN]` di `[FILE]`. Tujuan: `[apa yang salah / diinginkan]`. Baca `AGENTS.md` dan `DESIGN-GUIDE-FOR-CODEX.md` dulu. Tiru `[KOMPONEN CONTOH]`. Jangan sentuh file lain. Setelah selesai jalankan lint, check:i18n, build, lalu cek di lebar 390 dan 1440 dan laporkan hasilnya.

**Tambah acara/lomba**
> Tambah acara `[NAMA]` ke `src/data/spiEvents.ts` memakai poster `[FILE]` (ubah ke WebP di `public/assets/events/`). Data hanya dari poster: tanggal `[...]`, biaya `[...]`. Jangan mengarang. Formulir pendaftaran tiru `HourOfCodeRegisterPage.tsx` dengan kolom `[DAFTAR KOLOM]`. Jangan mengubah backend tanpa bertanya.

**Tambah halaman baru**
> Buat halaman `[NAMA]` di `src/components/pages/`. Tambah route di `App.tsx` mengikuti route yang ada, tambah judul SEO di `src/constants/seo.ts` dan terjemahan id/en/zh. Tiru struktur `[HALAMAN CONTOH]`. Satu H1, satu tombol utama per blok.

**Tambah foto ke galeri**
> Jangan menyalin foto ke `public/`. Tambah baris ke `dokumentasi/_manifest/migration_manifest.csv` dan jalankan `python scripts/gallery_pipeline.py build` lalu `publish` sesuai `scripts/gallery_pipeline.py`. Laporkan jumlah foto.

**Perbaiki bug**
> Bug: `[GEJALA]` di `[URL]`. Cari penyebab sebenarnya sebelum mengubah apa pun. Ubah seminimal mungkin. Jelaskan penyebab dan perbaikannya.

---

## 4b. Tombol baru dan pelacakan klik

Situs menghitung klik per tombol (hanya angka, lihat `apps-script/README.md`). Tombol penting baru diberi nama tetap: `data-track="Nama tombol"`, dan blok baru diberi `data-track-section="Nama bagian"`. Jangan mengirim teks isian formulir atau data pribadi ke pelacak, dan jangan menambah pelacak lain (Google Analytics, pixel) tanpa bertanya.

## 4c. Ponsel (di bawah 768px)

Di ponsel situs memakai bilah menu bawah (`Navbar.tsx`: Beranda, Program, Coba Gratis, Acara, Menu), header ringkas, dan bagian panjang di beranda dibungkus `PhoneCollapse` ("Lihat selengkapnya"). Aturannya:
- Jangan menaruh tombol tetap di dasar layar. Jarak 4rem + `env(safe-area-inset-bottom)` dipakai bilah menu. Tombol melayang diangkat dengan `max-md:!bottom-[...]`.
- Bagian beranda baru yang panjang (lebih dari sekitar 1000px di 390px) dibungkus `<PhoneCollapse collapsedHeight={...}>` di `App.tsx`. Di desktop tampil penuh seperti biasa.
- Teks 9 sampai 11px otomatis menjadi 12px di ponsel (`index.css`). Jangan menulis teks isi di bawah 12px.
- Uji di lebar 390 dan 375 px, bukan hanya 1280.

## 5. Sebelum bilang "selesai"

1. `npm run lint`, `npm run check:i18n`, `npm run build` harus lulus. Jika menyentuh formulir/backend: `npm run test:growth` juga.
2. Buka di browser dan **lihat sendiri** pada 390, 768, dan 1440 px: tidak ada scroll horizontal, tidak ada teks terpotong, kartu sejajar, mode gelap tidak rusak.
3. Klik tombol yang kamu buat dan pastikan benar-benar bekerja (jangan hanya melihat tampilannya).
4. Laporkan apa adanya: apa yang diubah, file mana, apa yang diuji, apa yang gagal atau belum diuji. Jangan mengklaim lulus jika tidak dijalankan.

## 6. Hal yang sering salah (sudah terjadi)

- Panel yang terbuka di bagian bawah halaman sehingga klik tampak tidak berfungsi: arahkan layar ke panel saat dibuka.
- Menambah blok perbandingan program yang tidak diminta ("Core vs Engineering"): jangan menambah konten di luar permintaan.
- Bendera bahasa memakai bendera yang salah: satu bahasa satu bendera yang benar.
- Nama universitas ditulis di bawah logo padahal diminta logo saja: ikuti permintaan harfiah.
- Elemen `-mt-12` tertutup header: beri `relative z-10`.
- Kartu tahap dengan teks `text-xs` dan tinggi berbeda.
- Mengganti komponen yang sudah baik dengan versi buatan sendiri.

## 7. Catatan penting

- Situs live di Vercel adalah **statis tanpa backend**. Fitur yang menyimpan data (Free Resources, Partner, pendaftaran lomba) hanya aktif saat `npm run dev` atau `VITE_GROWTH_ENABLED=true`. Di live, formulir menampilkan jalur WhatsApp, atau menyimpan ke Google Sheet jika `VITE_HOC_API_URL` diisi.
- Perubahan belum boleh di-push. Pemilik proyek yang memutuskan kapan live.
