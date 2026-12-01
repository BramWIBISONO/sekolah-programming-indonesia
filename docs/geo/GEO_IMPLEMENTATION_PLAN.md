# Rencana implementasi

1. P0 — Setelah disetujui, audit src/App.tsx, src/utils/seo.ts, src/constants/seo.ts dan konfigurasi hosting untuk metadata dan noindex yang benar pada respons awal. Uji HTML tanpa JavaScript serta perilaku interaktif.
2. P1 — Audit public/sitemap.xml terhadap route publik aktual, artikel, noindex dan status produksi. Gunakan lastmod hanya jika tanggal perubahan terverifikasi. Validasi XML dan semua URL.
3. P1 — Verifikasi data di index.html dan konten About sebelum memperluas schema. Uji JSON-LD dan kesesuaian dengan teks terlihat.
4. P1 — Periksa navigasi, tautan HTML, status 404 dan konten awal pada halaman prioritas.
5. P2 — Siapkan halaman cabang dan artikel berdasarkan data serta persetujuan pemilik.

Kriteria umum: tidak menghilangkan fungsi, tidak mengubah data yang belum terverifikasi, dan setiap perubahan melewati lint, i18n, build serta uji browser.
