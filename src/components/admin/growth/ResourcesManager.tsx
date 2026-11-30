import React, { useEffect, useState } from 'react';
import { adminGet } from './adminApi';
import { asset } from '../../../constants/assets';

interface Row {
  id: string; title: string; category: string; filename: string; cover: string; pdf: string;
  pdfBytes: number | null; coverBytes: number | null; registrations: number;
}

const kb = (n: number | null) => (n === null ? 'MISSING' : `${Math.max(1, Math.round(n / 1024))} KB`);

export const ResourcesManager: React.FC<{ token: string }> = ({ token }) => {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    adminGet<{ resources: Row[] }>('/resources', token).then((d) => setRows(d.resources)).catch((e) => setError(e.message));
  }, [token]);

  if (error) return <p role="alert" className="text-red-600 font-semibold">{error}</p>;

  return (
    <div className="space-y-5">
      <div className="rounded-2xl bg-white border border-slate-200 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
            <tr><th className="px-4 py-3">Panduan</th><th className="px-4 py-3">PDF</th><th className="px-4 py-3">Sampul</th><th className="px-4 py-3">Pendaftar</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {!rows && <tr><td colSpan={4} className="px-4 py-8 text-center text-slate-500">Memuat...</td></tr>}
            {rows?.map((r) => (
              <tr key={r.id}>
                <td className="px-4 py-3 flex items-center gap-3">
                  <img src={asset(r.cover)} alt="" className="w-10 aspect-[3/4] rounded object-cover bg-slate-100" />
                  <span><span className="block font-bold text-slate-800">{r.title}</span><span className="block text-xs text-slate-500">{r.category} · id: {r.id}</span></span>
                </td>
                <td className="px-4 py-3"><code className="text-xs">public/{r.pdf}</code><span className={`block text-xs ${r.pdfBytes === null ? 'text-red-600 font-bold' : 'text-slate-500'}`}>{kb(r.pdfBytes)}</span></td>
                <td className="px-4 py-3"><code className="text-xs">public/{r.cover}</code><span className={`block text-xs ${r.coverBytes === null ? 'text-red-600 font-bold' : 'text-slate-500'}`}>{kb(r.coverBytes)}</span></td>
                <td className="px-4 py-3 tabular-nums">{r.registrations}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <section className="rounded-2xl bg-white border border-slate-200 p-5 text-sm text-slate-700 space-y-2">
        <h2 className="font-extrabold text-slate-800">Mengganti PDF placeholder</h2>
        <ol className="list-decimal pl-5 space-y-1">
          <li>Siapkan PDF resmi, lalu beri nama <strong>sama persis</strong> dengan kolom PDF di atas (misalnya <code>scratch-guide.pdf</code>).</li>
          <li>Salin ke folder <code>public/resources/pdfs/</code> dan timpa file lama.</li>
          <li>Selesai. Tidak ada perubahan kode atau restart yang diperlukan. Unduhan berikutnya langsung memakai file baru.</li>
        </ol>
        <p className="text-slate-500">Daftar panduan, judul, dan nama file dikelola di satu tempat: <code>src/data/resources.json</code>.</p>
      </section>
    </div>
  );
};
