/**
 * The free ebook "Berpikir Seperti Programmer": facts about the book, and the rules the form shares with the Apps Script.
 * Imports nothing, so scripts/test-ebook.mjs can run it as it is.
 * Everything stated about the book comes from the book itself (its cover, contents page and introduction).
 */

export const EBOOK = {
  id: 'berpikir-seperti-programmer',
  title: 'Berpikir Seperti Programmer',
  subtitle: 'Bekal Anak Menghadapi Era AI, Dimulai dari Meja Makan',
  eyebrow: 'Ebook gratis untuk orang tua',
  summary: 'Panduan praktis untuk anak usia 6–12 tahun dengan 6 aktivitas tanpa komputer.',
  pages: 30,
  publisher: 'Sekolah Programming Indonesia (SPI)',
  author: 'Imadeo Research Center',
  edition: 'Edisi pertama, Desember 2026',
  cover: 'assets/ebook/berpikir-seperti-programmer-cover.webp',
  coverSmall: 'assets/ebook/berpikir-seperti-programmer-cover-sm.webp',
  license: 'Ebook ini gratis dan boleh dibagikan, selama isinya tidak diubah dan tidak diperjualbelikan.',
  whatsappNumber: '6281246906335',
} as const;

export const FACTS: Array<{ value: string; label: string }> = [
  { value: '30', label: 'halaman' },
  { value: '6', label: 'aktivitas tanpa komputer' },
  { value: '6–12', label: 'tahun, usia anak' },
  { value: '4', label: 'fondasi berpikir' },
];

export const PILLARS = [
  { title: 'Dekomposisi', text: 'Memecah masalah besar menjadi bagian kecil.' },
  { title: 'Pengenalan Pola', text: 'Melihat keteraturan di balik hal sehari-hari.' },
  { title: 'Abstraksi', text: 'Fokus pada yang penting, abaikan yang tidak perlu.' },
  { title: 'Algoritma', text: 'Menyusun langkah demi langkah.' },
];

export const CONTENTS: Array<{ label: string; title: string; page: number }> = [
  { label: 'Pendahuluan', title: 'Bekal Terpenting Itu Bukan Aplikasi', page: 5 },
  { label: 'Bab 1', title: 'Apa Itu Computational Thinking?', page: 7 },
  { label: 'Bab 2', title: 'Dekomposisi: Memecah Masalah Besar', page: 10 },
  { label: 'Bab 3', title: 'Pengenalan Pola: Melihat Keteraturan', page: 13 },
  { label: 'Bab 4', title: 'Abstraksi: Fokus pada yang Penting', page: 16 },
  { label: 'Bab 5', title: 'Algoritma: Langkah demi Langkah', page: 19 },
  { label: 'Bab 6', title: 'Dari Berpikir ke Coding dan AI', page: 22 },
  { label: 'Ringkasan', title: 'Ringkasan dan Checklist Orang Tua', page: 25 },
  { label: 'Catatan', title: 'Catatan Perkembangan Anak', page: 27 },
  { label: 'SPI', title: 'Langkah Berikutnya Bersama SPI', page: 28 },
  { label: 'Tentang', title: 'Tentang SPI dan Sumber', page: 29 },
];

export const HOW_TO_USE = [
  'Baca satu bab dalam seminggu. Setiap bab membahas satu kemampuan berpikir.',
  'Lakukan aktivitas bersama anak, sebaiknya saat makan atau sesudahnya.',
  'Fokus pada proses, bukan jawaban benar. Tanyakan "bagaimana kamu tahu?" lebih sering daripada "betul atau salah?"',
  'Gunakan checklist di akhir ebook untuk mencatat kemajuan.',
];

export const FAQ = [
  {
    question: 'Apakah ebook ini benar-benar gratis?',
    answer: 'Ya. Ebook ini gratis dan boleh dibagikan, selama isinya tidak diubah dan tidak diperjualbelikan.',
  },
  {
    question: 'Bagaimana saya menerimanya?',
    answer: 'Isi nama dan email, lalu ebook dikirim sebagai lampiran PDF ke email Anda. Biasanya sampai dalam beberapa menit.',
  },
  {
    question: 'Emailnya belum masuk. Bagaimana?',
    answer: 'Cek folder Spam atau Promosi. Jika belum ada setelah 15 menit, hubungi Official SPI Indonesia lewat WhatsApp dan sebutkan email yang Anda pakai.',
  },
  {
    question: 'Perlu komputer atau membeli bahan?',
    answer: 'Tidak. Aktivitasnya dirancang tanpa komputer, memakai barang yang biasanya sudah ada di rumah.',
  },
  {
    question: 'Untuk apa data saya dipakai?',
    answer: 'Untuk mengirim ebook. Info program SPI lainnya hanya dikirim jika Anda mencentang kotak persetujuan yang terpisah.',
  },
];

export const AGE_OPTIONS = [
  { label: 'Pilih (tidak wajib)', value: '' },
  { label: '6–8 tahun', value: '6-8' },
  { label: '9–12 tahun', value: '9-12' },
  { label: 'Lainnya', value: 'Lainnya' },
];

export const EMAIL_PATTERN = /^[A-Za-z0-9._%+'-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

/** +62xxxxxxxxxx for a valid Indonesian mobile number, '' when empty, and null when it is filled but not valid. */
export const normalizeOptionalPhone = (raw: string): string | null => {
  const cleaned = String(raw || '').replace(/[\s\-().]/g, '');
  if (!cleaned) return '';
  const m = cleaned.match(/^(?:\+62|62|0)(8[1-9][0-9]{7,10})$/);
  return m ? `+62${m[1]}` : null;
};

/** WhatsApp link for visitors who ask for the book there instead of by form. The destination is always the official number. */
export const ebookWhatsAppUrl = (): string => {
  const text = `Halo Tim SPI! 👋\n\nSaya ingin mendapatkan ebook gratis "${EBOOK.title}".\n\nMohon dikirimkan. Terima kasih.`;
  return `https://wa.me/${EBOOK.whatsappNumber}?text=${encodeURIComponent(text)}`;
};
