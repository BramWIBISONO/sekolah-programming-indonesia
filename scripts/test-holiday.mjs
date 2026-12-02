// Tests for the SPI Holiday Program 2026 registration: the Apps Script handler and the shared content rules.
// Run with: npm run test:holiday
//
// The Apps Script files run unchanged inside a sandbox that fakes Google's services (spreadsheet, lock, mail, cache),
// so every rule of apps-script/holiday-registration.gs is exercised without touching a real spreadsheet.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { transform } from 'esbuild';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let passed = 0;
let failed = 0;
const check = (name, ok, detail = '') => {
  if (ok) passed += 1;
  else {
    failed += 1;
    console.error(`FAIL: ${name}${detail ? `\n      ${detail}` : ''}`);
  }
};

/* ------------------------------------------------------------------ content module */

const contentSource = fs.readFileSync(path.join(root, 'src/features/holiday/content.ts'), 'utf8');
const compiled = await transform(contentSource, { loader: 'ts', format: 'esm' });
const content = await import(`data:text/javascript;base64,${Buffer.from(compiled.code).toString('base64')}`);

/* ------------------------------------------------------------------ fake Google services */

const headers = ['Timestamp', 'Registration ID', 'Nama Lengkap', 'Email Anak', 'Kelas', 'Kategori Lomba', 'Email Orang Tua', 'No HP Orang Tua', 'Status Follow Up', 'Submission ID'];

const makeEnv = (options = {}) => {
  const sheets = {};
  const mails = [];
  const cache = new Map();
  const makeSheet = (name) => {
    const sheet = {
      name,
      rows: [],
      formats: [],
      frozen: 0,
      maxRows: 1000,
      getLastRow() { return this.rows.length; },
      getMaxRows() { return this.maxRows; },
      insertRowsAfter(_, n) { this.maxRows += n; },
      setFrozenRows(n) { this.frozen = n; },
      getRange(r, c, nr = 1, nc = 1) {
        const self = this;
        return {
          getValues: () => Array.from({ length: nr }, (_, i) => Array.from({ length: nc }, (_, j) => (self.rows[r - 1 + i] || [])[c - 1 + j] ?? '')),
          setValues(values) {
            values.forEach((row, i) => {
              const target = (self.rows[r - 1 + i] = self.rows[r - 1 + i] || []);
              row.forEach((value, j) => {
                // Like Sheets: a leading apostrophe is the text marker and is not part of the value; a bare = starts a formula.
                if (typeof value === 'string') {
                  if (value.startsWith("'")) value = value.slice(1);
                  else if (value.startsWith('=')) value = `#FORMULA:${value}`;
                }
                target[c - 1 + j] = value;
              });
            });
            return this;
          },
          setNumberFormats(formats) { self.formats[r - 1] = formats[0].slice(); return this; },
          setFontWeight() { return this; },
          setNumberFormat() { return this; },
        };
      },
    };
    return sheet;
  };
  const spreadsheet = {
    getSheetByName: (name) => sheets[name] || null,
    insertSheet: (name) => (sheets[name] = makeSheet(name)),
  };
  const context = vm.createContext({
    console,
    JSON,
    Math,
    Date,
    Number,
    String,
    Object,
    Array,
    parseInt,
    encodeURIComponent,
    ContentService: {
      MimeType: { JSON: 'json' },
      createTextOutput: (text) => ({ text, setMimeType() { return this; } }),
    },
    LockService: {
      getScriptLock: () => ({
        waitLock() { if (options.lockFails) throw new Error('lock timeout'); },
        releaseLock() {},
      }),
    },
    SpreadsheetApp: { openById: () => spreadsheet, flush() {} },
    CacheService: { getScriptCache: () => ({ get: (k) => cache.get(k) ?? null, put: (k, v) => cache.set(k, v) }) },
    Session: { getScriptTimeZone: () => 'Asia/Jakarta' },
    Utilities: {
      getUuid: () => crypto.randomUUID(),
      // Enough for yyyy-MM-dd in Jakarta time, which is all the script asks for.
      formatDate: (date) => new Date(date.getTime() + 7 * 3600 * 1000).toISOString().slice(0, 10),
    },
    MailApp: {
      sendEmail(message) {
        if (options.mailFails) throw new Error('quota');
        mails.push(message);
      },
    },
  });
  for (const file of options.files || ['holiday-registration.gs']) {
    vm.runInContext(fs.readFileSync(path.join(root, 'apps-script', file), 'utf8'), context, { filename: file });
  }
  const call = (payload) => {
    const out = vm.runInContext('doPost', context)({ postData: { contents: JSON.stringify(payload) } });
    return JSON.parse(out.text);
  };
  const regSheet = () => sheets['Holiday Registrations 2026'];
  const regRows = () => (regSheet() ? regSheet().rows.slice(1) : []);
  return { call, sheets, regSheet, regRows, mails, context };
};

