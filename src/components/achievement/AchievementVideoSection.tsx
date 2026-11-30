import React from 'react';
import { PlayCircle } from 'lucide-react';
import { asset } from '../../constants/assets';

/** Celebration video from SPI. Portrait (9:16), so it sits in a phone-shaped frame beside the text. */
export const AchievementVideoSection: React.FC = () => (
  <section id="video-juara" className="relative overflow-hidden bg-[#F8FAFC] py-16 sm:py-24" aria-labelledby="achievement-video-title">
    <div aria-hidden="true" className="absolute -left-32 top-10 size-96 rounded-full bg-[#1870FF]/10 blur-3xl" />
    <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16 lg:px-8">
      <div className="max-w-xl">
        <p className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.16em] text-[#1870FF]">
          <PlayCircle className="size-4" aria-hidden="true" /> Video
        </p>
        <h2 id="achievement-video-title" className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-[#102A56] text-balance sm:text-4xl">
          Mari Rayakan Para Inovator Muda Kita!
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-slate-600">
          Sekolah Programming Indonesia sekali lagi membuktikan bahwa anak-anak yang belajar berpikir komputasional bisa bersaing dan berkarya. Tonton ucapan selamat untuk para juara STEAM Competition 2025.
        </p>
        <p className="mt-4 text-sm text-slate-500">Video berdurasi sekitar 50 detik. Suara dimatikan sampai Anda menyalakannya.</p>
      </div>

      <div className="mx-auto w-full max-w-[320px] rounded-[2.2rem] border-[6px] border-[#102A56] bg-[#102A56] shadow-[0_40px_70px_-34px_rgba(16,42,86,0.85)]">
        <video
          className="aspect-[9/16] w-full rounded-[1.7rem] bg-[#4B2BB8] object-cover"
          controls
          playsInline
          preload="none"
          poster={asset('assets/achievement/inovator-muda-poster.webp')}
          aria-label="Video ucapan selamat untuk para juara STEAM Competition 2025"
        >
          <source src={asset('assets/achievement/inovator-muda.mp4')} type="video/mp4" />
          Peramban Anda tidak mendukung pemutaran video.
        </video>
      </div>
    </div>
  </section>
);
