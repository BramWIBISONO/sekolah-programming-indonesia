// Tests for the click tracker Apps Script (apps-script/click-tracker.gs).
// Run with: npm run test:clicks
// The script runs unchanged inside a sandbox that fakes Google's spreadsheet, lock and cache services.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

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

const makeEnv = (options = {}) => {
  let clock = new Date('2026-12-02T03:00:00Z').getTime(); // 10:00 in Jakarta
  class FakeDate extends Date {
    constructor(...args) {
      if (args.length === 0) super(clock);
      else super(...args);
    }
    static now() { return clock; }
  }
  const sheet = {
    rows: [['Date', 'Page', 'Section', 'Element', 'Clicks', 'Last Update', 'Section > Element']],
    maxRows: 20000,
    getLastRow() { return this.rows.length; },
    getMaxRows() { return this.maxRows; },
    insertRowsAfter(_, n) { this.maxRows += n; },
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
      };
    },
  };
  const cache = new Map();
  const context = vm.createContext({
    console, JSON, Math, Number, String, Object, Array, Date: FakeDate,
    ContentService: { MimeType: { JSON: 'json' }, createTextOutput: (text) => ({ text, setMimeType() { return this; } }) },
    LockService: { getScriptLock: () => ({ waitLock() { if (options.lockFails) throw new Error('timeout'); }, releaseLock() {} }) },
    SpreadsheetApp: { openById: () => ({ getSheetByName: () => sheet, insertSheet: () => sheet }) },
    CacheService: { getScriptCache: () => ({ get: (k) => cache.get(k) ?? null, put: (k, v) => cache.set(k, v) }) },
    Utilities: { formatDate: (date) => new Date(date.getTime() + 7 * 3600 * 1000).toISOString().slice(0, 10) },
  });
  vm.runInContext(fs.readFileSync(path.join(root, 'apps-script/click-tracker.gs'), 'utf8'), context, { filename: 'click-tracker.gs' });
  const post = (raw) => JSON.parse(vm.runInContext('doPost', context)({ postData: { contents: typeof raw === 'string' ? raw : JSON.stringify(raw) } }).text);
  const send = (items) => post({ action: 'clicks', items });
  const data = () => sheet.rows.slice(1);
  const nextDay = () => { clock += 24 * 3600 * 1000; };
  return { post, send, data, sheet, nextDay, context };
};

{
  const env = makeEnv();
  const r = env.send([
    { p: '/', s: 'Menu', e: 'Coba Kelas Gratis', n: 2 },
    { p: '/', s: 'Halaman', e: 'Dibuka', n: 1 },
    { p: '/holiday', s: 'Choose Your Holiday Experience', e: 'Daftar Python', n: 3 },
  ]);
  check('a valid batch is stored', r.ok === true && r.stored === 6, JSON.stringify(r));
  check('one row per page + section + element', env.data().length === 3);
  const row = env.data()[0];
  check('row has the date, page, section, element and count', row[1] === '/' && row[2] === 'Menu' && row[3] === 'Coba Kelas Gratis' && row[4] === 2);
  check('the date is today in Jakarta time (a real date, not text)', row[0] instanceof Date && row[0].toISOString().startsWith('2026-12-02'), String(row[0]));
  check('a last-update time is stored', row[5] instanceof Date);

  env.send([{ p: '/', s: 'Menu', e: 'Coba Kelas Gratis', n: 4 }, { p: '/holiday', s: 'Choose Your Holiday Experience', e: 'Daftar Python', n: 1 }]);
  check('the same element on the same day adds to its row (no new row)', env.data().length === 3 && env.data()[0][4] === 6 && env.data()[2][4] === 4, JSON.stringify(env.data().map((x) => x[4])));

  env.nextDay();
  env.send([{ p: '/', s: 'Menu', e: 'Coba Kelas Gratis', n: 1 }]);
  check('a new day starts a new row', env.data().length === 4 && env.data()[3][0].toISOString().startsWith('2026-12-03') && env.data()[3][4] === 1);
  check("yesterday's row is left alone", env.data()[0][4] === 6);
}

{
  const env = makeEnv();
  env.send([{ p: '/a', s: 'S', e: 'E', n: 1 }, { p: '/a', s: 'S', e: 'E', n: 2 }, { p: '/a', s: 'S', e: 'E', n: 3 }]);
  check('the same key twice in one request becomes one row with the sum', env.data().length === 1 && env.data()[0][4] === 6, JSON.stringify(env.data()));
}

