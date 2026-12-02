/**
 * Hour of Code 2026: registration endpoint for the SPI website.
 *
 * Deploy this file as a Web App in the Google account that can edit the spreadsheet. Steps are in README.md.
 * Everything runs on Google's servers. The web app can only ADD rows to one worksheet; it cannot read any data back,
 * and no other worksheet in the spreadsheet is touched.
 *
 * Rules enforced here (the website shows them too, but this file decides):
 * - Every field is validated again. A row is written only when the whole registration is valid.
 * - One registration per child email address, and one per submission id (a double click or retry is not stored twice).
 * - Requests run one at a time under a script lock, so ids never repeat.
 * - Values that a spreadsheet could run as a formula are neutralised with a leading apostrophe.
 */

// Identifier of the management spreadsheet (not a secret). Only the worksheet named below is written.
const SPREADSHEET_ID = '1pyBPRTmw4immfzyOyHCdEYcOE4OPmP9LiOGKmHsefac';
const SHEET_NAME = 'Hour of Code 2026';

const HEADERS = [
  'Timestamp',
  'Registration ID',
  'Nama Lengkap',
  'Email Anak',
  'Kelas',
  'Kategori Lomba',
  'Email Orang Tua',
  'No HP Orang Tua',
  'Status Follow Up',
  'Submission ID',
];
const COL = { phone: 8, email: 4, submission: 10, id: 2 };

const GRADES = [1, 2, 3, 4, 5, 6].map(function (n) { return 'Kelas ' + n + ' SD'; })
  .concat([7, 8, 9].map(function (n) { return 'Kelas ' + n + ' SMP'; }))
  .concat([10, 11, 12].map(function (n) { return 'Kelas ' + n + ' SMA'; }));

const EMAIL_RE = /^[A-Za-z0-9._%+'-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;
const SUBMISSION_RE = /^[A-Za-z0-9_-]{8,64}$/;

function clean_(value, max) {
  return String(value == null ? '' : value)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[ \t]+/g, ' ')
    .trim()
    .slice(0, max);
}

/** 62xxxxxxxxxx for a valid Indonesian mobile number, otherwise ''. */
function normalizePhone_(raw) {
  const cleaned = String(raw == null ? '' : raw).replace(/[\s\-().]/g, '');
  const m = cleaned.match(/^(?:\+62|62|0)(8[1-9][0-9]{7,10})$/);
  return m ? '62' + m[1] : '';
}

function categoryOf_(grade) {
  if (/SD$/.test(grade)) return 'Primary / Elementary';
  if (/SMP$/.test(grade)) return 'Secondary / Middle School';
  return 'High School';
}

/** A cell value that a spreadsheet cannot run as a formula. */
function safe_(text) {
  return /^[=+\-@\t\r]/.test(text) ? "'" + text : text;
}

function reply_(object) {
  return ContentService.createTextOutput(JSON.stringify(object)).setMimeType(ContentService.MimeType.JSON);
}

function getOrCreateSheet_() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = spreadsheet.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function validate_(body) {
  const fields = {};
  const childEmail = clean_(body.childEmail, 254).toLowerCase();
  if (!EMAIL_RE.test(childEmail)) fields.childEmail = 'Masukkan email anak yang valid.';
  const fullName = clean_(body.fullName, 100);
  if (fullName.length < 2) fields.fullName = 'Nama lengkap wajib diisi.';
  const grade = clean_(body.grade, 30);
  if (GRADES.indexOf(grade) === -1) fields.grade = 'Pilih kelas.';
  const parentEmail = clean_(body.parentEmail, 254).toLowerCase();
  if (!EMAIL_RE.test(parentEmail)) fields.parentEmail = 'Masukkan email orang tua yang valid.';
  const parentPhone = normalizePhone_(body.parentPhone);
  if (!parentPhone) fields.parentPhone = 'Masukkan nomor HP orang tua yang valid, misalnya 0812xxxxxxxx.';
  const submissionId = clean_(body.submissionId, 64);
  if (!SUBMISSION_RE.test(submissionId)) fields.submissionId = 'Permintaan tidak valid.';
  if (Object.keys(fields).length) return { fields: fields };
  return { value: { childEmail: childEmail, fullName: fullName, grade: grade, parentEmail: parentEmail, parentPhone: parentPhone, submissionId: submissionId } };
}

