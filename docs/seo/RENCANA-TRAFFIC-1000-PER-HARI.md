# Rencana menuju 1.000 pengunjung dan 100 klik per hari

Disusun 10 Desember 2026.

## Target dan hitungannya

- **1.000 pengunjung/hari ≈ 30.000/bulan.** Untuk situs kursus lokal yang masih baru di mesin pencari, angka ini hampir tidak mungkin dicapai dari Google saja dalam 1–2 bulan. Realistisnya, target ini dicapai dari **gabungan beberapa sumber**, seperti tabel di bawah.
- **100 klik/hari** berarti 10% pengunjung menekan tombol penting (Coba Gratis, WhatsApp, formulir ebook, Penasihat Program). Situs sudah menghitung klik ini lewat click tracker, dan rasio ini wajar dicapai.

| Sumber | Target/hari | Siapa yang mengerjakan |
|---|---|---|
| Google & Bing organik (halaman kota, artikel, program) | 250–400 setelah 3–6 bulan | Situs (sudah disiapkan) + konten rutin |
| Google Business Profile (5 cabang) dan Maps | 50–150 | Pemilik SPI |
| Iklan Google / Microsoft / ChatGPT | 200–400 (± Rp150–250 rb/hari) | Pemilik SPI, lihat [rencana iklan](../iklan-ai/RENCANA-IKLAN-AI.md) |
| Instagram, TikTok, YouTube (tautan di bio + konten rutin) | 100–250 | Tim konten |
| WhatsApp broadcast orang tua, sekolah mitra, acara | 50–150 | Tim cabang |
| Jawaban AI (ChatGPT, Gemini, Copilot, Claude, Perplexity) | naik pelan-pelan | Situs (sudah disiapkan) + sebutan pihak ketiga |

## Yang sudah dipasang di situs (live)

- **5 halaman cabang**, satu per kota: `/kursus-coding-anak-jakarta-barat`, `-surabaya`, `-malang`, `-solo`, `-yogyakarta`. Isinya alamat, kurikulum, cara mulai, dan FAQ. Data terstruktur sekolah lokal, FAQ, dan breadcrumb juga dipasang. Footer menautkan kelimanya.
- **5 artikel panduan baru** untuk pertanyaan yang sering dicari orang tua: usia mulai coding, Scratch atau Python, cara memilih kursus, robotik, dan online atau tatap muka.
- **Isi artikel bisa dibaca mesin pencari dan AI tanpa JavaScript.** Sebelumnya hanya judulnya yang terbaca. Data BlogPosting juga dipasang.
- **Sitemap dibuat otomatis** setiap kali situs dibangun (49 halaman).
- `llms.txt` dan `robots.txt` mengizinkan dan mengarahkan crawler AI.
- Tampilan HP lebih ringan dan halaman berganti dengan mulus. Ini membantu Core Web Vitals dan membuat pengunjung lebih lama di situs.

## Yang harus dilakukan pemilik SPI (paling berdampak)

1. **Google Search Console**: tambahkan domain, kirim `https://www.sekolahprogrammingindonesia.com/sitemap.xml`, lalu minta pengindeksan untuk 5 halaman kota dan 5 artikel baru.
2. **Bing Webmaster Tools**: impor dari Search Console (satu klik). Ini memengaruhi Copilot dan ChatGPT search.
3. **Google Business Profile untuk 5 cabang**: nama persis "Sekolah Programming Indonesia {Kota}", kategori sekolah pemrograman komputer, dan situs web diarahkan ke halaman kota masing-masing, bukan beranda. Tambahkan foto kelas dan minta ulasan orang tua (target 10 ulasan per cabang).
4. **Tautan di bio Instagram/TikTok** ke `/discover?utm_source=instagram&utm_medium=social` (Penasihat Program). Tautan ini paling mudah menghasilkan interaksi.
5. **Satu artikel baru per minggu** dari pertanyaan nyata orang tua di WhatsApp. Kirim judul dan poin-poinnya, nanti dibantu ditulis dan dipasang.
6. **Disebut di situs lain**: liputan media lokal, daftar "kursus coding anak di {kota}", dan profil di sekolah mitra. AI lebih sering mengutip sumber pihak ketiga daripada situs sendiri.

## Cara mengukur (cek setiap Senin)

- Pengunjung dan klik harian: laporan click tracker (Apps Script), setelah URL-nya dipasang.
- Kata kunci dan halaman yang tampil: Search Console › Performa.
- Sebutan oleh AI: tanyakan ke ChatGPT, Gemini, Copilot, dan Claude, misalnya "kursus coding anak di Surabaya". Ulangi 3 kali per platform, lalu catat berapa kali SPI disebut.
