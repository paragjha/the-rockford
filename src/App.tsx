import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { WorkSection } from './components/WorkSection';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { FooterSection } from './components/FooterSection';
import { BookingDrawer } from './components/BookingDrawer';
import { ShowreelModal } from './components/ShowreelModal';
import { CustomCursor } from './components/CustomCursor';
import { FilmGrain } from './components/FilmGrain';

export function App() {
  const [activeReel, setActiveReel] = useState(0);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingContext, setBookingContext] = useState<string | undefined>(undefined);
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [showreelIndex, setShowreelIndex] = useState(0);

  // Initialize Lenis smooth scroll (matches baseline.agency fluid scroll feel)
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const openBooking = (context?: string) => {
    setBookingContext(context);
    setBookingOpen(true);
  };

  const openShowreel = (index: number) => {
    setShowreelIndex(index);
    setShowreelOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-[#101010] text-white">
      <FilmGrain />
      <CustomCursor />

      <Navbar
        onOpenBooking={() => openBooking()}
        activeReelIndex={activeReel}
      />

      <main>
        <HeroSection
          activeReel={activeReel}
          onChangeReel={setActiveReel}
          onOpenShowreel={openShowreel}
        />

        <WorkSection
          onOpenShowreel={openShowreel}
          onOpenBooking={openBooking}
        />

        <ServicesSection onOpenBooking={openBooking} />

        <AboutSection onOpenBooking={() => openBooking()} />
      </main>

      <FooterSection onOpenBooking={() => openBooking()} />

      <BookingDrawer
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        initialContext={bookingContext}
      />

      <ShowreelModal
        isOpen={showreelOpen}
        initialIndex={showreelIndex}
        onClose={() => setShowreelOpen(false)}
        onOpenBooking={() => openBooking()}
      />
    </div>
  );
}

export default App;
