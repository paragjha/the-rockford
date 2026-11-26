import React, { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onOpenBooking: () => void;
  activeReelIndex: number;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking, activeReelIndex }) => {
  const [scrolled, setScrolled] = useState(false);
  const [overLight, setOverLight] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 40);

      const servicesEl = document.getElementById('services');
      const aboutEl = document.getElementById('about');
      if (servicesEl && aboutEl) {
        const top = servicesEl.getBoundingClientRect().top;
        const bottom = aboutEl.getBoundingClientRect().bottom;
        setOverLight(top <= 36 && bottom > 36);
      }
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

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // On hero reel 01 (warm bright golden sky), original dark logo matches reference exactly.
  // On scrolled light sections, original dark logo also reads cleanly.
  // On dark reels (02-04) or scrolled dark sections, invert dark navy ink to crisp white while preserving gold/silver accents.
  const useLightInkLogo = scrolled ? !overLight : activeReelIndex !== 0;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        scrolled
          ? overLight
            ? 'bg-white/88 backdrop-blur-md border-b border-black/10 text-[#101010] py-3.5'
            : 'bg-[#101010]/85 backdrop-blur-md border-b border-white/10 text-white py-3.5'
          : 'bg-transparent text-white py-6 md:py-7'
      }`}
    >
      <div className="mx-auto w-full px-[var(--edge)] grid grid-cols-3 items-center">
        {/* Left Navigation: WORK  SERVICES  ABOUT (matches reference) */}
        <nav aria-label="Primary" className="flex items-center gap-5 md:gap-8">
          {[
            { label: 'WORK', id: 'work' },
            { label: 'SERVICES', id: 'services' },
            { label: 'ABOUT', id: 'about' },
          ].map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              data-cursor-grow="true"
              className="text-[11px] md:text-[12px] font-medium tracking-[0.16em] uppercase transition-opacity duration-300 opacity-85 hover:opacity-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Center Logo: THE ROCKFORD */}
        <div className="flex justify-center">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            data-cursor-grow="true"
            aria-label="The Rockford Wedding Choreography — Home"
            className="block transition-transform duration-300 hover:scale-[1.02]"
          >
            <img
              src={useLightInkLogo ? '/images/rockford-logo-light.png' : '/images/rockford-logo.png'}
              alt="The Rockford Wedding Choreography by Sid Malik"
              className={`w-auto object-contain transition-all duration-500 ${
                scrolled ? 'h-10 md:h-12' : 'h-12 sm:h-14 md:h-[68px]'
              }`}
            />
          </a>
        </div>

        {/* Right CTA: ENQUIRE ↗ */}
        <div className="flex justify-end items-center gap-4">
          <button
            type="button"
            onClick={onOpenBooking}
            data-cursor-grow="true"
            className={`group inline-flex items-center gap-1.5 text-[11px] md:text-[12px] font-medium tracking-[0.16em] uppercase px-3.5 py-2 transition-all duration-300 ${
              scrolled
                ? overLight
                  ? 'bg-[#101010] text-white hover:bg-black/80'
                  : 'bg-white text-[#101010] hover:bg-white/90'
                : 'bg-black/25 backdrop-blur-sm border border-white/20 text-white hover:bg-white hover:text-[#101010]'
            }`}
          >
            <span>ENQUIRE</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </header>
  );
};
