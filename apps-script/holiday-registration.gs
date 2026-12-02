/**
 * SPI Holiday Program 2026: registration web app.
 *
 * This is its own Apps Script project with its own web app address. It is separate from the Hour of Code script,
 * which is not touched. Steps are in apps-script/README.md.
 *
 * What it guarantees (the website checks the same rules, but this file decides):
 * - Every field is validated again; unknown fields (for example payment_status or amount_due) are refused.
 * - The registration ID, timestamp, age, prices, payment status and every administrative status are set HERE,
 *   never taken from the browser.
 * - Requests run one at a time under a script lock, so IDs are unique and the same child is never stored twice.
 * - Success is returned only after the row was written and read back.
 * - Text that starts with = + - @ is stored with a leading apostrophe (Sheets' text marker), so nothing a visitor types
 *   can run as a spreadsheet formula. Sheets hides the apostrophe, so the cell shows the visitor's text.
 * - It only ADDS rows to one worksheet and returns no stored data.
 */

const HOL_SPREADSHEET_ID = '1pyBPRTmw4immfzyOyHCdEYcOE4OPmP9LiOGKmHsefac';
const HOL_SHEET_NAME = 'Holiday Registrations 2026';
const HOL_PROGRAM_START = '2026-12-21';
const HOL_SCHEDULE = '21–23 Desember 2026';
const HOL_TIME = '13.00 WIB';
const HOL_CONSENT_VERSION = 'holiday-2026-v1';
const HOL_WHATSAPP = '6281246906335';
const HOL_WHATSAPP_DISPLAY = '+62 812-4690-6335';
const HOL_MAX_PER_MINUTE = 40;
const HOL_MIN_FILL_MS = 3000;

const HOL_PROGRAMS = {
  PYTHON: { name: 'Python Bootcamp', prefix: 'PY' },
  AI: { name: 'AI Bootcamp', prefix: 'AI' },
};

const HOL_HEADERS = [
  'Registration ID', 'Timestamp', 'Program', 'Student Name', 'Nickname', 'Date of Birth', 'Age', 'School', 'Grade', 'Domicile',
  'Student Status', 'SPI Branch', 'Parent Name', 'WhatsApp', 'Email', 'Learning Experience', 'Learning Expectation',
  'Marketing Source', 'Marketing Source Other', 'Referral Code', 'Price Category', 'Amount Due', 'Payment Status', 'Amount Paid',
  'Payment Date', 'Payment Method', 'Registration Status', 'Follow Up Status', 'Last Follow Up', 'PIC', 'Notes',
  'Payment Agreement', 'Early Bird Agreement', 'Data Consent', 'Marketing Consent', 'Consent Timestamp', 'Consent Version',
  'UTM Source', 'UTM Medium', 'UTM Campaign', 'UTM Content', 'UTM Term', 'Landing Page', 'Referrer', 'Idempotency Key',
];

/** Number format per column (1-based like the sheet). Everything not listed is plain text. */
const HOL_FORMATS = { 2: 'dd/MM/yyyy HH:mm:ss', 6: 'dd/MM/yyyy', 7: '0', 22: '"Rp"#,##0', 24: '"Rp"#,##0', 25: 'dd/MM/yyyy', 29: 'dd/MM/yyyy', 36: 'dd/MM/yyyy HH:mm:ss' };
const HOL_COL = { id: 1, program: 3, name: 4, dob: 6, phone: 14, key: 45 };

const HOL_ALLOWED_KEYS = [
  'action', 'program', 'student_name', 'nickname', 'date_of_birth', 'school', 'grade', 'domicile', 'student_status', 'spi_branch',
  'parent_name', 'whatsapp', 'email', 'programming_experience', 'ai_experience', 'learning_expectation', 'marketing_source',
  'marketing_source_other', 'referral_code', 'payment_agreement', 'early_bird_agreement', 'data_consent', 'marketing_consent',
  'consent_version', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'landing_page', 'referrer',
  'idempotency_key', 'website_hp', 'elapsed_ms',
];

const HOL_GRADES = ['TK', 'SD Kelas 1', 'SD Kelas 2', 'SD Kelas 3', 'SD Kelas 4', 'SD Kelas 5', 'SD Kelas 6', 'SMP Kelas 7', 'SMP Kelas 8', 'SMP Kelas 9',
  'SMA Kelas 10', 'SMA Kelas 11', 'SMA Kelas 12', 'Mahasiswa', 'Lainnya'];
