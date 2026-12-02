/**
 * Click and visit counter. Adds up how many times each button or link was clicked and each page was opened, per day,
 * and sends the totals to the spreadsheet through its own Apps Script (apps-script/click-tracker.gs).
 *
 * Only counts leave the browser: a page path, the name of the section, the name of the button and a number.
 * No cookie, no visitor id, no address, no text typed into a form. People who send "Do Not Track" or
 * "Global Privacy Control" are not counted, nor are search engine bots.
 *
 * Give an element a stable name with data-track="hero-daftar". Without it the label is taken from the element's
 * aria-label or its visible text. Add data-track-section="Hero" to a block to name its section, and data-no-track to
 * anything that must never be counted.
 */

const FLUSH_EVERY_MS = 20000;
const MAX_ITEMS_PER_SEND = 80;
/** Pages that show a person's own data are never counted. */
const SKIP_PREFIXES = ['/admin', '/discover/report', '/holiday/success'];
const BOT = /bot|crawl|spider|slurp|headless|lighthouse|facebookexternalhit|preview/i;

interface Item {
  p: string;
  s: string;
  e: string;
  n: number;
}

let endpoint = '';
let started = false;
let enabled = false;
const queue = new Map<string, Item>();
let lastPath = '';

const clean = (value: string, max: number) => value.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);

/** The path of the page without the site's base folder and without a trailing slash. */
const currentPath = () => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const raw = window.location.pathname;
  const rel = base && raw.startsWith(base) ? raw.slice(base.length) : raw;
  return (rel.length > 1 ? rel.replace(/\/+$/, '') : rel) || '/';
};

const skipped = (path: string) => SKIP_PREFIXES.some((prefix) => path === prefix || path.startsWith(`${prefix}/`));

const add = (path: string, section: string, element: string) => {
  if (!enabled || skipped(path) || !section || !element) return;
  const key = `${path}|${section}|${element}`;
  const hit = queue.get(key);
  if (hit) hit.n += 1;
  else queue.set(key, { p: path, s: section, e: element, n: 1 });
};

/** Name of the block a clicked element sits in. */
export const sectionOf = (el: Element): string => {
  let node: Element | null = el;
  while (node && node !== document.body) {
    const named = node.getAttribute('data-track-section');
    if (named) return clean(named, 60);
    if (node.matches('[role="dialog"], [aria-modal="true"], dialog')) return 'Popup';
    if (node.matches('nav, [role="navigation"]')) return 'Menu';
    if (node.matches('header, [role="banner"]')) return 'Menu';
    if (node.matches('footer, [role="contentinfo"]')) return 'Footer';
    if (node.matches('section, article')) {
      const labelledBy = node.getAttribute('aria-labelledby');
      const heading = labelledBy ? document.getElementById(labelledBy) : null;
      if (heading && heading.textContent) return clean(heading.textContent, 60);
      if (node.id) return clean(node.id.replace(/[-_]+/g, ' '), 60);
    }
    node = node.parentElement;
  }
  return 'Halaman';
};

/** Name of the clicked button or link. */
export const labelOf = (el: Element): string => {
  const named = el.getAttribute('data-track');
  if (named) return clean(named, 80);
  const aria = el.getAttribute('aria-label');
  if (aria) return clean(aria, 80);
  const text = el.textContent ? clean(el.textContent, 80) : '';
  if (text) return text;
  const img = el.querySelector('img[alt]');
  const alt = img ? img.getAttribute('alt') : '';
  if (alt) return clean(alt, 80);
  const title = el.getAttribute('title');
  if (title) return clean(title, 80);
  const href = el.getAttribute('href');
  return href ? clean(href.replace(/^https?:\/\//, '').split('?')[0], 80) : '';
};

const onClick = (event: MouseEvent) => {
  const target = event.target;
  if (!(target instanceof Element)) return;
  const el = target.closest('a, button, [role="button"], [data-track]');
  if (!el || el.closest('[data-no-track]')) return;
  // Anything typed or chosen in a form field is never read.
  if (el.matches('input, textarea, select') || target.matches('input, textarea, select')) return;
  add(currentPath(), sectionOf(el), labelOf(el));
};

const send = (items: Item[]) => {
  const body = JSON.stringify({ action: 'clicks', items });
  try {
    // text/plain keeps this a simple request (no preflight); sendBeacon also survives the page closing.
    if (typeof navigator.sendBeacon === 'function' && navigator.sendBeacon(endpoint, new Blob([body], { type: 'text/plain;charset=UTF-8' }))) return;
  } catch {
    /* fall through to fetch */
  }
  try {
    void fetch(endpoint, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=UTF-8' }, body });
  } catch {
    /* Counting must never break the page. */
  }
};

export const flush = () => {
  if (!enabled || queue.size === 0) return;
  const items = Array.from(queue.values());
  queue.clear();
  for (let i = 0; i < items.length; i += MAX_ITEMS_PER_SEND) send(items.slice(i, i + MAX_ITEMS_PER_SEND));
};

/** Counts one visit of a page. Called whenever the page changes. */
export const trackPageView = (path: string) => {
  if (path === lastPath) return;
  lastPath = path;
  add(path, 'Halaman', 'Dibuka');
};

/** Starts counting. Safe to call more than once. Does nothing without an address or when the visitor opted out. */
export const startClickTracking = (url: string, allowInDev = false) => {
  if (started) return;
  started = true;
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  const optedOut = navigator.doNotTrack === '1' || nav.globalPrivacyControl === true;
  if (!url || optedOut || BOT.test(navigator.userAgent) || (!import.meta.env.PROD && !allowInDev)) return;
  endpoint = url;
  enabled = true;
  document.addEventListener('click', onClick, { capture: true, passive: true });
  window.setInterval(flush, FLUSH_EVERY_MS);
  window.addEventListener('pagehide', flush);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flush();
  });
};
