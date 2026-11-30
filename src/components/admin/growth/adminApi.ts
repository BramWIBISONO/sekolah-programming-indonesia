/** Calls to the protected growth admin API. Every request carries the admin token. */
const BASE = '/api/admin/growth';

const headers = (token: string, json = false): HeadersInit => ({
  Authorization: `Bearer ${token}`,
  ...(json ? { 'Content-Type': 'application/json' } : {}),
});

const parse = async (res: Response) => {
  const type = res.headers.get('content-type') || '';
  const data = type.includes('application/json') ? await res.json() : null;
  if (!res.ok) throw new Error((data && data.error) || `Request failed (${res.status})`);
  return data;
};

export const adminGet = async <T,>(path: string, token: string, params?: Record<string, string | number | undefined>): Promise<T> => {
  const query = new URLSearchParams();
  Object.entries(params || {}).forEach(([k, v]) => { if (v !== undefined && v !== '') query.set(k, String(v)); });
  const qs = query.toString();
  return parse(await fetch(`${BASE}${path}${qs ? `?${qs}` : ''}`, { headers: headers(token) }));
};

export const adminPatch = async <T,>(path: string, token: string, body: unknown): Promise<T> =>
  parse(await fetch(`${BASE}${path}`, { method: 'PATCH', headers: headers(token, true), body: JSON.stringify(body) }));

/** Downloads a CSV export. The token cannot ride on a plain link, so the file is fetched and saved from memory. */
export const downloadCsv = async (path: string, token: string, filename: string) => {
  const res = await fetch(`${BASE}${path}`, { headers: headers(token) });
  if (!res.ok) throw new Error(`Export failed (${res.status})`);
  const url = URL.createObjectURL(await res.blob());
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
};

export interface Page<T> {
  items: T[];
  page: number;
  pages: number;
  total: number;
  pageSize: number;
}

export interface Lead {
  leadId: string;
  parentName: string;
  whatsapp: string;
  email: string;
  childName: string;
  childGrade: string;
  domicile: string;
  segment: string;
  interest: string;
  downloadedResource: string;
  campaign: string;
  marketingConsent: boolean;
  registeredAt: string;
  followUpStatus: string;
  enrollmentStatus: string;
  leadStatus: string;
}

export interface Partner {
  applicationId: string;
  fullName: string;
  birthDate: string;
  whatsapp: string;
  email: string;
  domicile: string;
  occupation: string;
  marketingExperience: string;
  marketingChannels: string[];
  motivation: string;
  additionalExperience: string;
  termsVersion: string;
  agreementTimestamp: string;
  submittedAt: string;
  applicationStatus: string;
  verificationStatus: string;
  approvalStatus: string;
  accountStatus: string;
  internalNotes: string;
}

export const formatDate = (iso: string) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' });
};
