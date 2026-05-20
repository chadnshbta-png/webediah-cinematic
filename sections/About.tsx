'use client';
import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from '@/lib/gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { STATS } from '@/lib/siteData';
import SectionHeader from '@/components/ui/SectionHeader';
import GlassCard from '@/components/ui/GlassCard';

const HOLO_CARDS = [
  {
    icon: '☁',
    title: 'Cloud Infrastructure',
    desc:  'Enterprise-grade cloud with 99.99% uptime and global CDN.',
    barColor:    'linear-gradient(90deg,#00D1FF,transparent)',
    borderColor: 'rgba(0,209,255,0.12)',
    float: 0,
    pos:   'top-0 right-0',
    w:     'w-[265px]',
  },
  {
    icon: '⚡',
    title: 'AI-Powered Dev',
    desc:  'Cutting-edge development powered by the latest AI and automation.',
    barColor:    'linear-gradient(90deg,#7A5CFF,transparent)',
    borderColor: 'rgba(122,92,255,0.15)',
    float: 1,
    pos:   'top-[155px] left-0',
    w:     'w-[245px]',
  },
  {
    icon: '🔒',
    title: 'Security First',
    desc:  'Military-grade protocols protecting your digital assets 24/7.',
    barColor:    'linear-gradient(90deg,#6EF7FF,transparent)',
    borderColor: 'rgba(110,247,255,0.12)',
    float: 2,
    pos:   'bottom-0 right-8',
    w:     'w-[225px]',
  },
] as const;

const floatAnims = ['animate-float-1', 'animate-float-2', 'animate-float-3'];

/* Split text into word spans for reveal */
function SplitWords({ text, className }: { text: string; className?: string }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(' ').map((word, i) => (
        <span
          key={i}
          className="about-word inline-block mr-[0.32em] overflow-hidden"
          style={{ verticalAlign: 'bottom' }}
        >
          <span className="about-word-inner inline-block will-change-transform">{word}</span>
        </span>
      ))}
    </span>
  );
}

