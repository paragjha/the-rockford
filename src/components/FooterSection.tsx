import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SlitButton } from './SlitButton';

interface FooterSectionProps {
  onOpenBooking: () => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({ onOpenBooking }) => {
  const sigRef = useRef<SVGSVGElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = sigRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setDrawn(true);
          obs.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const scrollTo = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="surface-dark bg-[#101010] text-white overflow-hidden">
      {/* Top Dimmed Cinematic Booking Banner (directly echoes screenshot 3) */}
      <div className="relative border-b border-white/10">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img
            src="/images/hero-02.jpg"
            alt=""
            className="w-full h-full object-cover opacity-20 scale-105"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(16,16,16,0.92) 0%, rgba(16,16,16,0.72) 55%, rgba(16,16,16,0.88) 100%)',
            }}
          />
        </div>

        <div className="relative z-[2] mx-auto w-full px-[var(--edge)] py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-[14px] font-medium tracking-[-0.02em] text-white/90 mb-5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span>Booking weddings for &rsquo;26–&rsquo;27</span>
            </div>

            <p className="text-[15px] font-semibold tracking-[-0.02em] text-white mb-2.5">
              30 free minutes.
            </p>
            <p className="text-[15px] leading-[1.5] tracking-[-0.02em] text-white/55 max-w-[430px]">
              We&rsquo;ll walk through your wedding events, music taste, and family dynamic — and tell you exactly how to stage a night nobody forgets. You keep that blueprint whether or not we work together.
            </p>
          </div>

          <div className="lg:col-span-7 flex lg:justify-center">
            <SlitButton
              variant="neutral"
              size="cta"
              icon="arrow"
              onClick={onOpenBooking}
            >
              Schedule an intro call
            </SlitButton>
          </div>
        </div>
      </div>

      {/* Main Footer Grid (directly matches screenshot 3 layout & hover inversion) */}
      <div className="mx-auto w-full px-[var(--edge)] pt-12 md:pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-8">
          {/* Navigation Column */}
          <div className="lg:col-span-4 grid grid-cols-[96px_1fr] sm:grid-cols-[120px_1fr] gap-4 items-start">
            <span className="text-[14px] font-medium tracking-[-0.03em] text-white/85">
              navigation
            </span>
            <ul className="flex flex-col items-start gap-1 text-[15px] font-medium">
              <li>
                <a href="#top" onClick={scrollTo('top')} data-cursor-grow="true" className="footer-link">
                  <span>Back at the top</span>
                  <span className="footer-arrow"><ArrowUpRight className="w-3.5 h-3.5" /></span>
                </a>
              </li>
              <li>
                <a href="#work" onClick={scrollTo('work')} data-cursor-grow="true" className="footer-link">
                  <span>Work</span>
                  <span className="footer-arrow"><ArrowUpRight className="w-3.5 h-3.5" /></span>
                </a>
              </li>
              <li>
                <a href="#services" onClick={scrollTo('services')} data-cursor-grow="true" className="footer-link">
                  <span>Services</span>
                  <span className="footer-arrow"><ArrowUpRight className="w-3.5 h-3.5" /></span>
                </a>
              </li>
              <li>
                <a href="#about" onClick={scrollTo('about')} data-cursor-grow="true" className="footer-link">
                  <span>About</span>
                  <span className="footer-arrow"><ArrowUpRight className="w-3.5 h-3.5" /></span>
                </a>
              </li>
            </ul>
          </div>

          {/* Socials Column */}
          <div className="lg:col-span-4 grid grid-cols-[96px_1fr] sm:grid-cols-[120px_1fr] gap-4 items-start">
            <span className="text-[14px] font-medium tracking-[-0.03em] text-white/85">
              socials
            </span>
            <ul className="flex flex-col items-start gap-1 text-[15px] font-medium">
              {[
                { label: 'Instagram', href: 'https://instagram.com' },
                { label: 'YouTube', href: 'https://youtube.com' },
                { label: 'Vimeo', href: 'https://vimeo.com' },
              ].map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor-grow="true"
                    className="footer-link"
                  >
                    <span>{social.label}</span>
                    <span className="footer-arrow"><ArrowUpRight className="w-3.5 h-3.5" /></span>
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenBooking}
                  data-cursor-grow="true"
                  className="footer-link"
                >
                  <span>Schedule a call</span>
                  <span className="footer-arrow"><ArrowUpRight className="w-3.5 h-3.5" /></span>
                </button>
              </li>
            </ul>
          </div>

          {/* Studio / Address Column */}
          <div className="lg:col-span-4 grid grid-cols-[96px_1fr] sm:grid-cols-[120px_1fr] gap-4 items-start">
            <span className="text-[14px] font-medium tracking-[-0.03em] text-white/85">
              studio
            </span>
            <div className="flex flex-col gap-1 text-[15px] font-medium tracking-[-0.04em] text-white/50 leading-[1.45]">
              <span>The Rockford Studio</span>
              <span>New Delhi &amp; Mumbai</span>
              <span>Available Worldwide</span>
            </div>
          </div>
        </div>

        {/* Bottom Row: Philosophy + Signature (Left) | Giant Architectural Mark (Right) */}
        <div className="mt-20 md:mt-28 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-5 flex flex-col sm:flex-row sm:items-end gap-6">
            <div className="max-w-[330px]">
              <p className="text-[14px] font-medium tracking-[-0.03em] text-white/90 mb-3">
                Philosophy
              </p>
              <p className="text-[14px] leading-[1.5] tracking-[-0.03em] text-white/45">
                The Rockford was born from a simple belief: presence beats perfection. People remember how a room felt when the music hit. Our job is to make sure your moment lands with honesty and style.
              </p>
            </div>

            {/* Animated SVG Signature Draw-in (echoing baseline.agency footer) */}
            <svg
              ref={sigRef}
              viewBox="0 0 180 56"
              fill="none"
              aria-label="Sid Malik signature"
              className="w-[128px] h-auto shrink-0 text-white/75"
            >
              <path
                d="M12 38 C24 14, 38 10, 44 26 C48 36, 36 44, 28 38 C38 30, 56 22, 66 28 C72 32, 62 40, 74 36 C86 32, 98 16, 108 14 C112 22, 98 42, 114 34 C128 28, 138 22, 146 28 C154 34, 162 28, 170 22"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`signature-stroke ${drawn ? 'is-drawn' : ''}`}
              />
              <path
                d="M16 47 C62 43, 118 41, 166 44"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                opacity="0.45"
                className={`signature-stroke ${drawn ? 'is-drawn' : ''}`}
              />
            </svg>
          </div>

          {/* Giant Cropped Typographic Brand Mark matching screenshot 3 ("Baseline / [bar] / Studio") */}
          <div className="lg:col-span-7 flex flex-col items-start lg:items-end select-none pointer-events-none">
            <div className="w-full max-w-[540px]">
              <div className="font-tight font-semibold text-[46px] sm:text-[78px] md:text-[96px] leading-[0.86] tracking-[-0.05em] text-white/80">
                Rockford
              </div>
              <div className="my-2.5 sm:my-3 md:my-4 h-[18px] sm:h-[30px] md:h-[38px] w-full bg-[#bcbcbc]" />
              <div className="font-tight font-semibold text-[46px] sm:text-[78px] md:text-[96px] leading-[0.86] tracking-[-0.05em] text-white/80">
                Studio
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal + HeiGin Development Credit */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[13px] tracking-[-0.02em] text-white/45">
          <span>© 2026 The Rockford Wedding Choreography — By Sid Malik</span>
          <div className="flex items-center gap-1.5">
            <span>Development by</span>
            <a
              href="#top"
              onClick={scrollTo('top')}
              data-cursor-grow="true"
              className="footer-link !opacity-90 font-semibold text-white"
            >
              <span>HeiGin</span>
              <span className="footer-arrow"><ArrowUpRight className="w-3.5 h-3.5" /></span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
