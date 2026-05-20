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

const cardVariant = {
  hidden:  { opacity: 0, y: 50, scale: 0.94, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0,  scale: 1,    filter: 'blur(0px)', transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] as const } },
};

export default function Services() {
  const sectionRef  = useRef<HTMLElement>(null);
  const trackRef    = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  /* Horizontal scroll — desktop only (≥1024px) */
  useEffect(() => {
    if (typeof window === 'undefined' || window.innerWidth < 1024) return;

    const section = sectionRef.current;
    const track   = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      const getScrollDist = () => Math.max(0, track.scrollWidth - window.innerWidth + 120);

      ScrollTrigger.create({
        trigger:  section,
        pin:      true,
        start:    'top top',
        end:      () => `+=${getScrollDist()}`,
        scrub:    1.2,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (progressRef.current) progressRef.current.style.width = `${self.progress * 100}%`;
        },
        animation: gsap.to(track, { x: () => -getScrollDist(), ease: 'none' }),
      });

      track.querySelectorAll<HTMLElement>('.svc-card').forEach((card) => {
        gsap.fromTo(card,
          { rotateY: -5, opacity: 0.6, scale: 0.95 },
          {
            rotateY: 3, opacity: 1, scale: 1, ease: 'none',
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

  const sharedStyle = { background: 'linear-gradient(to bottom,transparent,rgba(11,15,23,0.9) 6%,rgba(11,15,23,0.93) 94%,transparent)' };

  return (
    <section id="services" ref={sectionRef} className="relative" style={sharedStyle}>

      {/* Header */}
      <div className="section-px pt-16 sm:pt-20 lg:pt-28 pb-0 max-w-[1280px] mx-auto">
        <motion.div
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-12 lg:mb-16"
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
          <div className="hidden lg:flex flex-col items-end gap-1.5 flex-shrink-0 ml-10">
            <span className="text-[11px] text-muted font-inter tracking-[1px]">Scroll to explore →</span>
          </div>
        </motion.div>

        {/* Progress bar — desktop only */}
        <div className="hidden lg:block h-px w-full bg-white/[0.04] mb-0 rounded-full overflow-hidden">
          <div
            ref={progressRef}
            className="h-full rounded-full"
            style={{ width: '0%', background: 'linear-gradient(90deg,#00D1FF,#7A5CFF)', transition: 'none' }}
          />
        </div>
      </div>

      {/* ── Desktop: horizontal scroll track ── */}
      <div className="hidden lg:block overflow-visible section-px pb-24 pt-8">
        <div
          ref={trackRef}
          className="flex gap-5"
          style={{ width: 'max-content', willChange: 'transform', perspective: '1200px' }}
        >
          {SERVICES.map((svc, i) => (
            <div
              key={svc.id}
              className="svc-card flex-shrink-0"
              style={{ width: 340, willChange: 'transform,opacity', transformStyle: 'preserve-3d' }}
            >
              <ServiceCard svc={svc} index={i} />
            </div>
          ))}
          <div className="flex-shrink-0 w-36 flex items-center justify-center">
            <div className="text-center opacity-25">
              <div className="text-3xl mb-2">✦</div>
              <div className="text-[9px] tracking-[2px] text-muted font-inter uppercase">All Services</div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Mobile / tablet: vertical grid ── */}
      <motion.div
        className="lg:hidden section-px pb-16 sm:pb-20 pt-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-40px' }}
        variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SERVICES.map((svc, i) => (
            <motion.div key={svc.id} variants={cardVariant}>
              <ServiceCard svc={svc} index={i} />
            </motion.div>
          ))}
        </div>
      </motion.div>

      <style>{`
        @keyframes svcPulse { 0%,100%{opacity:.35} 50%{opacity:.8} }
      `}</style>
    </section>
  );
}

function ServiceCard({ svc, index }: { svc: typeof SERVICES[number]; index: number }) {
  return (
    <GlassCard className="p-6 sm:p-8 lg:p-9 h-full cursor-none group" glowColor={svc.color} tilt>
      <div className="absolute top-0 right-0 w-20 h-20 pointer-events-none rounded-tr-2xl"
        style={{ background: `radial-gradient(circle at top right,rgba(${ACCENT[svc.color]},0.08),transparent 70%)` }}
      />
      <div className="text-[10px] font-bold tracking-[2px] mb-3 font-inter" style={{ color: `rgba(${ACCENT[svc.color]},0.5)` }}>
        0{index + 1}
      </div>
      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-[14px] flex items-center justify-center text-xl sm:text-2xl mb-5 relative"
        style={{ background: ICON_BG[svc.color] }}>
        <span className="absolute inset-0 rounded-[14px]"
          style={{ boxShadow: `0 0 22px rgba(${ACCENT[svc.color]},0.25) inset`, animation: 'svcPulse 3s ease infinite', animationDelay: `${index * 0.4}s` }}
        />
        {svc.icon}
      </div>
      <h3 className="text-[15px] sm:text-[17px] font-semibold tracking-[-0.3px] mb-3">{svc.title}</h3>
      <p className="font-inter text-[12px] sm:text-[13px] leading-[1.75] text-muted mb-5">{svc.description}</p>
      <div className="absolute bottom-0 left-0 right-0 h-[2px] rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(90deg,transparent,rgba(${ACCENT[svc.color]},0.5),transparent)` }}
      />
      <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.3px] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
        style={{ color: ARROW_COLOR[svc.color] }}>
        Explore →
      </div>
    </GlassCard>
  );
}
