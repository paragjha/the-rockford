import React, { useEffect, useRef } from 'react';

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  intensity?: number;
  focalPosition?: string;
  onClick?: () => void;
  cursorPlay?: boolean;
}

export const ParallaxImage: React.FC<ParallaxImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  intensity = 10,
  focalPosition = 'center center',
  onClick,
  cursorPlay = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const container = containerRef.current;
      const img = imgRef.current;
      if (!container || !img) return;
      const rect = container.getBoundingClientRect();
      const viewH = window.innerHeight;
      const progress = (rect.top + rect.height * 0.5 - viewH * 0.5) / (viewH * 0.5 + rect.height * 0.5);
      const clamped = Math.max(-1, Math.min(1, progress));
      img.style.transform = `translate3d(0, ${clamped * intensity}%, 0)`;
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
  }, [intensity]);

  return (
    <div
      ref={containerRef}
      onClick={onClick}
      data-cursor-play={cursorPlay ? 'true' : undefined}
      className={`relative overflow-hidden bg-[#1a1a1a] ${className}`}
    >
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading="lazy"
        style={{ objectPosition: focalPosition }}
        className={`w-full h-[124%] -top-[12%] relative object-cover will-change-transform transition-transform duration-700 ease-out ${imgClassName}`}
      />
    </div>
  );
};
