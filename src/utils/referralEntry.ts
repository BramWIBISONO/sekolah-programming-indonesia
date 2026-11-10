export interface ReferralEntry {
  /** As typed, without spaces, in capitals. */
  referralCode: string;
  /** Name from the list, or '' when the code is not on the list. */
  referralName: string;
  /** 'terdaftar' when the code is on the list, 'tidak terdaftar' when it is not. */
  status: 'terdaftar' | 'tidak terdaftar';
  parentName: string;
  studentName: string;
  /** Normalised to 62xxxxxxxxxx. */
  phone: string;
  school: string;
  branch: string;
  program: string;
}

/**
 * Writes one referral entry through the dev server (`npm run dev`), which stamps the date, day and time in
 * Jakarta time. A response that is not the server's own JSON (for example the live site's HTML fallback)
 * counts as unavailable, so nothing is reported as saved when it was not.
 */
export async function saveReferralEntry(entry: ReferralEntry): Promise<'saved' | 'unavailable'> {
  try {
    const res = await fetch('/api/referral-entries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(entry),
    });
    const body = await res.json().catch(() => null);
    return res.ok && body?.saved === true ? 'saved' : 'unavailable';
  } catch {
    return 'unavailable';
  }
}
