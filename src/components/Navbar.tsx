import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { SlitButton } from './SlitButton';

interface NavbarProps {
  onOpenBooking: () => void;
  activeReelIndex: number;
}

const NAV_ITEMS = [
  { label: 'Work', id: 'work', num: '01' },
  { label: 'Services', id: 'services', num: '02' },
  { label: 'About', id: 'about', num: '03' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking, activeReelIndex }) => {
  const [scrolled, setScrolled] = useState(false);
  const [overLight, setOverLight] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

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

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // On hero reel 01 (bright golden sky) & scrolled white sections -> dark ink logo.
  // On darker hero reels (02-04), dark sections, or open mobile menu -> crisp light ink logo.
  const useLightInkLogo = menuOpen ? true : scrolled ? !overLight : activeReelIndex !== 0;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[120] transition-all duration-500 ${
          menuOpen
            ? 'bg-transparent text-white py-4 md:py-5'
            : scrolled
              ? overLight
                ? 'bg-white/90 backdrop-blur-md border-b border-black/10 text-[#101010] py-3'
                : 'bg-[#101010]/88 backdrop-blur-md border-b border-white/10 text-white py-3'
              : 'bg-transparent text-white py-4 sm:py-5 md:py-7'
        }`}
      >
        <div className="mx-auto w-full px-[var(--edge)] grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          {/* Left: Mobile Hamburger Menu | Desktop WORK SERVICES ABOUT */}
          <div className="flex items-center justify-start">
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className={`md:hidden inline-flex items-center justify-center w-10 h-10 -ml-2 transition-opacity ${
                scrolled && overLight && !menuOpen ? 'text-[#101010]' : 'text-white'
              }`}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <nav aria-label="Primary" className="hidden md:flex items-center gap-6 lg:gap-8">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  data-cursor-grow="true"
                  className="text-[12px] font-medium tracking-[0.16em] uppercase transition-opacity duration-300 opacity-85 hover:opacity-100 whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Center Logo: THE ROCKFORD (never collides with nav links on mobile) */}
          <div className="flex justify-center">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                setMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              data-cursor-grow="true"
              aria-label="The Rockford Wedding Choreography — Home"
              className="block transition-transform duration-300 hover:scale-[1.02]"
            >
              <img
                src={useLightInkLogo ? '/images/rockford-logo-light.png' : '/images/rockford-logo.png'}
                alt="The Rockford Wedding Choreography by Sid Malik"
                className={`w-auto max-w-[165px] sm:max-w-[210px] md:max-w-none object-contain transition-all duration-500 ${
                  scrolled ? 'h-9 sm:h-10 md:h-12' : 'h-11 sm:h-14 md:h-[68px]'
                }`}
              />
            </a>
          </div>

          {/* Right CTA: ENQUIRE ↗ */}
          <div className="flex justify-end items-center">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenBooking();
              }}
              data-cursor-grow="true"
              className={`group inline-flex items-center gap-1 sm:gap-1.5 text-[10.5px] sm:text-[11.5px] md:text-[12px] font-medium tracking-[0.14em] sm:tracking-[0.16em] uppercase px-2.5 py-2 sm:px-3.5 transition-all duration-300 whitespace-nowrap ${
                menuOpen
                  ? 'bg-white text-[#101010]'
                  : scrolled
                    ? overLight
                      ? 'bg-[#101010] text-white hover:bg-black/80'
                      : 'bg-white text-[#101010] hover:bg-white/90'
                    : 'bg-black/30 backdrop-blur-sm border border-white/25 text-white hover:bg-white hover:text-[#101010]'
              }`}
            >
              <span>ENQUIRE</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Navigation Overlay */}
      <div
        aria-hidden={!menuOpen}
        className={`surface-dark md:hidden fixed inset-0 z-[110] bg-[#101010] text-white transition-all duration-500 flex flex-col justify-between px-[var(--edge)] pt-28 pb-10 ${
          menuOpen
            ? 'opacity-100 pointer-events-auto translate-y-0'
            : 'opacity-0 pointer-events-none -translate-y-4'
        }`}
      >
        <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-white/12 border-y border-white/12">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              className="py-5 flex items-baseline justify-between group"
            >
              <span className="font-tight font-semibold text-[34px] tracking-[-0.03em] text-white group-active:opacity-60">
                {item.label}
              </span>
              <span className="text-[13px] tracking-[0.06em] text-white/40 tabular-nums">
                {item.num}
              </span>
            </a>
          ))}
        </nav>

        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 text-[13px] text-white/75">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>Booking weddings for &rsquo;26–&rsquo;27</span>
          </div>

          <SlitButton
            variant="light"
            size="lg"
            icon="arrow"
            onClick={() => {
              setMenuOpen(false);
              onOpenBooking();
            }}
            className="w-full"
          >
            Schedule a 30 min call
          </SlitButton>

          <div className="flex items-center justify-between text-[12px] text-white/45 pt-2">
            <span>New Delhi · Mumbai · Worldwide</span>
            <span>By Sid Malik</span>
          </div>
        </div>
      </div>
    </>
  );
};
