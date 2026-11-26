import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { WORK_PROJECTS } from '../data/studioData';
import { ParallaxImage } from './ParallaxImage';
import { SlitButton } from './SlitButton';

interface WorkSectionProps {
  onOpenShowreel: (index: number) => void;
  onOpenBooking: (preselect?: string) => void;
}

export const WorkSection: React.FC<WorkSectionProps> = ({
  onOpenShowreel,
  onOpenBooking,
}) => {
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);

  return (
    <section
      id="work"
      className="surface-dark bg-[#101010] text-white pt-[var(--space-section)] pb-[var(--space-section)]"
    >
      <div className="mx-auto w-full px-[var(--edge)]">
        {/* Intro Header — baseline.agency dark showcase rhythm */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-[var(--gap)] pb-16 md:pb-24 border-b border-white/12">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-medium tracking-[-0.02em] text-white/45 mb-5">
              (Selected Work)
            </p>
            <h2 className="font-tight font-semibold text-[30px] sm:text-[46px] lg:text-[56px] leading-[1.03] tracking-[-0.03em] text-white/90 max-w-[16ch]">
              We choreograph the room, not just the steps.
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-end lg:items-end">
            <p className="text-[16px] md:text-[18px] leading-[1.45] tracking-[-0.02em] text-white/55 max-w-[440px]">
              Every celebration has its own tempo. We partner with couples and families across India, Europe, and the Middle East to direct performances that feel cinematic, natural, and impossible to look away from.
            </p>

            {/* Compact interactive production index (echoing baseline.agency client rows) */}
            <div className="w-full max-w-[440px] mt-8">
              {WORK_PROJECTS.map((project, idx) => (
                <a
                  key={project.id}
                  href={`#case-${project.id}`}
                  onMouseEnter={() => setHoveredRow(project.id)}
                  onMouseLeave={() => setHoveredRow(null)}
                  data-cursor-grow="true"
                  className="group flex items-center justify-between py-3 border-t border-white/12 text-[14px] tracking-[-0.02em] transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <span className="text-white/35 tabular-nums text-[12px]">
                      0{idx + 1}
                    </span>
                    <span
                      className={`font-medium transition-colors duration-300 ${
                        hoveredRow && hoveredRow !== project.id
                          ? 'text-white/35'
                          : 'text-white'
                      }`}
                    >
                      {project.client}
                    </span>
                  </span>
                  <span className="flex items-center gap-2 text-white/45 group-hover:text-white transition-colors text-[13px]">
                    <span>{project.location.split(',')[1]?.trim() || project.location}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky-Left / Scrolling-Right Case Studies (exact baseline.agency architecture) */}
        <div className="divide-y divide-white/12">
          {WORK_PROJECTS.map((project, index) => (
            <article
              key={project.id}
              id={`case-${project.id}`}
              className="py-16 md:py-28 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-[var(--gap)]"
            >
              {/* Sticky Left Column */}
              <div className="md:col-span-4 md:sticky md:top-28 md:self-start flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 text-[13px] text-white/40 tracking-[-0.02em] mb-4">
                    <span className="tabular-nums">0{index + 1}</span>
                    <span className="w-5 h-px bg-white/20" />
                    <span>{project.location}</span>
                    <span className="text-white/25">·</span>
                    <span>{project.year}</span>
                  </div>

                  <h3 className="font-tight font-semibold text-[32px] md:text-[40px] leading-[1.04] tracking-[-0.03em] text-white">
                    {project.client}
                  </h3>

                  <p className="mt-4 text-[16px] leading-[1.45] tracking-[-0.02em] text-white/80">
                    {project.tagline}
                  </p>

                  <blockquote className="mt-6 pl-4 border-l border-white/20 text-[15px] leading-[1.5] tracking-[-0.02em] text-white/55">
                    “{project.quote}”
                  </blockquote>

                  {/* Scope pills matching baseline.agency rounded-[6px] border-[#666] */}
                  <div className="mt-7 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-[6px] border border-[#666666] px-2.5 py-1 text-[12px] tracking-[-0.02em] text-white/75"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-3">
                  <SlitButton
                    variant="light"
                    size="sm"
                    icon="play"
                    onClick={() => onOpenShowreel((index + 1) % 4)}
                  >
                    Watch Reel ({project.reelDuration})
                  </SlitButton>
                  <button
                    type="button"
                    onClick={() => onOpenBooking(project.client)}
                    data-cursor-grow="true"
                    className="text-[13px] font-medium tracking-[-0.02em] text-white/55 hover:text-white transition-colors px-2 py-1.5 inline-flex items-center gap-1"
                  >
                    <span>Plan similar</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Scrolling Right Column */}
              <div className="md:col-span-8 flex flex-col gap-6 md:gap-8">
                {/* Main Cinema Frame (1.85:1 anamorphic aspect like baseline.agency) */}
                <div className="group relative">
                  <ParallaxImage
                    src={project.heroImage}
                    alt={`${project.client} wedding choreography at ${project.location}`}
                    className="w-full aspect-[16/9] md:aspect-[1.85/1]"
                    intensity={8}
                    cursorPlay
                    onClick={() => onOpenShowreel((index + 1) % 4)}
                  />
                  <div className="mt-2.5 flex items-center justify-between text-[12px] tracking-[-0.01em] text-white/40">
                    <span>FILM STILL — {project.location.toUpperCase()}</span>
                    <span className="tabular-nums">{project.reelDuration}</span>
                  </div>
                </div>

                {/* Split Row: Narrative + Secondary Parallax Frame */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-[var(--gap)] items-start pt-2">
                  <div className="md:col-span-5">
                    <p className="text-[15px] md:text-[16px] leading-[1.55] tracking-[-0.02em] text-white/65">
                      {project.description}
                    </p>
                  </div>
                  <div className="md:col-span-7">
                    <ParallaxImage
                      src={project.secondaryImage}
                      alt={`${project.client} rehearsal and performance detail`}
                      className="w-full aspect-[1.48/1]"
                      intensity={9}
                      cursorPlay
                      onClick={() => onOpenShowreel(index)}
                    />
                  </div>
                </div>

                {/* "The night" Metric Grid — exact baseline.agency 2-up metric cells */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-[var(--gap)] pt-4">
                  <div className="md:col-span-5">
                    <p className="text-[14px] font-medium tracking-[-0.02em] text-white/45">
                      The night
                    </p>
                  </div>
                  <div className="md:col-span-7 grid grid-cols-2 gap-x-5 sm:gap-x-8">
                    {project.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="border-b border-white/10 py-4 sm:py-5"
                      >
                        <div className="font-tight font-semibold text-[28px] sm:text-[36px] md:text-[42px] leading-[0.95] tracking-[-0.05em] text-white">
                          {metric.value}
                        </div>
                        <div className="mt-2 text-[12.5px] sm:text-[14px] tracking-[-0.02em] text-[#6b6b6b]">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
