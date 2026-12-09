/**
 * SPI free ebook: request form -> saved in the spreadsheet -> the PDF arrives by email.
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
  'utm_campaign', 'landing_page', 'idempotency_key', 'website_hp', 'elapsed_ms',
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

/* ------------------------------------------------------------------ the email */

function ebWhatsAppUrl_() {
  const text = 'Halo Tim SPI! 👋\n\nSaya sudah menerima ebook gratis "' + EB_TITLE + '" dan ingin berdiskusi lebih lanjut mengenai program SPI untuk anak saya.\n\nTerima kasih.';
  return 'https://wa.me/' + EB_WHATSAPP + '?text=' + encodeURIComponent(text);
}

function ebEmailHtml_(name) {
  const link = function (url, label, bg) {
    return '<table role="presentation" cellpadding="0" cellspacing="0" style="margin:6px auto;"><tr><td align="center" bgcolor="' + bg + '" style="background:' + bg + ';border-radius:8px;">' +
      '<a href="' + ebEsc_(url) + '" target="_blank" style="display:block;padding:14px 22px;min-height:44px;font:bold 15px Arial,Helvetica,sans-serif;color:#FFFFFF;text-decoration:none;border-radius:8px;">' + label + '</a></td></tr></table>';
  };
  return '<!DOCTYPE html><html lang="id"><body style="margin:0;padding:0;background:#F4F8FF;">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F4F8FF;"><tr><td align="center" style="padding:24px 12px;">' +
    '<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#FFFFFF;border-radius:12px;">' +
    '<tr><td style="background:#1870FF;border-radius:12px 12px 0 0;padding:24px;font:bold 20px Arial,Helvetica,sans-serif;color:#FFFFFF;">Sekolah Programming Indonesia' +
    '<div style="font:13px Arial,Helvetica,sans-serif;color:#FFC928;margin-top:4px;">Ebook gratis untuk orang tua</div></td></tr>' +
    '<tr><td style="padding:28px 24px 8px;font:16px/1.6 Arial,Helvetica,sans-serif;color:#101828;">' +
    '<p style="margin:0 0 12px;">Halo ' + ebEsc_(name) + ',</p>' +
    '<p style="margin:0 0 12px;">Terima kasih sudah meminta ebook <strong>' + EB_TITLE + '</strong>. Ebook-nya ada di lampiran email ini (file PDF).</p>' +
    '<p style="margin:0;">Isinya empat fondasi berpikir ala programmer, yaitu dekomposisi, pengenalan pola, abstraksi, dan algoritma, dengan enam aktivitas yang bisa dicoba bersama anak tanpa komputer.</p></td></tr>' +
    '<tr><td style="padding:16px 24px 4px;font:15px/1.6 Arial,Helvetica,sans-serif;color:#101828;"><strong>Cara memakainya</strong>' +
    '<ol style="margin:8px 0 0;padding-left:20px;"><li>Baca satu bab dalam seminggu.</li><li>Lakukan aktivitas bersama anak, sebaiknya saat makan atau sesudahnya.</li>' +
    '<li>Fokus pada proses, bukan jawaban benar.</li><li>Pakai checklist di akhir ebook untuk mencatat kemajuan.</li></ol></td></tr>' +
    '<tr><td align="center" style="padding:20px 24px 4px;">' + link(ebWhatsAppUrl_(), 'Diskusi dengan Tim SPI via WhatsApp', '#128C7E') + link(EB_SITE + '/classes', 'Lihat Program dan Kelas Gratis SPI', '#1870FF') + '</td></tr>' +
    '<tr><td align="center" style="padding:8px 24px 20px;font:13px/1.5 Arial,Helvetica,sans-serif;color:#667085;">Jika tombol tidak berfungsi, hubungi Official SPI Indonesia di ' + EB_WHATSAPP_DISPLAY + '.</td></tr>' +
    '<tr><td style="padding:16px 24px 24px;border-top:1px solid #E3EAF8;font:12px/1.5 Arial,Helvetica,sans-serif;color:#667085;">Sekolah Programming Indonesia · Think Deeply. Build Strategically. Transform Sustainably.<br>' +
    'Anda menerima email ini karena alamat ini dipakai untuk meminta ebook di sekolahprogrammingindonesia.com. Ebook ini gratis dan boleh dibagikan selama isinya tidak diubah dan tidak diperjualbelikan.</td></tr>' +
    '</table></td></tr></table></body></html>';
}

function ebEmailText_(name) {
  return 'Halo ' + name + ',\n\nTerima kasih sudah meminta ebook "' + EB_TITLE + '". Ebook-nya ada di lampiran email ini (file PDF).\n\n' +
    'Isinya empat fondasi berpikir ala programmer (dekomposisi, pengenalan pola, abstraksi, algoritma) dengan enam aktivitas tanpa komputer.\n\n' +
    'Diskusi dengan Tim SPI via WhatsApp: ' + ebWhatsAppUrl_() + '\nProgram dan kelas gratis SPI: ' + EB_SITE + '/classes\n' +
    'Atau hubungi Official SPI Indonesia di ' + EB_WHATSAPP_DISPLAY + '.\n\nSekolah Programming Indonesia';
}

/** SENT or FAILED. The PDF comes from Google Drive. */
function ebSend_(email, name) {
  try {
    const blob = DriveApp.getFileById(EB_FILE_ID).getBlob().setName(EB_FILENAME);
    MailApp.sendEmail({
      to: email,
      subject: 'Ebook gratis: ' + EB_TITLE + ' (SPI)',
      body: ebEmailText_(name),
      htmlBody: ebEmailHtml_(name),
      name: 'Sekolah Programming Indonesia',
      attachments: [blob],
    });
    return 'SENT';
  } catch (err) {
    return 'FAILED';
  }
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
      const status = ebSend_(v.email, v.name);
      sheet.getRange(rowAt, EB_COL.status, 1, 3).setValues([[status, status === 'SENT' ? sends + 1 : sends, status === 'SENT' ? now : rowData[EB_COL.last - 1]]]);
      SpreadsheetApp.flush();
      return ebReply_({ ok: true, email_status: status, resent: true });
    }

    const leadId = ebLeadId_(taken);
    if (!leadId) return ebFail_('REQUEST_ERROR');
    const status = ebSend_(v.email, v.name);
    const rowValues = [
      now, leadId, EB_TITLE, v.name, v.email, v.whatsapp, v.child_age, v.utm_source, v.utm_medium, v.utm_campaign, v.landing_page,
      v.data_consent ? 'YES' : 'NO', v.marketing_consent ? 'YES' : 'NO', status, status === 'SENT' ? 1 : 0, status === 'SENT' ? now : '',
      'NEW', '', v.key,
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
    const status = ebSend_(String(row[EB_COL.email - 1]), String(row[3]));
    if (status === 'SENT') {
      sheet.getRange(i + 2, EB_COL.status, 1, 3).setValues([['SENT', (Number(row[EB_COL.count - 1]) || 0) + 1, new Date()]]);
    }
  }
}
