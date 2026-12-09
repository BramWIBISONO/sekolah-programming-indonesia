// Tests for the free ebook delivery (apps-script/ebook-delivery.gs) and the shared rules in src/features/ebook/content.ts.
// Run with: npm run test:ebook
// The script runs unchanged inside a sandbox that fakes Google's spreadsheet, lock, mail, Drive and cache services.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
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

const compiled = await transform(fs.readFileSync(path.join(root, 'src/features/ebook/content.ts'), 'utf8'), { loader: 'ts', format: 'esm' });
const content = await import(`data:text/javascript;base64,${Buffer.from(compiled.code).toString('base64')}`);

const SOURCE = fs.readFileSync(path.join(root, 'apps-script/ebook-delivery.gs'), 'utf8');

const makeEnv = (options = {}) => {
  let clock = new Date('2026-12-10T03:00:00Z').getTime();
  class FakeDate extends Date {
    constructor(...args) {
      if (args.length === 0) super(clock);
      else super(...args);
    }
    static now() { return clock; }
  }
  const mails = [];
  const sheet = {
    rows: [['Timestamp']],
    maxRows: 5000,
    getLastRow() { return this.rows.length; },
    getMaxRows() { return this.maxRows; },
    insertRowsAfter(_, n) { this.maxRows += n; },
    setFrozenRows() {},
    getRange(r, c, nr = 1, nc = 1) {
      const self = this;
      return {
        getValues: () => Array.from({ length: nr }, (_, i) => Array.from({ length: nc }, (_, j) => (self.rows[r - 1 + i] || [])[c - 1 + j] ?? '')),
        setValues(values) {
          values.forEach((row, i) => {
            const target = (self.rows[r - 1 + i] = self.rows[r - 1 + i] || []);
            row.forEach((value, j) => {
              // Like Sheets: a leading apostrophe is the text marker, a bare = starts a formula.
              if (typeof value === 'string') {
                if (value.startsWith("'")) value = value.slice(1);
                else if (value.startsWith('=')) value = `#FORMULA:${value}`;
              }
              target[c - 1 + j] = value;
            });
          });
          return this;
        },
        setNumberFormats() { return this; },
        setFontWeight() { return this; },
      };
    },
  };
  const cache = new Map();
  const source = options.unconfigured ? SOURCE : SOURCE.replace("const EB_FILE_ID = '';", "const EB_FILE_ID = 'FILE123';");
  const context = vm.createContext({
    console, JSON, Math, Number, String, Object, Array, parseInt, encodeURIComponent, Date: FakeDate,
    ContentService: { MimeType: { JSON: 'json' }, createTextOutput: (text) => ({ text, setMimeType() { return this; } }) },
    LockService: { getScriptLock: () => ({ waitLock() { if (options.lockFails) throw new Error('timeout'); }, releaseLock() {} }) },
    SpreadsheetApp: { openById: () => ({ getSheetByName: () => sheet, insertSheet: () => sheet }), flush() {} },
    CacheService: { getScriptCache: () => ({ get: (k) => cache.get(k) ?? null, put: (k, v) => cache.set(k, v) }) },
    Utilities: { getUuid: () => crypto.randomUUID() },
    DriveApp: {
      getFileById: (id) => {
        if (options.driveFails) throw new Error('no access');
        return { getBlob: () => ({ id, setName(n) { this.name = n; return this; } }) };
      },
    },
    MailApp: {
      sendEmail(message) {
        if (context.__mailFails) throw new Error('quota');
        mails.push(message);
      },
    },
  });
  vm.runInContext(source, context, { filename: 'ebook-delivery.gs' });
  const call = (payload) => JSON.parse(vm.runInContext('doPost', context)({ postData: { contents: JSON.stringify(payload) } }).text);
  const rows = () => sheet.rows.slice(1);
  const advance = (ms) => { clock += ms; };
  const failMail = (on) => { context.__mailFails = on; };
  return { call, rows, mails, advance, failMail, context };
};

const base = (extra = {}) => ({
  action: 'ebook_request',
  name: 'Ibu Sari',
  email: 'ortu.uji@example.com',
  whatsapp: '081234567890',
  child_age: '6-8',
  data_consent: true,
  marketing_consent: false,
  utm_source: 'instagram',
  utm_medium: 'social',
  utm_campaign: 'ebook',
  landing_page: '/ebook',
  idempotency_key: crypto.randomUUID(),
  website_hp: '',
  elapsed_ms: 30000,
  ...extra,
});