const base = (extra = {}) => ({
  action: 'holiday_register',
  program: 'PYTHON',
  student_name: 'Budi Santoso',
  nickname: 'Budi',
  date_of_birth: '2014-05-10',
  school: 'SD Contoh Jakarta',
  grade: 'SD Kelas 5',
  domicile: 'Jakarta Selatan',
  student_status: 'NEW',
  spi_branch: '',
  parent_name: 'Ibu Sari',
  whatsapp: '081234567890',
  email: 'ortu.uji@example.com',
  programming_experience: 'Belum pernah belajar programming',
  ai_experience: '',
  learning_expectation: 'Ingin belajar logika',
  marketing_source: 'Instagram',
  marketing_source_other: '',
  referral_code: '',
  payment_agreement: true,
  early_bird_agreement: true,
  data_consent: true,
  marketing_consent: false,
  consent_version: 'holiday-2026-v1',
  utm_source: 'poster',
  utm_medium: 'qr',
  utm_campaign: 'spi_holiday_2026',
  utm_content: 'python_bootcamp',
  utm_term: '',
  landing_page: '/holiday/python',
  referrer: '',
  idempotency_key: crypto.randomUUID(),
  website_hp: '',
  elapsed_ms: 60000,
  ...extra,
});

/* ------------------------------------------------------------------ backend */

{
  const env = makeEnv();
  const r = env.call(base());
  check('valid registration succeeds', r.ok === true && r.success === true, JSON.stringify(r));
  check('valid registration returns an ID in the SPI-HOL26-PY-XXXXXX format', /^SPI-HOL26-PY-[A-HJ-NP-Z2-9]{6}$/.test(r.registration_id || ''), r.registration_id);
  check('response carries the program name and initial statuses', r.program === 'Python Bootcamp' && r.registration_status === 'NEW' && r.payment_status === 'UNPAID' && r.price_category === 'PENDING');
  check('exactly one row is created', env.regRows().length === 1);
  check('header row is written once with 45 columns', env.regSheet().rows[0].length === 45 && env.regSheet().rows[0][0] === 'Registration ID');
  const row = env.regRows()[0];
  check('column A holds the registration ID', row[0] === r.registration_id);
  check('column B is a real timestamp', row[1] instanceof Date);
  check('student, school, grade, domicile are mapped', row[3] === 'Budi Santoso' && row[7] === 'SD Contoh Jakarta' && row[8] === 'SD Kelas 5' && row[9] === 'Jakarta Selatan');
  check('date of birth is stored as a date', row[5] instanceof Date);
  check('age is computed at the program start', row[6] === 12, String(row[6]));
  check('WhatsApp is stored as +62 text', row[13] === '+6281234567890');
  check('the selected program experience lands in Learning Experience', row[15] === 'Belum pernah belajar programming');
  check('administrative defaults are set by the server', row[20] === 'PENDING' && row[21] === '' && row[22] === 'UNPAID' && row[23] === 0 && row[26] === 'NEW' && row[27] === 'PENDING');
  check('consents and consent version are stored', row[31] === 'YES' && row[32] === 'YES' && row[33] === 'YES' && row[34] === 'NO' && row[36] === 'holiday-2026-v1' && row[35] instanceof Date);
  check('UTM, landing page and idempotency key are stored', row[37] === 'poster' && row[38] === 'qr' && row[39] === 'spi_holiday_2026' && row[40] === 'python_bootcamp' && row[42] === '/holiday/python' && row[44].length > 8);
  check('plain text format is set on text cells and a date format on dates', env.regSheet().formats[1][3] === '@' && env.regSheet().formats[1][13] === '@' && /dd\/MM\/yyyy/.test(env.regSheet().formats[1][5]));
  check('email is lowercased and sent once', env.mails.length === 1 && env.mails[0].to === 'ortu.uji@example.com' && r.email_status === 'SENT');
}

