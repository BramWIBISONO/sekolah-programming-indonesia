/**
 * SPI free ebook: request form -> saved in the spreadsheet -> the PDF arrives by email, in the visitor's language
 * (Indonesian, English or Mandarin, from the `lang` field).
 *
 * Its own Apps Script project and web app address (VITE_EBOOK_API_URL). Steps are in apps-script/README.md.
 * The PDF is NOT in the website or in GitHub: it sits in Google Drive, and this script attaches it to the email.
 *
 * What it guarantees:
 * - Every field is validated again here. Unknown fields are refused.
 * - The lead is saved only when the visitor agreed to the data use; marketing consent is a separate, optional box.
 * - The same address gets the book at most once an hour and at most 5 times in total, so the form cannot be used to
 *   flood somebody's inbox. Asking again within the hour answers "already sent" and sends nothing.
 * - Requests run one at a time under a script lock, so rows are never doubled.
 * - Text that starts with = + - @ is stored with a leading apostrophe, so it cannot run as a spreadsheet formula.
 * - Nothing stored is ever returned: the web app only answers ok / status.
 */

const EB_SPREADSHEET_ID = '1pyBPRTmw4immfzyOyHCdEYcOE4OPmP9LiOGKmHsefac';
const EB_SHEET_NAME = 'Ebook Leads';
/** Google Drive file id of the PDF (the long code in its share link). Set this after uploading the PDF to Drive. */
const EB_FILE_ID = '';
const EB_TITLE = 'Berpikir Seperti Programmer';
const EB_FILENAME = 'Berpikir Seperti Programmer - Ebook SPI.pdf';
const EB_SITE = 'https://www.sekolahprogrammingindonesia.com';
const EB_WHATSAPP = '6281246906335';
const EB_WHATSAPP_DISPLAY = '+62 812-4690-6335';
const EB_MIN_FILL_MS = 2500;
const EB_MAX_PER_MINUTE = 120;
const EB_RESEND_AFTER_MS = 60 * 60 * 1000;
const EB_MAX_SENDS = 5;
const EB_LOOKBACK_ROWS = 5000;

const EB_HEADERS = [
  'Timestamp', 'Lead ID', 'Ebook', 'Name', 'Email', 'WhatsApp', 'Child Age', 'UTM Source', 'UTM Medium', 'UTM Campaign',
  'Landing Page', 'Data Consent', 'Marketing Consent', 'Email Status', 'Send Count', 'Last Sent', 'Follow Up Status', 'Notes',
  'Idempotency Key',
];
const EB_FORMATS = { 1: 'dd/MM/yyyy HH:mm:ss', 15: '0', 16: 'dd/MM/yyyy HH:mm:ss' };
const EB_COL = { id: 2, email: 5, status: 14, count: 15, last: 16, key: 19 };

const EB_ALLOWED_KEYS = [
  'action', 'name', 'email', 'whatsapp', 'child_age', 'data_consent', 'marketing_consent', 'utm_source', 'utm_medium',
  'utm_campaign', 'landing_page', 'idempotency_key', 'website_hp', 'elapsed_ms', 'lang',
];
const EB_AGES = ['', '6-8', '9-12', 'Lainnya'];
const EB_EMAIL_RE = /^[A-Za-z0-9._%+'-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;
const EB_KEY_RE = /^[A-Za-z0-9_-]{8,64}$/;
const EB_ID_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const EB_ERROR = 'Ebook belum berhasil dikirim.';

/* ------------------------------------------------------------------ helpers */

function ebReply_(object) {
  return ContentService.createTextOutput(JSON.stringify(object)).setMimeType(ContentService.MimeType.JSON);
}

function ebFail_(code, message, fields) {
  const out = { ok: false, code: code, message: message || EB_ERROR };
  if (fields) out.fields = fields;
  return ebReply_(out);
}

function ebClean_(value, max) {
  return String(value == null ? '' : value)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[ \t]+/g, ' ')
    .trim()
    .slice(0, max);
}

function ebSafe_(value) {
  return typeof value === 'string' && /^[=+\-@\t\r]/.test(value) ? "'" + value : value;
}

