# Pendaftaran Gerakan AI Literacy Indonesia: panduan deploy

Website mengirim pendaftaran ke sebuah **Google Apps Script Web App**. Script ini menulis ke worksheet **AI Literacy** di spreadsheet yang sudah ada, membatasi pendaftaran sampai 300 peserta, dan mencegah email ganda.

File: `apps-script/ai-literacy-registration.gs`

## Yang perlu disiapkan

- Akses edit ke spreadsheet pendaftaran (ID `1E4vP3G_pCZ6kROdmfJ0jkVenNLxoEA5uUdJysVqSlpo`). Script akan berjalan di akun Google yang melakukan deploy, jadi gunakan akun SPI yang berhak mengedit spreadsheet itu.
- Link undangan grup WhatsApp dari admin SPI. Link ini **tidak** ditulis di kode. Anda akan memasukkannya di langkah 4.

## 1. Pasang script

1. Buka spreadsheet pendaftaran, lalu pilih **Extensions > Apps Script**.
2. Hapus isi file default, lalu tempel seluruh isi `ai-literacy-registration.gs`. Simpan.
3. Di dropdown fungsi, pilih `setupSheet`, lalu klik **Run**. Berikan izin akses saat diminta.
   - Jika worksheet `AI Literacy` belum ada, script membuatnya dengan baris header.
   - Jika sudah ada, header yang kurang ditambahkan di kolom paling kanan. Tidak ada baris yang dihapus atau dipindahkan.
   - Worksheet lain tidak disentuh.
   - Jika worksheet `AI Literacy` sudah ada dengan data lama, pastikan kolom email bernama **Email** dan kolom status (jika ada) bernama **Status Pendaftaran**. Baris lama yang memakai nama kolom lain tidak akan terhitung dalam kuota.

## 2. Deploy sebagai Web App

1. **Deploy > New deployment**, pilih tipe **Web app**.
2. *Execute as*: **Me**.
3. *Who has access*: **Anyone**. Ini diperlukan agar website bisa mengirim pendaftaran. Data tidak bisa dibaca dari URL ini.
4. Klik **Deploy**, lalu salin **Web app URL** (berakhiran `/exec`).

Setiap kali script diubah, buat deployment baru atau kelola versi deployment. Jika tidak, website tetap memakai versi lama.

## 3. Hubungkan website

Di Vercel (Project Settings > Environment Variables), tambahkan:

```
VITE_AI_LITERACY_API_URL = <Web app URL dari langkah 2>
```

Lalu deploy ulang website. Variabel ini dibaca saat build, jadi perubahan tidak berlaku sebelum build ulang.

## 4. Pengaturan admin (Script properties)

Di Apps Script: **Project Settings > Script Properties > Add script property**.

| Property | Nilai | Keterangan |
| --- | --- | --- |
| `WA_GROUP_URL` | `https://chat.whatsapp.com/...` | Link grup. Hanya dikirim setelah pendaftaran berhasil. Bisa juga diatur dengan `aturLinkWhatsAppGroup(url)`. |
| `CAPACITY` | `300` | Opsional. Jika kosong, nilainya 300. Bisa juga diatur dengan `aturKapasitas(n)`. |
| `REGISTRATION_OPEN` | `true` atau `false` | Opsional. Jika kosong, pendaftaran dibuka. |

Untuk membuka atau menutup pendaftaran, jalankan dari editor: `bukaPendaftaran()` atau `tutupPendaftaran()`. Data pendaftar yang sudah ada tidak berubah saat pendaftaran ditutup.

## Aturan yang ditegakkan di server

