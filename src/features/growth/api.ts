/**
 * Shared plumbing for the Free Resources and Freelance Marketing Partner systems.
 *
 * Both systems store their data through the local Express server (server/growth). The live site is a static
 * deployment without that server, so the features are switched on only where the server exists: during development,
 * or in a build made with VITE_GROWTH_ENABLED=true.
 */
export const GROWTH_ENABLED = import.meta.env.DEV || import.meta.env.VITE_GROWTH_ENABLED === 'true';

export const RESOURCES_PATH = '/free-resources';
export const PARTNER_PATH = '/careers/freelance-marketing-partner';

/** A fresh id for one form session. Sending it again (a double click, a retry) returns the first record instead of a second one. */
export const newSubmissionId = (): string => {
  try {
    return crypto.randomUUID();
  } catch {
    return `s${Date.now().toString(36)}${Math.random().toString(36).slice(2, 12)}`;
  }
};

/** `ok` tells success from failure. On success `data` is set; on failure `message` (and maybe `fields`) is. */
export interface ApiResult<T> {
  ok: boolean;
  data?: T;
  message?: string;
  fields?: Record<string, string>;
}

const UNAVAILABLE = 'Layanan pendaftaran belum dapat dihubungi. Coba lagi sebentar lagi atau hubungi tim SPI melalui WhatsApp.';

export const postJson = async <T,>(url: string, body: unknown): Promise<ApiResult<T>> => {
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const type = res.headers.get('content-type') || '';
    // A static host answers unknown paths with the page itself (HTML), which means the server is not there.
    if (!type.includes('application/json')) return { ok: false, message: UNAVAILABLE };
    const data = await res.json();
    if (res.ok) return { ok: true, data: data as T };
    return { ok: false, message: data.error || UNAVAILABLE, fields: data.fields };
  } catch {
    return { ok: false, message: UNAVAILABLE };
  }
};

/** Same rule as the server: 62xxxxxxxxxx for a valid Indonesian mobile number, otherwise ''. */
export const normalizeWhatsApp = (raw: string): string => {
  const cleaned = raw.replace(/[\s\-().]/g, '');
  const m = cleaned.match(/^(?:\+62|62|0)(8[1-9][0-9]{7,10})$/);
  return m ? `62${m[1]}` : '';
};

export const isEmail = (value: string) => /^[A-Za-z0-9._%+'-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/.test(value.trim());