function ebEsc_(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function ebPhone_(raw) {
  const cleaned = String(raw == null ? '' : raw).replace(/[\s\-().]/g, '');
  if (!cleaned) return '';
  const m = cleaned.match(/^(?:\+62|62|0)(8[1-9][0-9]{7,10})$/);
  return m ? '+62' + m[1] : null;
}

function ebTrue_(value) {
  return value === true || value === 'true' || value === 'TRUE';
}

function ebLeadId_(taken) {
  for (let attempt = 0; attempt < 50; attempt++) {
    const hex = Utilities.getUuid().replace(/-/g, '');
    let code = '';
    for (let i = 0; i < 6; i++) code += EB_ID_ALPHABET.charAt(parseInt(hex.substr(i * 2, 2), 16) % 32);
    const id = 'SPI-EBOOK-' + code;
    if (!taken[id]) return id;
  }
  return '';
}

function ebSheet_() {
  const spreadsheet = SpreadsheetApp.openById(EB_SPREADSHEET_ID);
  let sheet = spreadsheet.getSheetByName(EB_SHEET_NAME);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(EB_SHEET_NAME);
    sheet.getRange(1, 1, 1, EB_HEADERS.length).setValues([EB_HEADERS]).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function ebFormats_() {
  const out = [];
  for (let i = 1; i <= EB_HEADERS.length; i++) out.push(EB_FORMATS[i] || '@');
  return out;
}

function ebRate_() {
  const cache = CacheService.getScriptCache();
  const key = 'eb_rate_' + Math.floor(Date.now() / 60000);
  const count = Number(cache.get(key) || 0) + 1;
  cache.put(key, String(count), 120);
  return count <= EB_MAX_PER_MINUTE;
}

/* ------------------------------------------------------------------ the email (Indonesian, English, Mandarin) */

const EB_COVER_IMG = EB_SITE + '/assets/ebook/berpikir-seperti-programmer-cover-email.jpg';
const EB_LOGO_IMG = EB_SITE + '/assets/brand/spi-logo-email.png';
const EB_LANGS = ['id', 'en', 'zh'];

/** Every word of the email, per language. The book itself is in Indonesian, so the title stays as it is. */
const EB_COPY = {
  id: {
    subject: '📘 Ebook gratis Anda: ' + EB_TITLE,
    preheader: 'Ebook PDF ada di lampiran. 6 aktivitas tanpa komputer untuk anak 6–12 tahun.',
    badge: 'EBOOK GRATIS UNTUK ORANG TUA',
    hello: function (n) { return 'Halo ' + n + ','; },
    intro: 'Terima kasih sudah meminta ebook <strong>' + EB_TITLE + '</strong>. File PDF-nya ada di <strong>lampiran email ini</strong>, siap dibaca di HP atau dicetak.',
    inside: 'Di dalamnya',
    facts: [['30', 'halaman'], ['6', 'aktivitas tanpa komputer'], ['6–12', 'tahun, usia anak']],
    pillarsTitle: '4 fondasi berpikir ala programmer',
    pillars: [['Dekomposisi', 'memecah masalah besar jadi bagian kecil'], ['Pengenalan Pola', 'melihat keteraturan sehari-hari'], ['Abstraksi', 'fokus pada yang penting'], ['Algoritma', 'menyusun langkah demi langkah']],
    howTitle: 'Cara memakainya',
    how: ['Baca satu bab dalam seminggu.', 'Lakukan aktivitasnya bersama anak, misalnya saat makan atau sesudahnya.', 'Fokus pada proses. Tanyakan "bagaimana kamu tahu?" lebih sering daripada "betul atau salah?"', 'Pakai checklist di akhir ebook untuk mencatat kemajuan.'],
    nextTitle: 'Ingin anak langsung mencoba?',
    nextText: 'SPI membuka kelas percobaan gratis: anak membuat proyek pertamanya bersama mentor.',
    ctaTrial: 'Coba Kelas Gratis',
    ctaWa: 'Tanya Tim SPI via WhatsApp',
    noAttach: 'Lampiran tidak terlihat? Balas email ini atau hubungi kami di WhatsApp ' + EB_WHATSAPP_DISPLAY + '.',
    footer: 'Anda menerima email ini karena alamat ini dipakai untuk meminta ebook di sekolahprogrammingindonesia.com. Ebook ini gratis dan boleh dibagikan selama isinya tidak diubah dan tidak diperjualbelikan.',
    wa: 'Halo Tim SPI! 👋\n\nSaya sudah menerima ebook gratis "' + EB_TITLE + '" dan ingin tahu lebih lanjut tentang program SPI untuk anak saya.\n\nTerima kasih.',
  },
  en: {
    subject: '📘 Your free ebook: ' + EB_TITLE + ' (Think Like a Programmer)',
    preheader: 'The PDF is attached. 6 screen-free activities for children aged 6–12.',
    badge: 'FREE EBOOK FOR PARENTS',
    hello: function (n) { return 'Hi ' + n + ','; },
    intro: 'Thank you for requesting <strong>' + EB_TITLE + '</strong> (<em>Think Like a Programmer</em>). The PDF is <strong>attached to this email</strong>, ready to read on your phone or print. The book is written in Indonesian.',
    inside: 'Inside the book',
    facts: [['30', 'pages'], ['6', 'screen-free activities'], ['6–12', 'years old']],
    pillarsTitle: '4 ways programmers think',
    pillars: [['Decomposition', 'breaking a big problem into small parts'], ['Pattern recognition', 'spotting what repeats in everyday life'], ['Abstraction', 'focusing on what matters'], ['Algorithms', 'planning step by step']],
    howTitle: 'How to use it',
    how: ['Read one chapter a week.', 'Do the activity with your child, for example at or after a meal.', 'Focus on the process. Ask "how do you know?" more often than "right or wrong?"', 'Use the checklist at the end of the book to track progress.'],
    nextTitle: 'Want your child to try it for real?',
    nextText: 'SPI offers a free trial class: your child builds a first project with a mentor.',
    ctaTrial: 'Book a Free Class',
    ctaWa: 'Chat with SPI on WhatsApp',
    noAttach: 'Can\'t see the attachment? Reply to this email or message us on WhatsApp at ' + EB_WHATSAPP_DISPLAY + '.',
    footer: 'You received this email because this address was used to request the ebook on sekolahprogrammingindonesia.com. The ebook is free to share as long as it is not changed or sold.',
    wa: 'Hello SPI team! 👋\n\nI received the free ebook "' + EB_TITLE + '" and would like to know more about SPI programs for my child.\n\nThank you.',
  },
  zh: {
    subject: '📘 您的免费电子书：' + EB_TITLE + '（像程序员一样思考）',
    preheader: 'PDF 已附在邮件中。适合 6–12 岁孩子的 6 个不需要电脑的活动。',
    badge: '送给家长的免费电子书',
    hello: function (n) { return n + '，您好：'; },
    intro: '感谢您索取电子书<strong>《' + EB_TITLE + '》</strong>（像程序员一样思考）。PDF 文件<strong>已附在本邮件中</strong>，可以在手机上阅读，也可以打印。本书为印尼语版本。',
    inside: '书中内容',
    facts: [['30', '页'], ['6', '个不用电脑的活动'], ['6–12', '岁儿童']],
    pillarsTitle: '程序员思维的 4 个基础',
    pillars: [['分解', '把大问题拆成小部分'], ['模式识别', '发现日常生活中的规律'], ['抽象', '专注于重要的部分'], ['算法', '一步一步地规划']],
    howTitle: '使用方法',
    how: ['每周读一章。', '和孩子一起做活动，例如在吃饭时或饭后。', '注重过程。多问"你是怎么知道的？"，少问"对还是错？"', '用书末的清单记录孩子的进步。'],
    nextTitle: '想让孩子亲自试一试吗？',
    nextText: 'SPI 提供免费体验课：孩子在导师的陪伴下完成第一个作品。',
    ctaTrial: '预约免费体验课',
    ctaWa: '通过 WhatsApp 联系 SPI',
    noAttach: '看不到附件？请直接回复本邮件，或通过 WhatsApp ' + EB_WHATSAPP_DISPLAY + ' 联系我们。',
    footer: '您收到这封邮件，是因为有人在 sekolahprogrammingindonesia.com 使用此邮箱索取了电子书。本电子书免费，可自由分享，但不得修改或出售。',
    wa: '您好，SPI 团队！👋\n\n我已收到免费电子书《' + EB_TITLE + '》，想进一步了解 SPI 为孩子提供的课程。\n\n谢谢。',
  },
};

function ebLang_(value) {
  const lang = String(value || '').toLowerCase().slice(0, 2);
  return EB_LANGS.indexOf(lang) === -1 ? 'id' : lang;
}

function ebWhatsAppUrl_(lang) {
  return 'https://wa.me/' + EB_WHATSAPP + '?text=' + encodeURIComponent(EB_COPY[ebLang_(lang)].wa);
}

function ebTrialUrl_(lang) {
  return EB_SITE + '/classes?utm_source=ebook&utm_medium=email&utm_campaign=berpikir-seperti-programmer&lang=' + ebLang_(lang);
}

function ebEmailHtml_(name, lang) {
  const c = EB_COPY[ebLang_(lang)];
  const font = "font-family:'Plus Jakarta Sans',Arial,Helvetica,sans-serif;";
  const button = function (url, label, bg, color) {
    return '<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 auto 10px;"><tr><td align="center" bgcolor="' + bg + '" style="background:' + bg + ';border-radius:12px;">' +
      '<a href="' + ebEsc_(url) + '" target="_blank" style="display:inline-block;padding:15px 26px;' + font + 'font-size:15px;font-weight:800;color:' + color + ';text-decoration:none;border-radius:12px;">' + label + '</a></td></tr></table>';
  };
  const facts = c.facts.map(function (f) {
    return '<td align="center" width="33%" style="padding:12px 6px;background:#EEF4FF;border-radius:12px;">' +
      '<div style="' + font + 'font-size:22px;font-weight:900;color:#1870FF;line-height:1;">' + f[0] + '</div>' +
      '<div style="' + font + 'font-size:12px;color:#475467;margin-top:4px;">' + f[1] + '</div></td>';
  }).join('<td width="8" style="font-size:0;">&nbsp;</td>');
  const pillars = c.pillars.map(function (p, i) {
    return '<tr><td width="34" valign="top" style="padding:6px 0;"><div style="width:26px;height:26px;line-height:26px;text-align:center;border-radius:8px;background:#1870FF;color:#FFFFFF;' + font + 'font-size:13px;font-weight:800;">' + (i + 1) + '</div></td>' +
      '<td style="padding:6px 0;' + font + 'font-size:15px;line-height:1.5;color:#101828;"><strong>' + p[0] + '</strong> <span style="color:#475467;">· ' + p[1] + '</span></td></tr>';
  }).join('');
  const how = c.how.map(function (step) {
    return '<tr><td width="22" valign="top" style="padding:4px 0;color:#16A34A;font-size:16px;line-height:1.5;">✓</td><td style="padding:4px 0;' + font + 'font-size:14px;line-height:1.55;color:#344054;">' + step + '</td></tr>';
  }).join('');

  return '<!DOCTYPE html><html lang="' + ebLang_(lang) + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>' + EB_TITLE + '</title></head>' +
    '<body style="margin:0;padding:0;background:#EEF4FF;">' +
    '<div style="display:none;max-height:0;overflow:hidden;opacity:0;">' + c.preheader + '</div>' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#EEF4FF;"><tr><td align="center" style="padding:28px 12px;">' +
    '<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;">' +
    // logo
    '<tr><td align="center" style="padding:0 0 18px;"><a href="' + EB_SITE + '" target="_blank"><img src="' + EB_LOGO_IMG + '" width="125" height="36" alt="Sekolah Programming Indonesia" style="display:block;border:0;"></a></td></tr>' +
    // hero card
    '<tr><td style="background:#1870FF;background-image:linear-gradient(135deg,#0B3FB8 0%,#1870FF 60%,#3B8BFF 100%);border-radius:24px 24px 0 0;padding:32px 28px 0;" align="center">' +
    '<div style="display:inline-block;padding:6px 14px;border-radius:999px;background:#FFC928;' + font + 'font-size:11px;font-weight:900;letter-spacing:1.5px;color:#041A5A;">' + c.badge + '</div>' +
    '<h1 style="margin:16px 0 6px;' + font + 'font-size:30px;line-height:1.15;font-weight:900;color:#FFFFFF;">' + EB_TITLE + '</h1>' +
    '<p style="margin:0 0 24px;' + font + 'font-size:15px;color:#DCE8FF;">Bekal Anak Menghadapi Era AI, Dimulai dari Meja Makan</p>' +
    '<img src="' + EB_COVER_IMG + '" width="210" alt="' + EB_TITLE + '" style="display:block;width:210px;max-width:60%;height:auto;border:0;border-radius:10px 10px 0 0;box-shadow:0 20px 40px rgba(4,26,90,0.35);"></td></tr>' +
    // body
    '<tr><td style="background:#FFFFFF;padding:30px 28px 8px;' + font + 'font-size:16px;line-height:1.65;color:#101828;">' +
    '<p style="margin:0 0 12px;font-weight:700;">' + c.hello(ebEsc_(name)) + '</p>' +
    '<p style="margin:0 0 22px;">' + c.intro + '</p>' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>' + facts + '</tr></table>' +
    '<h2 style="margin:28px 0 8px;' + font + 'font-size:17px;font-weight:900;color:#041A5A;">' + c.pillarsTitle + '</h2>' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0">' + pillars + '</table>' +
    '<div style="margin:24px 0 0;padding:18px 20px;border-radius:16px;background:#F7FAFF;border:1px solid #E3EAF8;">' +
    '<div style="' + font + 'font-size:15px;font-weight:900;color:#041A5A;margin-bottom:6px;">' + c.howTitle + '</div>' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0">' + how + '</table></div>' +
    '</td></tr>' +
    // next step
    '<tr><td align="center" style="background:#FFFFFF;padding:24px 28px 30px;border-radius:0 0 24px 24px;">' +
    '<div style="border-top:1px solid #E3EAF8;padding-top:24px;">' +
    '<div style="' + font + 'font-size:19px;font-weight:900;color:#041A5A;">' + c.nextTitle + '</div>' +
    '<p style="margin:6px 0 18px;' + font + 'font-size:14px;line-height:1.6;color:#475467;">' + c.nextText + '</p>' +
    button(ebTrialUrl_(lang), c.ctaTrial + ' →', '#1870FF', '#FFFFFF') +
    button(ebWhatsAppUrl_(lang), c.ctaWa, '#E7F8EE', '#0F7A3D') +
    '<p style="margin:12px 0 0;' + font + 'font-size:12px;line-height:1.5;color:#667085;">' + c.noAttach + '</p></div></td></tr>' +
    // footer
    '<tr><td align="center" style="padding:22px 18px 8px;' + font + 'font-size:12px;line-height:1.6;color:#667085;">' +
    '<strong style="color:#344054;">Sekolah Programming Indonesia</strong> · Think · Build · Innovate<br>' +
    '<a href="' + EB_SITE + '" style="color:#1870FF;text-decoration:none;">sekolahprogrammingindonesia.com</a> · WhatsApp ' + EB_WHATSAPP_DISPLAY + '<br><br>' + c.footer +
    '</td></tr></table></td></tr></table></body></html>';
}

function ebEmailText_(name, lang) {
  const c = EB_COPY[ebLang_(lang)];
  const strip = function (s) { return String(s).replace(/<[^>]+>/g, ''); };
  return c.hello(name) + '\n\n' + strip(c.intro) + '\n\n' + c.pillarsTitle + ':\n' +
    c.pillars.map(function (p, i) { return (i + 1) + '. ' + p[0] + ' – ' + p[1]; }).join('\n') + '\n\n' + c.howTitle + ':\n' +
    c.how.map(function (s) { return '- ' + s; }).join('\n') + '\n\n' + c.nextTitle + ' ' + c.nextText + '\n' +
    c.ctaTrial + ': ' + ebTrialUrl_(lang) + '\n' + c.ctaWa + ': ' + ebWhatsAppUrl_(lang) + '\n\n' + c.noAttach + '\n\nSekolah Programming Indonesia\n' + EB_SITE;
}

/** SENT or FAILED. The PDF comes from Google Drive. */
function ebSend_(email, name, lang) {
  try {
    const blob = DriveApp.getFileById(EB_FILE_ID).getBlob().setName(EB_FILENAME);
    MailApp.sendEmail({
      to: email,
      subject: EB_COPY[ebLang_(lang)].subject,
      body: ebEmailText_(name, lang),
      htmlBody: ebEmailHtml_(name, lang),
      name: 'Sekolah Programming Indonesia',
      replyTo: 'informasi@sekolahprogrammingindonesia.com',
      attachments: [blob],
    });
    return 'SENT';
  } catch (err) {
    return 'FAILED';
  }
}

/** Run from the editor to see the email in all three languages in your own inbox (no PDF needed). */
function previewEbookEmails() {
  const me = Session.getActiveUser().getEmail();
  EB_LANGS.forEach(function (lang) {
    MailApp.sendEmail({ to: me, subject: '[PREVIEW] ' + EB_COPY[lang].subject, body: ebEmailText_('Budi', lang), htmlBody: ebEmailHtml_('Budi', lang), name: 'Sekolah Programming Indonesia' });
  });
}

/* ------------------------------------------------------------------ validation */

function ebValidate_(body) {
  const f = {};
  const v = {};
  v.name = ebClean_(body.name, 100);
  if (v.name.length < 2) f.name = 'Nama wajib diisi.';
  v.email = ebClean_(body.email, 254).toLowerCase();
  if (!EB_EMAIL_RE.test(v.email)) f.email = 'Masukkan email yang valid.';
  const phone = ebPhone_(body.whatsapp);
  if (phone === null) f.whatsapp = 'Nomor belum benar. Contoh: 081234567890';
  v.whatsapp = phone || '';
  v.child_age = ebClean_(body.child_age, 10);
  if (EB_AGES.indexOf(v.child_age) === -1) f.child_age = 'Pilihan tidak dikenal.';
  v.data_consent = ebTrue_(body.data_consent);
  if (!v.data_consent) f.data_consent = 'Persetujuan ini diperlukan untuk mengirim ebook.';
  v.marketing_consent = ebTrue_(body.marketing_consent);
  v.key = ebClean_(body.idempotency_key, 64);
  if (!EB_KEY_RE.test(v.key)) f.idempotency_key = 'Permintaan tidak valid.';
  ['utm_source', 'utm_medium', 'utm_campaign'].forEach(function (k) { v[k] = ebClean_(body[k], 120); });
  v.landing_page = ebClean_(body.landing_page, 200);
  v.lang = ebLang_(body.lang);
  return Object.keys(f).length ? { fields: f } : { value: v };
}

/* ------------------------------------------------------------------ web app */

function doPost(e) {
  let body;
  try {
    body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
  } catch (err) {
    return ebFail_('VALIDATION_ERROR', 'Permintaan tidak valid.');
  }
  if (!body || body.action !== 'ebook_request') return ebFail_('VALIDATION_ERROR', 'Permintaan tidak valid.');
  const keys = Object.keys(body);
  for (let i = 0; i < keys.length; i++) {
    if (EB_ALLOWED_KEYS.indexOf(keys[i]) === -1) return ebFail_('VALIDATION_ERROR', 'Permintaan tidak valid.');
  }
  // Honeypot and a fill-time floor: a quiet failure that stores and sends nothing.
  if (String(body.website_hp || '').trim() !== '' || (Number(body.elapsed_ms) || 0) < EB_MIN_FILL_MS) return ebFail_('REQUEST_ERROR');
  if (!EB_FILE_ID) return ebFail_('NOT_CONFIGURED');
  if (!ebRate_()) return ebFail_('RATE_LIMITED', 'Terlalu banyak permintaan. Silakan coba beberapa saat lagi.');

  const checked = ebValidate_(body);
  if (checked.fields) return ebFail_('VALIDATION_ERROR', 'Periksa kembali isian Anda.', checked.fields);
  const v = checked.value;

  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(25000);
  } catch (err) {
    return ebFail_('SERVICE_UNAVAILABLE');
  }
  try {
    const sheet = ebSheet_();
    const last = sheet.getLastRow();
    const first = Math.max(2, last - EB_LOOKBACK_ROWS + 1);
    const existing = last >= first ? sheet.getRange(first, 1, last - first + 1, EB_HEADERS.length).getValues() : [];
    const taken = {};
    let rowAt = 0;
    let rowData = null;
    for (let i = 0; i < existing.length; i++) {
      const row = existing[i];
      taken[String(row[EB_COL.id - 1])] = true;
      if (String(row[EB_COL.key - 1]) === v.key) {
        // The same submission again (double tap, retry): answer with what happened the first time.
        return ebReply_({ ok: true, email_status: String(row[EB_COL.status - 1]) === 'FAILED' ? 'FAILED' : 'SENT', repeated: true });
      }
      if (String(row[EB_COL.email - 1]).toLowerCase() === v.email) { rowAt = first + i; rowData = row; }
    }

    const now = new Date();
    if (rowData) {
      const sends = Number(rowData[EB_COL.count - 1]) || 0;
      const lastSent = rowData[EB_COL.last - 1];
      const recent = lastSent instanceof Date && now.getTime() - lastSent.getTime() < EB_RESEND_AFTER_MS && String(rowData[EB_COL.status - 1]) === 'SENT';
      // Sent a moment ago, or already sent several times: nothing more goes out.
      if (recent) return ebReply_({ ok: true, email_status: 'SENT', already_sent: true });
      if (sends >= EB_MAX_SENDS) return ebFail_('LIMIT_REACHED', 'Ebook sudah dikirim beberapa kali ke email ini. Silakan cek folder Spam atau hubungi tim SPI via WhatsApp.');
      const status = ebSend_(v.email, v.name, v.lang);
      sheet.getRange(rowAt, EB_COL.status, 1, 3).setValues([[status, status === 'SENT' ? sends + 1 : sends, status === 'SENT' ? now : rowData[EB_COL.last - 1]]]);
      SpreadsheetApp.flush();
      return ebReply_({ ok: true, email_status: status, resent: true });
    }

    const leadId = ebLeadId_(taken);
    if (!leadId) return ebFail_('REQUEST_ERROR');
    const status = ebSend_(v.email, v.name, v.lang);
    const rowValues = [
      now, leadId, EB_TITLE, v.name, v.email, v.whatsapp, v.child_age, v.utm_source, v.utm_medium, v.utm_campaign, v.landing_page,
      v.data_consent ? 'YES' : 'NO', v.marketing_consent ? 'YES' : 'NO', status, status === 'SENT' ? 1 : 0, status === 'SENT' ? now : '',
      'NEW', 'lang=' + v.lang, v.key,
    ];
    const target = last + 1;
    if (target > sheet.getMaxRows()) sheet.insertRowsAfter(sheet.getMaxRows(), 10);
    const range = sheet.getRange(target, 1, 1, EB_HEADERS.length);
    range.setNumberFormats([ebFormats_()]);
    range.setValues([rowValues.map(ebSafe_)]);
    SpreadsheetApp.flush();
    const check = sheet.getRange(target, 1, 1, EB_HEADERS.length).getValues()[0];
    if (String(check[EB_COL.id - 1]) !== leadId) return ebFail_('REQUEST_ERROR');
    return ebReply_({ ok: true, email_status: status, lead_id: leadId });
  } catch (err) {
    return ebFail_('REQUEST_ERROR');
  } finally {
    lock.releaseLock();
  }
}

/** Open the web app address in a browser to check that it is deployed. It returns no data. */
function doGet() {
  return ebReply_({ ok: true, service: 'spi-ebook-delivery', configured: !!EB_FILE_ID });
}

/** Run once from the Apps Script editor after pasting the script. Makes sure the worksheet exists. */
function setupEbook() {
  ebSheet_();
}

/**
 * Optional: run this on a time trigger (for example every hour). It sends the book again to every request whose email
 * failed (for example when the daily email limit was reached), up to the same 5 sends per address.
 */
function retryFailedEbookEmails() {
  if (!EB_FILE_ID) return;
  const sheet = ebSheet_();
  const last = sheet.getLastRow();
  if (last < 2) return;
  const rows = sheet.getRange(2, 1, last - 1, EB_HEADERS.length).getValues();
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    if (String(row[EB_COL.status - 1]) !== 'FAILED' || (Number(row[EB_COL.count - 1]) || 0) >= EB_MAX_SENDS) continue;
    const note = String(row[17] || '').match(/lang=(id|en|zh)/);
    const status = ebSend_(String(row[EB_COL.email - 1]), String(row[3]), note ? note[1] : 'id');
    if (status === 'SENT') {
      sheet.getRange(i + 2, EB_COL.status, 1, 3).setValues([['SENT', (Number(row[EB_COL.count - 1]) || 0) + 1, new Date()]]);
    }
  }
}
