'use client';
import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from '@/lib/gsap';
import { TESTIMONIALS } from '@/lib/siteData';
import SectionHeader from '@/components/ui/SectionHeader';
import GlassCard from '@/components/ui/GlassCard';

const AVATAR_GRADS = [
  'linear-gradient(135deg,#7A5CFF,#00D1FF)',
  'linear-gradient(135deg,#00D1FF,#6EF7FF)',
  'linear-gradient(135deg,#6EF7FF,#7A5CFF)',
  'linear-gradient(135deg,#7A5CFF,#00D1FF)',
  'linear-gradient(135deg,#00D1FF,#7A5CFF)',
];

export default function Testimonials() {
  const [idx, setIdx] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const autoRef  = useRef<ReturnType<typeof setInterval>>();

  const goTo = useCallback((i: number) => {
    const next = (i + TESTIMONIALS.length) % TESTIMONIALS.length;
    setIdx(next);
    if (trackRef.current) {
      const cardW = (trackRef.current.children[0] as HTMLElement)?.offsetWidth ?? 390;
      gsap.to(trackRef.current, { x: -next * (cardW + 20), duration: 0.65, ease: 'power3.out' });
    }
  }, []);

  const resetAuto = useCallback(() => {
    clearInterval(autoRef.current);
    autoRef.current = setInterval(() => setIdx((prev) => { goTo(prev + 1); return prev; }), 5000);
  }, [goTo]);

  useEffect(() => {
    resetAuto();
    return () => clearInterval(autoRef.current);
  }, [resetAuto]);

  const handleNav = (dir: number) => { goTo(idx + dir); resetAuto(); };

  return (
    <section id="testimonials" className="relative section-bg-transparent">
      <div className="max-w-[1280px] mx-auto px-16 py-36">

        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <SectionHeader
            chip="Client Stories"
            title="Trusted by builders around the world."
            highlight="around the world."
            centered
          />
        </motion.div>

        {/* Carousel */}
        <motion.div
          className="overflow-hidden"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
        >
          <div ref={trackRef} className="flex gap-5" style={{ willChange: 'transform' }}>
            {TESTIMONIALS.map((t, i) => (
              <div
                key={t.id}
                className="min-w-[380px] flex-shrink-0 transition-all duration-500"
              >
                <GlassCard
                  className={`p-10 h-full ${i === idx ? 'border-neon/20 shadow-[0_0_48px_rgba(0,209,255,0.05)]' : ''}`}
                  glowColor="neon"
                >
                  {/* Stars */}
                  <div
                    className="mb-5 tracking-[2px] text-sm"
                    style={{ color: '#00D1FF', filter: 'drop-shadow(0 0 4px #00D1FF)' }}
                  >
                    ★★★★★
                  </div>

                  <p className="font-inter text-[14px] leading-[1.8] text-off-white/80 mb-7">
                    &ldquo;{t.quote}&rdquo;
                  </p>

                  <div className="flex items-center gap-3.5">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                      style={{ background: AVATAR_GRADS[i % AVATAR_GRADS.length], boxShadow: '0 0 16px rgba(0,209,255,0.2)' }}
                    >
                      {t.initials}
                    </div>
                    <div>
                      <div className="text-[13px] font-semibold">{t.name}</div>
                      <div className="text-[11px] text-muted">{t.role}</div>
                    </div>
                  </div>
                </GlassCard>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4 mt-11">
          <button
            onClick={() => handleNav(-1)}
            className="w-10 h-10 rounded-full flex items-center justify-center text-sm cursor-none transition-all duration-300 border border-white/[0.09] bg-white/[0.04] hover:border-neon hover:bg-neon/10 hover:shadow-[0_0_16px_rgba(0,209,255,0.2)]"
          >
            ←
          </button>

          <div className="flex gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => { goTo(i); resetAuto(); }}
                className="h-[6px] rounded-[3px] cursor-none transition-all duration-300"
                style={{
                  width:      i === idx ? '22px' : '6px',
                  background: i === idx ? '#00D1FF' : 'rgba(255,255,255,0.18)',
                  boxShadow:  i === idx ? '0 0 8px #00D1FF' : 'none',
                }}
              />
            ))}
          </div>

          <button
            onClick={() => handleNav(1)}
            className="w-10 h-10 rounded-full flex items-center justify-center text-sm cursor-none transition-all duration-300 border border-white/[0.09] bg-white/[0.04] hover:border-neon hover:bg-neon/10 hover:shadow-[0_0_16px_rgba(0,209,255,0.2)]"
          >
            →
          </button>
        </div>

      </div>
    </section>
  );
}
