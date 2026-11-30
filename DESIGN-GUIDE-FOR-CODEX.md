# Panduan Desain SPI untuk Codex

Baca seluruh file ini SEBELUM mengubah tampilan apa pun. Aturannya sengaja tegas dan konkret. Ikuti harfiah. Jika ragu, tiru komponen yang sudah ada (lihat "Contoh yang benar"), jangan mengarang gaya baru.

Aturan boleh/tanya/dilarang untuk agent dan template perintah ada di `AGENTS.md` (baca dulu). Dokumen lain: `design.md` (strategi dan konten, panjang), `GROWTH.md` (sistem leads/partner), `CODEVERSE.md`. Panduan ini hanya tentang CARA TAMPILAN DIBUAT.

---

## 0. Tiga aturan yang paling sering dilanggar

1. **Jangan memperkecil teks supaya muat.** Teks isi minimal 14px (`text-sm`). Tidak ada `text-xs` untuk kalimat yang harus dibaca. `text-xs` hanya untuk label kecil (eyebrow, badge, catatan kaki) dan tidak pernah untuk deskripsi. Jika tidak muat, kurangi jumlah kolom atau tumpuk ke bawah, bukan kecilkan huruf.
2. **Jangan membuat "banner kosong".** Setiap blok punya satu pesan, satu tindakan utama, dan satu elemen visual yang bermakna. Gradien polos dengan satu tombol itu jelek.
3. **Jangan mengubah yang tidak diminta.** Jika diminta memperbaiki satu bagian, sentuh hanya file bagian itu. Jangan menghapus fitur, mengganti alur pendaftaran, atau menulis ulang komponen lain.

---

## 1. Identitas

- Nama: **Sekolah Programming Indonesia (SPI)**. Tagline: *Developing Computational Thinking for the AI-Native Generation*. Slogan alur: **Think, Build, Innovate**.
- Nada: ramah, percaya diri, jelas, untuk orang tua dan anak. Bahasa Indonesia baku yang santai. Hindari jargon kosong ("revolusioner", "terbaik se-Indonesia") dan klaim yang tidak bisa dibuktikan.
- Kesan visual: edukasi teknologi premium, bersih, lapang, terang. Seperti Linear/Stripe versi ramah anak. BUKAN neon, BUKAN game murahan, BUKAN template AI generik.

## 2. Token (pakai persis ini)

| Peran | Nilai | Dipakai untuk |
| --- | --- | --- |
| Biru merek | `#1870FF` | tombol utama, tautan, eyebrow, ikon aktif |
| Biru hover | `#1059D4` | hover tombol utama |
| Navy | `#041A5A` | judul, latar blok gelap |
| Navy gelap | `#0B1220` | teks pada latar terang |
| Kuning | `#FFC928` | aksen: lencana, tombol di atas latar navy, angka tahap |
| Biru muda | `#EEF4FF`, `#EAF1FF`, `#F4F8FF`, `#F7F9FE` | latar ikon, chip, section selang-seling |
| Garis | `#DCE7FB`, `#E3EAF8`, `border-slate-200` | border kartu dan input |
| Teks isi | `text-slate-600` (terang), `text-blue-100` (di atas navy) | paragraf |
| Sukses | `emerald-600`, tombol WhatsApp `#16A34A` | konfirmasi |
| Galat | `red-600`, latar `red-50` | pesan error |

Dilarang: warna baru di luar tabel (ungu, oranye, hijau neon) kecuali untuk sampul/ilustrasi yang memang berwarna. Maksimal 2 warna aksen per blok (biru + kuning).

Font: **Plus Jakarta Sans** (sudah dimuat). Jangan impor font lain. Judul `font-extrabold`/`font-black`, isi `font-medium`/normal.

## 3. Skala tipografi

| Elemen | Kelas Tailwind |
| --- | --- |
| H1 halaman | `text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight` |
| H2 section | `text-3xl sm:text-4xl font-extrabold leading-tight tracking-tight text-balance` |
| H3 kartu | `text-lg font-black` (atau `font-extrabold`) |
| Eyebrow (label di atas judul) | `text-xs font-black uppercase tracking-[0.14em] text-[#1870FF]` |
| Paragraf | `text-base leading-relaxed` (isi kartu boleh `text-sm`) |
| Catatan kaki | `text-xs text-slate-500` |

Judul panjang pakai `text-balance`. Jangan lebih dari 3 baris judul di desktop.

## 4. Spasi dan tata letak

- Container: `mx-auto max-w-6xl px-4 sm:px-6` (halaman lebar `max-w-7xl`).
- Jarak antar section: `py-14 sm:py-20`. Jarak judul ke isi: `mt-8` sampai `mt-10`.
- Grid: gunakan `gap-4 sm:gap-6`. Kartu dalam satu baris HARUS sama tinggi (grid stretch atau `h-full`). Jangan biarkan satu kartu lebih pendek dari tetangganya.
- Radius: kartu `rounded-2xl`/`rounded-3xl`, blok besar `rounded-[28px]`, tombol `rounded-xl`.
- Bayangan: halus. Contoh `shadow-[0_18px_40px_-28px_rgba(4,26,90,0.45)]`. Dilarang bayangan hitam pekat.
- Ruang putih itu fitur. Jangan memadatkan.
- Tata letak mobile dulu: tulis versi 390px, lalu `sm:`/`lg:` untuk melebar.

