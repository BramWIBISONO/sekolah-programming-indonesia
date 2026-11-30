import React, { useCallback, useEffect, useState } from 'react';
import { Check, Download, Search, X } from 'lucide-react';
import { adminGet, adminPatch, downloadCsv, formatDate, type Page, type Partner } from './adminApi';

interface PartnerPage extends Page<Partner> {
  options: { application: string[]; verification: string[]; approval: string[] };
}

const select = 'h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#1870FF]';

const Row: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div className="grid grid-cols-[150px_1fr] gap-3 py-2 text-sm border-b border-slate-100 last:border-0">
    <dt className="font-semibold text-slate-500">{label}</dt>
    <dd className="text-slate-800 whitespace-pre-wrap break-words">{children || '-'}</dd>
  </div>
);

export const PartnersManager: React.FC<{ token: string }> = ({ token }) => {
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [data, setData] = useState<PartnerPage | null>(null);
  const [error, setError] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);

  const load = useCallback(() => {
    adminGet<PartnerPage>('/partners', token, { q, status, page, pageSize: 20 })
      .then((d) => { setData(d); setError(''); })
      .catch((e) => setError(e.message));
  }, [token, q, status, page]);

  useEffect(() => { const id = window.setTimeout(load, q ? 250 : 0); return () => window.clearTimeout(id); }, [load, q]);

  const open = data?.items.find((p) => p.applicationId === openId) || null;
  useEffect(() => { setNotes(open?.internalNotes || ''); }, [open?.applicationId]); // eslint-disable-line react-hooks/exhaustive-deps

  const update = async (patch: Record<string, string>) => {
    if (!open) return;
    setSaving(true);
    try {
      const updated = await adminPatch<Partner>(`/partners/${encodeURIComponent(open.applicationId)}`, token, patch);
      setData((d) => d && { ...d, items: d.items.map((p) => (p.applicationId === updated.applicationId ? updated : p)) });
      setError('');
    } catch (e: any) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <label className="relative">
          <span className="sr-only">Cari pendaftar</span>
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" aria-hidden="true" />
          <input value={q} onChange={(e) => { setPage(1); setQ(e.target.value); }} placeholder="Cari nama, WhatsApp, email, ID" className={`${select} pl-9 w-72`} />
        </label>
        <select aria-label="Filter status" className={select} value={status} onChange={(e) => { setPage(1); setStatus(e.target.value); }}>
          <option value="">Semua status</option>
          {(data?.options.application || []).map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <button
          type="button"
          onClick={() => downloadCsv('/partners/export.csv', token, 'spi-partner-applications.csv').catch((e) => setError(e.message))}
          className="ml-auto inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-[#1870FF] hover:bg-[#1059D4] text-white text-sm font-bold cursor-pointer"
        >
          <Download className="w-4 h-4" aria-hidden="true" /> Export CSV
        </button>
      </div>

      {error && <p role="alert" className="text-red-600 font-semibold text-sm">{error}</p>}

      <div className="grid xl:grid-cols-[1.4fr_1fr] gap-4 items-start">
        <div className="rounded-2xl bg-white border border-slate-200 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
              <tr><th className="px-4 py-3">Pendaftar</th><th className="px-4 py-3">Domisili</th><th className="px-4 py-3">Masuk</th><th className="px-4 py-3">Status</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {!data && <tr><td colSpan={4} className="px-4 py-8 text-center text-slate-500">Memuat...</td></tr>}
              {data && data.items.length === 0 && <tr><td colSpan={4} className="px-4 py-8 text-center text-slate-500">Belum ada pendaftar yang cocok.</td></tr>}
              {data?.items.map((p) => (
                <tr key={p.applicationId} className={p.applicationId === openId ? 'bg-[#EAF1FF]' : 'hover:bg-slate-50'}>
                  <td className="px-4 py-3">
                    <button type="button" onClick={() => setOpenId(p.applicationId)} className="text-left cursor-pointer focus-visible:outline-none focus-visible:underline">
                      <span className="block font-bold text-slate-800">{p.fullName}</span>
                      <span className="block text-xs text-slate-500">{p.applicationId}</span>
                    </button>
                  </td>
                  <td className="px-4 py-3">{p.domicile}</td>
                  <td className="px-4 py-3 whitespace-nowrap text-slate-600">{formatDate(p.submittedAt)}</td>
                  <td className="px-4 py-3"><span className="inline-block rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700">{p.applicationStatus}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <aside className="rounded-2xl bg-white border border-slate-200 p-5 xl:sticky xl:top-4" aria-label="Detail pendaftar">
          {!open ? <p className="text-sm text-slate-500">Pilih pendaftar untuk melihat detail dan memperbarui statusnya.</p> : (
            <div>
              <h2 className="text-lg font-extrabold text-slate-800">{open.fullName}</h2>
              <p className="text-xs text-slate-500 mb-3">{open.applicationId} · syarat dan ketentuan {open.termsVersion}, disetujui {formatDate(open.agreementTimestamp)}</p>
              <dl>
                <Row label="Lahir">{open.birthDate}</Row>
                <Row label="WhatsApp">{open.whatsapp}</Row>
                <Row label="Email">{open.email}</Row>
                <Row label="Domisili">{open.domicile}</Row>
                <Row label="Pekerjaan">{open.occupation}</Row>
                <Row label="Pengalaman">{open.marketingExperience}</Row>
                <Row label="Media">{open.marketingChannels.join(', ')}</Row>
                <Row label="Motivasi">{open.motivation}</Row>
                <Row label="Tambahan">{open.additionalExperience}</Row>
                <Row label="Akun mitra">{open.accountStatus}</Row>
              </dl>

              <div className="mt-4 space-y-3">
                <label className="block text-sm font-semibold text-slate-700">Status aplikasi
                  <select className={`${select} w-full mt-1`} disabled={saving} value={open.applicationStatus} onChange={(e) => update({ applicationStatus: e.target.value })}>
                    {(data?.options.application || []).map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </label>
                <label className="block text-sm font-semibold text-slate-700">Verifikasi
                  <select className={`${select} w-full mt-1`} disabled={saving} value={open.verificationStatus} onChange={(e) => update({ verificationStatus: e.target.value })}>
                    {(data?.options.verification || []).map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </label>
                <div className="flex gap-2">
                  <button type="button" disabled={saving || open.approvalStatus === 'Approved'} onClick={() => update({ approvalStatus: 'Approved' })} className="flex-1 inline-flex items-center justify-center gap-1.5 h-10 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold disabled:opacity-40 cursor-pointer"><Check className="w-4 h-4" aria-hidden="true" /> Approve</button>
                  <button type="button" disabled={saving || open.approvalStatus === 'Rejected'} onClick={() => update({ approvalStatus: 'Rejected' })} className="flex-1 inline-flex items-center justify-center gap-1.5 h-10 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-bold disabled:opacity-40 cursor-pointer"><X className="w-4 h-4" aria-hidden="true" /> Reject</button>
                </div>
                <p className="text-xs text-slate-500">Approve tidak membuat akun mitra otomatis. Akun dibuat manual oleh administrator, dan komisi tidak dijanjikan otomatis.</p>
                <label className="block text-sm font-semibold text-slate-700">Catatan internal
                  <textarea className="mt-1 w-full rounded-lg border border-slate-300 p-3 text-sm min-h-[90px] focus:outline-none focus:ring-2 focus:ring-[#1870FF]" maxLength={2000} value={notes} onChange={(e) => setNotes(e.target.value)} />
                </label>
                <button type="button" disabled={saving || notes === open.internalNotes} onClick={() => update({ internalNotes: notes })} className="h-10 px-4 rounded-lg bg-[#1870FF] hover:bg-[#1059D4] text-white text-sm font-bold disabled:opacity-40 cursor-pointer">Simpan catatan</button>
              </div>
            </div>
          )}
        </aside>
      </div>

      {data && (
        <div className="flex items-center justify-between text-sm text-slate-600">
          <span>{data.total} pendaftar</span>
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
