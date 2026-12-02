# SPI Holiday Program 2026: dokumentasi

Halaman pendaftaran Python Bootcamp dan AI Bootcamp, 21–23 Desember 2026, di dalam situs SPI yang sudah ada.

## Alamat

| Alamat | Isi |
| --- | --- |
| `/holiday` | Kedua program, harga, formulir pendaftaran, FAQ |
| `/holiday/python` | Halaman yang sama, Python Bootcamp terpilih |
| `/holiday/ai` | Halaman yang sama, AI Bootcamp terpilih (canonical ke `/holiday`) |
| `/holiday/success` | Konfirmasi setelah data benar-benar tersimpan (noindex) |

Parameter `utm_*` dibaca saat halaman dibuka, disimpan di sessionStorage (hanya data kampanye), lalu ikut tersimpan di spreadsheet.

## Arsitektur

```
Browser (React)  --POST text/plain-->  Apps Script web app (khusus Holiday)  -->  Google Sheet "Holiday Registrations 2026"
                                          |                       (+ email konfirmasi via MailApp)
                                          +-- validasi ulang, ID, duplikat, kunci skrip
```

Situs live di Vercel adalah statis tanpa server. Karena itu penyimpanan memakai Google Apps Script. Holiday adalah acara lain, jadi punya Apps Script **sendiri** dengan alamat sendiri (`VITE_HOLIDAY_API_URL`), terpisah dari Hour of Code yang tidak diubah. Alamat bawaannya ada di `src/constants/config.ts` (alamat ini publik, dipanggil browser); kalau dikosongkan, formulir tidak ditampilkan dan pengunjung diarahkan ke WhatsApp. Tidak ada kunci Google di browser maupun di repo.

Jalur yang disebut dalam brief (Google Sheets API dengan service account, `/api/holiday/register`) tidak dipakai karena memerlukan server dan kunci rahasia yang belum tersedia. Jika nanti ada server, `HolidayForm.tsx` cukup mengganti alamat tujuan.

| File | Tugas |
| --- | --- |
| `src/features/holiday/content.ts` | Data program, harga, template WhatsApp, aturan validasi (tanpa dependensi, ikut diuji) |
| `src/features/holiday/HolidayPage.tsx` | Halaman utama dan dua rute program |
| `src/features/holiday/HolidayForm.tsx` | Formulir 7 langkah |
| `src/features/holiday/HolidaySuccessPage.tsx` | Halaman konfirmasi |
| `src/features/holiday/HolidayImage.tsx` | Bingkai gambar + daftar aset (placeholder) |
| `src/features/holiday/tracking.ts` | UTM, event analitik, hasil pendaftaran terakhir (di memori) |
| `apps-script/holiday-registration.gs` | Server: validasi, ID, duplikat, tulis ke sheet, email |
| `scripts/test-holiday.mjs` | Pengujian (`npm run test:holiday`) |
| `scripts/generate-holiday-qr.mjs` | Pembuat QR (`npm run holiday:qr`) |

## Yang dijamin server (`holiday-registration.gs`)

- Semua isian divalidasi ulang. Field di luar daftar (mis. `payment_status`, `amount_due`, `registration_status`) ditolak.
- ID pendaftaran (`SPI-HOL26-PY-XXXXXX` / `SPI-HOL26-AI-XXXXXX`), timestamp, usia pada 21 Desember 2026, status awal, dan versi persetujuan dibuat di server. Harga tidak pernah diterima dari browser.
- Satu permintaan diproses satu per satu (kunci skrip), jadi ID unik dan tidak ada baris ganda.
- Kunci idempotensi: kirim ulang (klik ganda, koneksi putus) mengembalikan pendaftaran pertama dan tidak membuat baris baru.
- Duplikat: nama (dinormalisasi) + tanggal lahir + WhatsApp orang tua + program. Satu orang tua boleh mendaftarkan beberapa anak. Respons duplikat tidak memuat data peserta lain.
- Sukses dilaporkan hanya setelah baris ditulis dan dibaca kembali.
- Sel ditulis sebagai teks biasa, jadi `=HYPERLINK(...)` atau `+SUM(...)` tidak pernah dihitung sebagai rumus.
- Honeypot, batas isi form minimal 3 detik, dan batas 40 pendaftaran per menit.
- Email konfirmasi (EMAIL_01) hanya jika email diisi. Email gagal tidak menggagalkan pendaftaran.

## Panduan CSO

Buka spreadsheet `Management_SPI Jakarta 2026`:

- **Holiday Registrations 2026**: satu baris per pendaftar. Kolom U–AE adalah milik admin, diisi lewat dropdown:
  - Price Category: `PENDING` (awal), `EARLY_BIRD`, `NORMAL`
  - Payment Status: `UNPAID` (awal), `PENDING_VERIFICATION`, `PAID`, `REFUNDED`
  - Registration Status: `NEW` (awal), `CONTACTED`, `AWAITING_PAYMENT`, `CONFIRMED`, `CANCELLED`, `WAITLIST`, `COMPLETED`
  - Follow Up Status: `PENDING` (awal), `FOLLOW_UP_1/2/3`, `RESPONDED`, `COMPLETED`, `NO_RESPONSE`
  - Isi juga Amount Due, Amount Paid, Payment Date, Payment Method, Last Follow Up, PIC, Notes.
