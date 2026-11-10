export interface ReferralRegistration {
  referralCode: string;
  referralName: string;
  parentName: string;
  studentName: string;
  /** Normalised to 62xxxxxxxxxx. */
  phone: string;
  birthDate: string;
  /** Label as the family saw it, e.g. "Sedang Belajar". */
  experience: string;
  /** Label, e.g. "Focus". */
  program: string;
  school: string;
  /** Label, e.g. "Solo". */
  branch: string;
}

/**
 * - saved: the local server wrote the row to data/referral-registrations.csv.
 * - invalid: the server refused the row.
 * - unavailable: no local server answered (the live site has none), so nothing was written.
 */
export type ReferralSaveResult = 'saved' | 'invalid' | 'unavailable';

/**
 * Writes one registration to the local CSV through the dev server (`npm run dev`), which also stamps the
 * date, day and time in Jakarta time. A response that is not the server's own JSON (for example the live
 * site's HTML fallback) counts as unavailable, so this never reports a save that did not happen.
 */
export async function saveReferralRegistration(data: ReferralRegistration): Promise<ReferralSaveResult> {
  try {
    const res = await fetch('/api/registrations/referral', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data),
    });
    const body = await res.json().catch(() => null);
    if (res.ok && body?.saved === true) return 'saved';
    if (res.status === 400) return 'invalid';
    return 'unavailable';
  } catch {
    return 'unavailable';
  }
}
