import React from 'react';
import { asset } from '../../constants/assets';

interface Props {
  cover: string;
  alt: string;
  /** Width of the front cover, as a Tailwind width class (the book keeps the cover's 480x681 shape). */
  widthClass?: string;
  className?: string;
}

/**
 * A cover drawn as a closed book standing at a slight angle: a dark spine on the left, the paper edge on the right
 * and at the bottom, a soft shadow on the floor. Turns a little toward the reader on hover. Pure CSS, no extra image.
 */
export const Book3D: React.FC<Props> = ({ cover, alt, widthClass = 'w-[170px] sm:w-[210px]', className = '' }) => (
  <div className={`group/book relative [perspective:1400px] ${className}`}>
    <div
      className={`relative ${widthClass} aspect-[480/681] [transform-style:preserve-3d] [transform:rotateY(-24deg)_rotateX(4deg)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/book:[transform:rotateY(-10deg)_rotateX(2deg)] motion-reduce:transition-none`}
    >
      {/* pages: the paper block seen from the right side */}
      <span
        aria-hidden="true"
        className="absolute right-0 top-[1.5%] h-[97%] w-[26px] origin-right [transform:rotateY(90deg)_translateX(13px)] bg-[repeating-linear-gradient(90deg,#fdfdfb_0px,#fdfdfb_2px,#e6e4dc_2px,#e6e4dc_3px)]"
      />
      {/* back cover, so the paper block has something behind it */}
      <span aria-hidden="true" className="absolute inset-0 rounded-r-md bg-[#0b2a7a] [transform:translateZ(-26px)] shadow-[0_30px_50px_-20px_rgba(0,0,0,0.6)]" />
      {/* front cover */}
      <img
        src={asset(cover)}
        alt={alt}
        width={480}
        height={681}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full rounded-r-md object-cover [transform:translateZ(1px)] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.15)]"
      />
      {/* spine crease and light on the front cover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-r-md [transform:translateZ(2px)] bg-[linear-gradient(90deg,rgba(0,0,0,0.38)_0%,rgba(0,0,0,0.08)_3%,rgba(255,255,255,0.22)_5%,rgba(255,255,255,0)_10%,rgba(255,255,255,0)_70%,rgba(255,255,255,0.12)_100%)]"
      />
    </div>
    {/* shadow on the floor */}
    <span aria-hidden="true" className="absolute -bottom-4 left-[8%] h-6 w-[90%] rounded-[50%] bg-black/35 blur-md" />
  </div>
);
