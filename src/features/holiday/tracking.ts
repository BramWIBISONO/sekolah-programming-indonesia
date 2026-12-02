import type { ProgramId } from './content';

/**
 * Marketing attribution and analytics for the Holiday Program.
 * Nothing personal ever goes through here: only program ids, step numbers, button locations and campaign names.
 */

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const;
const STORAGE_KEY = 'spi-holiday-attribution';

export interface Attribution {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  utm_term: string;
  landing_page: string;
  referrer: string;
}

const clip = (value: string, max = 200) => value.replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, max);

const readStored = (): Attribution | null => {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Attribution) : null;
  } catch {
    return null;
  }
};

/**
 * Remembers where the visitor came from. The first visit with UTM parameters wins, because moving between
 * /holiday, /holiday/python and /holiday/ai drops the query string. Campaign data only: it is not personal data.
 */
export const captureAttribution = (): Attribution => {
  const stored = readStored();
  const params = new URLSearchParams(window.location.search);
  const hasUtm = UTM_KEYS.some((key) => params.get(key));
  if (stored && !hasUtm) return stored;
  if (stored && hasUtm && stored.utm_source) return stored;

  let referrer = '';
  try {
    if (document.referrer) {
      const url = new URL(document.referrer);
      // Host and path only: query strings can carry personal data.
      if (url.origin !== window.location.origin) referrer = `${url.origin}${url.pathname}`;
    }
  } catch {
    referrer = '';
  }
  const next: Attribution = {
    utm_source: clip(params.get('utm_source') || ''),
    utm_medium: clip(params.get('utm_medium') || ''),
    utm_campaign: clip(params.get('utm_campaign') || ''),
    utm_content: clip(params.get('utm_content') || ''),
    utm_term: clip(params.get('utm_term') || ''),
    landing_page: clip(window.location.pathname.replace(import.meta.env.BASE_URL.replace(/\/$/, ''), '') || '/', 200),
    referrer: clip(referrer, 200),
  };
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* Storage is optional. */
  }
  return next;
};

type EventName =
  | 'holiday_page_view'
  | 'holiday_program_view'
  | 'holiday_program_selected'
  | 'holiday_registration_started'
  | 'holiday_registration_step_completed'
  | 'holiday_registration_submitted'
  | 'holiday_registration_success'
  | 'holiday_registration_error'
  | 'holiday_whatsapp_clicked'
  | 'holiday_success_whatsapp_clicked'
  | 'holiday_program_whatsapp_clicked';

interface EventProps {
  program_id?: ProgramId | '';
  step?: number;
  cta_location?: string;
  message_template_id?: string;
  campaign_id?: string;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Sends an event to whatever analytics the page already has. Does nothing when there is none. */
export const track = (event: EventName, props: EventProps = {}) => {
  const payload = { campaign_id: 'spi_holiday_2026', ...props };
  try {
    if (typeof window.gtag === 'function') window.gtag('event', event, payload);
    else if (Array.isArray(window.dataLayer)) window.dataLayer.push({ event, ...payload });
  } catch {
    /* Analytics must never break the page. */
  }
};

/* ------------------------------------------------------------------ result of the last registration */

export interface RegistrationResult {
  registrationId: string;
  programId: ProgramId;
  programName: string;
  studentName: string;
  parentName: string;
  emailStatus: 'SENT' | 'NOT_PROVIDED' | 'FAILED' | 'UNKNOWN';
}

/**
 * Held in memory only, so a child's name is never written to browser storage or to the address bar.
 * A refresh of the success page clears it, which also means a refresh can never register anyone twice.
 */
let lastResult: RegistrationResult | null = null;
export const setLastRegistration = (result: RegistrationResult | null) => {
  lastResult = result;
};
export const getLastRegistration = () => lastResult;
