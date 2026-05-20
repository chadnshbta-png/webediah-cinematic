'use client';
import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from '@/lib/gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SERVICES } from '@/lib/siteData';
import SectionHeader from '@/components/ui/SectionHeader';
import GlassCard from '@/components/ui/GlassCard';

const ICON_BG: Record<string, string> = {
  neon:   'rgba(0,209,255,0.08)',
  purple: 'rgba(122,92,255,0.08)',
  cyan:   'rgba(110,247,255,0.08)',
};
const ARROW_COLOR: Record<string, string> = {
  neon:   '#00D1FF',
  purple: '#7A5CFF',
  cyan:   '#6EF7FF',
};
const ACCENT: Record<string, string> = {
  neon:   '0,209,255',
  purple: '122,92,255',
  cyan:   '110,247,255',
};

export default function Services() {
  const sectionRef  = useRef<HTMLElement>(null);
  const headerRef   = useRef<HTMLDivElement>(null);
  const trackRef    = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track   = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      /* ── Horizontal scroll ── */
      const getScrollDist = () => track.scrollWidth - window.innerWidth + 120;

      ScrollTrigger.create({
        trigger:    section,
        pin:        true,
        start:      'top top',
        end:        () => `+=${getScrollDist()}`,
        scrub:      1.2,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          /* Progress bar */
          if (progressRef.current) {
            progressRef.current.style.width = `${self.progress * 100}%`;
          }
        },
        animation: gsap.to(track, {
          x:    () => -getScrollDist(),
          ease: 'none',
        }),
      });

      /* Individual card depth on scroll */
      const cards = track.querySelectorAll<HTMLElement>('.svc-card');
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { rotateY: -6, opacity: 0.55, scale: 0.94 },
          {
            rotateY: 4,
            opacity: 1,
            scale:   1,
            ease:    'none',
            scrollTrigger: {
              trigger:   section,
              start:     'top top',
              end:       () => `+=${getScrollDist()}`,
              scrub:     1.2,
              invalidateOnRefresh: true,
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative"
      style={{ background: 'linear-gradient(to bottom,transparent,rgba(11,15,23,0.9) 6%,rgba(11,15,23,0.93) 94%,transparent)' }}
    >
      {/* Header — scrolls away with the pin */}
      <div ref={headerRef} className="px-16 pt-28 pb-0 max-w-[1280px] mx-auto">
        <motion.div
          className="flex items-end justify-between mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <SectionHeader
            chip="What We Build"
            title="Complete digital solutions for every industry."
            highlight="every industry."
          />
          <div className="hidden lg:flex flex-col items-end gap-1.5 flex-shrink-0 ml-12">
            <span className="text-[11px] text-muted font-inter tracking-[1px]">Scroll to explore</span>
            <div className="flex items-center gap-1.5 text-muted">
              <span className="text-lg">→</span>
            </div>
          </div>
        </motion.div>

        {/* Progress bar */}
        <div className="h-px w-full bg-white/[0.04] mb-0 rounded-full overflow-hidden">
          <div
            ref={progressRef}
            className="h-full rounded-full transition-none"
            style={{ width: '0%', background: 'linear-gradient(90deg,#00D1FF,#7A5CFF)' }}
          />
        </div>
      </div>

      {/* Horizontal track */}
      <div className="overflow-visible px-16 pb-28 pt-8">
        <div
          ref={trackRef}
          className="flex gap-5"
          style={{ width: 'max-content', willChange: 'transform', perspective: '1200px' }}
        >
          {SERVICES.map((svc, i) => (
            <div
              key={svc.id}
              className="svc-card flex-shrink-0"
              style={{
                width:         360,
                willChange:    'transform, opacity',
                transformStyle:'preserve-3d',
              }}
            >
              <GlassCard
                className="p-9 h-full cursor-none group"
                glowColor={svc.color}
                tilt
              >
                {/* Corner accent */}
                <div
                  className="absolute top-0 right-0 w-20 h-20 pointer-events-none rounded-tr-2xl"
                  style={{ background: `radial-gradient(circle at top right,rgba(${ACCENT[svc.color]},0.08),transparent 70%)` }}
                />

                {/* Step number */}
                <div
                  className="text-[10px] font-bold tracking-[2px] mb-4 font-inter"
                  style={{ color: `rgba(${ACCENT[svc.color]},0.5)` }}
                >
                  0{i + 1}
                </div>

                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-[14px] flex items-center justify-center text-2xl mb-6 relative"
                  style={{ background: ICON_BG[svc.color] }}
                >
                  <span
                    className="absolute inset-0 rounded-[14px]"
                    style={{ boxShadow: `0 0 22px rgba(${ACCENT[svc.color]},0.25) inset`, animation: 'svcPulse 3s ease infinite', animationDelay: `${i * 0.4}s` }}
                  />
                  {svc.icon}
                </div>

                <h3 className="text-[17px] font-semibold tracking-[-0.3px] mb-3">{svc.title}</h3>
                <p className="font-inter text-[13px] leading-[1.75] text-muted mb-6">{svc.description}</p>

                {/* Bottom accent bar */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-[2px] rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `linear-gradient(90deg,transparent,rgba(${ACCENT[svc.color]},0.5),transparent)` }}
                />

                <div
                  className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.3px] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
                  style={{ color: ARROW_COLOR[svc.color] }}
                >
                  Explore →
                </div>
              </GlassCard>
            </div>
          ))}

          {/* End spacer card */}
          <div className="flex-shrink-0 w-[160px] flex items-center justify-center">
            <div className="text-center opacity-30">
              <div className="text-[32px] mb-2">✦</div>
              <div className="text-[10px] tracking-[2px] text-muted font-inter uppercase">All Services</div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes svcPulse {
          0%,100% { opacity:.35 }
          50%      { opacity:.8 }
        }
      `}</style>
    </section>
  );
}
