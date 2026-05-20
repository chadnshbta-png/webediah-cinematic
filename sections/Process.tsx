'use client';
import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { PROCESS_STEPS } from '@/lib/siteData';
import SectionHeader from '@/components/ui/SectionHeader';
import { motion } from 'framer-motion';

const DOT_COLOR: Record<string, string> = { neon: '#00D1FF', purple: '#7A5CFF', cyan: '#6EF7FF' };
const GLOW_RGBA: Record<string, string> = { neon: '0,209,255', purple: '122,92,255', cyan: '110,247,255' };

export default function Process() {
  const sectionRef  = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const dotRefs     = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs    = useRef<(HTMLDivElement | null)[]>([]);
  const connectors  = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {

      /* Vertical progress line */
      gsap.fromTo(progressRef.current,
        { scaleY: 0, transformOrigin: 'top center' },
        {
          scaleY: 1, ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start:   'top 60%',
            end:     'bottom 40%',
            scrub:   1,
            onUpdate(self) {
              dotRefs.current.forEach((dot, i) => {
                if (!dot) return;
                const lit  = self.progress > (i + 0.4) / (PROCESS_STEPS.length + 0.2);
                const col  = DOT_COLOR[PROCESS_STEPS[i].color];
                const rgb  = GLOW_RGBA[PROCESS_STEPS[i].color];
                dot.style.background  = lit ? col : 'rgba(255,255,255,0.06)';
                dot.style.borderColor = lit ? col : 'rgba(255,255,255,0.1)';
                dot.style.boxShadow   = lit ? `0 0 18px rgba(${rgb},0.8),0 0 36px rgba(${rgb},0.4)` : 'none';
              });
            },
          },
        }
      );

      /* Connector lines */
      connectors.current.forEach((el) => {
        if (!el) return;
        gsap.fromTo(el,
          { scaleX: 0, transformOrigin: 'left center', opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.8, ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 72%', toggleActions: 'play none none reverse' } }
        );
      });

      /* Card 3D fly-in */
      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        gsap.fromTo(card,
          { opacity: 0, x: -50, rotateY: -12, filter: 'blur(10px)' },
          {
            opacity: 1, x: 0, rotateY: 0, filter: 'blur(0px)',
            ease: 'power3.out', duration: 0.9, delay: i * 0.08,
            scrollTrigger: { trigger: card, start: 'top 74%', toggleActions: 'play none none reverse' },
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="process" ref={sectionRef} className="relative section-bg-transparent">
      <div className="max-w-[1280px] mx-auto section-px section-py">

        <motion.div
          className="text-center mb-16 sm:mb-20 lg:mb-24"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <SectionHeader
            chip="How We Work"
            title="A proven process. Exceptional results."
            highlight="Exceptional results."
            centered
          />
        </motion.div>

        {/* Timeline */}
        <div className="max-w-[820px] mx-auto relative">
          {/* Track */}
          <div className="absolute left-[14px] sm:left-[22px] top-4 bottom-4 w-px" style={{ background: 'rgba(255,255,255,0.04)' }} />
          {/* Animated fill */}
          <div
            ref={progressRef}
            className="absolute left-[14px] sm:left-[22px] top-4 bottom-4 w-px"
            style={{ background: 'linear-gradient(180deg,#00D1FF,#7A5CFF,#6EF7FF)', boxShadow: '0 0 10px #00D1FF', transformOrigin: 'top center' }}
          />

          {PROCESS_STEPS.map((step, i) => {
            const color = DOT_COLOR[step.color];
            const rgb   = GLOW_RGBA[step.color];

            return (
              <div key={step.id} className="relative flex gap-6 sm:gap-10 mb-16 sm:mb-20 last:mb-0 pl-9 sm:pl-14">

                {/* Dot */}
                <div
                  ref={(el) => { dotRefs.current[i] = el; }}
                  className="absolute left-[6px] sm:left-[14px] top-[6px] w-[14px] sm:w-[16px] h-[14px] sm:h-[16px] rounded-full border-2 flex items-center justify-center transition-all duration-500"
                  style={{ borderColor: 'rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.04)', zIndex: 2 }}
                >
                  <div className="w-1 sm:w-1.5 h-1 sm:h-1.5 rounded-full" style={{ background: color, opacity: 0.7 }} />
                </div>

                {/* Connector */}
                <div
                  ref={(el) => { connectors.current[i] = el; }}
                  className="absolute left-[22px] sm:left-[32px] top-[13px] h-px"
                  style={{ width: 32, background: `linear-gradient(90deg,${color},transparent)`, opacity: 0.35, transform: 'scaleX(0)' }}
                />

                {/* Card */}
                <div
                  ref={(el) => { cardRefs.current[i] = el; }}
                  className="flex-1 p-5 sm:p-7 lg:p-8 rounded-2xl border border-white/[0.06] bg-white/[0.015] group transition-all duration-500 hover:border-white/[0.1]"
                  style={{ willChange: 'transform,opacity,filter', perspective: '800px' }}
                >
                  <div className="absolute top-0 right-0 w-24 h-24 pointer-events-none rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: `radial-gradient(circle at top right,rgba(${rgb},0.07),transparent 70%)` }}
                  />

                  <div className="flex items-start justify-between mb-4">
                    <div className="text-[9px] sm:text-[10px] font-bold tracking-[3px] font-inter" style={{ color }}>
                      STEP {step.number}
                    </div>
                    <div className="h-px rounded-full opacity-30 hidden sm:block"
                      style={{ width: 50, background: `linear-gradient(90deg,${color},transparent)`, animation: `stepBar ${3 + i * 0.5}s ease-in-out infinite`, animationDelay: `${i * 0.6}s` }}
                    />
                  </div>

                  <h3 className="font-bold tracking-[-0.5px] mb-3 leading-tight" style={{ fontSize: 'clamp(18px,2.5vw,28px)' }}>
                    {step.title}
                  </h3>
                  <p className="font-inter text-[13px] sm:text-[14px] leading-[1.82] text-muted">
                    {step.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-5">
                    {step.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[9px] sm:text-[10px] font-medium tracking-[0.3px] transition-all duration-300"
                        style={{ background: `rgba(${rgb},0.05)`, border: `1px solid rgba(${rgb},0.14)`, color }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @keyframes stepBar { 0%,100%{opacity:.2;transform:scaleX(.5)} 50%{opacity:.5;transform:scaleX(1)} }
      `}</style>
    </section>
  );
}
