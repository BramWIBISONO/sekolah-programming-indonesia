// Local JSON + CSV storage for the growth data (customer leads, partner applications).
//
// - Every write goes through one queue per collection, so simultaneous submissions never overwrite each other.
// - A write replaces the file in one step (temporary file, then rename), so a crash cannot leave a half-written file.
// - The JSON file is the source of truth. The CSV is rebuilt from it after every change, so the two always agree.
// - A corrupt JSON file stops the write with an error instead of being replaced by an empty list.
// - The first change of each day copies the JSON file to data/backups/ before it is modified.
// - Everything lives in data/, outside public/, and is gitignored.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const DATA_DIR = process.env.GROWTH_DATA_DIR
  ? path.resolve(process.env.GROWTH_DATA_DIR)
  : path.join(__dirname, '..', '..', 'data');
const BACKUP_DIR = path.join(DATA_DIR, 'backups');

/** One CSV cell. Values that a spreadsheet would run as a formula are neutralised with a leading apostrophe. */
export const csvCell = (value) => {
  let text;
  if (value === undefined || value === null) text = '';
  else if (Array.isArray(value)) text = value.join(' | ');
  else text = String(value);
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
};

/** The whole CSV text for a list of records, header first, with a byte-order mark so Excel reads UTF-8. */
export const toCsv = (columns, records) => {
  const lines = [columns.join(',')];
  for (const record of records) lines.push(columns.map((c) => csvCell(record[c])).join(','));
  return `﻿${lines.join('\r\n')}\r\n`;
};

const writeFileAtomic = (file, text) => {
  const temp = `${file}.${process.pid}.tmp`;
  fs.writeFileSync(temp, text, 'utf8');
  fs.renameSync(temp, file);
};

export class Collection {
  /**
   * @param {string} name       file name without extension, e.g. "leads"
   * @param {string[]} columns  CSV columns, in order
   */
  constructor(name, columns) {
    this.name = name;
    this.columns = columns;
    this.jsonFile = path.join(DATA_DIR, `${name}.json`);
    this.csvFile = path.join(DATA_DIR, `${name}.csv`);
    this.queue = Promise.resolve();
    this.backedUpOn = '';
  }

  /** All records. A missing file means no records yet; an unreadable file is an error. */
  readAll() {
    if (!fs.existsSync(this.jsonFile)) return [];
    const parsed = JSON.parse(fs.readFileSync(this.jsonFile, 'utf8'));
    if (!Array.isArray(parsed)) throw new Error(`${this.jsonFile} does not contain a list`);
    return parsed;
  }

  csv(records = this.readAll()) {
    return toCsv(this.columns, records);
  }

  backupOncePerDay() {
    const today = new Date().toISOString().slice(0, 10);
    if (this.backedUpOn === today) return;
    // Nothing to protect until the file exists; try again on the next change.
    if (!fs.existsSync(this.jsonFile)) return;
    fs.mkdirSync(BACKUP_DIR, { recursive: true });
    const target = path.join(BACKUP_DIR, `${this.name}-${today}.json`);
    if (!fs.existsSync(target)) fs.copyFileSync(this.jsonFile, target);
    this.backedUpOn = today;
  }

  /**
   * Runs `change(records)` with exclusive access and saves the result.
   * `change` may modify the list in place and may return a value, which this method resolves with.
   * If `change` throws, nothing is written.
   */
  mutate(change) {
    const run = this.queue.then(() => {
      const records = this.readAll();
      const result = change(records);
      fs.mkdirSync(DATA_DIR, { recursive: true });
      this.backupOncePerDay();
      writeFileAtomic(this.jsonFile, `${JSON.stringify(records, null, 2)}\n`);
      writeFileAtomic(this.csvFile, this.csv(records));
      return result;
    });
    // The queue must keep moving after a failed change.
    this.queue = run.catch(() => undefined);
    return run;
  }

  /** Reads through the same queue, so a read never sees a half-finished change. */
  read() {
    const run = this.queue.then(() => this.readAll());
    this.queue = run.catch(() => undefined);
    return run;
  }
}

/** Next id like SPI-LEAD-2026-0001: the highest number used in that year, plus one. */
export const nextId = (records, field, prefix, date = new Date()) => {
  const year = date.getFullYear();
  const stem = `${prefix}-${year}-`;
  let highest = 0;
  for (const record of records) {
    const id = String(record[field] || '');
    if (id.startsWith(stem)) highest = Math.max(highest, Number(id.slice(stem.length)) || 0);
  }
  return `${stem}${String(highest + 1).padStart(4, '0')}`;
};

/** Copies every JSON and CSV file in data/ to data/backups/<timestamp>/. Used by `npm run backup:data`. */
export const backupAll = () => {
  if (!fs.existsSync(DATA_DIR)) return { copied: [], folder: null };
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const folder = path.join(BACKUP_DIR, stamp);
  fs.mkdirSync(folder, { recursive: true });
  const copied = [];
  for (const file of fs.readdirSync(DATA_DIR)) {
    if (!/\.(json|csv)$/.test(file)) continue;
    fs.copyFileSync(path.join(DATA_DIR, file), path.join(folder, file));
    copied.push(file);
  }
  return { copied, folder };
};
