# Rencana Iklan SPI di ChatGPT, Gemini/Google, Copilot, dan Claude

Disusun 10 Desember 2026. Akun iklan, pembayaran, dan persetujuan syarat harus dibuat sendiri oleh pemilik SPI. Dokumen ini berisi semua bahan yang perlu ditempel ke sana.

## 1. Ringkasan: apa yang bisa dibeli di mana

| Platform | Bisa pasang iklan? | Lewat apa | Catatan |
|---|---|---|---|
| **ChatGPT** | Ya | ChatGPT Ads Manager (self-serve) | Indonesia dilaporkan masuk daftar negara self-serve sejak 23 Sep 2026; anggaran minimum dilaporkan sekitar 25 USD/hari. Cek ulang di Help Center OpenAI sebelum daftar, karena sebagian besar info ini berasal dari pihak ketiga. |
| **Gemini (aplikasi)** | Belum | — | Aplikasi Gemini belum menampilkan iklan. |
| **Google AI Overviews & AI Mode** | Ya | Google Ads biasa (Search / Performance Max) | Iklan di AI Overviews berlaku di Indonesia sejak Des 2025. Tidak ada kampanye khusus: kampanye Search dengan broad match + AI Max yang memenuhi syarat ikut tampil. |
| **Microsoft Copilot** | Ya | Microsoft Advertising | Iklan Search di Bing otomatis bisa tampil di Copilot. Bisa impor kampanye Google Ads. |
| **Claude** | Tidak | — | Anthropic menyatakan Claude bebas iklan (4 Feb 2026). Satu-satunya jalan adalah GEO organik, yang sudah dipasang di situs (llms.txt, robots.txt, halaman statis, FAQ & Course JSON-LD). |

