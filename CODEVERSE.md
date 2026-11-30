# SPI Codeverse — rilis awal

Discover memakai CodeversePage untuk hero, game unggulan, katalog, dan tahapan belajar. Pemilih program dan rute laporan eksplorasi tetap tersedia. Beranda memakai CodeverseTeaser. Keduanya memakai RoboRushBoard, sehingga preview dirender dari definisi misi yang dimainkan. RoboRush dimuat setelah pemain memilih untuk bermain.

## Skema level dan eksekusi

Setiap level dalam roboRushEngine.ts berupa pasangan judul dan peta. Contoh Stasiun kristal memakai peta `.~*.*.`. Petak pertama adalah titik awal dan petak terakhir adalah portal. Tanda titik adalah pijakan, tilde adalah jurang, dan asterisk adalah kristal. Level 1–5 melatih urutan. Level 6–10 juga menawarkan pengulangan.

Program adalah daftar blok bertipe maju, lompat, ambil, atau ulang. Blok ulang menjalankan aksi sebelumnya dua kali lagi. Editor membatasi program ke 40 blok dan setiap blok menghasilkan maksimal dua langkah simulasi. Simulasi menghasilkan posisi, indeks blok, kristal yang diambil, dan status akhir. Portal terbuka ketika robot berada di petak terakhir dan seluruh kristal telah diambil. Input tersusun dari pilihan blok yang sudah ditentukan. Permainan berjalan lokal di browser tanpa akun atau eksekusi kode dari pengguna.

## Aset

| Aset | Sumber | Penggunaan |
| --- | --- | --- |
| Preview RoboRush | RoboRushBoard dan peta Stasiun kristal di roboRushEngine.ts | Teaser beranda dan hero Discover |
| Sampul Scratch, robotika, dan AI | Tiga entri pertama src/data/resources.json | Promosi beranda, dengan rute /free-resources saat fitur Growth aktif |
| Logo institusi | public/assets/alumni/universities dan inventaris AlumniUniversitySection | Direktori Jelajahi Universitas di beranda, dengan tautan resmi |
| Laporan siswa | asset-originals/student-reports/manifest.json | Sampel anonim internal menunggu persetujuan |

## Verifikasi

- [x] TypeScript dan build produksi berhasil. Vite melaporkan bundel di atas 500 kB.
- [x] Simulasi menyelesaikan 10 misi dan menguji pengulangan, pendaratan di jurang, serta syarat pengambilan kristal.
- [x] Browser menguji filter Data & AI, membuka game melalui hero, menyelesaikan Dermaga, membuka Jembatan, dan menerima umpan balik untuk langkah ke jurang.
- [x] Discover diuji pada viewport 375, 768, dan 1440 px tanpa overflow horizontal.
- [ ] Verifikasi semua rute dan aset situs, uji aksesibilitas lengkap, dan playtest dengan anak.
- [ ] Persetujuan sampel laporan untuk penggunaan publik dan bukti hubungan SPI dengan setiap institusi.
- [ ] Implementasi 11 game katalog lainnya, kode Python, serta editor level. Katalog dan tahapan belajar menandai fitur tersebut sebagai rencana.

## Revisi v5

| Modul | Perubahan |
| --- | --- |
| HeroActivityCollage.tsx | Tiga foto dari arsip SPI InSchool dan Innovation Festival, caption di bawah foto, serta dialog foto penuh yang dapat digunakan dengan keyboard. |
| FreeResourcesPage.tsx | Pratinjau halaman pertama dengan zoom. Tombol unduh memakai formulir yang sudah tersedia. |
| CodeversePage.tsx dan ComputationalThinkingMiniGames.tsx | Lima tantangan berpikir komputasional tersedia melalui katalog, dengan filter usia, kesulitan, dan keterampilan. |
| AILiteracyPopup.tsx dan translations/pages.ts | Badge tanggal pembukaan dan bahasa peluncuran dihilangkan dari promosi popup. Tombol pendaftaran masih menuju /ai-literacy/daftar. |

Pratinjau publik di public/resources/previews menggunakan nama dasar yang sama dengan enam dokumen di public/resources/pdfs. Masing-masing WebP berasal dari halaman pertama PDF dengan sisi panjang maksimum 1400 piksel. Foto galeri mengambil thumbnail dan versi penuh yang sudah tercatat dalam src/data/gallery-manifest.ts.

- [x] Dialog galeri menampilkan foto utuh dan merespons ArrowRight serta Escape pada 375, 768, dan 1440 px, tanpa overflow halaman pada pengukuran tersebut.
- [x] Filter usia menampilkan keadaan kosong. Tantangan pola menampilkan umpan balik benar setelah pemain memilih jawaban.
- [x] Pratinjau Scratch memuat gambar dan merespons kontrol zoom. Enam URL pratinjau mengembalikan WebP.
- [x] TypeScript, pemeriksaan kunci terjemahan yang tersedia, dan build produksi berhasil. Pemeriksaan nama berkas keluaran tidak menemukan sampel atau PDF laporan siswa sumber.
- [ ] Audit WCAG 2.2 AA menyeluruh, matriks viewport lintas rute, dan pengukuran performa lapangan.
- [ ] Izin tayang laporan dan bukti tujuan studi alumni.

## Penempatan dan padanan Python

RoboRush.tsx menambahkan tantangan opsional di misi 6, Jalur ekspres. Program yang membuka portal menggunakan blok ulang mendapat rekomendasi misi 7. Jika pemain belum berhasil, antarmuka menyarankan mencoba lagi atau berlatih di misi 1–5. Pemilih misi tetap terbuka.

roboRushEngine.ts membatasi masukan hingga 40 blok dan menyediakan penjelasan untuk setiap misi. Padanan Python diturunkan dari daftar blok yang sama. Ulangi 2× dipetakan menjadi loop yang memanggil kembali aksi sebelumnya dua kali. Contohnya ditampilkan sebagai teks, tanpa interpreter.

- [x] Simulasi 10 misi, solusi penempatan, padanan Python, dan batas jumlah blok.
- [x] Browser membuka tantangan penempatan, menampilkan padanan Python, menjalankan Lompat dan Ulangi 2×, lalu melanjutkan ke misi 7.
- [x] TypeScript dan build produksi lokal.