{
  const env = makeEnv();
  const bad = [
    ['missing student name', { student_name: '' }],
    ['invalid program', { program: 'JAVA' }],
    ['invalid grade', { grade: 'Kelas 99' }],
    ['future birth date', { date_of_birth: '2999-01-01' }],
    ['impossible date', { date_of_birth: '2014-02-31' }],
    ['invalid WhatsApp number', { whatsapp: '12345' }],
    ['invalid email', { email: 'bukan-email' }],
    ['missing payment agreement', { payment_agreement: false }],
    ['missing early bird agreement', { early_bird_agreement: false }],
    ['missing data consent', { data_consent: false }],
    ['missing python experience for Python', { programming_experience: '' }],
    ['Lainnya without a source', { marketing_source: 'Lainnya', marketing_source_other: '' }],
    ['ACTIVE without a branch', { student_status: 'ACTIVE', spi_branch: '' }],
    ['bad idempotency key', { idempotency_key: 'x' }],
  ];
  bad.forEach(([name, patch]) => {
    const r = env.call(base({ idempotency_key: crypto.randomUUID(), ...patch }));
    check(`rejected: ${name}`, r.ok === false && (r.code === 'VALIDATION_ERROR'), JSON.stringify(r));
  });
  check('rejected registrations create no row', env.regRows().length === 0);
  const forbidden = ['payment_status', 'price_category', 'amount_due', 'amount_paid', 'registration_status', 'follow_up_status', 'registration_id', 'notes', 'pic'];
  forbidden.forEach((key) => {
    const r = env.call(base({ [key]: 'PAID', idempotency_key: crypto.randomUUID() }));
    check(`administrative field refused: ${key}`, r.ok === false && r.code === 'VALIDATION_ERROR');
  });
  check('administrative fields create no row', env.regRows().length === 0);
}

{
  const env = makeEnv();
  const ai = env.call(base({ program: 'AI', ai_experience: 'Pernah membuat project menggunakan AI', programming_experience: '', student_name: 'Rani AI', idempotency_key: crypto.randomUUID() }));
  check('AI registration succeeds with the AI prefix', ai.ok && /^SPI-HOL26-AI-/.test(ai.registration_id), JSON.stringify(ai));
  check('AI experience lands in Learning Experience', env.regRows()[0][15] === 'Pernah membuat project menggunakan AI');
  const wrong = env.call(base({ program: 'AI', ai_experience: '', idempotency_key: crypto.randomUUID(), student_name: 'Rani Dua' }));
  check('AI program requires the AI experience answer', wrong.ok === false && !!(wrong.fields && wrong.fields.ai_experience));
}

