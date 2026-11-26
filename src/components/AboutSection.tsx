import React, { useEffect, useRef, useState } from 'react';
import { ABOUT_MANIFESTO, STUDIO_STATS } from '../data/studioData';
import { ParallaxImage } from './ParallaxImage';
import { SlitButton } from './SlitButton';

interface AboutSectionProps {
  onOpenBooking: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenBooking }) => {
  const manifestoRef = useRef<HTMLDivElement>(null);
  const [revealProgress, setRevealProgress] = useState(0);

  const words = ABOUT_MANIFESTO.split(' ');

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const el = manifestoRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Scrub from 0 as top crosses 82% viewport to 1 as bottom crosses 42% viewport
      const start = vh * 0.85;
      const end = vh * 0.28;
      const total = start - end + rect.height * 0.45;
      const current = start - rect.top;
      const pct = Math.max(0, Math.min(1, current / total));
      setRevealProgress(pct);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section
      id="about"
      className="surface-light bg-white text-[#101010] pt-[var(--space-row)] pb-[var(--space-section)]"
    >
      <div className="mx-auto w-full px-[var(--edge)]">
        {/* Top hairline */}
        <div className="border-t border-black/10 pt-14 md:pt-20">
          <p className="text-[13px] font-medium tracking-[-0.02em] text-black/40 mb-8 md:mb-0">
            (About The Rockford)
          </p>

          {/* Word-by-word scroll-scrubbed manifesto (exact baseline.agency signature) */}
          <div ref={manifestoRef} className="mt-4 md:-mt-5">
            <p className="font-tight font-semibold text-[26px] sm:text-[42px] lg:text-[54px] xl:text-[62px] leading-[1.15] sm:leading-[1.12] tracking-[-0.03em]">
              <span
                aria-hidden="true"
                className="hidden md:inline-block float-left w-[36%] h-[0.9em]"
              />
              {words.map((word, i) => {
                const wordThreshold = i / words.length;
                const localProgress = Math.max(
                  0,
                  Math.min(1, (revealProgress - wordThreshold * 0.85) / 0.16)
                );
                const opacity = 0.16 + localProgress * 0.84;
                return (
                  <span
                    key={`${word}-${i}`}
                    style={{ opacity }}
                    className="inline-block mr-[0.26em] transition-opacity duration-75 text-[#101010]"
                  >
                    {word}
                  </span>
                );
              })}
            </p>
          </div>
        </div>

        {/* Minimal Studio Profile + Sid Malik + KPI Strip */}
        <div className="mt-20 md:mt-28 pt-12 md:pt-16 border-t border-black/10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-[var(--gap)] items-start">
          {/* Portrait */}
          <div className="lg:col-span-4">
            <ParallaxImage
              src="/images/sid-malik.jpg"
              alt="Sid Malik — Founder and Creative Director of The Rockford"
              className="w-full aspect-square max-w-[380px] bg-[#d9d9d9]"
              intensity={6}
            />
            <div className="mt-3.5 flex items-center justify-between max-w-[380px] text-[13px] tracking-[-0.02em]">
              <span className="font-semibold text-[#101010]">Sid Malik</span>
              <span className="text-black/45">Founder &amp; Choreographer</span>
            </div>
          </div>

          {/* Studio Story & Stats */}
          <div className="lg:col-span-8 flex flex-col justify-between h-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-[780px]">
              <p className="text-[16px] md:text-[18px] leading-[1.5] tracking-[-0.02em] text-[#101010] font-medium">
                Founded by Sid Malik, The Rockford approaches wedding choreography the way an art-house director approaches a film scene — stripped of clichés, shaped around who you actually are.
              </p>
              <p className="text-[15px] md:text-[16px] leading-[1.6] tracking-[-0.02em] text-black/55">
                Most of our couples and families have never stepped inside a dance studio before calling us. We handle music editing, multi-city rehearsal logistics, staging, and live on-site cues so that when the lights drop, all you have to do is enjoy the moment.
              </p>
            </div>

            {/* Clean 3-column KPI strip (no fancy serif — crisp Inter Tight) */}
            <div className="mt-10 sm:mt-12 md:mt-16 pt-7 sm:pt-8 border-t border-black/10 grid grid-cols-3 gap-3 sm:gap-6 max-w-[780px]">
              {STUDIO_STATS.map((stat) => (
                <div key={stat.label}>
                  <div className="font-tight font-semibold text-[24px] sm:text-[36px] md:text-[42px] leading-[0.95] tracking-[-0.04em] text-[#101010]">
                    {stat.value}
                  </div>
                  <div className="mt-1.5 sm:mt-2 text-[11.5px] sm:text-[13px] md:text-[14px] leading-[1.3] tracking-[-0.02em] text-black/50">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <SlitButton
                variant="dark"
                size="md"
                icon="arrow"
                onClick={onOpenBooking}
              >
                Meet Sid Malik
              </SlitButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
