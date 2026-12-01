import React, { useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize2 } from 'lucide-react';
import { asset } from '../../constants/assets';

interface SpiVideoPlayerProps {
  src: string;
  poster?: string;
  title: string;
  subtitle?: string;
  className?: string;
  autoPlay?: boolean;
}

export const SpiVideoPlayer: React.FC<SpiVideoPlayerProps> = ({
  src,
  poster,
  title,
  subtitle,
  className = '',
  autoPlay = false,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [hasError, setHasError] = useState(false);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const videoSrc = src.startsWith('assets/') ? asset(src) : src;

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(() => {
        // Autoplay policy or playback error
      });
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleFullscreen = () => {
    if (!videoRef.current) return;
    if (videoRef.current.requestFullscreen) {
      videoRef.current.requestFullscreen();
    }
  };

  return (
    <div className={`relative rounded-2xl sm:rounded-3xl overflow-hidden bg-slate-900 shadow-xl border border-slate-200 dark:border-slate-800 group ${className}`}>
      {hasError ? (
        <div className="w-full aspect-video flex flex-col items-center justify-center p-6 text-center bg-slate-900 text-white">
          <p className="text-sm font-semibold text-slate-300">Video tidak dapat dimuat secara langsung.</p>
          <a
            href={videoSrc}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 text-xs font-bold text-[#1870FF] bg-white px-4 py-2 rounded-xl hover:bg-slate-100"
          >
            Buka Video
          </a>
        </div>
      ) : (
        <div className="relative w-full aspect-video">
          <video
            ref={videoRef}
            src={videoSrc}
            poster={poster}
            preload="metadata"
            muted={isMuted}
            autoPlay={autoPlay}
            playsInline
            onError={() => setHasError(true)}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            className="w-full h-full object-cover"
          />

          {/* Overlay Play/Pause button */}
          <div
            onClick={togglePlay}
            className={`absolute inset-0 flex items-center justify-center bg-black/30 cursor-pointer transition-opacity ${
              isPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'
            }`}
          >
            <button
              type="button"
              aria-label={isPlaying ? 'Pause video' : 'Play video'}
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#1870FF] text-white flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-transform cursor-pointer"
            >
              {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
            </button>
          </div>

          {/* Bottom Bar Controls */}
          <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-center justify-between text-white opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="text-left">
              <p className="text-xs sm:text-sm font-bold truncate max-w-[200px] sm:max-w-md">{title}</p>
              {subtitle && <p className="text-[11px] text-slate-300 truncate">{subtitle}</p>}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? 'Unmute' : 'Mute'}
                className="p-1.5 rounded-lg hover:bg-white/20 transition-colors"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={handleFullscreen}
                aria-label="Fullscreen"
                className="p-1.5 rounded-lg hover:bg-white/20 transition-colors"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