{
  const env = makeEnv();
  const key = crypto.randomUUID();
  const first = env.call(base({ idempotency_key: key }));
  const again = env.call(base({ idempotency_key: key }));
  check('a repeated submission returns the first registration', again.ok && again.registration_id === first.registration_id && again.repeated === true);
  check('a repeated submission creates no second row and sends no second email', env.regRows().length === 1 && env.mails.length === 1);
  const dup = env.call(base({ idempotency_key: crypto.randomUUID(), student_name: '  budi   SANTOSO ' }));
  check('the same child, birth date, parent and program is a duplicate (409)', dup.ok === false && dup.code === 'DUPLICATE_REGISTRATION' && dup.message.includes('Pendaftaran serupa'));
  check('a duplicate response shows no other participant data', !JSON.stringify(dup).includes('Santoso') && !JSON.stringify(dup).includes('081'));
  const sibling = env.call(base({ idempotency_key: crypto.randomUUID(), student_name: 'Adik Budi', date_of_birth: '2016-01-02' }));
  check('a parent can register a second child with the same WhatsApp number', sibling.ok === true);
  const otherProgram = env.call(base({ idempotency_key: crypto.randomUUID(), program: 'AI', ai_experience: 'Belum pernah menggunakan AI' }));
  check('the same child may be registered for another program', otherProgram.ok === true);
  check('three distinct registrations are stored', env.regRows().length === 3);
}

{
  const env = makeEnv();
  const r = env.call(base({ student_name: '=HYPERLINK("http://evil.example","x")', school: '+SUM(1,1)', learning_expectation: '@cmd', idempotency_key: crypto.randomUUID() }));
  check('formula-looking text is accepted as plain text', r.ok === true);
  const row = env.regRows()[0];
  check('formula-looking text is stored as text and never as a formula', row[3] === '=HYPERLINK("http://evil.example","x")' && row[7] === '+SUM(1,1)' && row[16] === '@cmd', JSON.stringify([row[3], row[7], row[16]]));
  check('no cell in the row became a formula', row.every((cell) => !(typeof cell === 'string' && cell.startsWith('#FORMULA:'))));
  const cmd = makeEnv();
  cmd.call(base({ learning_expectation: '=1+1', referral_code: '-2+3', nickname: '@SUM(A1)', marketing_source_other: '', idempotency_key: crypto.randomUUID() }));
  const crow = cmd.regRows()[0];
  check('every kind of leading character is protected (= + - @)', crow[16] === '=1+1' && crow[19] === '-2+3' && crow[4] === '@SUM(A1)' && crow.every((cell) => !(typeof cell === 'string' && cell.startsWith('#FORMULA:'))));
}

{
  const env = makeEnv();
  const ids = new Set();
  for (let i = 0; i < 300; i += 1) {
    const r = env.call(base({ student_name: `Peserta ${i}`, idempotency_key: crypto.randomUUID(), whatsapp: `0812345${String(10000 + i)}` }));
    if (r.ok) ids.add(r.registration_id);
    // stay under the per-minute rate limit by resetting the fake cache
    if (i % 30 === 29) vm.runInContext('CacheService', env.context).getScriptCache().put(`hol_rate_${Math.floor(Date.now() / 60000)}`, '0');
  }
  check('300 registrations produce 300 unique IDs', ids.size === 300 && env.regRows().length === 300, `${ids.size}`);
}

{
  const env = makeEnv();
  const status = env.call(base({ student_status: 'NEW', spi_branch: 'Cabang Palsu', idempotency_key: crypto.randomUUID() }));
  check('the SPI branch is cleared for a new student', status.ok && env.regRows()[0][11] === '');
  const active = env.call(base({ student_status: 'ACTIVE', spi_branch: 'SPI Jakarta', student_name: 'Murid Aktif', idempotency_key: crypto.randomUUID() }));
  check('the SPI branch is kept for an active student', active.ok && env.regRows()[1][11] === 'SPI Jakarta');
  const other = env.call(base({ marketing_source: 'Lainnya', marketing_source_other: 'Brosur sekolah', student_name: 'Murid Lain', idempotency_key: crypto.randomUUID() }));
  check('"Lainnya" keeps the written source', other.ok && env.regRows()[2][18] === 'Brosur sekolah');
  const born = env.call(base({ date_of_birth: '2015-12-22', student_name: 'Murid Usia', idempotency_key: crypto.randomUUID() }));
  check('age is calculated on 21 December 2026 (birthday the day after is not counted)', born.ok && env.regRows()[3][6] === 10, String(env.regRows()[3] && env.regRows()[3][6]));
}