## 5. Komponen baku

**Tombol utama**: `h-12 px-6 rounded-xl bg-[#1870FF] hover:bg-[#1059D4] text-white font-bold` + `focus-visible:ring-2 focus-visible:ring-[#1870FF] focus-visible:ring-offset-2` + `cursor-pointer`. Di atas latar navy, tombol utama boleh kuning (`bg-[#FFC928] text-[#041A5A]`). Satu tombol utama per blok.
**Tombol sekunder**: border 2px biru, teks biru, hover terisi biru.
**Kartu**: `rounded-2xl border border-[#E3EAF8] bg-white p-5` + hover `-translate-y-1` dan bayangan. Isi: ikon/gambar, judul, 1 kalimat, (opsional) tautan.
**Input**: pakai `inputClass` dan `Field` dari `src/features/growth/ui.tsx`. Label di atas, error di bawah dengan `role="alert"`, tinggi 48px.
**Modal/popup**: pakai `Dialog` dari `src/features/growth/Dialog.tsx` (Escape, fokus terjebak, kunci scroll sudah ditangani). Popup pembuka memakai `OpeningPopup.tsx` dengan slide di `InfoSlides.tsx`: gambar di atas, eyebrow, judul, teks, SATU tombol.
**Blok gelap (navy)**: `rounded-[28px] bg-[#041A5A]` atau gradien `from-[#041A5A] to-[#1870FF]`, teks putih, deskripsi `text-blue-100` (bukan `text-xs`), kartu di dalamnya `bg-white/10 ring-1 ring-white/15`.
**Ikon**: `lucide-react`, ukuran 16/20/24, selalu `aria-hidden="true"` jika dekoratif.

## 6. Pola bagian halaman (cara yang benar)

- **Banner ajakan/teaser**: dua kolom. Kiri: eyebrow, judul, 1 paragraf, 2-3 chip fakta, 1 tombol. Kanan: visual nyata (preview game, sampul, foto), dibingkai seperti jendela/kartu. Contoh: `CodeverseTeaser` di `src/components/discover/CodeversePage.tsx`.
- **Dinding logo**: kartu seragam (kotak logo `h-16`/`h-[72px]` + nama di bawah), `flex flex-wrap justify-center`, nama TIDAK dipotong (tanpa `line-clamp`). Logo `object-contain`, bukan `object-cover`. Contoh: `AlumniUniversitySection.tsx`.
- **Alur bertahap (stepper)**: ikon bulat bernomor + garis penghubung + kartu isi dengan tinggi sama. Di mobile jadi vertikal dengan garis di kiri. Contoh: `ComputationalThinkingSection.tsx` (blok "Alur Filosofi Belajar SPI").
- **Halaman pendaftaran acara**: header terang + kartu kiri (poster, tanggal, fakta) + kartu kanan (formulir). Contoh: `HourOfCodeRegisterPage.tsx`.
- **Video vertikal (9:16)**: bingkai ponsel `max-w-[320px]` di samping teks, bukan dilebarkan penuh. Contoh: `AchievementVideoSection.tsx`.

## 7. Kesalahan yang pernah terjadi (jangan ulangi)

| Salah | Benar |
| --- | --- |
| Kartu tahap dengan teks `text-xs` dan tinggi tidak sama | Judul `text-lg`, isi `text-sm`, tinggi sama |
| Logo universitas kecil di kotak putih panjang, ukuran tidak seragam | Kartu seragam dengan nama |
| Banner "Mainkan Codeverse" hanya teks + gambar mini di pojok | Dua kolom, chip fakta, preview dalam bingkai |
| Popup berisi gambar tanpa gaya, tombol tanpa kelas, tanpa jarak | Pakai pola slide `InfoSlides.tsx` |
| Mengganti komponen yang sudah bagus dengan versi buatan sendiri | Perluas komponen yang ada (mis. tambah slide ke `OpeningPopup`) |
| Elemen `-mt-12` tertutup header | Beri `relative z-10` pada pembungkus yang menimpa |
| Teks terpotong (`line-clamp`) pada nama/judul penting | Biarkan membungkus |
| Panel yang terbuka di bawah semua kartu, klik tampak tidak berbuat apa-apa | Gulirkan layar ke panel saat dibuka |
| Menambah blok yang tidak diminta (mis. perbandingan Core vs Engineering) | Kerjakan hanya yang diminta |
| Nama universitas di bawah logo padahal diminta logo saja | Ikuti permintaan harfiah |
| Bendera bahasa yang sama untuk beberapa bahasa | Satu bahasa, satu bendera yang benar |

## 8. Gambar, video, aset

