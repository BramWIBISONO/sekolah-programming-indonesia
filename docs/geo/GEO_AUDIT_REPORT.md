# Audit SEO dan GEO

Tanggal pemeriksaan 1 Desember 2026. Pemeriksaan repository lokal dan akses web publik terbatas.

- Tinggi: HTML awal adalah shell React, dengan konten dan metadata halaman turunan yang bergantung pada JavaScript. Evaluasi prerender untuk URL publik yang penting.
- Tinggi: noindex halaman pribadi diterapkan melalui JavaScript, sementara index.html awal menyatakan index, follow. Verifikasi respons produksi dan gunakan kontrol server saat memungkinkan.
- Sedang: sitemap lokal memuat 19 URL dan tidak memuat /buletin meskipun route dan metadata tersedia. Periksa daftar URL artikel yang benar-benar layak indeks.
- Sedang: seluruh lastmod lokal sama, 2026-10-21. Validitas tanggal per halaman belum terbukti.
- Informasi: browser web mengamati redirect non-www ke www pada beranda. Status HTTP, jalur lain dan semua variasi protokol belum diverifikasi.
- Belum terverifikasi: respons robots.txt dan sitemap.xml produksi tidak dapat diambil dengan alat web. Kegagalan alat bukan bukti file tidak tersedia.
- Testimoni lokal siswa dan guru kosong dan bagian testimoni orang tua mengembalikan null. Kondisi produksi dan izin publikasi belum diverifikasi.
- Belum terverifikasi: DNS, TLS, PageSpeed, CWV lapangan, backlink, Search Console, data cabang, tautan rusak, indexing dan visibilitas AI.

Google menyatakan praktik SEO dasar berlaku untuk fitur AI Search tanpa optimasi khusus yang diwajibkan. https://developers.google.com/search/docs/appearance/ai-features