{
  const env = makeEnv();
  const bot = env.call(base({ website_hp: 'http://spam.example', idempotency_key: crypto.randomUUID() }));
  check('a filled honeypot stores nothing', bot.ok === false && env.regRows().length === 0);
  const fast = env.call(base({ elapsed_ms: 400, idempotency_key: crypto.randomUUID() }));
  check('a form submitted in under 3 seconds stores nothing', fast.ok === false && env.regRows().length === 0);
}

{
  const env = makeEnv();
  let limited = 0;
  for (let i = 0; i < 60; i += 1) {
    const r = env.call(base({ student_name: `Rate ${i}`, whatsapp: `0812000${String(1000 + i)}`, idempotency_key: crypto.randomUUID() }));
    if (r.code === 'RATE_LIMITED') limited += 1;
  }
  check('rate limiting stops bursts above 40 per minute', limited === 20 && env.regRows().length === 40, `limited=${limited} rows=${env.regRows().length}`);
}

{
  const env = makeEnv({ lockFails: true });
  const r = env.call(base());
  check('when the lock cannot be taken nothing is stored and an error is returned', r.ok === false && env.regRows().length === 0);
}

{
  const env = makeEnv({ mailFails: true });
  const r = env.call(base());
  check('a failing email does not fail the registration', r.ok === true && r.email_status === 'FAILED' && env.regRows().length === 1);
  const none = makeEnv();
  const noMail = none.call(base({ email: '' }));
  check('no email address means no email', noMail.ok && noMail.email_status === 'NOT_PROVIDED' && none.mails.length === 0);
}

{
  const env = makeEnv();
  const r = env.call(base({ parent_name: 'Ibu <script>alert(1)</script>', student_name: 'Anak "Uji" & Co', idempotency_key: crypto.randomUUID() }));
  const mail = env.mails[0];
  check('email HTML escapes user-supplied text', r.ok && !mail.htmlBody.includes('<script>') && mail.htmlBody.includes('&lt;script&gt;') && mail.htmlBody.includes('&quot;Uji&quot; &amp; Co'));
  check('email uses a real anchor with the WhatsApp link, inline CSS and no JavaScript', /<a href="https:\/\/wa\.me\/6281246906335\?text=/.test(mail.htmlBody) && /style=/.test(mail.htmlBody) && !/<script|onclick/i.test(mail.htmlBody.replace('&lt;script&gt;', '')));
  check('email has the green button, helper text and the plain text fallback', mail.htmlBody.includes('bgcolor="#128C7E"') && mail.htmlBody.includes('Hubungi Tim SPI via WhatsApp') && mail.htmlBody.includes('+62 812-4690-6335') && mail.body.includes('https://wa.me/6281246906335'));
  check('email never contains the date of birth', !mail.htmlBody.includes('2014') && !mail.body.includes('2014-05'));
  const href = /href="(https:\/\/wa\.me[^"]+)"/.exec(mail.htmlBody)[1];
  const expected = content.buildHolidayWhatsAppUrl('registration_received', {
    registration_id: r.registration_id,
    student_name: 'Anak "Uji" & Co',
    parent_name: 'Ibu <script>alert(1)</script>',
    program_name: 'Python Bootcamp',
  });
  // The page escapes & and quotes in the href; compare after undoing that.
  const unescaped = href.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
  check('the email WhatsApp link is identical to the website generator', unescaped === expected);
}