{
  const env = makeEnv();
  const r = env.call(base());
  check('a valid request succeeds and the email is sent', r.ok === true && r.email_status === 'SENT' && /^SPI-EBOOK-[A-HJ-NP-Z2-9]{6}$/.test(r.lead_id || ''), JSON.stringify(r));
  check('exactly one row and one email', env.rows().length === 1 && env.mails.length === 1);
  const row = env.rows()[0];
  check('row has name, email, +62 WhatsApp, age, consents, source', row[3] === 'Ibu Sari' && row[4] === 'ortu.uji@example.com' && row[5] === '+6281234567890' && row[6] === '6-8' && row[11] === 'YES' && row[12] === 'NO' && row[7] === 'instagram' && row[10] === '/ebook');
  check('status SENT, count 1, last sent time, follow-up NEW', row[13] === 'SENT' && row[14] === 1 && row[15] instanceof Date && row[16] === 'NEW');
  const mail = env.mails[0];
  check('the PDF is attached under its proper name', mail.attachments.length === 1 && mail.attachments[0].name === 'Berpikir Seperti Programmer - Ebook SPI.pdf' && mail.attachments[0].id === 'FILE123');
  check('email goes to the visitor with an HTML and a plain text body', mail.to === 'ortu.uji@example.com' && /Berpikir Seperti Programmer/.test(mail.subject) && mail.htmlBody.includes('Halo Ibu Sari') && mail.body.includes('Halo Ibu Sari'));
  check('email links to the official WhatsApp number only', /https:\/\/wa\.me\/6281246906335\?text=/.test(mail.htmlBody) && !/wa\.me\/(?!6281246906335)/.test(mail.htmlBody));
  check('email has no JavaScript and uses inline styles', !/<script|onclick/i.test(mail.htmlBody) && /style=/.test(mail.htmlBody));
}

{
  const env = makeEnv();
  const bad = [
    ['missing name', { name: '' }],
    ['bad email', { email: 'bukan-email' }],
    ['empty email', { email: '' }],
    ['bad WhatsApp', { whatsapp: '12345' }],
    ['missing data consent', { data_consent: false }],
    ['unknown child age', { child_age: '40' }],
    ['bad idempotency key', { idempotency_key: 'x' }],
  ];
  bad.forEach(([name, patch]) => {
    const r = env.call(base({ idempotency_key: crypto.randomUUID(), ...patch }));
    check(`rejected: ${name}`, r.ok === false && r.code === 'VALIDATION_ERROR', JSON.stringify(r));
  });
  check('rejected requests store and send nothing', env.rows().length === 0 && env.mails.length === 0);
  const extra = env.call(base({ send_to: 'someone@else.com' }));
  check('an unknown field is refused', extra.ok === false && env.mails.length === 0);
  const other = env.call({ ...base(), action: 'register' });
  check('another action is refused', other.ok === false);
  const optional = env.call(base({ whatsapp: '', child_age: '', email: '  UPPER@Example.COM ', idempotency_key: crypto.randomUUID() }));
  check('WhatsApp and age are optional, the email is trimmed and lowercased', optional.ok === true && env.rows()[0][4] === 'upper@example.com' && env.rows()[0][5] === '' && env.rows()[0][6] === '');
}

{
  const env = makeEnv();
  const bot = env.call(base({ website_hp: 'http://spam.example' }));
  const fast = env.call(base({ elapsed_ms: 300, idempotency_key: crypto.randomUUID() }));
  check('a filled honeypot and a too-fast form store and send nothing', bot.ok === false && fast.ok === false && env.rows().length === 0 && env.mails.length === 0);
}

{
  const env = makeEnv({ unconfigured: true });
  const r = env.call(base());
  check('without the Drive file id nothing is stored or sent', r.ok === false && r.code === 'NOT_CONFIGURED' && env.rows().length === 0 && env.mails.length === 0);
  const ping = JSON.parse(vm.runInContext('doGet', env.context)().text);
  check('the plain visit says it is not configured and returns no data', ping.service === 'spi-ebook-delivery' && ping.configured === false && Object.keys(ping).length === 3);
}

{
  const env = makeEnv();
  const first = env.call(base());
  const again = env.call(base({ idempotency_key: first && crypto.randomUUID() }));
  check('the same address within an hour gets "already sent" and no second email or row', again.ok === true && again.already_sent === true && env.mails.length === 1 && env.rows().length === 1);
  const same = env.call(base({ idempotency_key: env.rows()[0][18] }));
  check('the same submission key again is answered without sending', same.ok === true && same.repeated === true && env.mails.length === 1);
  env.advance(61 * 60 * 1000);
  const later = env.call(base({ idempotency_key: crypto.randomUUID() }));
  check('after an hour the book is sent again to the same row (count 2)', later.ok === true && later.resent === true && env.mails.length === 2 && env.rows().length === 1 && env.rows()[0][14] === 2);
  for (let i = 0; i < 3; i += 1) { env.advance(61 * 60 * 1000); env.call(base({ idempotency_key: crypto.randomUUID() })); }
  check('five sends in total', env.rows()[0][14] === 5 && env.mails.length === 5);
  env.advance(61 * 60 * 1000);
  const capped = env.call(base({ idempotency_key: crypto.randomUUID() }));
  check('after five sends no more go out', capped.ok === false && capped.code === 'LIMIT_REACHED' && env.mails.length === 5);
}