const HOL_STATUSES = ['ACTIVE', 'FORMER', 'NEW'];
const HOL_PROGRAMMING = ['Belum pernah belajar programming', 'Pernah belajar Scratch / mBlock', 'Pernah belajar Python', 'Pernah belajar bahasa pemrograman lainnya'];
const HOL_AI = ['Belum pernah menggunakan AI', 'Pernah menggunakan ChatGPT, Gemini, atau AI sejenisnya', 'Pernah membuat konten menggunakan AI', 'Pernah membuat project menggunakan AI'];
const HOL_SOURCES = ['Instagram', 'Facebook', 'TikTok', 'WhatsApp', 'Website SPI', 'Google Search', 'Google Maps', 'Informasi dari sekolah',
  'Rekomendasi teman atau keluarga', 'Teacher atau Staff SPI', 'Lainnya'];

const HOL_EMAIL_RE = /^[A-Za-z0-9._%+'-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;
const HOL_KEY_RE = /^[A-Za-z0-9_-]{8,64}$/;
const HOL_ID_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

const HOL_DUPLICATE_MESSAGE = 'Pendaftaran serupa mungkin sudah diterima. Silakan hubungi tim SPI apabila membutuhkan bantuan.';
const HOL_ERROR_MESSAGE = 'Pendaftaran belum berhasil diproses.';

/* ------------------------------------------------------------------ helpers */

function holReply_(object) {
  return ContentService.createTextOutput(JSON.stringify(object)).setMimeType(ContentService.MimeType.JSON);
}

function holFail_(code, message, fields) {
  const out = { ok: false, success: false, code: code, error_code: code, message: message || HOL_ERROR_MESSAGE };
  if (fields) out.fields = fields;
  return holReply_(out);
}

function holClean_(value, max) {
  return String(value == null ? '' : value)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[ \t]+/g, ' ')
    .trim()
    .slice(0, max);
}

function holPhone_(raw) {
  const cleaned = String(raw == null ? '' : raw).replace(/[\s\-().]/g, '');
  const m = cleaned.match(/^(?:\+62|62|0)(8[1-9][0-9]{7,10})$/);
  return m ? '+62' + m[1] : '';
}

function holNameKey_(name) {
  return String(name).toLowerCase().replace(/\s+/g, ' ').trim();
}

/** Real calendar date yyyy-mm-dd, not in the future, not before 1950. Returns {y,m,d} or null. */
function holParseDate_(value) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || ''));
  if (!m) return null;
  const y = Number(m[1]), mo = Number(m[2]), d = Number(m[3]);
  const date = new Date(Date.UTC(y, mo - 1, d));
  if (date.getUTCFullYear() !== y || date.getUTCMonth() !== mo - 1 || date.getUTCDate() !== d) return null;
  if (y < 1950) return null;
  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  if (date.getTime() > today) return null;
  return { y: y, m: mo, d: d };
}

function holAge_(dob) {
  const start = HOL_PROGRAM_START.split('-').map(Number);
  let age = start[0] - dob.y;
  if (start[1] < dob.m || (start[1] === dob.m && start[2] < dob.d)) age -= 1;
  return age;
}

function holTrue_(value) {
  return value === true || value === 'true' || value === 'TRUE';
}

/** Sheets runs a cell that starts with = as a formula even in a text-formatted cell. A leading apostrophe stops that. */
function holSafe_(value) {
  return typeof value === 'string' && /^[=+\-@\t\r]/.test(value) ? "'" + value : value;
}

