import React, { useCallback, useEffect, useState } from 'react';
import { Download, Search } from 'lucide-react';
import { adminGet, adminPatch, downloadCsv, formatDate, type Lead, type Page } from './adminApi';
import { RESOURCES, CHILD_GRADES } from '../../../features/resources/data';

interface LeadPage extends Page<Lead> {
  options: { followUp: string[]; enrollment: string[]; grades: string[] };
}

const SEGMENTS = ['Alpha', 'Beta', 'Gamma', 'Unclassified'];
const select = 'h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#1870FF]';

export const LeadsManager: React.FC<{ token: string }> = ({ token }) => {
  const [filters, setFilters] = useState({ q: '', resource: '', grade: '', segment: '', followUp: '', enrollment: '' });
  const [page, setPage] = useState(1);
  const [data, setData] = useState<LeadPage | null>(null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState('');

  const load = useCallback(() => {
    adminGet<LeadPage>('/leads', token, { ...filters, page, pageSize: 20 })
      .then((d) => { setData(d); setError(''); })
      .catch((e) => setError(e.message));
  }, [token, filters, page]);

  useEffect(() => { const id = window.setTimeout(load, filters.q ? 250 : 0); return () => window.clearTimeout(id); }, [load, filters.q]);

  const setFilter = (key: keyof typeof filters, value: string) => { setPage(1); setFilters((f) => ({ ...f, [key]: value })); };

  const update = async (lead: Lead, patch: Partial<Pick<Lead, 'followUpStatus' | 'enrollmentStatus'>>) => {
    setSaving(lead.leadId);
    try {
      const updated = await adminPatch<Lead>(`/leads/${encodeURIComponent(lead.leadId)}`, token, patch);
      setData((d) => d && { ...d, items: d.items.map((l) => (l.leadId === updated.leadId ? updated : l)) });
    } catch (e: any) {
      setError(e.message);
    } finally {
      setSaving('');
    }
  };

  const resourceTitle = (id: string) => RESOURCES.find((r) => r.id === id)?.title || id;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <label className="relative">
          <span className="sr-only">Cari lead</span>
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" aria-hidden="true" />
          <input value={filters.q} onChange={(e) => setFilter('q', e.target.value)} placeholder="Cari nama, WhatsApp, email, ID" className={`${select} pl-9 w-72`} />
        </label>
        <select aria-label="Filter panduan" className={select} value={filters.resource} onChange={(e) => setFilter('resource', e.target.value)}>
          <option value="">Semua panduan</option>
          {RESOURCES.map((r) => <option key={r.id} value={r.id}>{r.title}</option>)}
        </select>
        <select aria-label="Filter jenjang" className={select} value={filters.grade} onChange={(e) => setFilter('grade', e.target.value)}>
          <option value="">Semua jenjang</option>
          {CHILD_GRADES.map((g) => <option key={g} value={g}>{g}</option>)}
        </select>
        <select aria-label="Filter segmen" className={select} value={filters.segment} onChange={(e) => setFilter('segment', e.target.value)}>
          <option value="">Semua segmen</option>
          {SEGMENTS.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <select aria-label="Filter follow-up" className={select} value={filters.followUp} onChange={(e) => setFilter('followUp', e.target.value)}>
          <option value="">Semua follow-up</option>
          {(data?.options.followUp || []).map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <select aria-label="Filter enrollment" className={select} value={filters.enrollment} onChange={(e) => setFilter('enrollment', e.target.value)}>
          <option value="">Semua enrollment</option>
          {(data?.options.enrollment || []).map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <button
          type="button"
          onClick={() => downloadCsv('/leads/export.csv', token, 'spi-leads.csv').catch((e) => setError(e.message))}
          className="ml-auto inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-[#1870FF] hover:bg-[#1059D4] text-white text-sm font-bold cursor-pointer"
        >
          <Download className="w-4 h-4" aria-hidden="true" /> Export CSV
        </button>
      </div>

      {error && <p role="alert" className="text-red-600 font-semibold text-sm">{error}</p>}

      <div className="rounded-2xl bg-white border border-slate-200 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">Lead</th><th className="px-4 py-3">Kontak</th><th className="px-4 py-3">Anak</th>
              <th className="px-4 py-3">Panduan</th><th className="px-4 py-3">Terdaftar</th><th className="px-4 py-3">Follow-up</th><th className="px-4 py-3">Enrollment</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {!data && <tr><td colSpan={7} className="px-4 py-8 text-center text-slate-500">Memuat...</td></tr>}
            {data && data.items.length === 0 && <tr><td colSpan={7} className="px-4 py-8 text-center text-slate-500">Belum ada lead yang cocok.</td></tr>}
            {data?.items.map((l) => (
              <tr key={l.leadId} className="align-top">
                <td className="px-4 py-3"><p className="font-bold text-slate-800">{l.parentName}</p><p className="text-xs text-slate-500">{l.leadId}</p></td>
                <td className="px-4 py-3"><p>{l.whatsapp}</p><p className="text-xs text-slate-500">{l.email}</p></td>
                <td className="px-4 py-3"><p>{l.childName || '-'}</p><p className="text-xs text-slate-500">{l.childGrade} · {l.segment}{l.domicile ? ` · ${l.domicile}` : ''}</p></td>
                <td className="px-4 py-3"><p>{resourceTitle(l.downloadedResource)}</p><p className="text-xs text-slate-500">{l.marketingConsent ? 'Setuju info pemasaran' : 'Tanpa persetujuan pemasaran'}</p></td>
                <td className="px-4 py-3 whitespace-nowrap text-slate-600">{formatDate(l.registeredAt)}</td>
                <td className="px-4 py-3">
                  <select aria-label={`Follow-up ${l.leadId}`} className={select} disabled={saving === l.leadId} value={l.followUpStatus} onChange={(e) => update(l, { followUpStatus: e.target.value })}>
                    {(data?.options.followUp || []).map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
                <td className="px-4 py-3">
                  <select aria-label={`Enrollment ${l.leadId}`} className={select} disabled={saving === l.leadId} value={l.enrollmentStatus} onChange={(e) => update(l, { enrollmentStatus: e.target.value })}>
                    {(data?.options.enrollment || []).map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {data && (
        <div className="flex items-center justify-between text-sm text-slate-600">
          <span>{data.total} lead</span>
          <div className="flex items-center gap-2">
            <button type="button" disabled={data.page <= 1} onClick={() => setPage(data.page - 1)} className="h-9 px-3 rounded-lg border border-slate-300 bg-white disabled:opacity-40 cursor-pointer">Sebelumnya</button>
            <span>Halaman {data.page} dari {data.pages}</span>
            <button type="button" disabled={data.page >= data.pages} onClick={() => setPage(data.page + 1)} className="h-9 px-3 rounded-lg border border-slate-300 bg-white disabled:opacity-40 cursor-pointer">Berikutnya</button>
          </div>
        </div>
      )}
    </div>
  );
};
