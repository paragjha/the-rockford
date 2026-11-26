import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react';
import { HERO_REELS } from '../data/studioData';
import { SlitButton } from './SlitButton';

interface ShowreelModalProps {
  isOpen: boolean;
  initialIndex: number;
  onClose: () => void;
  onOpenBooking: () => void;
}

export const ShowreelModal: React.FC<ShowreelModalProps> = ({
  isOpen,
  initialIndex,
  onClose,
  onOpenBooking,
}) => {
  const [index, setIndex] = useState(initialIndex);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setIndex(initialIndex);
    setProgress(0);
    setPlaying(true);
  }, [initialIndex, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % HERO_REELS.length);
      if (e.key === 'ArrowLeft')
        setIndex((i) => (i - 1 + HERO_REELS.length) % HERO_REELS.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || !playing) return;
    let start = performance.now();
    let rafId = 0;
    const duration = 6500;
    const tick = (now: number) => {
      const elapsed = now - start;
      setProgress(Math.min(100, (elapsed / duration) * 100));
      if (elapsed >= duration) {
        setIndex((i) => (i + 1) % HERO_REELS.length);
        start = now;
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isOpen, playing, index]);

  if (!isOpen) return null;

  const reel = HERO_REELS[index];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="The Rockford Showreel"
      className="surface-dark fixed inset-0 z-[220] bg-[#090909]/96 backdrop-blur-md flex flex-col justify-between p-5 md:p-8 text-white"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 text-[12px] tracking-[0.14em] uppercase text-white/65">
          <span>THE ROCKFORD SHOWREEL</span>
          <span className="text-white/30">/</span>
          <span className="text-white tabular-nums">
            {reel.index} / 0{HERO_REELS.length}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close showreel"
          data-cursor-grow="true"
          className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Center Letterboxed A24 Cinema Frame */}
      <div className="my-auto py-6 max-w-[1160px] w-full mx-auto">
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-black border border-white/10">
          <img
            key={reel.id}
            src={reel.image}
            alt={reel.title}
            className={`w-full h-full object-cover ${
              index % 2 === 0 ? 'cinema-reel-active-even' : 'cinema-reel-active-odd'
            } ${!playing ? 'cinema-reel-paused' : ''}`}
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(0,0,0,0.2) 0%, transparent 25%, transparent 70%, rgba(0,0,0,0.72) 100%)',
            }}
          />

          {/* Overlay Caption */}
          <div className="absolute bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-5 flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4">
            <div>
              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.16em] text-white/65">
                {reel.location} · {reel.category}
              </p>
              <h3 className="mt-1 font-tight font-semibold text-[18px] sm:text-[22px] md:text-[28px] tracking-[-0.03em] leading-[1.1]">
                {reel.title}
              </h3>
              <p className="mt-1 text-[12px] sm:text-[13px] text-white/65 hidden sm:block">{reel.caption}</p>
            </div>
            <span className="text-[11px] sm:text-[12px] tabular-nums tracking-[0.1em] text-white/65 shrink-0">
              {reel.duration} · 24 FPS
            </span>
          </div>
        </div>

        {/* Scrubber & Controls */}
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 flex-1">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? 'Pause' : 'Play'}
              data-cursor-grow="true"
              className="w-8 h-8 border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-colors"
            >
              {playing ? (
                <Pause className="w-3.5 h-3.5 fill-current" />
              ) : (
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
              )}
            </button>
            <button
              type="button"
              onClick={() =>
                setIndex((i) => (i - 1 + HERO_REELS.length) % HERO_REELS.length)
              }
              aria-label="Previous reel"
              data-cursor-grow="true"
              className="w-8 h-8 border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setIndex((i) => (i + 1) % HERO_REELS.length)}
              aria-label="Next reel"
              data-cursor-grow="true"
              className="w-8 h-8 border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <div className="flex-1 flex items-center gap-1.5 ml-2">
              {HERO_REELS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setIndex(idx);
                    setProgress(0);
                  }}
                  aria-label={`Play reel ${item.index}`}
                  className="flex-1 py-2"
                >
                  <span className="block h-[2px] w-full bg-white/20 overflow-hidden">
                    <span
                      className="block h-full bg-white"
                      style={{
                        width:
                          idx < index ? '100%' : idx === index ? `${progress}%` : '0%',
                      }}
                    />
                  </span>
                </button>
              ))}
            </div>
          </div>

          <SlitButton
            variant="light"
            size="sm"
            icon="arrow"
            onClick={() => {
              onClose();
              onOpenBooking();
            }}
          >
            Book your wedding
          </SlitButton>
        </div>
      </div>

      {/* Bottom Hint */}
      <div className="text-[12px] text-white/40 flex items-center justify-between">
        <span>Use ← → keys to switch reels</span>
        <span>Press ESC to close</span>
      </div>
    </div>
  );
};