function holEsc_(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function holId_(program, taken) {
  for (let attempt = 0; attempt < 50; attempt++) {
    const hex = Utilities.getUuid().replace(/-/g, '');
    let code = '';
    for (let i = 0; i < 6; i++) code += HOL_ID_ALPHABET.charAt(parseInt(hex.substr(i * 2, 2), 16) % 32);
    const id = 'SPI-HOL26-' + HOL_PROGRAMS[program].prefix + '-' + code;
    if (!taken[id]) return id;
  }
  return '';
}

/* ------------------------------------------------------------------ WhatsApp link (same text as src/features/holiday/content.ts) */

function holWhatsAppUrl_(registrationId, studentName, parentName, programName) {
  const text = 'Halo Tim Sekolah Programming Indonesia! 👋\n\n' +
    'Saya telah melakukan pendaftaran SPI Holiday Program 2026 melalui website SPI.\n\n' +
    '*DETAIL PENDAFTARAN*\n' +
    'Registration ID: ' + registrationId + '\n' +
    'Nama Peserta: ' + studentName + '\n' +
    'Nama Orang Tua: ' + parentName + '\n' +
    'Program: ' + programName + '\n' +
    'Jadwal: ' + HOL_SCHEDULE + '\n' +
    'Waktu: ' + HOL_TIME + '\n\n' +
    'Mohon informasi mengenai ketersediaan kuota, harga Early Bird, dan prosedur pembayaran selanjutnya.\n\n' +
    'Terima kasih.';
  return 'https://wa.me/' + HOL_WHATSAPP + '?text=' + encodeURIComponent(text);
}

/* ------------------------------------------------------------------ confirmation email (EMAIL_01) */

function holEmailHtml_(c) {
  const row = function (label, value) {
    return '<tr><td style="padding:8px 0;font:bold 12px Arial,Helvetica,sans-serif;color:#1870FF;text-transform:uppercase;letter-spacing:.06em;width:140px;vertical-align:top;">' + label +
      '</td><td style="padding:8px 0;font:bold 15px Arial,Helvetica,sans-serif;color:#041A5A;">' + holEsc_(value) + '</td></tr>';
  };
  const url = holEsc_(c.whatsappUrl);
  return '<!DOCTYPE html><html lang="id"><body style="margin:0;padding:0;background:#F4F8FF;">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F4F8FF;"><tr><td align="center" style="padding:24px 12px;">' +
    '<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#FFFFFF;border-radius:12px;">' +
    '<tr><td style="background:#041A5A;border-radius:12px 12px 0 0;padding:24px;font:bold 20px Arial,Helvetica,sans-serif;color:#FFFFFF;">Sekolah Programming Indonesia' +
    '<div style="font:13px Arial,Helvetica,sans-serif;color:#FFC928;margin-top:4px;">SPI Holiday Program 2026</div></td></tr>' +
    '<tr><td style="padding:28px 24px 8px;font:16px/1.6 Arial,Helvetica,sans-serif;color:#101828;">' +
    '<p style="margin:0 0 12px;">Halo ' + holEsc_(c.parentName) + ',</p>' +
    '<p style="margin:0;">Terima kasih. Pendaftaran SPI Holiday Program 2026 untuk <strong>' + holEsc_(c.studentName) + '</strong> sudah kami terima.</p></td></tr>' +
    '<tr><td style="padding:8px 24px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F7F9FE;border-radius:8px;padding:8px 16px;">' +
    row('Registration ID', c.registrationId) + row('Program', c.programName) + row('Jadwal', HOL_SCHEDULE + ', ' + HOL_TIME) + '</table></td></tr>' +
    '<tr><td style="padding:16px 24px 8px;font:15px/1.6 Arial,Helvetica,sans-serif;color:#101828;"><strong>Langkah berikutnya</strong>' +
    '<ol style="margin:8px 0 0;padding-left:20px;"><li>Tim SPI menghubungi Anda melalui WhatsApp untuk konfirmasi program, ketersediaan kuota, dan informasi pembayaran.</li>' +
    '<li>Pendaftaran resmi setelah pembayaran berhasil diverifikasi oleh tim SPI.</li><li>Harga Early Bird mengikuti ketersediaan kuota.</li></ol></td></tr>' +
    '<tr><td align="center" style="padding:20px 24px 4px;">' +
    '<table role="presentation" cellpadding="0" cellspacing="0"><tr><td align="center" bgcolor="#128C7E" style="background:#128C7E;border-radius:8px;">' +
    '<a href="' + url + '" target="_blank" style="display:block;padding:16px 24px;min-height:44px;font:bold 16px Arial,Helvetica,sans-serif;color:#FFFFFF;text-decoration:none;border-radius:8px;">Hubungi Tim SPI via WhatsApp</a>' +
    '</td></tr></table></td></tr>' +
    '<tr><td align="center" style="padding:8px 24px 20px;font:13px/1.5 Arial,Helvetica,sans-serif;color:#667085;">Klik tombol di atas untuk terhubung langsung dengan tim SPI. Pesan Anda sudah disiapkan secara otomatis.<br>' +
    'Jika tombol tidak berfungsi, silakan hubungi Official SPI Indonesia di ' + HOL_WHATSAPP_DISPLAY + '.</td></tr>' +
    '<tr><td style="padding:16px 24px 24px;border-top:1px solid #E3EAF8;font:12px/1.5 Arial,Helvetica,sans-serif;color:#667085;">Sekolah Programming Indonesia · Empowering Imagination. Inspiring Innovation.<br>' +
    'Anda menerima email ini karena alamat ini dicantumkan pada formulir pendaftaran SPI Holiday Program 2026.</td></tr>' +
    '</table></td></tr></table></body></html>';
}

function holEmailText_(c) {
  return 'Halo ' + c.parentName + ',\n\n' +
    'Terima kasih. Pendaftaran SPI Holiday Program 2026 untuk ' + c.studentName + ' sudah kami terima.\n\n' +
    'Registration ID: ' + c.registrationId + '\nProgram: ' + c.programName + '\nJadwal: ' + HOL_SCHEDULE + ', ' + HOL_TIME + '\n\n' +
    'Langkah berikutnya:\n1. Tim SPI menghubungi Anda melalui WhatsApp untuk konfirmasi program, ketersediaan kuota, dan informasi pembayaran.\n' +
    '2. Pendaftaran resmi setelah pembayaran berhasil diverifikasi oleh tim SPI.\n3. Harga Early Bird mengikuti ketersediaan kuota.\n\n' +
    'Hubungi Tim SPI via WhatsApp: ' + c.whatsappUrl + '\n' +
    'Atau hubungi Official SPI Indonesia di ' + HOL_WHATSAPP_DISPLAY + '.\n\n' +
    'Sekolah Programming Indonesia\nEmpowering Imagination. Inspiring Innovation.';
}

/** SENT, FAILED or NOT_PROVIDED. A failed email never fails the registration. */
function holSendEmail_(v, registrationId, programName) {
  if (!v.email) return 'NOT_PROVIDED';
  try {
    const context = {
      parentName: v.parent_name, studentName: v.student_name, registrationId: registrationId, programName: programName,
      whatsappUrl: holWhatsAppUrl_(registrationId, v.student_name, v.parent_name, programName),
    };
    MailApp.sendEmail({
      to: v.email,
      subject: 'Pendaftaran SPI Holiday Program 2026 diterima (' + registrationId + ')',
      body: holEmailText_(context),
      htmlBody: holEmailHtml_(context),
      name: 'Sekolah Programming Indonesia',
    });
    return 'SENT';
  } catch (err) {
    return 'FAILED';
  }
}

/* ------------------------------------------------------------------ validation */

function holValidate_(body) {
  const f = {};
  const v = {};

  v.program = holClean_(body.program, 20);
  if (!HOL_PROGRAMS[v.program]) f.program = 'Pilih salah satu program.';

  v.student_name = holClean_(body.student_name, 150);
  if (v.student_name.length < 2) f.student_name = 'Nama lengkap peserta wajib diisi.';
  v.nickname = holClean_(body.nickname, 100);

  const dob = holParseDate_(holClean_(body.date_of_birth, 10));
  if (!dob) f.date_of_birth = 'Tanggal lahir belum benar dan tidak boleh di masa depan.';
  v.dob = dob;

  v.school = holClean_(body.school, 200);
  if (!v.school) f.school = 'Asal sekolah wajib diisi.';
  v.grade = holClean_(body.grade, 30);
  if (HOL_GRADES.indexOf(v.grade) === -1) f.grade = 'Pilih kelas saat ini.';
  v.domicile = holClean_(body.domicile, 150);
  if (!v.domicile) f.domicile = 'Domisili wajib diisi.';
  v.student_status = holClean_(body.student_status, 10);
  if (HOL_STATUSES.indexOf(v.student_status) === -1) f.student_status = 'Pilih status peserta.';
  v.spi_branch = holClean_(body.spi_branch, 100);
  if (v.student_status === 'ACTIVE' || v.student_status === 'FORMER') {
    if (!v.spi_branch) f.spi_branch = 'Cabang SPI wajib diisi.';
  } else {
    v.spi_branch = '';
  }

  v.parent_name = holClean_(body.parent_name, 150);
  if (v.parent_name.length < 2) f.parent_name = 'Nama orang tua / wali wajib diisi.';
  v.whatsapp = holPhone_(body.whatsapp);
  if (!v.whatsapp) f.whatsapp = 'Nomor belum benar. Contoh: 081234567890';
  v.email = holClean_(body.email, 254).toLowerCase();
  if (v.email && !HOL_EMAIL_RE.test(v.email)) f.email = 'Format email belum benar.';

  v.experience = '';
  if (v.program === 'PYTHON') {
    v.experience = holClean_(body.programming_experience, 120);
    if (HOL_PROGRAMMING.indexOf(v.experience) === -1) f.programming_experience = 'Pilih salah satu jawaban.';
  } else if (v.program === 'AI') {
    v.experience = holClean_(body.ai_experience, 120);
    if (HOL_AI.indexOf(v.experience) === -1) f.ai_experience = 'Pilih salah satu jawaban.';
  }
  v.learning_expectation = holClean_(body.learning_expectation, 1000);

  v.marketing_source = holClean_(body.marketing_source, 60);
  if (HOL_SOURCES.indexOf(v.marketing_source) === -1) f.marketing_source = 'Pilih sumber informasi.';
  v.marketing_source_other = holClean_(body.marketing_source_other, 150);
  if (v.marketing_source === 'Lainnya') {
    if (!v.marketing_source_other) f.marketing_source_other = 'Tuliskan sumber informasi.';
  } else {
    v.marketing_source_other = '';
  }
  v.referral_code = holClean_(body.referral_code, 100);

  v.payment_agreement = holTrue_(body.payment_agreement);
  v.early_bird_agreement = holTrue_(body.early_bird_agreement);
  v.data_consent = holTrue_(body.data_consent);
  v.marketing_consent = holTrue_(body.marketing_consent);
  if (!v.payment_agreement) f.payment_agreement = 'Persetujuan ini diperlukan untuk mendaftar.';
  if (!v.early_bird_agreement) f.early_bird_agreement = 'Persetujuan ini diperlukan untuk mendaftar.';
  if (!v.data_consent) f.data_consent = 'Persetujuan orang tua / wali diperlukan untuk mendaftar.';

  v.key = holClean_(body.idempotency_key, 64);
  if (!HOL_KEY_RE.test(v.key)) f.idempotency_key = 'Permintaan tidak valid.';

  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach(function (k) { v[k] = holClean_(body[k], 120); });
  v.landing_page = holClean_(body.landing_page, 200);
  v.referrer = holClean_(body.referrer, 200);

  return Object.keys(f).length ? { fields: f } : { value: v };
}

/* ------------------------------------------------------------------ sheet */

function holSheet_() {
  const spreadsheet = SpreadsheetApp.openById(HOL_SPREADSHEET_ID);
  let sheet = spreadsheet.getSheetByName(HOL_SHEET_NAME);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(HOL_SHEET_NAME);
    sheet.getRange(1, 1, 1, HOL_HEADERS.length).setValues([HOL_HEADERS]).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function holFormats_() {
  const out = [];
  for (let i = 1; i <= HOL_HEADERS.length; i++) out.push(HOL_FORMATS[i] || '@');
  return out;
}

function holCheckRate_() {
  const cache = CacheService.getScriptCache();
  const key = 'hol_rate_' + Math.floor(Date.now() / 60000);
  const count = Number(cache.get(key) || 0) + 1;
  cache.put(key, String(count), 120);
  return count <= HOL_MAX_PER_MINUTE;
}

/* ------------------------------------------------------------------ web app entry points */

function doPost(e) {
  let body;
  try {
    body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
  } catch (err) {
    return holFail_('VALIDATION_ERROR', 'Permintaan tidak valid.');
  }
  if (!body || body.action !== 'holiday_register') return holFail_('VALIDATION_ERROR', 'Permintaan tidak valid.');
  return holidayRegister_(body);
}

/** Lets you open the web app address in a browser to check that it is deployed. It returns no data. */
function doGet() {
  return holReply_({ ok: true, service: 'spi-holiday-registration' });
}

/** Run once from the Apps Script editor after pasting the script. Creates the worksheet with headers if it is missing. */
function setupHolidaySheet() {
  holSheet_();
}

/* ------------------------------------------------------------------ registration */

function holidayRegister_(body) {
  // Anything that is not on the list of public fields is refused. This blocks attempts to send payment or status values.
  const keys = Object.keys(body || {});
  for (let i = 0; i < keys.length; i++) {
    if (HOL_ALLOWED_KEYS.indexOf(keys[i]) === -1) return holFail_('VALIDATION_ERROR', 'Permintaan tidak valid.');
  }
  // Honeypot and a fill-time floor: a quiet failure that stores nothing.
  if (String(body.website_hp || '').trim() !== '' || (Number(body.elapsed_ms) || 0) < HOL_MIN_FILL_MS) {
    return holFail_('REGISTRATION_ERROR');
  }
  if (!holCheckRate_()) return holFail_('RATE_LIMITED', 'Terlalu banyak permintaan. Silakan coba beberapa saat lagi.');

  const checked = holValidate_(body);
  if (checked.fields) return holFail_('VALIDATION_ERROR', 'Periksa kembali isian Anda.', checked.fields);
  const v = checked.value;

  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(25000);
  } catch (err) {
    return holFail_('SERVICE_UNAVAILABLE');
  }

  try {
    const sheet = holSheet_();
    const last = sheet.getLastRow();
    const existing = last > 1 ? sheet.getRange(2, 1, last - 1, HOL_HEADERS.length).getValues() : [];
    const tz = Session.getScriptTimeZone();

    // The same submission sent again (double click, retry after a timeout): answer with the first registration.
    for (let i = 0; i < existing.length; i++) {
      if (String(existing[i][HOL_COL.key - 1]) === v.key) {
        const stored = String(existing[i][HOL_COL.id - 1]);
        const program = String(existing[i][HOL_COL.program - 1]);
        return holReply_({
          ok: true, success: true, registration_id: stored, program: HOL_PROGRAMS[program] ? HOL_PROGRAMS[program].name : program,
          registration_status: 'NEW', payment_status: 'UNPAID', price_category: 'PENDING', email_status: 'UNKNOWN', repeated: true,
        });
      }
    }

    // The same child for the same program: name + date of birth + parent WhatsApp + program.
    const nameKey = holNameKey_(v.student_name);
    const dobKey = v.dob.y + '-' + ('0' + v.dob.m).slice(-2) + '-' + ('0' + v.dob.d).slice(-2);
    const taken = {};
    for (let i = 0; i < existing.length; i++) {
      const row = existing[i];
      taken[String(row[HOL_COL.id - 1])] = true;
      const storedDob = row[HOL_COL.dob - 1];
      const storedDobKey = storedDob instanceof Date ? Utilities.formatDate(storedDob, tz, 'yyyy-MM-dd') : String(storedDob);
      if (holNameKey_(row[HOL_COL.name - 1]) === nameKey && storedDobKey === dobKey &&
          String(row[HOL_COL.phone - 1]) === v.whatsapp && String(row[HOL_COL.program - 1]) === v.program) {
        return holFail_('DUPLICATE_REGISTRATION', HOL_DUPLICATE_MESSAGE);
      }
    }

    const registrationId = holId_(v.program, taken);
    if (!registrationId) return holFail_('REGISTRATION_ERROR');
    const now = new Date();
    const program = HOL_PROGRAMS[v.program];

    const rowValues = [
      registrationId, now, v.program, v.student_name, v.nickname, new Date(Date.UTC(v.dob.y, v.dob.m - 1, v.dob.d, 12)), holAge_(v.dob),
      v.school, v.grade, v.domicile, v.student_status, v.spi_branch, v.parent_name, v.whatsapp, v.email, v.experience,
      v.learning_expectation, v.marketing_source, v.marketing_source_other, v.referral_code,
      'PENDING', '', 'UNPAID', 0, '', '', 'NEW', 'PENDING', '', '', '',
      v.payment_agreement ? 'YES' : 'NO', v.early_bird_agreement ? 'YES' : 'NO', v.data_consent ? 'YES' : 'NO', v.marketing_consent ? 'YES' : 'NO',
      now, HOL_CONSENT_VERSION,
      v.utm_source, v.utm_medium, v.utm_campaign, v.utm_content, v.utm_term, v.landing_page, v.referrer, v.key,
    ];

    const target = last + 1;
    if (target > sheet.getMaxRows()) sheet.insertRowsAfter(sheet.getMaxRows(), 10);
    const range = sheet.getRange(target, 1, 1, HOL_HEADERS.length);
    // Text cells (except dates and numbers) are formatted as plain text; risky text also gets the apostrophe marker.
    range.setNumberFormats([holFormats_()]);
    range.setValues([rowValues.map(holSafe_)]);
    SpreadsheetApp.flush();

    // Success only when the row can be read back.
    const check = sheet.getRange(target, 1, 1, HOL_HEADERS.length).getValues()[0];
    if (String(check[HOL_COL.id - 1]) !== registrationId || String(check[HOL_COL.key - 1]) !== v.key) {
      return holFail_('REGISTRATION_ERROR');
    }

    const emailStatus = holSendEmail_(v, registrationId, program.name);
    return holReply_({
      ok: true, success: true, message: 'Pendaftaran berhasil dikirim.',
      registration_id: registrationId, program: program.name,
      registration_status: 'NEW', payment_status: 'UNPAID', price_category: 'PENDING', email_status: emailStatus,
    });
  } catch (err) {
    return holFail_('REGISTRATION_ERROR');
  } finally {
    lock.releaseLock();
  }
}
