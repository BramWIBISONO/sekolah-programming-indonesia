import React, { useEffect, useState } from 'react';
import { ArrowLeft, Calendar, Check, Copy, MailCheck, MessageCircle, PartyPopper } from 'lucide-react';
import { primaryButtonClass, secondaryButtonClass } from '../growth/ui';
import { HOLIDAY, buildHolidayWhatsAppUrl } from './content';
import { getLastRegistration, track } from './tracking';

interface Props {
  onNavigate: (path: string) => void;
}

const EMAIL_NOTE: Record<string, string> = {
  SENT: 'Email konfirmasi telah dikirim.',
  FAILED: 'Email konfirmasi belum dapat dikirim. Pendaftaran Anda tetap tercatat.',
  NOT_PROVIDED: 'Email tidak diisi, jadi tidak ada email yang dikirim.',
  UNKNOWN: 'Pendaftaran ini sudah tercatat sebelumnya.',
};

/**
 * Shown only right after a registration the server confirmed.
 * The data comes from memory, never from the address, so a refresh or a shared link shows no one's details
 * and cannot create a second registration.
 */
export const HolidaySuccessPage: React.FC<Props> = ({ onNavigate }) => {
  const result = getLastRegistration();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  if (!result) {
    return (
      <div className="min-h-[70vh] bg-[#F4F8FF] px-4 pb-20 pt-32 sm:px-6">
        <div className="mx-auto max-w-xl rounded-3xl border border-[#DCE7FB] bg-white p-8 text-center shadow-[0_18px_40px_-28px_rgba(4,26,90,0.45)]">
          <h1 className="text-2xl font-extrabold text-[#041A5A]">Halaman konfirmasi</h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Halaman ini tampil setelah pendaftaran berhasil. Jika Anda baru saja mendaftar dan memuat ulang halaman, data pendaftaran tidak ditampilkan lagi demi keamanan. Hubungi tim SPI dan sebutkan nama peserta.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={buildHolidayWhatsAppUrl('general_inquiry')}
              target="_blank"
              rel="noopener noreferrer"
              className={primaryButtonClass}
              onClick={() => track('holiday_whatsapp_clicked', { cta_location: 'success_empty', message_template_id: 'general_inquiry' })}
            >
              <MessageCircle className="size-4" aria-hidden="true" /> Hubungi Tim SPI
            </a>
            <button type="button" className={secondaryButtonClass} onClick={() => onNavigate('/holiday')}>
              <ArrowLeft className="size-4" aria-hidden="true" /> Ke halaman Holiday Program
            </button>
          </div>
        </div>
      </div>
    );
  }

  const whatsappUrl = buildHolidayWhatsAppUrl('registration_received', {
    registration_id: result.registrationId,
    student_name: result.studentName,
    parent_name: result.parentName,
    program_name: result.programName,
  });

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(result.registrationId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* Copying is a convenience; the ID is on screen. */
    }
  };

  return (
    <div className="bg-[#F4F8FF] px-4 pb-20 pt-28 sm:px-6 sm:pt-32">
      <div className="mx-auto max-w-2xl">
        <div className="rounded-3xl border border-[#DCE7FB] bg-white p-6 shadow-[0_18px_40px_-28px_rgba(4,26,90,0.45)] sm:p-10">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-[#1870FF] text-white" aria-hidden="true"><PartyPopper className="size-7" /></span>
          <p className="mt-5 text-xs font-black uppercase tracking-[0.14em] text-[#1870FF]">Thank You for Registering!</p>
          <h1 className="mt-2 text-3xl font-extrabold leading-tight tracking-tight text-[#041A5A] text-balance sm:text-4xl">Pendaftaran Berhasil Diterima!</h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Data pendaftaran Anda telah berhasil kami terima. Silakan lanjutkan komunikasi dengan tim SPI melalui WhatsApp untuk konfirmasi kuota dan pembayaran.
          </p>

          <dl className="mt-7 divide-y divide-[#E3EAF8] rounded-2xl border border-[#E3EAF8] bg-[#F7F9FE]">
            <div className="grid gap-1 px-4 py-3 sm:grid-cols-[170px_1fr] sm:items-center sm:gap-4">
              <dt className="text-xs font-black uppercase tracking-wider text-[#1870FF]">Registration ID</dt>
              <dd className="flex flex-wrap items-center gap-2 text-base font-black text-[#041A5A]">
                <span className="break-all">{result.registrationId}</span>
                <button type="button" onClick={copy} className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#DCE7FB] bg-white px-2.5 text-xs font-bold text-[#1870FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1870FF]">
                  {copied ? <Check className="size-3.5" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />} {copied ? 'Tersalin' : 'Salin'}
                </button>
              </dd>
            </div>
            <div className="grid gap-1 px-4 py-3 sm:grid-cols-[170px_1fr] sm:gap-4">
              <dt className="text-xs font-black uppercase tracking-wider text-[#1870FF]">Program</dt>
              <dd className="text-sm font-bold text-[#041A5A]">{result.programName}</dd>
            </div>
            <div className="grid gap-1 px-4 py-3 sm:grid-cols-[170px_1fr] sm:gap-4">
              <dt className="text-xs font-black uppercase tracking-wider text-[#1870FF]">Jadwal</dt>
              <dd className="flex items-center gap-2 text-sm font-bold text-[#041A5A]"><Calendar className="size-4 text-[#1870FF]" aria-hidden="true" /> {HOLIDAY.schedule.displayDate}, {HOLIDAY.schedule.displayTime}</dd>
            </div>
            <div className="grid gap-1 px-4 py-3 sm:grid-cols-[170px_1fr] sm:gap-4">
              <dt className="text-xs font-black uppercase tracking-wider text-[#1870FF]">Status</dt>
              <dd className="text-sm font-bold text-[#041A5A]">Pendaftaran diterima · Menunggu konfirmasi</dd>
            </div>
            <div className="grid gap-1 px-4 py-3 sm:grid-cols-[170px_1fr] sm:gap-4">
              <dt className="text-xs font-black uppercase tracking-wider text-[#1870FF]">Email</dt>
              <dd className="flex items-center gap-2 text-sm font-semibold text-slate-700"><MailCheck className="size-4 text-[#1870FF]" aria-hidden="true" /> {EMAIL_NOTE[result.emailStatus]}</dd>
            </div>
          </dl>

          <div className="mt-6 rounded-2xl bg-[#FFF8E1] px-4 py-4 text-sm leading-relaxed text-[#6B4E00]">
            Tim SPI akan menghubungi Anda melalui WhatsApp untuk konfirmasi pilihan program, ketersediaan kuota, informasi pembayaran, dan persiapan kelas. Pendaftaran resmi setelah pembayaran berhasil diverifikasi.
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${primaryButtonClass} !bg-[#128C7E] hover:!bg-[#0F766A]`}
              onClick={() => track('holiday_success_whatsapp_clicked', { program_id: result.programId, cta_location: 'success_page', message_template_id: 'registration_received' })}
            >
              <MessageCircle className="size-4" aria-hidden="true" /> Lanjutkan ke WhatsApp
            </a>
            <button type="button" className={secondaryButtonClass} onClick={() => onNavigate('/')}>
              Kembali ke Website
            </button>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-slate-500">
            Tombol WhatsApp membuka layanan pihak ketiga dengan pesan yang sudah disiapkan. Pesan tidak terkirim otomatis, dan pendaftaran tetap tercatat meskipun Anda tidak membukanya.
          </p>
          <p className="mt-6 text-sm font-semibold text-[#041A5A]">See you at SPI Holiday Program 2026!</p>
          <p className="text-xs text-slate-500">{HOLIDAY.tagline}</p>
        </div>
      </div>
    </div>
  );
};