{
  const env = makeEnv();
  env.failMail(true);
  const r = env.call(base());
  check('a failing email still saves the lead and reports FAILED', r.ok === true && r.email_status === 'FAILED' && env.rows().length === 1 && env.rows()[0][13] === 'FAILED' && env.rows()[0][14] === 0);
  env.failMail(false);
  vm.runInContext('retryFailedEbookEmails', env.context)();
  check('the retry function sends it later and marks it SENT', env.mails.length === 1 && env.rows()[0][13] === 'SENT' && env.rows()[0][14] === 1);
  const drive = makeEnv({ driveFails: true });
  const d = drive.call(base());
  check('a missing or unreadable Drive file is a FAILED email, not a crash', d.ok === true && d.email_status === 'FAILED' && drive.mails.length === 0);
}

{
  const env = makeEnv();
  env.call(base({ name: '=HYPERLINK("http://evil.example","x")', utm_source: '+SUM(1,1)', landing_page: '@cmd', idempotency_key: crypto.randomUUID() }));
  const row = env.rows()[0];
  check('text that looks like a formula is stored as text', row[3] === '=HYPERLINK("http://evil.example","x")' && row[7] === '+SUM(1,1)' && row[10] === '@cmd');
  check('no cell became a formula', row.every((c) => !(typeof c === 'string' && c.startsWith('#FORMULA:'))));
  const html = env.mails[0].htmlBody;
  const xss = makeEnv();
  xss.call(base({ name: 'Ibu <script>alert(1)</script> "Sari" & Co', idempotency_key: crypto.randomUUID() }));
  const body = xss.mails[0].htmlBody;
  check('the name in the email is escaped', !body.includes('<script>alert') && body.includes('&lt;script&gt;') && body.includes('&quot;Sari&quot; &amp; Co') && typeof html === 'string');
}

{
  const env = makeEnv();
  let limited = 0;
  for (let i = 0; i < 130; i += 1) {
    const r = env.call(base({ email: `lead${i}@example.com`, idempotency_key: crypto.randomUUID() }));
    if (r.code === 'RATE_LIMITED') limited += 1;
  }
  check('more than 120 requests a minute are cut off', limited === 10 && env.rows().length === 120, `limited=${limited} rows=${env.rows().length}`);
  const locked = makeEnv({ lockFails: true });
  const r = locked.call(base());
  check('when the lock cannot be taken nothing is stored or sent', r.ok === false && locked.rows().length === 0 && locked.mails.length === 0);
}

{
  check('optional WhatsApp: empty is fine, a bad number is flagged, a good one is +62', content.normalizeOptionalPhone('') === '' && content.normalizeOptionalPhone('12345') === null && content.normalizeOptionalPhone('0812-3456-7890') === '+6281234567890' && content.normalizeOptionalPhone('+6281234567890') === '+6281234567890');
  check('email pattern accepts normal addresses and rejects broken ones', content.EMAIL_PATTERN.test('nama@email.com') && !content.EMAIL_PATTERN.test('nama@email') && !content.EMAIL_PATTERN.test('nama email@x.com'));
  const url = content.ebookWhatsAppUrl();
  check('the WhatsApp fallback goes to the official number and names the book', url.startsWith('https://wa.me/6281246906335?text=') && decodeURIComponent(url).includes('Berpikir Seperti Programmer'));
  check('book facts match the book (30 pages, 11 contents entries, 4 pillars)', content.EBOOK.pages === 30 && content.CONTENTS.length === 11 && content.PILLARS.length === 4 && content.CONTENTS[0].page === 5 && content.CONTENTS.at(-1).page === 29);
}

{
  const dir = path.join(root, 'src/features/ebook');
  const sources = fs.readdirSync(dir).map((f) => [f, fs.readFileSync(path.join(dir, f), 'utf8')]);
  check('no visitor data goes to browser storage', sources.every(([, s]) => !/localStorage|sessionStorage|document\.cookie/.test(s.replace(/\/\/.*$/gm, ''))));
  check('the PDF itself is not part of the website', !fs.existsSync(path.join(root, 'public/assets/ebook')) || fs.readdirSync(path.join(root, 'public/assets/ebook')).every((f) => !/\.pdf$/i.test(f)));
  check('no Google credentials in the ebook sources', sources.every(([, s]) => !/PRIVATE KEY|service_account/i.test(s)));
}

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