export default function About() {
  const sectionRef  = useRef<HTMLElement>(null);
  const statsRef    = useRef<HTMLDivElement>(null);
  const textBlockRef = useRef<HTMLDivElement>(null);
  const streakRefs  = useRef<(HTMLDivElement | null)[]>([]);

  /* ── Scroll-driven text reveal ── */
  useEffect(() => {
    const ctx = gsap.context(() => {
      const words = textBlockRef.current?.querySelectorAll<HTMLElement>('.about-word-inner');
      if (words?.length) {
        gsap.fromTo(
          words,
          { y: '110%', opacity: 0, filter: 'blur(8px)' },
          {
            y: '0%',
            opacity: 1,
            filter: 'blur(0px)',
            stagger: 0.045,
            ease: 'power3.out',
            duration: 0.9,
            scrollTrigger: {
              trigger: textBlockRef.current,
              start:   'top 70%',
              end:     'bottom 30%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      /* Light streaks */
      streakRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { scaleX: 0, opacity: 0 },
          {
            scaleX:  1,
            opacity: 1,
            duration: 1.1,
            ease:    'power3.out',
            delay:   i * 0.15,
            scrollTrigger: {
              trigger:       textBlockRef.current,
              start:         'top 65%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });

      /* Holo-card parallax */
      gsap.to('#hc-0', { y: -40, ease: 'none', scrollTrigger: { trigger: '#about', start: 'top bottom', end: 'bottom top', scrub: 1.5 } });
      gsap.to('#hc-1', { y: -70, ease: 'none', scrollTrigger: { trigger: '#about', start: 'top bottom', end: 'bottom top', scrub: 2.2 } });
      gsap.to('#hc-2', { y: -30, ease: 'none', scrollTrigger: { trigger: '#about', start: 'top bottom', end: 'bottom top', scrub: 1   } });
    });

    return () => ctx.revert();
  }, []);

  /* ── Counter animation ── */
  useEffect(() => {
    if (!statsRef.current) return;
    const els = statsRef.current.querySelectorAll<HTMLElement>('[data-count]');
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el     = e.target as HTMLElement;
          const target = Number(el.dataset.count);
          const suf    = el.dataset.suf ?? '';
          if (!target) return;
          const proxy = { val: 0 };
          gsap.to(proxy, {
            val:      target,
            duration: 2.2,
            ease:     'power2.out',
            onUpdate:  () => { el.textContent = Math.floor(proxy.val) + suf; },
            onComplete:() => { el.textContent = target + suf; },
          });
          obs.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const fadeUp = (delay = 0) => ({
    initial:     { opacity: 0, y: 50, filter: 'blur(8px)' },
    whileInView: { opacity: 1, y: 0,  filter: 'blur(0px)' },
    viewport:    { once: true, margin: '-80px' },
    transition:  { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const, delay },
  });

  return (
    <section id="about" ref={sectionRef} className="relative section-bg-transparent">
      <div className="max-w-[1280px] mx-auto px-16 py-36">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">

          {/* ── Text side ── */}
          <div>
            <motion.div {...fadeUp(0)}>
              <SectionHeader
                chip="About Webediah"
                title="Technology that transforms your vision."
                highlight="transforms"
              />
            </motion.div>

            {/* Light streaks behind paragraph */}
            <div className="relative mt-5" ref={textBlockRef}>
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  ref={(el) => { streakRefs.current[i] = el; }}
                  className="absolute left-0 h-px pointer-events-none origin-left"
                  style={{
                    top:       `${22 + i * 28}%`,
                    width:     `${55 - i * 8}%`,
                    background:`linear-gradient(90deg,${i === 0 ? '#00D1FF' : i === 1 ? '#7A5CFF' : '#6EF7FF'},transparent)`,
                    opacity:   0.18,
                    transform: 'scaleX(0)',
                  }}
                />
              ))}

              <p className="font-inter text-[15px] leading-[1.85] text-muted max-w-lg relative z-10">
                <SplitWords text="Whether you own a store, office, startup project, or large professional company, Webediah provides complete technology solutions through an expert team covering hosting, cloud infrastructure, development, marketing, and technical support." />
              </p>
            </div>

            {/* Stats */}
            <div ref={statsRef} className="grid grid-cols-2 gap-4 mt-10">
              {STATS.map((s, i) => (
                <motion.div
                  key={s.label}
                  {...fadeUp(0.15 + i * 0.07)}
                  className="p-6 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:border-neon/20 transition-colors duration-400 group"
                >
                  <div
                    className="text-[38px] font-bold tracking-[-1px]"
                    style={{
                      background:          'linear-gradient(135deg,#00D1FF,#7A5CFF)',
                      WebkitBackgroundClip:'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                    data-count={s.number || undefined}
                    data-suf={s.suffix}
                  >
                    {s.suffix === '24/7' ? '24/7' : `0${s.suffix}`}
                  </div>
                  <div className="text-[12px] text-muted mt-1">{s.label}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ── Holographic cards ── */}
          <motion.div
            className="relative h-[440px] hidden lg:block"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          >
            {HOLO_CARDS.map((card, i) => (
              <div
                key={card.title}
                id={`hc-${i}`}
                className={`absolute ${card.pos} ${card.w} ${floatAnims[card.float]}`}
              >
                <GlassCard
                  className="p-7"
                  glowColor={(['neon', 'purple', 'cyan'] as const)[i]}
                  borderOverride={card.borderColor}
                >
                  <div
                    className="w-9 h-9 rounded-[10px] flex items-center justify-center text-lg mb-3.5"
                    style={{ background: `rgba(${i === 0 ? '0,209,255' : i === 1 ? '122,92,255' : '110,247,255'},.09)` }}
                  >
                    {card.icon}
                  </div>
                  <h4 className="text-[13px] font-semibold mb-2">{card.title}</h4>
                  <p className="font-inter text-[11px] text-muted leading-[1.65]">{card.desc}</p>
                  <div className="h-[3px] rounded-sm mt-3.5" style={{ background: card.barColor }} />
                </GlassCard>
              </div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