{
  // Every option the website offers must be accepted by the server (keeps both lists in sync).
  const env = makeEnv();
  let allOk = true;
  const attempt = (patch) => {
    const r = env.call(base({ idempotency_key: crypto.randomUUID(), student_name: `Opsi ${Math.random()}`, whatsapp: `08123${String(Math.floor(Math.random() * 1e7)).padStart(7, '0')}`, ...patch }));
    if (!r.ok) allOk = false;
    if (env.regRows().length % 25 === 0) vm.runInContext('CacheService', env.context).getScriptCache().put(`hol_rate_${Math.floor(Date.now() / 60000)}`, '0');
    return r;
  };
  content.GRADES.forEach((g) => attempt({ grade: g }));
  content.PROGRAMMING_EXPERIENCE.forEach((o) => attempt({ programming_experience: o }));
  content.AI_EXPERIENCE.forEach((o) => attempt({ program: 'AI', ai_experience: o, programming_experience: '' }));
  content.MARKETING_SOURCES.forEach((o) => attempt({ marketing_source: o, marketing_source_other: o === 'Lainnya' ? 'Lainnya detail' : '' }));
  content.STUDENT_STATUS.forEach((o) => attempt({ student_status: o.value, spi_branch: o.value === 'NEW' ? '' : 'SPI Jakarta' }));
  check('every grade, experience, source and status option on the website is accepted by the server', allOk);
}

{
  // Hour of Code is a separate script and is untouched: it works on its own and ignores Holiday requests.
  const env = makeEnv({ files: ['hour-of-code-registration.gs'] });
  const hoc = env.call({ action: 'register', fullName: 'Uji HoC', childEmail: 'hoc.uji@example.com', grade: 'Kelas 5 SD', parentEmail: 'ortu.hoc@example.com', parentPhone: '081200000009', submissionId: 'hoc-submission-001' });
  check('Hour of Code registration still works', hoc.ok === true && /^SPI-HOC-/.test(hoc.registration_id), JSON.stringify(hoc));
  check('Hour of Code data never lands in the Holiday worksheet', !env.regSheet());
  const crossed = env.call(base());
  check('the Hour of Code script refuses Holiday requests and stores nothing', crossed.ok === false && !env.regSheet());
  const holiday = makeEnv();
  const wrongAction = holiday.call({ action: 'register', fullName: 'Uji', childEmail: 'a@b.co' });
  check('the Holiday script refuses Hour of Code requests', wrongAction.ok === false && holiday.regRows().length === 0);
  const ping = vm.runInContext('doGet', holiday.context)();
  check('the Holiday web app answers a plain visit without any data', JSON.parse(ping.text).service === 'spi-holiday-registration');
}

/* ------------------------------------------------------------------ content and WhatsApp */

check('schedule and prices match the brief', content.HOLIDAY.schedule.displayDate === '21–23 Desember 2026' && content.PROGRAMS.PYTHON.earlyBird === 199000 && content.PROGRAMS.AI.normal === 229000 && content.formatIdr(199000) === 'Rp199.000');
check('unconfirmed details print nothing', content.confirmedDetails().length === 0);
check('phone normalisation gives +62', content.normalizeIdPhone('0812-3456-7890') === '+6281234567890' && content.normalizeIdPhone('+6281234567890') === '+6281234567890' && content.normalizeIdPhone('6281234567890') === '+6281234567890' && content.normalizeIdPhone('0712345') === '');
check('date check rejects future dates and impossible dates', content.isPastOrTodayDate('2014-05-10') && !content.isPastOrTodayDate('2999-01-01') && !content.isPastOrTodayDate('2014-13-40') && !content.isPastOrTodayDate('bukan'));
check('age at program start', content.ageAtProgramStart('2014-05-10') === 12 && content.ageAtProgramStart('2015-12-22') === 10 && content.ageAtProgramStart('2015-12-21') === 11);