{
  const env = makeEnv();
  const r = env.send([
    { p: 'tanpa-garis-miring', s: 'S', e: 'E', n: 1 },
    { p: '/ok', s: '', e: 'E', n: 1 },
    { p: '/ok', s: 'S', e: '', n: 1 },
    { p: '/ok', s: 'S', e: 'E', n: 0 },
    { p: '/ok', s: 'S', e: 'E', n: -3 },
    { p: '/ok', s: 'S', e: 'E', n: 'abc' },
    null,
    { p: '/ok', s: 'Bagus', e: 'Tombol', n: 5000 },
  ]);
  check('malformed items are dropped and the good one is kept', r.ok && env.data().length === 1 && env.data()[0][2] === 'Bagus', JSON.stringify(env.data()));
  check('one item can never add more than 200 at once', env.data()[0][4] === 200, String(env.data()[0] && env.data()[0][4]));
  const many = makeEnv();
  many.send(Array.from({ length: 300 }, (_, i) => ({ p: '/x', s: 'S', e: `E${i}`, n: 1 })));
  check('at most 100 items are read from one request', many.data().length === 100);
}

{
  const env = makeEnv();
  env.send([{ p: '/x', s: '=HYPERLINK("http://evil.example","x")', e: '+SUM(1,1)', n: 1 }, { p: '/x', s: '@cmd', e: '-2+3', n: 1 }]);
  check('text that looks like a formula is stored as text', env.data()[0][2] === '=HYPERLINK("http://evil.example","x")' && env.data()[0][3] === '+SUM(1,1)' && env.data()[1][2] === '@cmd' && env.data()[1][3] === '-2+3');
  check('no cell became a formula', env.data().every((r) => r.every((c) => !(typeof c === 'string' && c.startsWith('#FORMULA:')))));
  env.send([{ p: '/x', s: '=HYPERLINK("http://evil.example","x")', e: '+SUM(1,1)', n: 1 }]);
  check('the same formula-looking text still adds to its row', env.data().length === 2 && env.data()[0][4] === 2);
}

{
  const env = makeEnv();
  check('another action is refused', env.post({ action: 'register', items: [] }).ok === false);
  check('broken JSON is refused', env.post('{not json').ok === false);
  check('an oversize body is refused', env.post(JSON.stringify({ action: 'clicks', items: [{ p: '/x', s: 'S', e: 'E'.repeat(40000), n: 1 }] })).ok === false);
  check('nothing was stored by the refused requests', env.data().length === 0);
  const empty = env.send([]);
  check('an empty batch stores nothing and is not an error', empty.ok === true && empty.stored === 0);
  const ping = JSON.parse(vm.runInContext('doGet', env.context)().text);
  check('a plain visit answers without any data', ping.service === 'spi-click-tracker' && Object.keys(ping).length === 2);
}

{
  const env = makeEnv();
  let refused = 0;
  for (let i = 0; i < 320; i += 1) if (!env.send([{ p: '/x', s: 'S', e: 'E', n: 1 }]).ok) refused += 1;
  check('a flood above 300 requests a minute is cut off', refused === 20 && env.data()[0][4] === 300, `refused=${refused} count=${env.data()[0] && env.data()[0][4]}`);
}

{
  const env = makeEnv({ lockFails: true });
  const r = env.send([{ p: '/x', s: 'S', e: 'E', n: 1 }]);
  check('when the lock cannot be taken nothing is stored', r.ok === false && env.data().length === 0);
}

{
  // Source rules: only counts leave the browser.
  const source = fs.readFileSync(path.join(root, 'src/features/analytics/clickTracker.ts'), 'utf8');
  check('the browser code uses no cookie or storage', !/cookie|localStorage|sessionStorage|indexedDB/.test(source.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '')));
  check('the browser code honours Do Not Track and Global Privacy Control', /doNotTrack/.test(source) && /globalPrivacyControl/.test(source));
  check('personal pages are never counted', /\/admin/.test(source) && /\/discover\/report/.test(source) && /\/holiday\/success/.test(source));
  check('form fields are never read', /input, textarea, select/.test(source));
}

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
