import React, { useEffect, useState } from 'react';
import { Download, Search } from 'lucide-react';
import { adminGet, downloadCsv, formatDate, type Page } from './adminApi';

interface Registration {
  registrationId: string; fullName: string; childEmail: string; grade: string; category: string;
  parentEmail: string; parentPhone: string; registeredAt: string;
}

export const HourOfCodeManager: React.FC<{ token: string }> = ({ token }) => {
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);
  const [data, setData] = useState<Page<Registration> | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const id = window.setTimeout(() => {
      adminGet<Page<Registration>>('/hour-of-code', token, { q, page, pageSize: 25 })
        .then((d) => { setData(d); setError(''); })
        .catch((e) => setError(e.message));
    }, q ? 250 : 0);
    return () => window.clearTimeout(id);
  }, [token, q, page]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <label className="relative">
          <span className="sr-only">Cari pendaftar</span>
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" aria-hidden="true" />
          <input value={q} onChange={(e) => { setPage(1); setQ(e.target.value); }} placeholder="Cari nama, email, HP, ID" className="h-10 w-72 rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1870FF]" />
        </label>
        <button type="button" onClick={() => downloadCsv('/hour-of-code/export.csv', token, 'spi-hour-of-code-2026.csv').catch((e) => setError(e.message))} className="ml-auto inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-[#1870FF] hover:bg-[#1059D4] text-white text-sm font-bold cursor-pointer">
          <Download className="w-4 h-4" aria-hidden="true" /> Export CSV
        </button>
      </div>
      {error && <p role="alert" className="text-red-600 font-semibold text-sm">{error}</p>}
      <div className="rounded-2xl bg-white border border-slate-200 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
            <tr><th className="px-4 py-3">Peserta</th><th className="px-4 py-3">Kelas</th><th className="px-4 py-3">Email anak</th><th className="px-4 py-3">Orang tua</th><th className="px-4 py-3">Terdaftar</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {!data && <tr><td colSpan={5} className="px-4 py-8 text-center text-slate-500">Memuat...</td></tr>}
            {data && data.items.length === 0 && <tr><td colSpan={5} className="px-4 py-8 text-center text-slate-500">Belum ada pendaftar.</td></tr>}
            {data?.items.map((r) => (
              <tr key={r.registrationId} className="align-top">
                <td className="px-4 py-3"><p className="font-bold text-slate-800">{r.fullName}</p><p className="text-xs text-slate-500">{r.registrationId}</p></td>
                <td className="px-4 py-3"><p>{r.grade}</p><p className="text-xs text-slate-500">{r.category}</p></td>
                <td className="px-4 py-3">{r.childEmail}</td>
                <td className="px-4 py-3"><p>{r.parentPhone}</p><p className="text-xs text-slate-500">{r.parentEmail}</p></td>
                <td className="px-4 py-3 whitespace-nowrap text-slate-600">{formatDate(r.registeredAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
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
