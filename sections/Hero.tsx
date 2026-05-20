'use client';
import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import GlowButton from '@/components/ui/GlowButton';

export default function Hero() {
  const sectionRef  = useRef<HTMLElement>(null);
  const titleRef    = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const btnsRef     = useRef<HTMLDivElement>(null);
  const scrollRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!titleRef.current || !subtitleRef.current || !btnsRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start:   'top top',
        end:     'bottom top',
        scrub:   1.2,
      },
    });

    tl.to(titleRef.current,    { scale: 0.88, y: -80, opacity: 0, filter: 'blur(12px)' }, 0)
      .to(subtitleRef.current, { y: -50,      opacity: 0, filter: 'blur(8px)' },           0.05)
      .to(btnsRef.current,     { y: -30,      opacity: 0 },                                0.1)
      .to(scrollRef.current,   { opacity: 0 },                                             0);

    return () => ScrollTrigger.getAll().forEach((st) => st.kill());
  }, []);

  const scrollToServices = () =>
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  const scrollToContact = () =>
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });

  const container = {
    hidden:  {},
    visible: { transition: { staggerChildren: 0.15, delayChildren: 0.3 } },
  };
  const item = {
    hidden:  { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const } },
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      <motion.div
        className="text-center w-full max-w-[950px] px-4 sm:px-8 relative z-10"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div variants={item} className="flex justify-center mb-6 sm:mb-8">
          <div
            className="inline-flex items-center gap-2 px-4 sm:px-5 py-1.5 sm:py-2 rounded-full border"
            style={{
              background:    'rgba(0,209,255,0.06)',
              borderColor:   'rgba(0,209,255,0.18)',
              color:         '#00D1FF',
              fontSize:      'clamp(8px,2vw,10px)',
              fontWeight:    700,
              letterSpacing: '2.5px',
              textTransform: 'uppercase',
            }}
          >
            <span
              className="w-[5px] h-[5px] rounded-full bg-neon flex-shrink-0"
              style={{ animation: 'pulseDot 2s ease infinite', boxShadow: '0 0 0 0 rgba(0,209,255,0.6)' }}
            />
            <span className="hidden sm:inline">Next-Generation Technology Solutions</span>
            <span className="sm:hidden">Technology Solutions</span>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          ref={titleRef}
          variants={item}
          className="font-bold leading-[1.04] tracking-[-2px] sm:tracking-[-3px] mb-5 sm:mb-7"
          style={{ fontSize: 'clamp(36px,6.5vw,92px)' }}
          data-gsap
        >
          This is where all your
          <br />
          <span className="grad-text">business dreams</span>
          <br />
          come true.
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          ref={subtitleRef}
          variants={item}
          className="font-inter leading-[1.75] sm:leading-[1.8] text-muted max-w-[580px] mx-auto mb-8 sm:mb-12 px-2"
          style={{ fontSize: 'clamp(13px,1.6vw,18px)' }}
          data-gsap
        >
          Whether you own a startup, ecommerce platform, or enterprise company, Webediah delivers
          complete technology solutions powered by innovation and advanced development.
        </motion.p>

        {/* CTAs */}
        <motion.div
          ref={btnsRef}
          variants={item}
          className="flex gap-3 sm:gap-4 justify-center flex-wrap"
          data-gsap
        >
          <GlowButton variant="primary" onClick={scrollToServices}>
            Explore Services
          </GlowButton>
          <GlowButton variant="secondary" onClick={scrollToContact}>
            Start Your Project
          </GlowButton>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        ref={scrollRef}
        className="absolute bottom-8 sm:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
      >
        <div
          className="w-px h-10 sm:h-12 animate-scroll-pipe"
          style={{ background: 'linear-gradient(#00D1FF,transparent)' }}
        />
        <span className="text-[9px] tracking-[3px] uppercase" style={{ color: 'rgba(156,163,175,0.5)' }}>
          Scroll
        </span>
      </motion.div>
    </section>
  );
}
