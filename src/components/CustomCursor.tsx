import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

export const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: -100, y: -100 });
  const target = useRef({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);
  const [inDialog, setInDialog] = useState(false);
  const [mode, setMode] = useState<'default' | 'grow' | 'play'>('default');

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    document.body.classList.add('has-custom-cursor');

    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
      if (!visible) setVisible(true);

      const el = e.target as HTMLElement | null;
      if (!el) return;
      if (el.closest('[role="dialog"]')) {
        setInDialog(true);
        setMode('default');
      } else {
        setInDialog(false);
        if (el.closest('[data-cursor-play="true"]')) {
          setMode('play');
        } else if (el.closest('a, button, [data-cursor-grow="true"]')) {
          setMode('grow');
        } else {
          setMode('default');
        }
      }
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    const animate = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.22;
      pos.current.y += (target.current.y - pos.current.y) * 0.22;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);
    rafId = requestAnimationFrame(animate);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
      cancelAnimationFrame(rafId);
    };
  }, [visible]);

  const scale = mode === 'play' ? 1.25 : mode === 'grow' ? 0.65 : 0.2;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[99999] hidden md:flex items-center justify-center mix-blend-difference"
      style={{
        opacity: visible && !inDialog ? 1 : 0,
        transition: 'opacity 0.25s ease',
      }}
    >
      <div
        className="w-[44px] h-[44px] rounded-full bg-white flex items-center justify-center text-black"
        style={{
          transform: `scale(${scale})`,
          transition: 'transform 0.35s cubic-bezier(0.19, 1, 0.22, 1)',
        }}
      >
        {mode === 'grow' && (
          <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.2] transition-opacity duration-200" />
        )}
        {mode === 'play' && (
          <span className="text-[8px] font-semibold tracking-[0.14em] uppercase">PLAY</span>
        )}
      </div>
    </div>
  );
};