{
  const url = content.buildHolidayWhatsAppUrl('registration_received', { registration_id: 'SPI-HOL26-PY-A7K29M', student_name: 'Budi', parent_name: 'Ibu Sari', program_name: 'Python Bootcamp', date_of_birth: '2014-05-10' });
  check('WhatsApp destination is the official number', url.startsWith('https://wa.me/6281246906335?text='));
  const text = decodeURIComponent(url.split('?text=')[1]);
  check('message has the registration details, schedule, bold markers and line breaks', text.includes('Registration ID: SPI-HOL26-PY-A7K29M') && text.includes('Nama Peserta: Budi') && text.includes('Nama Orang Tua: Ibu Sari') && text.includes('Program: Python Bootcamp') && text.includes('Jadwal: 21–23 Desember 2026') && text.includes('Waktu: 13.00 WIB') && text.includes('*DETAIL PENDAFTARAN*') && text.includes('\n\n'));
  check('the message is encoded exactly once', !url.includes('%25') && url.split('?text=')[1] === encodeURIComponent(text));
  check('date of birth never reaches the message', !text.includes('2014'));
  const missing = decodeURIComponent(content.buildHolidayWhatsAppUrl('registration_received', { registration_id: 'X' }).split('?text=')[1]);
  check('missing variables fall back to the general inquiry with no placeholders', !missing.includes('{{') && missing.includes('Python Bootcamp dan AI Bootcamp'));
  const payment = decodeURIComponent(content.buildHolidayWhatsAppUrl('payment_instruction', { registration_id: 'A', student_name: 'B', program_name: 'AI Bootcamp', price_category: 'EARLY_BIRD', formatted_amount_due: 'Rp199.000' }).split('?text=')[1]);
  check('payment template shows category and amount', payment.includes('Kategori Harga: EARLY_BIRD') && payment.includes('Nominal Pembayaran: Rp199.000'));
  ['registration_received', 'payment_instruction', 'payment_confirmed', 'bootcamp_reminder', 'program_completion', 'general_inquiry'].forEach((id) => {
    const u = content.buildHolidayWhatsAppUrl(id, { registration_id: 'R', student_name: 'S', parent_name: 'P', program_name: 'Q', price_category: 'C', formatted_amount_due: 'Rp1' });
    check(`template ${id} leaves no placeholder`, !decodeURIComponent(u).includes('{{'));
  });
  check('general inquiry works with no values at all', content.buildHolidayWhatsAppUrl('general_inquiry').startsWith('https://wa.me/6281246906335?text=Halo'));
}

{
  check('QR targets point at the right addresses', content.QR_TARGETS.length === 3
    && content.QR_TARGETS[0].url === 'https://www.sekolahprogrammingindonesia.com/holiday'
    && content.QR_TARGETS[1].url === 'https://www.sekolahprogrammingindonesia.com/holiday/python?utm_source=poster&utm_medium=qr&utm_campaign=spi_holiday_2026&utm_content=python_bootcamp'
    && content.QR_TARGETS[2].url === 'https://www.sekolahprogrammingindonesia.com/holiday/ai?utm_source=poster&utm_medium=qr&utm_campaign=spi_holiday_2026&utm_content=ai_bootcamp');
}

/* ------------------------------------------------------------------ privacy rules in the source */

{
  const dir = path.join(root, 'src/features/holiday');
  const files = fs.readdirSync(dir).filter((f) => /\.(ts|tsx)$/.test(f));
  const sources = files.map((f) => [f, fs.readFileSync(path.join(dir, f), 'utf8')]);
  check('no child data goes to localStorage', sources.every(([, s]) => !/localStorage/.test(s)));
  check('sessionStorage is used only for campaign attribution', sources.every(([f, s]) => f === 'tracking.ts' || !/sessionStorage/.test(s)));
  const tracking = fs.readFileSync(path.join(dir, 'tracking.ts'), 'utf8');
  check('analytics event properties are limited to non-personal fields', /interface EventProps \{[^}]*program_id[^}]*step[^}]*cta_location[^}]*message_template_id[^}]*campaign_id[^}]*\}/s.test(tracking) && !/student|parent|phone|email|whatsapp/i.test(tracking.split('interface EventProps')[1].split('}')[0]));
  check('no Google credentials or private keys in the Holiday sources', sources.every(([, s]) => !/PRIVATE KEY|service_account|GOOGLE_PRIVATE_KEY/i.test(s)));
}

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