- **Kuota 300.** Pemeriksaan kuota dan penulisan baris berjalan di dalam satu kunci skrip (`LockService`). Dua permintaan bersamaan untuk slot terakhir tidak bisa keduanya lolos.
- **Satu email, satu pendaftaran.** Email dinormalisasi dengan huruf kecil dan spasi di pinggir dihapus. Titik dan `+tag` tidak digabung, supaya dua alamat yang berbeda tidak dianggap sama.
- **Hanya yang berhasil disimpan yang dihitung.** Upaya yang ditolak tidak ditulis ke spreadsheet. Baris dengan status `Dibatalkan` atau `Ditolak` tidak memakai kuota.
- **Sukses hanya setelah tersimpan.** Website menampilkan pendaftaran berhasil hanya jika server membalas `ok: true` setelah baris ditulis dan di-flush.
- **Nilai dari pengunjung disanitasi.** Teks yang diawali `=`, `+`, `-`, atau `@` diberi awalan `'` supaya tidak dijalankan sebagai rumus.
- **Honeypot.** Kolom tersembunyi yang tidak diisi manusia. Jika terisi, pendaftaran ditolak tanpa disimpan.

## Uji sebelum dibuka untuk publik

Jangan uji dengan data pendaftar sungguhan di spreadsheet utama.

1. Buat salinan spreadsheet (**File > Make a copy**), lalu deploy script di salinan itu sebagai Web App terpisah.
2. Arahkan `VITE_AI_LITERACY_API_URL` ke URL salinan saat menguji di lokal, lalu kembalikan ke URL asli sebelum rilis.
3. Uji: pendaftaran baru, email yang sama dikirim dua kali, form dengan kuota penuh (ubah `CAPACITY` ke angka kecil untuk menguji), dan pendaftaran saat `REGISTRATION_OPEN` = `false`.

## Yang belum bisa diverifikasi dari sisi website

- **Respons dari Web App harus bisa dibaca browser.** Website membaca JSON dari Apps Script dengan `fetch`. Perilaku CORS Apps Script perlu diuji langsung dari website yang sudah di-deploy. Jika respons tidak bisa dibaca, website menampilkan pesan gagal. Pendaftaran bisa saja tersimpan, jadi periksa worksheet sebelum menyebarkan link.
- **Dashboard admin di website belum dibuat.** Admin mengelola lewat Script properties dan fungsi di editor. Dashboard dengan login terpisah adalah pekerjaan berikutnya.
- **Spreadsheet asli belum dibaca oleh saya.** Script mencocokkan kolom berdasarkan nama header. Jika header di worksheet berbeda, kolom baru ditambahkan di kanan dan data lama tetap ada.

---

# Pendaftaran Hour of Code 2026: panduan deploy

Pendaftaran lomba di `/acara/hour-of-code-2026/daftar` disimpan ke **Google Sheet manajemen** (`Management_SPI Jakarta 2026`, ID `1pyBPRTmw4immfzyOyHCdEYcOE4OPmP9LiOGKmHsefac`) lewat Apps Script Web App.

File: `apps-script/hour-of-code-registration.gs`

## Kolom yang ditulis

Worksheet baru bernama **Hour of Code 2026** (dibuat otomatis): Timestamp, Registration ID, Nama Lengkap, Email Anak, Kelas, Kategori Lomba, Email Orang Tua, No HP Orang Tua, Status Follow Up, Submission ID.

Script hanya menambah baris di worksheet itu. Worksheet lain (termasuk `DB Murid JKT`) tidak disentuh, dan data tidak bisa dibaca lewat URL web app.

## Langkah

1. Buka spreadsheet manajemen dengan akun SPI yang berhak mengedit, lalu **Extensions > Apps Script**.
2. Buat file baru, tempel isi `hour-of-code-registration.gs`, simpan.
3. Pilih fungsi `setupSheet`, klik **Run**, dan berikan izin.
4. **Deploy > New deployment > Web app**. *Execute as*: **Me**. *Who has access*: **Anyone**. Salin URL berakhiran `/exec`.
5. Di Vercel, tambahkan environment variable `VITE_HOC_API_URL` dengan URL itu, lalu deploy ulang (variabel dibaca saat build).
6. Uji: buka URL `/exec` di browser. Jawaban `{"ok":true,...}` berarti terpasang.

Jika script diubah, buat versi deployment baru. Selama `VITE_HOC_API_URL` belum diisi, halaman hanya menawarkan pendaftaran lewat WhatsApp (di live), atau menyimpan ke `data/hour_of_code_2026.csv` (saat `npm run dev`).

---

# SPI Holiday Program 2026: Apps Script tersendiri