Sumber: [airops](https://www.airops.com/blog/does-chatgpt-have-ads), [everything-pr](https://everything-pr.com/chatgpt-ads-advertiser-guide), [redclawey](https://redclawey.com/en/blog/chatgpt-ads-countries/), [inpromptads](https://www.inpromptads.com/blog/chatgpt-ads-eligibility/), [anthropic.com](https://www.anthropic.com/news/claude-is-a-space-to-think), [The Register](https://www.theregister.com/2026/02/04/anthropic_no_advertising_in_claude/), [Search Engine Land](https://searchengineland.com/google-corrects-report-claiming-ads-are-coming-to-gemini-in-2026-465856), [rebbel.ai](https://rebbel.ai/guides/gemini-ads), [thrad.ai](https://www.thrad.ai/content/how-to-advertise-on-gemini-the-honest-landscape).

## 2. Urutan yang disarankan

1. **Minggu 1: Google Ads** (paling murah untuk mulai, ikut tampil di AI Overviews / AI Mode, dan datanya paling lengkap).
2. **Minggu 2: Microsoft Advertising**: impor kampanye Google (menu *Import → Google Ads*), lalu turunkan anggaran.
3. **Minggu 3–4: ChatGPT Ads**: setelah tahu kata kunci dan iklan mana yang menghasilkan pendaftaran di Google.
4. **Terus-menerus: GEO untuk Claude, Perplexity, dan semua AI**: lihat bagian 7.

Saran anggaran awal (uji 30 hari):

| Platform | Per hari | 30 hari |
|---|---|---|
| Google Ads | Rp 150.000 | Rp 4,5 juta |
| Microsoft Ads | Rp 50.000 | Rp 1,5 juta |
| ChatGPT Ads | ±25 USD (cek minimum terbaru) | ±750 USD |

Kalau anggaran terbatas, jalankan Google Ads saja selama bulan pertama.

## 3. Konversi yang harus dilacak (wajib sebelum iklan jalan)

Situs sudah punya tujuan konversi yang jelas. Pasang tag konversi untuk:
- **Kirim formulir Coba Kelas Gratis** (konversi utama).
- **Kirim formulir ebook gratis** (konversi sekunder, nilai lebih rendah).
- **Klik tombol WhatsApp** (konversi sekunder).

Tanpa ini, Google dan ChatGPT tidak bisa belajar siapa yang benar-benar mendaftar.

## 4. Tautan landing dengan UTM

Pakai tautan ini persis, supaya sumber pendaftar terbaca di laporan.

| Tujuan | Platform | URL |
|---|---|---|
| Coba kelas gratis | Google | `https://www.sekolahprogrammingindonesia.com/classes?utm_source=google&utm_medium=cpc&utm_campaign=trial_2027q1` |
| Coba kelas gratis | Microsoft/Copilot | `https://www.sekolahprogrammingindonesia.com/classes?utm_source=bing&utm_medium=cpc&utm_campaign=trial_2027q1` |
| Coba kelas gratis | ChatGPT | `https://www.sekolahprogrammingindonesia.com/classes?utm_source=chatgpt&utm_medium=cpc&utm_campaign=trial_2027q1` |
| Bingung pilih program | Semua | `https://www.sekolahprogrammingindonesia.com/discover?utm_source={platform}&utm_medium=cpc&utm_campaign=advisor_2027q1` |
| Ebook gratis (orang tua) | Semua | `https://www.sekolahprogrammingindonesia.com/ebook?utm_source={platform}&utm_medium=cpc&utm_campaign=ebook_2027q1` |
| Kerja sama sekolah | Google, Microsoft | `https://www.sekolahprogrammingindonesia.com/school-partnership?utm_source={platform}&utm_medium=cpc&utm_campaign=inschool_2027q1` |

Ganti `{platform}` dengan `google`, `bing`, atau `chatgpt`.

## 5. Kata kunci

**Grup A: Orang tua mencari kursus (prioritas)**
`kursus coding anak`, `les coding anak`, `sekolah programming anak`, `kursus robotik anak`, `les robotik anak`, `kursus scratch anak`, `kursus python anak`, `belajar coding untuk anak`, `kursus ai untuk anak`, `kelas coding online anak`

**Grup B: Lokasi (satu kampanye per kota, radius 15 km dari cabang)**
`kursus coding anak jakarta barat`, `kursus coding anak surabaya`, `kursus coding anak malang`, `kursus coding anak solo`, `kursus coding anak yogyakarta` (ditambah variasi "les robotik …" dan "sekolah programming …").

**Grup C: Remaja & dewasa**
`kursus python remaja`, `kursus web development`, `kursus data science`, `kursus ai untuk pemula`, `kursus software engineering`

**Grup D: Sekolah (SPI InSchool)**
`ekstrakurikuler coding`, `ekstrakurikuler robotik sekolah`, `kurikulum koding dan kecerdasan artifisial`, `pelatihan guru coding`, `lab robotik sekolah`

**Kata kunci negatif (wajib)**
`gratis download`, `pdf`, `lowongan`, `kerja`, `gaji`, `skripsi`, `jurnal`, `crack`, `apk mod`, `game online`, `cheat`

Untuk ChatGPT Ads, platform memakai topik/konteks percakapan, bukan daftar kata kunci yang persis. Masukkan Grup A dan C sebagai topik, misalnya "belajar coding untuk anak", "kursus robotik", "memilih les programming".

## 6. Teks iklan

Aturan: judul maks 30 karakter, deskripsi maks 90 karakter (Google & Microsoft). Semua klaim di bawah bisa dibuktikan di situs. Jangan tambahkan angka (jumlah siswa, persentase kelulusan, juara) yang belum punya bukti tertulis.

### Bahasa Indonesia (utama)

**Judul (pilih 10–15 untuk Responsive Search Ad)**
1. Kursus Coding Anak 4–18 Tahun
2. Coba Kelas Gratis di SPI
3. Sekolah Programming Indonesia
4. Les Robotik & Coding Anak
5. Scratch, Python, AI, Robotik
6. Kelas Online & Tatap Muka
7. Cabang di 5 Kota
8. Belajar Coding Lewat Proyek
9. Mulai dari Usia 4 Tahun
10. Bingung Pilih Kelas? Tes Dulu
11. Ebook Gratis untuk Orang Tua
12. Kurikulum Bertahap per Usia
13. Mentor Mendampingi Tiap Kelas
14. Dari Game ke Aplikasi Nyata
15. Daftar Trial Hari Ini

**Deskripsi**
1. Anak belajar coding, robotik, dan AI lewat proyek nyata. Coba kelas pertama gratis.
2. Kelas tatap muka di Jakarta Barat, Surabaya, Malang, Solo, Yogyakarta, atau online.
3. Jawab 10 pertanyaan singkat, dapatkan rekomendasi kelas yang pas untuk usia anak.
4. Dari Scratch dan Lego untuk usia dini sampai Python, web, IoT, dan data science.

### English

**Headlines**: Coding Classes for Kids · Free Trial Class at SPI · Robotics & AI for Kids · Online or In-Person Classes · Scratch, Python & Robotics · Ages 4 to 18
**Descriptions**:
1. Kids learn coding, robotics and AI through real projects. The first class is free.
2. Classes in Jakarta Barat, Surabaya, Malang, Solo, Yogyakarta, or online from home.

### 中文

**标题**: 少儿编程课程 · 免费试听一节课 · 机器人与 AI 课程 · 线上或线下上课 · Scratch 与 Python 课程
**描述**:
1. 孩子通过真实项目学习编程、机器人和 AI。首节课免费试听。
2. 雅加达西区、泗水、玛琅、梭罗、日惹设有分校，也可在线上课。

### ChatGPT Ads (format percakapan)

ChatGPT menampilkan iklan sebagai kartu bersponsor di bawah jawaban. Gunakan nada membantu, bukan menjual keras.
- **Judul**: Bingung memilih kelas coding untuk anak?
- **Teks**: Jawab 10 pertanyaan singkat dan dapatkan rekomendasi kelas SPI sesuai usia, minat, dan pengalaman anak. Kelas pertama gratis.
- **Tombol**: Lihat rekomendasi → arahkan ke tautan `advisor_2027q1` di atas.

Versi kedua:
- **Judul**: Ebook gratis: Berpikir Seperti Programmer
- **Teks**: 30 halaman dan 6 aktivitas tanpa komputer untuk melatih logika anak di rumah. Dikirim ke email.
- **Tombol**: Kirim ebook → tautan `ebook_2027q1`.

## 7. Claude, Perplexity, dan AI lain tanpa iklan (GEO)

Yang sudah dipasang di situs:
- `llms.txt` berisi ringkasan lengkap SPI (program, kurikulum, cabang, kontak).
- `robots.txt` mengizinkan GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Google-Extended, Bingbot.
- Isi halaman bisa dibaca tanpa JavaScript, plus data terstruktur FAQ, Course, dan cabang (EducationalOrganization).

Yang perlu dilakukan pemilik SPI (paling berpengaruh, karena AI lebih sering mengutip sumber pihak ketiga daripada situs sendiri):
1. **Google Business Profile** untuk kelima cabang: nama sama persis, kategori "Sekolah pemrograman komputer", foto kelas, jam buka, dan minta ulasan dari orang tua.
2. **Bing Places** untuk kelima cabang (dipakai Copilot dan ChatGPT search).
3. **Daftar di direktori pendidikan dan media lokal**: artikel liputan, daftar "kursus coding anak di [kota]".
4. **Video YouTube** untuk pertanyaan umum ("cara memilih kursus coding anak", "Scratch atau Python dulu?"), lengkap dengan transkrip dan deskripsi.
5. **Cek bulanan**: tanyakan ke ChatGPT, Claude, Gemini, Copilot, dan Perplexity, misalnya "kursus coding anak di Surabaya yang bagus apa?". Catat apakah SPI disebut, dan siapa pesaing yang disebut.

## 8. Checklist pemilik SPI

- [ ] Buat akun Google Ads, pasang tag konversi (bagian 3), buat kampanye Search Grup A + B.
- [ ] Impor ke Microsoft Advertising.
- [ ] Cek syarat ChatGPT Ads untuk Indonesia, daftar, buat 2 iklan di bagian 6.
- [ ] Klaim/rapikan Google Business Profile dan Bing Places untuk 5 cabang.
- [ ] Setelah 14 hari: hentikan kata kunci dengan biaya tinggi dan nol pendaftaran; pindahkan anggaran ke yang menghasilkan.
