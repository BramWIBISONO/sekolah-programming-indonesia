import React, { useEffect, useState } from 'react';
import { adminGet, formatDate } from './adminApi';
import { RESOURCES } from '../../../features/resources/data';

interface Overview {
  totalLeads: number;
  newLeads: number;
  totalPartnerApplications: number;
  pendingPartnerApplications: number;
  leadsByResource: Record<string, number>;
  leadsBySegment: Record<string, number>;
  partnersByStatus: Record<string, number>;
  recentLeads: { leadId: string; parentName: string; downloadedResource: string; registeredAt: string }[];
  recentPartnerApplications: { applicationId: string; fullName: string; applicationStatus: string; submittedAt: string }[];
}

const titleOf = (id: string) => RESOURCES.find((r) => r.id === id)?.title || id;

const Stat: React.FC<{ label: string; value: number; tone?: string }> = ({ label, value, tone = 'text-[#041A5A]' }) => (
  <div className="rounded-2xl bg-white border border-slate-200 p-5">
    <p className="text-sm font-semibold text-slate-500">{label}</p>
    <p className={`mt-1 text-3xl font-extrabold tabular-nums ${tone}`}>{value}</p>
  </div>
);

const Bars: React.FC<{ data: Record<string, number>; label?: (k: string) => string }> = ({ data, label = (k) => k }) => {
  const entries = (Object.entries(data) as [string, number][]).sort((a, b) => b[1] - a[1]);
  const max = Math.max(1, ...entries.map(([, n]) => n));
  if (entries.length === 0) return <p className="text-sm text-slate-500">Belum ada data.</p>;
  return (
    <ul className="space-y-2.5">
      {entries.map(([k, n]) => (
        <li key={k}>
          <div className="flex justify-between text-sm"><span className="font-semibold text-slate-700">{label(k)}</span><span className="tabular-nums text-slate-500">{n}</span></div>
          <div className="mt-1 h-2 rounded-full bg-slate-100"><div className="h-2 rounded-full bg-[#1870FF]" style={{ width: `${(n / max) * 100}%` }} /></div>
        </li>
      ))}
    </ul>
  );
};

export const GrowthOverview: React.FC<{ token: string }> = ({ token }) => {
  const [data, setData] = useState<Overview | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    adminGet<Overview>('/overview', token).then(setData).catch((e) => setError(e.message));
  }, [token]);

  if (error) return <p role="alert" className="text-red-600 font-semibold">{error}</p>;
  if (!data) return <p className="text-slate-500">Memuat...</p>;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <Stat label="Total leads" value={data.totalLeads} />
        <Stat label="New leads (belum dihubungi)" value={data.newLeads} tone="text-[#1870FF]" />
        <Stat label="Total partner applications" value={data.totalPartnerApplications} />
        <Stat label="Pending partner applications" value={data.pendingPartnerApplications} tone="text-amber-600" />
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <section className="rounded-2xl bg-white border border-slate-200 p-5">
          <h2 className="font-extrabold text-slate-800 mb-4">Leads per panduan</h2>
          <Bars data={data.leadsByResource} label={titleOf} />
        </section>
        <section className="rounded-2xl bg-white border border-slate-200 p-5">
          <h2 className="font-extrabold text-slate-800 mb-4">Leads per segmen</h2>
          <Bars data={data.leadsBySegment} />
        </section>
        <section className="rounded-2xl bg-white border border-slate-200 p-5">
          <h2 className="font-extrabold text-slate-800 mb-4">Partner per status</h2>
          <Bars data={data.partnersByStatus} />
        </section>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <section className="rounded-2xl bg-white border border-slate-200 p-5">
          <h2 className="font-extrabold text-slate-800 mb-3">Pendaftar terbaru: leads</h2>
          {data.recentLeads.length === 0 ? <p className="text-sm text-slate-500">Belum ada pendaftar.</p> : (
            <ul className="divide-y divide-slate-100">
              {data.recentLeads.map((l) => (
                <li key={l.leadId} className="py-2.5 flex justify-between gap-3 text-sm">
                  <span><strong className="text-slate-800">{l.parentName}</strong> <span className="text-slate-500">· {titleOf(l.downloadedResource)}</span></span>
                  <span className="text-slate-500 shrink-0">{formatDate(l.registeredAt)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section className="rounded-2xl bg-white border border-slate-200 p-5">
          <h2 className="font-extrabold text-slate-800 mb-3">Pendaftar terbaru: partner</h2>
          {data.recentPartnerApplications.length === 0 ? <p className="text-sm text-slate-500">Belum ada pendaftar.</p> : (
            <ul className="divide-y divide-slate-100">
              {data.recentPartnerApplications.map((p) => (
                <li key={p.applicationId} className="py-2.5 flex justify-between gap-3 text-sm">
                  <span><strong className="text-slate-800">{p.fullName}</strong> <span className="text-slate-500">· {p.applicationStatus}</span></span>
                  <span className="text-slate-500 shrink-0">{formatDate(p.submittedAt)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
};
