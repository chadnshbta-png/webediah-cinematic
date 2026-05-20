'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from '@/lib/gsap';
import { STATS, TESTIMONIALS } from '@/lib/siteData';

/* ── Animated arc ring around a stat ── */
function StatRing({
  number, suffix, label, color, delay = 0,
}: { number: number; suffix: string; label: string; color: string; delay?: number }) {
  const numRef   = useRef<HTMLSpanElement>(null);
  const ringRef  = useRef<SVGCircleElement>(null);
  const wrapRef  = useRef<HTMLDivElement>(null);

  const R = 52;
  const CIRC = 2 * Math.PI * R;

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      obs.disconnect();

      /* Number count-up */
      const span = numRef.current;
      if (span && number > 0) {
        const proxy = { val: 0 };
        gsap.to(proxy, {
          val:       number,
          duration:  2,
          ease:      'power2.out',
          delay,
          onUpdate:  () => { span.textContent = Math.floor(proxy.val) + suffix; },
          onComplete:() => { span.textContent = number + suffix; },
        });
      }

      /* Arc fill */
      if (ringRef.current) {
        gsap.fromTo(
          ringRef.current,
          { strokeDashoffset: CIRC },
          { strokeDashoffset: CIRC * 0.08, duration: 1.8, ease: 'power2.out', delay }
        );
      }
    }, { threshold: 0.4 });

    obs.observe(el);
    return () => obs.disconnect();
  }, [number, suffix, delay, CIRC]);

  return (
    <div ref={wrapRef} className="flex flex-col items-center gap-3">
      <div className="relative w-[130px] h-[130px] flex items-center justify-center">
        {/* Track */}
        <svg className="absolute inset-0 -rotate-90" viewBox="0 0 130 130" fill="none">
          <circle cx="65" cy="65" r={R} stroke="rgba(255,255,255,0.04)" strokeWidth="2" />
          <circle
            ref={ringRef}
            cx="65" cy="65" r={R}
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={CIRC}
            strokeDashoffset={CIRC}
            style={{ filter: `drop-shadow(0 0 6px ${color})` }}
          />
        </svg>
        {/* Number */}
        <div className="flex flex-col items-center">
          <span
            ref={numRef}
            className="text-[32px] font-bold tracking-[-1px]"
            style={{
              background:          `linear-gradient(135deg,${color},#F5F7FA)`,
              WebkitBackgroundClip:'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            {number === 0 ? suffix : `0${suffix}`}
          </span>
        </div>
      </div>
      <div className="text-[11px] text-muted font-inter text-center tracking-[0.5px] max-w-[100px] leading-[1.5]">
        {label}
      </div>
    </div>
  );
}

const STAT_COLORS = ['#00D1FF', '#7A5CFF', '#6EF7FF', '#00D1FF'];

export default function ImpactShowcase() {
  const [activeQ, setActiveQ] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const quoteRef   = useRef<HTMLDivElement>(null);

  /* Auto-cycle quotes */
  useEffect(() => {
    const id = setInterval(() => setActiveQ((p) => (p + 1) % TESTIMONIALS.length), 4500);
    return () => clearInterval(id);
  }, []);

  /* Scroll reveal for section elements */
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.impact-stat',
        { opacity: 0, y: 50, scale: 0.88 },
        {
          opacity: 1,
          y:       0,
          scale:   1,
          stagger: 0.1,
          ease:    'power3.out',
          duration: 0.9,
          scrollTrigger: {
            trigger:       sectionRef.current,
            start:         'top 65%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        quoteRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y:       0,
          ease:    'power2.out',
          duration: 1,
          scrollTrigger: {
            trigger:       sectionRef.current,
            start:         'top 55%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  const t = TESTIMONIALS[activeQ];

  return (
    <section
      id="impact"
      ref={sectionRef}
      className="relative section-bg-transparent overflow-hidden"
    >
      {/* Background orbital rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        {[600, 900, 1200].map((r, i) => (
          <div
            key={i}
            className="absolute rounded-full border"
            style={{
              width:  r,
              height: r,
              borderColor: `rgba(${i === 0 ? '0,209,255' : i === 1 ? '122,92,255' : '110,247,255'},0.03)`,
              animation: `orbitRing ${18 + i * 6}s linear infinite`,
              animationDirection: i % 2 === 0 ? 'normal' : 'reverse',
            }}
          />
        ))}
      </div>

      <div className="max-w-[1280px] mx-auto px-16 py-36 relative">

        {/* Section label */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border mb-6"
            style={{ background: 'rgba(0,209,255,0.06)', borderColor: 'rgba(0,209,255,0.18)', color: '#00D1FF', fontSize: 10, fontWeight: 700, letterSpacing: '2.5px', textTransform: 'uppercase' }}
          >
            <span className="w-[5px] h-[5px] rounded-full bg-neon animate-pulse-dot" />
            Impact & Results
          </div>

          <h2
            className="text-[clamp(36px,4.5vw,62px)] font-bold tracking-[-2px] leading-[1.05]"
          >
            Numbers that{' '}
            <span className="grad-text">speak for themselves.</span>
          </h2>
        </motion.div>

        {/* Stat rings row */}
        <div className="flex flex-wrap justify-center gap-12 mb-24">
          {STATS.map((s, i) => (
            <div key={s.label} className="impact-stat">
              <StatRing
                number={s.number}
                suffix={s.suffix}
                label={s.label}
                color={STAT_COLORS[i]}
                delay={i * 0.12}
              />
            </div>
          ))}
        </div>

        {/* Quote showcase */}
        <div ref={quoteRef} className="max-w-[820px] mx-auto">
          <div
            className="relative p-10 rounded-2xl overflow-hidden"
            style={{
              background:  'rgba(255,255,255,0.015)',
              border:      '1px solid rgba(255,255,255,0.06)',
              backdropFilter: 'blur(20px)',
            }}
          >
            {/* Glow accent */}
            <div
              className="absolute top-0 left-0 right-0 h-px"
              style={{ background: 'linear-gradient(90deg,transparent,#00D1FF,#7A5CFF,transparent)', opacity: 0.4 }}
            />

            {/* Quote mark */}
            <div
              className="text-[72px] font-bold leading-none mb-4 font-inter"
              style={{
                background:          'linear-gradient(135deg,#00D1FF,#7A5CFF)',
                WebkitBackgroundClip:'text',
                WebkitTextFillColor: 'transparent',
                opacity:             0.4,
              }}
            >
              &ldquo;
            </div>

            {/* Rotating quote */}
            <div style={{ minHeight: 90 }}>
              <AnimatePresence mode="wait">
                <motion.p
                  key={activeQ}
                  className="font-inter text-[16px] leading-[1.85] text-off-white/80"
                  initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0,  filter: 'blur(0px)' }}
                  exit={{    opacity: 0, y: -20, filter: 'blur(6px)' }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  {t.quote}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Author */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`author-${activeQ}`}
                className="flex items-center gap-4 mt-8 pt-6 border-t border-white/[0.05]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{    opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                  style={{
                    background: `linear-gradient(135deg,${STAT_COLORS[activeQ % 4]},${STAT_COLORS[(activeQ + 1) % 4]})`,
                    boxShadow:  `0 0 18px rgba(0,209,255,0.22)`,
                  }}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="text-[14px] font-semibold">{t.name}</div>
                  <div className="text-[12px] text-muted font-inter">{t.role}</div>
                </div>

                {/* Stars */}
                <div
                  className="ml-auto text-sm tracking-[2px]"
                  style={{ color: '#00D1FF', filter: 'drop-shadow(0 0 4px #00D1FF)' }}
                >
                  ★★★★★
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Dot navigation */}
            <div className="flex justify-center gap-2 mt-7">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveQ(i)}
                  className="rounded-full cursor-none transition-all duration-300"
                  style={{
                    width:      i === activeQ ? 22 : 6,
                    height:     6,
                    background: i === activeQ ? '#00D1FF' : 'rgba(255,255,255,0.18)',
                    boxShadow:  i === activeQ ? '0 0 8px #00D1FF' : 'none',
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Achievement badges */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {[
            { label: '500+ Projects Delivered', icon: '🏆' },
            { label: 'ISO 27001 Certified', icon: '🔐' },
            { label: 'AWS Advanced Partner', icon: '☁' },
            { label: '24/7 Global Support', icon: '🌍' },
          ].map((badge) => (
            <div
              key={badge.label}
              className="flex items-center gap-2.5 px-5 py-2.5 rounded-full text-[11px] font-semibold font-inter"
              style={{
                background:  'rgba(255,255,255,0.02)',
                border:      '1px solid rgba(255,255,255,0.06)',
                color:       'rgba(245,247,250,0.65)',
              }}
            >
              <span>{badge.icon}</span>
              {badge.label}
            </div>
          ))}
        </motion.div>
      </div>

      <style>{`
        @keyframes orbitRing {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}
