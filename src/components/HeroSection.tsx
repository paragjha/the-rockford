import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { HERO_REELS } from '../data/studioData';
import { SlitButton } from './SlitButton';

interface HeroSectionProps {
  activeReel: number;
  onChangeReel: (index: number) => void;
  onOpenShowreel: (index: number) => void;
}

const REEL_DURATION_MS = 7500;

export const HeroSection: React.FC<HeroSectionProps> = ({
  activeReel,
  onChangeReel,
  onOpenShowreel,
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [mounted, setMounted] = useState(false);

  // Subtle Web Audio warm ambient pad for A24 cinema feel when unmuted
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    let start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, (elapsed / REEL_DURATION_MS) * 100);
      setProgress(pct);
      if (elapsed >= REEL_DURATION_MS) {
        onChangeReel((activeReel + 1) % HERO_REELS.length);
        start = now;
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [activeReel, isPlaying, onChangeReel]);

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const toggleSound = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);

    try {
      if (!audioCtxRef.current) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioCtx();
        const master = ctx.createGain();
        master.gain.setValueAtTime(0.0001, ctx.currentTime);

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(340, ctx.currentTime);
        filter.connect(master);
        master.connect(ctx.destination);

        // Warm cinematic D-major9 ambient chord (subtle A24 film score drone)
        const freqs = [73.42, 110.0, 146.83, 185.0, 220.0];
        freqs.forEach((f, i) => {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = i % 2 === 0 ? 'sine' : 'triangle';
          osc.frequency.setValueAtTime(f, ctx.currentTime);
          g.gain.setValueAtTime(0.035 / (i + 1), ctx.currentTime);
          osc.connect(g);
          g.connect(filter);
          osc.start();
        });

        audioCtxRef.current = ctx;
        masterGainRef.current = master;
      }

      const ctx = audioCtxRef.current;
      const master = masterGainRef.current;
      if (ctx && master) {
        if (ctx.state === 'suspended') {
          ctx.resume();
        }
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.linearRampToValueAtTime(nextMuted ? 0.0001 : 0.45, ctx.currentTime + 0.6);
      }
    } catch {
      // Gracefully ignore audio API failures
    }
  };

  const current = HERO_REELS[activeReel];

  return (
    <section
      id="top"
      className="surface-dark relative w-full h-[100svh] min-h-[600px] max-h-[1080px] overflow-hidden bg-[#0c0b0a] text-white select-none"
    >
      {/* Full-bleed A24 35mm Cinema Reel Stack */}
      <div className="absolute inset-0">
        {HERO_REELS.map((reel, idx) => {
          const isActive = idx === activeReel;
          const animClass =
            idx % 2 === 0 ? 'cinema-reel-active-even' : 'cinema-reel-active-odd';
          return (
            <div
              key={reel.id}
              className="absolute inset-0 transition-opacity duration-[1200ms] ease-out"
              style={{
                opacity: isActive ? 1 : 0,
                zIndex: isActive ? 2 : 1,
                pointerEvents: isActive ? 'auto' : 'none',
              }}
            >
              <img
                key={`${reel.id}-${isActive ? 'active' : 'idle'}`}
                src={reel.image}
                alt={reel.title}
                style={{ objectPosition: reel.focalPosition }}
                className={`w-full h-full object-cover will-change-transform ${
                  isActive ? animClass : ''
                } ${!isPlaying ? 'cinema-reel-paused' : ''}`}
              />
            </div>
          );
        })}

        {/* Warm A24 film grading vignette + bottom legibility scrim */}
        <div
          className="absolute inset-0 z-[3] pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(10,9,8,0.34) 0%, rgba(10,9,8,0.04) 28%, rgba(10,9,8,0.12) 60%, rgba(10,9,8,0.78) 100%)',
          }}
        />
        <div
          className="absolute inset-0 z-[3] pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at 50% 42%, transparent 45%, rgba(8,7,6,0.48) 100%)',
          }}
        />
      </div>

      {/* Subtle baseline.agency architectural 1px framing hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[var(--edge)] bottom-[118px] md:bottom-[138px] h-px bg-white/12 z-[4] hidden lg:block"
      />

      {/* Bottom Foreground Content — Matches Reference Composition with Clean Non-Fancy Typography */}
      <div className="relative z-[5] h-full flex flex-col justify-end px-[var(--edge)] pt-24 pb-7 sm:pb-9 md:pb-11">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8">
          {/* Bottom-Left Editorial Headline & Reel Counter */}
          <div className="max-w-[540px]">
            {/* Minimal cinema reel tag */}
            <div className="mb-3 sm:mb-4 inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-[10.5px] sm:text-[11px] font-medium tracking-[0.15em] uppercase text-white/75">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-white/85" />
              <span>{current.location}</span>
              <span className="text-white/35">/</span>
              <span className="text-white/60">{current.category}</span>
            </div>

            {/* Clean Neo-Grotesque Headline (NO fancy/serif/script fonts) */}
            <h1 className="font-tight font-semibold tracking-[-0.04em] leading-[0.95] text-[38px] sm:text-[56px] md:text-[68px] text-white">
              <span className="block overflow-hidden pb-1">
                <span className={`reveal-line ${mounted ? 'is-visible' : ''}`}>
                  Dance for
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span
                  className={`reveal-line ${mounted ? 'is-visible' : ''}`}
                  style={{ transitionDelay: '110ms' }}
                >
                  your big day
                </span>
              </span>
            </h1>

            {/* Crisp horizontal divider rule matching reference */}
            <div className="mt-4 sm:mt-5 mb-3.5 sm:mb-4 w-10 sm:w-12 h-[1.5px] bg-white/80" />

            {/* Uppercase tracked subtitle matching reference */}
            <p className="text-[10.5px] sm:text-[11.5px] md:text-[12px] font-medium tracking-[0.14em] sm:tracking-[0.16em] leading-[1.6] uppercase text-white/85 max-w-[360px] sm:max-w-[430px]">
              WEDDING CHOREOGRAPHY, PERFORMANCES AND DANCE EXPERIENCES FOR MODERN COUPLES
            </p>

            {/* Interactive Reel Counter: 01 / 04 + clickable reel scrubbers */}
            <div className="mt-5 sm:mt-6 flex items-center gap-3 sm:gap-4">
              <span className="text-[11.5px] sm:text-[12px] font-medium tracking-[0.12em] tabular-nums text-white/90 shrink-0">
                {current.index} / 0{HERO_REELS.length}
              </span>
              <div className="flex items-center gap-1.5">
                {HERO_REELS.map((reel, idx) => (
                  <button
                    key={reel.id}
                    type="button"
                    aria-label={`Switch to reel ${reel.index}: ${reel.title}`}
                    onClick={() => {
                      onChangeReel(idx);
                      setProgress(0);
                    }}
                    data-cursor-grow="true"
                    className="group py-2.5 flex items-center"
                  >
                    <span className="relative block h-[2px] w-6 sm:w-8 md:w-10 bg-white/25 overflow-hidden">
                      <span
                        className="absolute inset-y-0 left-0 bg-white transition-none"
                        style={{
                          width:
                            idx < activeReel
                              ? '100%'
                              : idx === activeReel
                                ? `${progress}%`
                                : '0%',
                        }}
                      />
                    </span>
                  </button>
                ))}
              </div>
              <span className="hidden sm:inline text-[11px] tracking-[0.04em] text-white/55 truncate max-w-[200px]">
                {current.title.split('—')[0].trim()}
              </span>
            </div>
          </div>

          {/* Bottom-Right Watch Our Work CTA + Play/Pause & Mute Controls */}
          <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-end gap-3 sm:gap-5 pt-1 md:pt-0">
            <SlitButton
              variant="outline-light"
              size="md"
              icon="play"
              onClick={() => onOpenShowreel(activeReel)}
              className="uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[10.5px] sm:text-[12px]"
            >
              WATCH OUR WORK
            </SlitButton>

            {/* Cinema Playback & Sound Controls matching reference bottom-right */}
            <div className="flex items-center gap-2.5 sm:gap-4 text-white/85">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? 'Pause cinema reel' : 'Play cinema reel'}
                data-cursor-grow="true"
                className="w-10 h-10 md:w-8 md:h-8 flex items-center justify-center border border-white/25 hover:border-white/70 hover:bg-white/10 transition-colors"
              >
                {isPlaying ? (
                  <Pause className="w-3.5 h-3.5 fill-current" />
                ) : (
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                )}
              </button>

              <button
                type="button"
                onClick={toggleSound}
                aria-label={isMuted ? 'Unmute ambient score' : 'Mute ambient score'}
                data-cursor-grow="true"
                className="w-10 h-10 md:w-8 md:h-8 flex items-center justify-center border border-white/25 hover:border-white/70 hover:bg-white/10 transition-colors"
              >
                {isMuted ? (
                  <VolumeX className="w-3.5 h-3.5" />
                ) : (
                  <span className="inline-flex items-end gap-[2px] h-3">
                    <span className="w-[2px] h-full bg-white origin-bottom eq-bar-1" />
                    <span className="w-[2px] h-full bg-white origin-bottom eq-bar-2" />
                    <span className="w-[2px] h-full bg-white origin-bottom eq-bar-3" />
                  </span>
                )}
              </button>

              <span className="hidden md:inline-flex items-center gap-1.5 text-[11px] tracking-[0.1em] uppercase text-white/50 tabular-nums">
                {!isMuted && <Volume2 className="w-3 h-3 text-white/75" />}
                <span>24 FPS</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