Holiday Program adalah acara lain, jadi memakai Apps Script **terpisah** dari Hour of Code. Script Hour of Code tidak diubah.

File: `apps-script/holiday-registration.gs`

1. Buka spreadsheet `Management_SPI Jakarta 2026` (ID `1pyBPRTmw4immfzyOyHCdEYcOE4OPmP9LiOGKmHsefac`) > **Extensions > Apps Script**. Itu proyek yang sudah ada untuk Hour of Code. Buat proyek baru: di halaman [script.google.com](https://script.google.com), klik **New project**, beri nama `SPI Holiday Registration`.
2. Hapus isi `Code.gs`, tempel seluruh isi `holiday-registration.gs`, simpan.
3. Pilih fungsi `setupHolidaySheet`, klik **Run**, dan setujui izin (akses spreadsheet dan kirim email). Fungsi ini hanya memastikan worksheet `Holiday Registrations 2026` ada.
4. **Deploy > New deployment > Web app**. *Execute as*: **Me**. *Who has access*: **Anyone**. Salin alamat berakhiran `/exec`.
5. Isi alamat itu ke `VITE_HOLIDAY_API_URL` (di `.env.local` untuk `npm run dev`, dan di Vercel untuk situs live), lalu build ulang.
6. Uji: buka alamat `/exec` di browser. Harus muncul `{"ok":true,"service":"spi-holiday-registration"}`.

Worksheet `Holiday Registrations 2026`, `Holiday Program Settings`, dan `Holiday Dashboard` sudah ada di spreadsheet. Script hanya menambah baris di `Holiday Registrations 2026`.

Email konfirmasi dikirim dari akun Google pemilik script (batas Gmail biasa sekitar 100 email per hari). Jika email gagal, pendaftaran tetap tersimpan dan halaman sukses mengatakannya. Setiap perubahan script perlu **versi penerapan baru**.

---

# Pencatat klik dan kunjungan: Apps Script tersendiri

Mencatat berapa kali tiap tombol atau bagian diklik dan tiap halaman dibuka, per hari, ke spreadsheet `Management_SPI Jakarta 2026`. Hanya hitungan yang dikirim: path halaman, nama bagian, nama tombol, dan angka. Tidak ada cookie, nama, alamat IP, atau isi formulir. Pengunjung yang mengaktifkan Do Not Track atau Global Privacy Control tidak dihitung, begitu juga bot mesin pencari. Halaman `/admin`, `/discover/report`, dan `/holiday/success` tidak dihitung.

File: `apps-script/click-tracker.gs`

1. Di [script.google.com](https://script.google.com) buat **New project**, beri nama `SPI Click Tracker`.
2. Hapus isi `Code.gs`, tempel seluruh isi `click-tracker.gs`, simpan.
3. Pilih fungsi `setupClickTracker`, klik **Run**, setujui izin spreadsheet.
4. **Deploy > New deployment > Web app**. *Execute as*: **Me**. *Who has access*: **Anyone**. Salin alamat `/exec`.
5. Alamat itu dipasang di `src/constants/config.ts` (`CLICK_TRACKER_URL`) atau lewat `VITE_CLICK_TRACKER_URL`. Tanpa alamat, tidak ada yang dihitung. Saat `npm run dev` pun tidak mengirim kecuali `VITE_CLICK_TRACKER_DEV=true`.

## Cara membaca hasil

- **Click Tracker**: ubah tanggal di sel `B2` (isi awal hari ini). Tampil total klik, kunjungan halaman, daftar paling sering diklik (bagian + tombol), klik dan kunjungan per halaman, serta total harian 60 hari terakhir.
- **Click Pivot**: satu baris per tanggal, **satu kolom per bagian > tombol**. Kolom baru muncul sendiri saat ada tombol baru yang diklik.
- **Click Log**: data mentah, satu baris per hari + halaman + bagian + tombol. Jangan diedit.

## Menamai tombol

Tombol diberi nama otomatis dari teks atau `aria-label`-nya, dan bagian dari judul section-nya. Untuk nama yang tetap walau bahasa situs diganti, tambahkan atribut:

```tsx
<button data-track="Coba Kelas Gratis" data-track-section="Menu">...</button>
```

`data-no-track` pada sebuah elemen membuat klik di dalamnya tidak dihitung.

## Batas

Apps Script gratis membatasi jumlah eksekusi per hari. Browser mengirim hitungan sekaligus (tiap 20 detik atau saat halaman ditutup), jadi satu kunjungan biasanya satu kiriman. Script menolak lebih dari 300 kiriman per menit.

---

# Ebook gratis "Berpikir Seperti Programmer": dikirim ke email

Pengunjung mengisi nama dan email di `/ebook`, datanya masuk ke tab `Ebook Leads` di spreadsheet, dan ebook PDF dikirim sebagai lampiran email. PDF **tidak** ada di situs atau GitHub: ia disimpan di Google Drive dan dilampirkan oleh script.

File: `apps-script/ebook-delivery.gs`

1. **Unggah PDF ke Google Drive** (`Berpikir Seperti Programmer - Ebook SPI.pdf`, di akun yang sama dengan pemilik script). Klik kanan > Bagikan > salin tautan. Kode panjang di tautan (antara `/d/` dan `/view`) adalah **ID file**. Tidak perlu dibagikan ke publik: script membacanya sebagai pemilik.
2. Di [script.google.com](https://script.google.com) buat **New project**, beri nama `SPI Ebook Delivery`.
3. Tempel seluruh isi `ebook-delivery.gs` ke `Code.gs`. Ganti baris `const EB_FILE_ID = '';` dengan ID file dari langkah 1. Simpan.
4. Pilih fungsi `setupEbook`, klik **Run**, dan setujui izin (spreadsheet, Drive, kirim email).
5. **Deploy > New deployment > Web app**. *Execute as*: **Me**. *Who has access*: **Anyone**. Salin alamat `/exec`.
6. Buka alamat `/exec` di browser. Harus muncul `{"ok":true,"service":"spi-ebook-delivery","configured":true}`.
7. Pasang alamat itu di `src/constants/config.ts` (`EBOOK_API_URL`) atau `VITE_EBOOK_API_URL`, lalu deploy situs. Tanpa alamat, formulir tetap tampil tetapi tidak bisa mengirim (pengunjung diberi pilihan WhatsApp), dan slide ebook di popup pembuka tidak ditampilkan.

Email dikirim dalam bahasa pengunjung: Indonesia, Inggris, atau Mandarin (kolom `lang` dari formulir; bahasa lain memakai Inggris, Melayu memakai Indonesia). Untuk melihat tampilannya, jalankan `previewEbookEmails` dari editor: tiga contoh email masuk ke inbox akun Anda (tanpa lampiran).
8. Opsional: **Triggers (ikon jam) > Add trigger** untuk fungsi `retryFailedEbookEmails`, setiap jam. Fungsi ini mengirim ulang ebook yang gagal terkirim.

Aturan yang dijaga script: satu alamat email menerima ebook paling banyak sekali per jam dan 5 kali total (formulir tidak bisa dipakai untuk membanjiri inbox orang lain); persetujuan data wajib, persetujuan info program lain terpisah dan opsional; honeypot dan batas waktu isi; tidak ada data yang dikembalikan ke pengunjung.

**Batas email harian:** akun Gmail biasa sekitar 100 email per hari, Google Workspace sekitar 1.500. Jika banyak orang meminta dalam sehari, sisanya berstatus `FAILED` di sheet dan terkirim otomatis oleh trigger di atas keesokan harinya. Halaman memberi tahu pengunjung bahwa tim SPI akan mengirimkannya.

Setelah alamat terpasang, ebook juga menjadi **slide pertama popup pembuka** di beranda, lengkap dengan formulir singkat (nama, email, persetujuan), jadi pengunjung bisa meminta ebook tanpa pindah halaman. Popup tidak muncul di `/ebook`.

Tab `Ebook Leads` berisi nama, email, WhatsApp, usia anak, sumber (UTM), persetujuan, status pengiriman, jumlah kirim, dan `Follow Up Status` untuk tim marketing.

