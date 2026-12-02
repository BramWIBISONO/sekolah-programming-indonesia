/**
 * SPI website click tracker: web app that adds up clicks and page visits per day.
 *
 * Its own Apps Script project and its own web app address (VITE_CLICK_TRACKER_URL). Steps are in apps-script/README.md.
 *
 * What it stores, in the worksheet "Click Log" of the management spreadsheet: one row per day + page + section + element,
 * with how many times it was clicked. Nothing about the visitor is stored: no name, no address, no cookie, no device.
 * The tabs "Click Tracker" (one day at a time) and "Click Pivot" (one row per date, one column per section) read from it.
 *
 * It only ADDS to that one worksheet and returns no stored data.
 */

const CT_SPREADSHEET_ID = '1pyBPRTmw4immfzyOyHCdEYcOE4OPmP9LiOGKmHsefac';
const CT_SHEET_NAME = 'Click Log';
const CT_TIMEZONE = 'Asia/Jakarta';
const CT_MAX_BODY = 30000;
const CT_MAX_ITEMS = 100;
const CT_MAX_PER_ITEM = 200;
const CT_MAX_REQUESTS_PER_MINUTE = 300;
/** Today's rows are always among the newest, so only this many rows at the end of the sheet are searched. */
const CT_LOOKBACK_ROWS = 4000;
const CT_COLUMNS = 6;

function ctReply_(object) {
  return ContentService.createTextOutput(JSON.stringify(object)).setMimeType(ContentService.MimeType.JSON);
}

function ctClean_(value, max) {
  return String(value == null ? '' : value)
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}

/** Sheets runs text that starts with = as a formula. A leading apostrophe keeps it text and is not shown. */
function ctSafe_(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function ctSheet_() {
  const spreadsheet = SpreadsheetApp.openById(CT_SPREADSHEET_ID);
  let sheet = spreadsheet.getSheetByName(CT_SHEET_NAME);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(CT_SHEET_NAME);
    sheet.getRange(1, 1, 1, 7).setValues([['Date', 'Page', 'Section', 'Element', 'Clicks', 'Last Update', 'Section > Element']]).setFontWeight('bold');
    sheet.getRange(2, 7).setFormula('=ARRAYFORMULA(IF(A2:A="",,C2:C&" > "&D2:D))');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function ctRate_() {
  const cache = CacheService.getScriptCache();
  const key = 'ct_rate_' + Math.floor(Date.now() / 60000);
  const count = Number(cache.get(key) || 0) + 1;
  cache.put(key, String(count), 120);
  return count <= CT_MAX_REQUESTS_PER_MINUTE;
}

/** Keeps only well-formed items: a path, a section, an element and a small positive count. */
function ctItems_(raw) {
  const out = [];
  if (!Array.isArray(raw)) return out;
  for (let i = 0; i < raw.length && out.length < CT_MAX_ITEMS; i++) {
    const it = raw[i] || {};
    const page = ctClean_(it.p, 100);
    const section = ctClean_(it.s, 60);
    const element = ctClean_(it.e, 80);
    const n = Math.floor(Number(it.n));
    if (page.charAt(0) !== '/' || !section || !element || !(n >= 1)) continue;
    out.push({ page: page, section: section, element: element, n: Math.min(n, CT_MAX_PER_ITEM) });
  }
  return out;
}

function doPost(e) {
  try {
    const contents = (e && e.postData && e.postData.contents) || '';
    if (contents.length > CT_MAX_BODY) return ctReply_({ ok: false });
    const body = JSON.parse(contents || '{}');
    if (!body || body.action !== 'clicks') return ctReply_({ ok: false });
    // The page that sends this is public, so a flood is cut off quietly.
    if (!ctRate_()) return ctReply_({ ok: false });
    const items = ctItems_(body.items);
    if (!items.length) return ctReply_({ ok: true, stored: 0 });

    const lock = LockService.getScriptLock();
    try {
      lock.waitLock(15000);
    } catch (err) {
      return ctReply_({ ok: false });
    }
    try {
      const sheet = ctSheet_();
      const now = new Date();
      const today = Utilities.formatDate(now, CT_TIMEZONE, 'yyyy-MM-dd');
      const last = sheet.getLastRow();
      const first = Math.max(2, last - CT_LOOKBACK_ROWS + 1);
      const existing = last >= first ? sheet.getRange(first, 1, last - first + 1, CT_COLUMNS).getValues() : [];

      const rowOf = {};
      for (let i = 0; i < existing.length; i++) {
        const d = existing[i][0];
        const day = d instanceof Date ? Utilities.formatDate(d, CT_TIMEZONE, 'yyyy-MM-dd') : String(d);
        if (day !== today) continue;
        rowOf[existing[i][1] + '|' + existing[i][2] + '|' + existing[i][3]] = first + i;
      }

      const todayDate = new Date(today + 'T12:00:00+07:00');
      const fresh = [];
      const freshAt = {};
      let stored = 0;
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        const key = it.page + '|' + it.section + '|' + it.element;
        if (rowOf[key]) {
          // Already has a row today: add to it.
          const cell = sheet.getRange(rowOf[key], 5, 1, 2);
          const before = Number(cell.getValues()[0][0]) || 0;
          cell.setValues([[before + it.n, now]]);
        } else if (freshAt[key] !== undefined) {
          // The same key twice in one request: add to the row about to be written.
          fresh[freshAt[key]][4] += it.n;
        } else {
          freshAt[key] = fresh.length;
          fresh.push([todayDate, ctSafe_(it.page), ctSafe_(it.section), ctSafe_(it.element), it.n, now]);
        }
        stored += it.n;
      }
      if (fresh.length) {
        const target = sheet.getLastRow() + 1;
        if (target + fresh.length - 1 > sheet.getMaxRows()) sheet.insertRowsAfter(sheet.getMaxRows(), fresh.length + 500);
        sheet.getRange(target, 1, fresh.length, CT_COLUMNS).setValues(fresh);
      }
      return ctReply_({ ok: true, stored: stored });
    } finally {
      lock.releaseLock();
    }
  } catch (err) {
    return ctReply_({ ok: false });
  }
}

/** Open the web app address in a browser to check that it is deployed. It returns no data. */
function doGet() {
  return ctReply_({ ok: true, service: 'spi-click-tracker' });
}

/** Run once from the Apps Script editor after pasting the script. Makes sure the worksheet exists. */
function setupClickTracker() {
  ctSheet_();
}
