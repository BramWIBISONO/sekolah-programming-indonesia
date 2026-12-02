import React, { useState } from 'react';
import { ImageIcon } from 'lucide-react';
import { asset } from '../../constants/assets';

/**
 * Holiday Program pictures. Every picture the page can show is listed here once.
 *
 * To add a final picture: put the file in public/assets/holiday-2026/ with the filename below, then change
 * `ready` to true. Nothing else changes: the frame keeps its size, so the layout does not move.
 */
export type HolidayImageId =
  | 'holiday_hero'
  | 'python_bootcamp_cover'
  | 'ai_bootcamp_cover'
  | 'python_bootcamp_poster'
  | 'ai_bootcamp_poster';

interface ImageSpec {
  filename: string;
  /** CSS aspect-ratio value. */
  ratio: string;
  dimensions: string;
  alt: string;
  ready: boolean;
}

export const HOLIDAY_IMAGES: Record<HolidayImageId, ImageSpec> = {
  holiday_hero: { filename: 'holiday-hero.webp', ratio: '16 / 9', dimensions: '1920x1080', alt: 'Peserta SPI Holiday Program 2026 belajar bersama', ready: false },
  python_bootcamp_cover: { filename: 'python-bootcamp-cover.webp', ratio: '4 / 3', dimensions: '1200x900', alt: 'Python Bootcamp SPI Holiday Program 2026', ready: false },
  ai_bootcamp_cover: { filename: 'ai-bootcamp-cover.webp', ratio: '4 / 3', dimensions: '1200x900', alt: 'AI Bootcamp SPI Holiday Program 2026', ready: false },
  python_bootcamp_poster: { filename: 'python-bootcamp-poster.webp', ratio: '9 / 16', dimensions: '1080x1920', alt: 'Poster Python Bootcamp SPI Holiday Program 2026', ready: false },
  ai_bootcamp_poster: { filename: 'ai-bootcamp-poster.webp', ratio: '9 / 16', dimensions: '1080x1920', alt: 'Poster AI Bootcamp SPI Holiday Program 2026', ready: false },
};

interface Props {
  id: HolidayImageId;
  className?: string;
  /** Load straight away (above the fold). Everything else loads lazily. */
  eager?: boolean;
}

/** The picture when it exists, otherwise an empty, labelled-in-development frame of the same shape. */
export const HolidayImage: React.FC<Props> = ({ id, className = '', eager = false }) => {
  const spec = HOLIDAY_IMAGES[id];
  const [failed, setFailed] = useState(false);
  const showImage = spec.ready && !failed;
  const showLabels = import.meta.env.DEV;

  return (
    <div className={`relative w-full overflow-hidden rounded-xl ${className}`} style={{ aspectRatio: spec.ratio }}>
      {showImage ? (
        <img
          src={asset(`assets/holiday-2026/${spec.filename}`)}
          alt={spec.alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label={spec.alt}
          className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-[#E2E8F0] bg-[#F7F8FC] p-3 text-center"
        >
          <ImageIcon className="size-7 text-slate-300" aria-hidden="true" />
          {showLabels && (
            <>
              <span className="text-xs font-bold text-slate-500">{spec.filename}</span>
              <span className="text-[11px] text-slate-400">{spec.dimensions}</span>
            </>
          )}
        </div>
      )}
    </div>
  );
};
