'use client';
import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_STEPS } from '@/lib/siteData';
import SectionHeader from '@/components/ui/SectionHeader';

const DOT_COLOR: Record<string, string> = {
  neon:   '#00D1FF',
  purple: '#7A5CFF',
  cyan:   '#6EF7FF',
};
const GLOW_RGBA: Record<string, string> = {
  neon:   '0,209,255',
  purple: '122,92,255',
  cyan:   '110,247,255',
};

export default function Process() {
  const sectionRef  = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const dotRefs     = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs    = useRef<(HTMLDivElement | null)[]>([]);
  const numberRefs  = useRef<(HTMLDivElement | null)[]>([]);
  const connectors  = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {

      /* ── Vertical progress line ── */
      gsap.fromTo(
        progressRef.current,
        { scaleY: 0, transformOrigin: 'top center' },
        {
          scaleY: 1,
          ease:   'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start:   'top 55%',
            end:     'bottom 45%',
            scrub:   1,
            onUpdate(self) {
              dotRefs.current.forEach((dot, i) => {
                if (!dot) return;
                const lit   = self.progress > (i + 0.4) / (PROCESS_STEPS.length + 0.2);
                const color = DOT_COLOR[PROCESS_STEPS[i].color];
                const rgb   = GLOW_RGBA[PROCESS_STEPS[i].color];
                dot.style.background   = lit ? color : 'rgba(255,255,255,0.06)';
                dot.style.borderColor  = lit ? color : 'rgba(255,255,255,0.1)';
                dot.style.boxShadow    = lit ? `0 0 18px rgba(${rgb},0.8), 0 0 36px rgba(${rgb},0.4)` : 'none';
              });
            },
          },
        }
      );

      /* ── Connector lines (horizontal dashes into each card) ── */
      connectors.current.forEach((el) => {
        if (!el) return;
        gsap.fromTo(el,
          { scaleX: 0, transformOrigin: 'left center', opacity: 0 },
          {
            scaleX:  1,
            opacity: 1,
            ease:    'power2.out',
            duration: 0.8,
            scrollTrigger: {
              trigger:       el,
              start:         'top 70%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });

      /* ── Cards: stagger 3D fly-in ── */
      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { opacity: 0, x: -60, rotateY: -15, filter: 'blur(10px)' },
          {
            opacity: 1,
            x:       0,
            rotateY: 0,
            filter:  'blur(0px)',
            ease:    'power3.out',
            duration: 0.9,
            delay:    i * 0.1,
            scrollTrigger: {
              trigger:       card,
              start:         'top 72%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });

      /* ── Step numbers count up ── */
      numberRefs.current.forEach((el) => {
        if (!el) return;
        gsap.fromTo(el,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y:       0,
            ease:    'power2.out',
            duration: 0.6,
            scrollTrigger: {
              trigger:       el,
              start:         'top 72%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="process" ref={sectionRef} className="relative section-bg-transparent">
      <div className="max-w-[1280px] mx-auto px-16 py-36">

        <div className="text-center mb-24">
          <div
            style={{ opacity: 0, transform: 'translateY(40px)', animation: 'none' }}
            className="[.is-inview_&]:opacity-100 [.is-inview_&]:translate-y-0"
          >
            <SectionHeader
              chip="How We Work"
              title="A proven process. Exceptional results."
              highlight="Exceptional results."
              centered
            />
          </div>
        </div>

        <div className="max-w-[820px] mx-auto relative">

          {/* Track line */}
          <div
            className="absolute left-[26px] top-4 bottom-4 w-px"
            style={{ background: 'rgba(255,255,255,0.04)' }}
          />
          {/* Animated progress */}
          <div
            ref={progressRef}
            className="absolute left-[26px] top-4 bottom-4 w-px"
            style={{
              background: 'linear-gradient(180deg,#00D1FF,#7A5CFF,#6EF7FF)',
              boxShadow:  '0 0 10px #00D1FF, 0 0 4px #7A5CFF',
              transformOrigin: 'top center',
            }}
          />

          {PROCESS_STEPS.map((step, i) => {
            const color = DOT_COLOR[step.color];
            const rgb   = GLOW_RGBA[step.color];

            return (
              <div key={step.id} className="relative flex gap-10 mb-24 last:mb-0 pl-16">

                {/* Dot */}
                <div
                  ref={(el) => { dotRefs.current[i] = el; }}
                  className="absolute left-[18px] top-[8px] w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all duration-500"
                  style={{ borderColor: 'rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.04)', zIndex: 2 }}
                >
                  <div
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: color, opacity: 0.7 }}
                  />
                </div>

                {/* Horizontal connector */}
                <div
                  ref={(el) => { connectors.current[i] = el; }}
                  className="absolute left-[34px] top-[15px] h-px"
                  style={{
                    width:      40,
                    background: `linear-gradient(90deg,${color},transparent)`,
                    opacity:    0.35,
                    transform:  'scaleX(0)',
                  }}
                />

                {/* Card */}
                <div
                  ref={(el) => { cardRefs.current[i] = el; }}
                  className="flex-1 p-8 rounded-2xl border border-white/[0.06] bg-white/[0.015] group transition-all duration-500 hover:border-white/[0.1]"
                  style={{ willChange: 'transform, opacity, filter', perspective: '800px' }}
                >
                  {/* Corner glow */}
                  <div
                    className="absolute top-0 right-0 w-28 h-28 pointer-events-none rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: `radial-gradient(circle at top right,rgba(${rgb},0.07),transparent 70%)` }}
                  />

                  <div className="flex items-start justify-between mb-5">
                    <div
                      ref={(el) => { numberRefs.current[i] = el; }}
                      className="text-[10px] font-bold tracking-[3px] font-inter"
                      style={{ color }}
                    >
                      STEP {step.number}
                    </div>

                    {/* Animated bar progress indicator */}
                    <div
                      className="h-px rounded-full opacity-30"
                      style={{
                        width:      60,
                        background: `linear-gradient(90deg,${color},transparent)`,
                        animation:  `stepBar ${3 + i * 0.5}s ease-in-out infinite`,
                        animationDelay: `${i * 0.6}s`,
                      }}
                    />
                  </div>

                  <h3 className="text-[28px] font-bold tracking-[-0.7px] mb-4 leading-tight">{step.title}</h3>
                  <p className="font-inter text-[14px] leading-[1.82] text-muted max-w-[500px]">
                    {step.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-6">
                    {step.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1.5 rounded-full text-[10px] font-medium tracking-[0.3px] transition-all duration-300 group-hover:opacity-100"
                        style={{
                          background: `rgba(${rgb},0.05)`,
                          border:     `1px solid rgba(${rgb},0.14)`,
                          color:      color,
                          opacity:    0.7,
                        }}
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
        @keyframes stepBar {
          0%,100% { opacity:0.2; transform:scaleX(0.5); }
          50%      { opacity:0.5; transform:scaleX(1); }
        }
      `}</style>
    </section>
  );
}