function doPost(e) {
  let body;
  try {
    body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
  } catch (err) {
    return reply_({ ok: false, code: 'VALIDATION_ERROR', message: 'Permintaan tidak valid.' });
  }
  // SPI Holiday Program 2026 registrations are handled in holiday-registration.gs (same project, same web app address).
  if (body && body.action === 'holiday_register') return holidayRegister_(body);
  if (!body || body.action !== 'register') {
    return reply_({ ok: false, code: 'VALIDATION_ERROR', message: 'Permintaan tidak valid.' });
  }
  // Honeypot: people never fill this field. A bot that did gets a quiet failure and nothing is stored.
  if (String(body.website_hp || '').trim() !== '') {
    return reply_({ ok: false, code: 'REGISTRATION_ERROR', message: 'Pendaftaran belum berhasil disimpan. Silakan coba kembali.' });
  }

  const checked = validate_(body);
  if (checked.fields) {
    return reply_({ ok: false, code: 'VALIDATION_ERROR', message: 'Periksa kembali isian Anda.', fields: checked.fields });
  }
  const v = checked.value;

  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
  } catch (err) {
    return reply_({ ok: false, code: 'REGISTRATION_ERROR', message: 'Pendaftaran belum berhasil disimpan. Silakan coba kembali.' });
  }

  try {
    const sheet = getOrCreateSheet_();
    const last = sheet.getLastRow();
    const existing = last > 1 ? sheet.getRange(2, 1, last - 1, HEADERS.length).getValues() : [];

    // The same submission sent twice: return the first registration, store nothing new.
    for (let i = 0; i < existing.length; i++) {
      if (String(existing[i][COL.submission - 1]) === v.submissionId) {
        return reply_({ ok: true, registration_id: String(existing[i][COL.id - 1]), category: categoryOf_(v.grade) });
      }
    }
    for (let i = 0; i < existing.length; i++) {
      if (String(existing[i][COL.email - 1]).toLowerCase() === v.childEmail) {
        return reply_({
          ok: false,
          code: 'ALREADY_REGISTERED',
          message: 'Email anak ini sudah terdaftar. Jika perlu mengubah data, hubungi tim SPI melalui WhatsApp.',
        });
      }
    }

    const year = new Date().getFullYear();
    const stem = 'SPI-HOC-' + year + '-';
    let highest = 0;
    for (let i = 0; i < existing.length; i++) {
      const id = String(existing[i][COL.id - 1]);
      if (id.indexOf(stem) === 0) highest = Math.max(highest, Number(id.slice(stem.length)) || 0);
    }
    const registrationId = stem + ('000' + (highest + 1)).slice(-4);

    const row = [
      new Date(),
      registrationId,
      safe_(v.fullName),
      safe_(v.childEmail),
      v.grade,
      categoryOf_(v.grade),
      safe_(v.parentEmail),
      v.parentPhone,
      'Baru',
      v.submissionId,
    ];
    const target = last + 1;
    // Keep the phone number as text so the leading digits are not lost.
    sheet.getRange(target, COL.phone).setNumberFormat('@');
    sheet.getRange(target, 1, 1, HEADERS.length).setValues([row]);
    SpreadsheetApp.flush();
    return reply_({ ok: true, registration_id: registrationId, category: categoryOf_(v.grade) });
  } catch (err) {
    return reply_({ ok: false, code: 'REGISTRATION_ERROR', message: 'Pendaftaran belum berhasil disimpan. Silakan coba kembali.' });
  } finally {
    lock.releaseLock();
  }
}

/** Optional: lets you open the web app URL in a browser to check that it is deployed. It returns no data. */
function doGet() {
  return reply_({ ok: true, service: 'hour-of-code-registration' });
}

/** Run once from the Apps Script editor after pasting the script. Creates the worksheet with headers if missing. */
function setupSheet() {
  getOrCreateSheet_();
}