- Semua gambar situs **WebP**. Poster PNG/JPG dikonversi (kualitas 82-88). Simpan di `public/assets/...`, rujuk lewat `asset('assets/...')` dari `src/constants/assets.ts` (jangan tulis path mutlak `/assets/...`, base URL berbeda di Vercel dan GitHub Pages).
- Gambar yang di bawah lipatan: `loading="lazy" decoding="async"` dan beri `width`/`height`.
- Foto anak masuk galeri hanya lewat `scripts/gallery_pipeline.py` (watermark, nama acak). Jangan menaruh foto asli di `public/`.
- Video: `<video controls playsInline preload="none" poster=...>`, tanpa autoplay bersuara.
- Jangan menaruh file besar atau data pribadi (xlsx, PDF laporan siswa, CSV pendaftar) di folder yang ikut deploy.

## 9. Teks dan i18n

- Teks yang dipakai lewat `t('kunci')` WAJIB punya `id`, `en`, `zh` (jalankan `npm run check:i18n`). Teks tetap di komponen boleh Indonesia saja, tetapi label menu, judul SEO, dan label popup harus tiga bahasa.
- Jangan mengarang fakta: tanggal, harga, diskon, nama lomba, nomor telepon, klaim kemitraan. Ambil dari poster/dokumen yang diberikan. Jika tidak ada datanya, tulis netral atau tanyakan.
- Logo institusi: tambahkan catatan bahwa logo bukan klaim kemitraan kecuali ada buktinya.

## 10. Aksesibilitas (wajib)

- Kontras teks minimal 4.5:1. Teks putih hanya di atas navy/biru tua.
- Semua tombol/tautan bisa difokus keyboard, ada `focus-visible` ring.
- Gambar informatif punya `alt` bermakna, dekoratif `alt=""`.
- Area sentuh minimal 44px (tombol `h-11`/`h-12`).
- Hormati `prefers-reduced-motion` (lihat `CodeverseTeaser`: animasi berhenti).
- Formulir: `label` terhubung ke input, error pakai `role="alert"`, `aria-invalid`.

## 11. Alur kerja wajib untuk setiap perubahan tampilan

1. Baca komponen yang akan diubah dan satu komponen contoh yang mirip (bagian 6).
2. Ubah SEDIKIT file. Jangan menyentuh route, backend, atau alur pendaftaran kecuali diminta.
3. Jalankan:
   ```bash
   npm run lint
   npm run check:i18n
   npm run build
   ```
4. Buka di browser dan **lihat sendiri** pada lebar 390, 768, dan 1440 px:
   - tidak ada scroll horizontal (`document.documentElement.scrollWidth <= clientWidth`),
   - tidak ada teks terpotong atau menumpuk,
   - kartu sejajar tinggi sama,
   - tombol utama jelas satu per blok,
   - mode gelap tidak rusak jika komponen memakai `dark:`.
5. Jika menyentuh formulir/backend: `npm run test:growth` harus lulus.
6. Jangan mengklaim selesai sebelum langkah 3-5 dijalankan. Laporkan apa adanya jika ada yang gagal.

## 12. Larangan keras

- Jangan `git push`, `publish:live`, atau mengubah branch tanpa diminta.
- Jangan menghapus atau menimpa file data (`data/*.json`, `data/*.csv`, `server/database.sqlite`).
- Jangan menaruh kata sandi, token, atau data pribadi di kode atau chat.
- Jangan mengirim formulir di situs live atau mengirim data uji ke layanan eksternal.
- Jangan menambah dependensi besar (animasi 3D, UI kit) tanpa alasan. Situs memakai React 19, Vite, Tailwind v4, `motion`, `lucide-react`.
- Jangan membuat file `.md` baru selain diminta.

## 13. Peta cepat proyek

| Hal | Lokasi |
| --- | --- |
| Rute dan susunan beranda | `src/App.tsx` |
| Menu | `src/components/Navbar.tsx` |
| Popup pembuka | `src/components/common/OpeningPopup.tsx`, `InfoSlides.tsx` |
| Acara dan poster | `src/data/spiEvents.ts`, `src/components/pages/EventsPage.tsx` |
| Pendaftaran lomba | `src/components/pages/HourOfCodeRegisterPage.tsx` |
| Free Resources, Partner | `src/features/resources`, `src/features/partner`, `GROWTH.md` |
| Backend lokal (Express) | `server/index.js`, `server/growth/` |
| Galeri | `scripts/gallery_pipeline.py`, `src/data/gallery-manifest.ts` |
| Terjemahan | `src/i18n/translations/*.ts` |
| Konfigurasi (WhatsApp, API) | `src/constants/config.ts` |

Catatan penting: situs live di Vercel adalah **statis tanpa backend**. Fitur yang menyimpan data (Free Resources, Partner, pendaftaran lomba) hanya aktif saat `npm run dev` atau jika `VITE_GROWTH_ENABLED=true`. Di live, formulir menampilkan jalur WhatsApp.