- Kolom A–T dan AF–AS dilindungi dengan peringatan. Ubah hanya untuk membetulkan salah ketik.
- **Holiday Program Settings**: harga, kuota Early Bird, jadwal, dan daftar hal yang belum dikonfirmasi.
- **Holiday Dashboard**: ringkasan otomatis, kuota Early Bird per program, uang, sumber pemasaran, tren harian, sekolah/kelas/domisili teratas. Jangan diketik di sheet ini.

Aturan Early Bird yang dipakai (usulan, menunggu persetujuan manajemen): kuota dihitung per program, hanya untuk baris dengan Price Category `EARLY_BIRD`, Payment Status `PAID`, dan bukan `CANCELLED`. Mengisi formulir tidak menjamin kursi Early Bird. Penetapan kategori dilakukan manual oleh CSO, jadi tidak ada risiko dua proses membaca-lalu-menulis kuota yang sama.

## Aset gambar

Semua gambar belum ada, jadi halaman menampilkan bingkai kosong (nama file hanya tampil saat `npm run dev`). Cara memasang: taruh file di `public/assets/holiday-2026/` dengan nama di bawah, lalu ubah `ready: false` menjadi `true` pada `HOLIDAY_IMAGES` di `HolidayImage.tsx`. Tata letak tidak berubah.

| Nama file | Tempat | Ukuran |
| --- | --- | --- |
| `holiday-hero.webp` | Hero | 1920x1080 |
| `python-bootcamp-cover.webp` | Kartu Python | 1200x900 |
| `ai-bootcamp-cover.webp` | Kartu AI | 1200x900 |
| `python-bootcamp-poster.webp` | Detail Python | 1080x1920 |
| `ai-bootcamp-poster.webp` | Detail AI | 1080x1920 |

Gambar email (`email-header.png`, `python-email-banner.png`, `ai-email-banner.png`) dan `holiday-og-image.png` belum dipasang: email memakai header teks SPI dan tidak berisi gambar rusak. Setelah gambar sampai, tambahkan ke template email dan ke meta Open Graph.

## QR code

`public/assets/holiday-2026/qr/` berisi SVG (cetak) dan PNG untuk tiga alamat (umum, Python poster, AI poster). Dibuat ulang dengan `npm run holiday:qr`. Tiap PNG sudah dibaca kembali dengan pembaca QR dan hasilnya sama dengan alamat tujuan. Uji pindai dengan ponsel setelah situs live.

## Pengujian

`npm run test:holiday` (96 pemeriksaan): pendaftaran valid membuat tepat satu baris dan kolom terpetakan benar; isian tidak valid, persetujuan hilang, field admin, program salah ditolak tanpa baris; duplikat dan kirim ulang; 300 pendaftaran = 300 ID unik; rumus berbahaya tetap teks; honeypot dan batas laju; kunci gagal; email gagal; email di-escape dan tautan WhatsApp-nya identik dengan generator situs; setiap opsi di situs diterima server; Hour of Code tetap jalan; tidak ada data anak di localStorage atau analitik.

Uji browser (Playwright, endpoint ditiru): tiga rute di 390 dan 1280 px tanpa scroll horizontal; rute program memilih program; validasi per langkah; klik ganda mengirim satu kali; halaman sukses tanpa data pribadi di alamat atau penyimpanan browser; muat ulang halaman sukses tidak menampilkan data dan tidak mendaftar ulang.

Belum diuji: pengiriman ke Google yang sebenarnya (menunggu script Holiday dipasang dan alamatnya diisi), dan tautan WhatsApp di Android, iOS, serta email di Gmail dan Outlook.

## Keputusan yang masih menunggu manajemen

- Kuota Early Bird per program (10 + 10) atau gabungan; berdasarkan urutan daftar atau pembayaran terverifikasi.
- Batas waktu pembayaran dan kebijakan reservasi.
- Kebijakan pembatalan dan pengembalian dana.
- Mode belajar (online/offline), lokasi, usia atau kelas, perangkat yang dibawa, sertifikat, materi, dan apakah harga mencakup tiga hari. Semua dibiarkan kosong dan tidak ditampilkan. Isi `UNCONFIRMED_DETAILS` di `content.ts` setelah dikonfirmasi.
- Kebijakan retensi dan penghapusan data.

## Batasan yang diketahui

- Cloudflare Turnstile belum dipasang (perlu kunci). Perlindungan yang aktif: honeypot, batas waktu isi, batas laju global, validasi server.
- Batas laju bersifat global (Apps Script tidak melihat alamat IP).
- Email EMAIL_02 sampai EMAIL_06 (pembayaran, pengingat, penutup) belum ada: alur dan isinya belum diberikan. Template WhatsApp untuk semuanya sudah ada di `content.ts`.
- Email konfirmasi dikirim dari akun Gmail pemilik script (batas harian Gmail).
- Tautan ke halaman ini belum ada di menu atau beranda: dibuka lewat QR, tautan kampanye, atau alamat langsung.

## Rollback

Halaman ada di branch `holiday-program-2026`. Untuk membatalkan: jangan gabungkan branch, atau `git revert` commit penggabungnya. Script Hour of Code tidak berubah sama sekali, jadi tidak ada yang perlu dikembalikan di sana.
