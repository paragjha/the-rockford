import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/studioData';
import { ParallaxImage } from './ParallaxImage';
import { SlitButton } from './SlitButton';

interface ServicesSectionProps {
  onOpenBooking: (serviceTitle?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenBooking }) => {
  return (
    <section
      id="services"
      className="surface-light bg-white text-[#101010] pt-[var(--space-section)] pb-[var(--space-row)]"
    >
      <div className="mx-auto w-full px-[var(--edge)]">
        {/* Header — baseline.agency Process/Services typography */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 md:pb-14 border-b border-black/10">
          <div>
            <p className="text-[13px] font-medium tracking-[-0.02em] text-black/40 mb-4">
              (Services)
            </p>
            <h2 className="font-tight font-semibold text-[36px] sm:text-[48px] md:text-[56px] leading-[0.98] tracking-[-0.03em] text-[#101010]">
              Three ways we move the room.
            </h2>
          </div>

          <div className="max-w-[380px] flex flex-col items-start md:items-end gap-4">
            <p className="text-[15px] md:text-[16px] leading-[1.45] tracking-[-0.02em] text-black/55 md:text-right">
              Every package starts with a free 30-minute consultation to map your events, schedule, and soundtrack.
            </p>
            <SlitButton
              variant="dark"
              size="sm"
              icon="arrow"
              onClick={() => onOpenBooking()}
            >
              Schedule an intro call
            </SlitButton>
          </div>
        </div>

        {/* Exact baseline.agency 3-column staggered-aspect-ratio editorial grid */}
        <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-[22px] items-start">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="group flex flex-col justify-between"
            >
              {/* Staggered Parallax Media Frame */}
              <ParallaxImage
                src={service.image}
                alt={service.title}
                className={`w-full bg-[#d9d9d9] ${service.aspectClass}`}
                intensity={7}
              />

              {/* Details & Oversized Muted Index (baseline.agency signature) */}
              <div className="pt-6 relative">
                <div className="flex items-start justify-between gap-4">
                  <div className="max-w-[82%]">
                    <h3 className="font-tight font-semibold text-[24px] md:text-[28px] leading-[1.06] tracking-[-0.03em] text-[#101010]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-[15px] font-medium tracking-[-0.02em] text-black/75">
                      {service.shortDesc}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="font-tight font-semibold text-[42px] md:text-[52px] leading-[0.82] tracking-[-0.05em] text-black/10 select-none"
                  >
                    {service.number}
                  </span>
                </div>

                <p className="mt-4 text-[14px] md:text-[15px] leading-[1.55] tracking-[-0.02em] text-black/48">
                  {service.detail}
                </p>

                {/* Bordered pills matching baseline.agency rounded-[6px] border-[#d2d2d2] */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {service.pills.map((pill) => (
                    <span
                      key={pill}
                      className="rounded-[6px] border border-[#d2d2d2] px-2.5 py-1 text-[12px] font-medium tracking-[-0.02em] text-black/70"
                    >
                      {pill}
                    </span>
                  ))}
                </div>

                <div className="mt-6 pt-4 border-t border-black/10">
                  <button
                    type="button"
                    onClick={() => onOpenBooking(service.title)}
                    data-cursor-grow="true"
                    className="inline-flex items-center gap-1.5 text-[14px] font-medium tracking-[-0.03em] text-[#101010] hover:opacity-60 transition-opacity"
                  >
                    <span>Enquire for {service.title.split(' ')[0].toLowerCase()}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
