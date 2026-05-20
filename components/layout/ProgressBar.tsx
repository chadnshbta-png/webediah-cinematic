'use client';
import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';

export default function ProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current!;
    const update = () => {
      const total = document.body.scrollHeight - window.innerHeight;
      const pct   = total > 0 ? (window.scrollY / total) * 100 : 0;
      gsap.set(bar, { width: `${pct}%` });
    };
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <div
      ref={barRef}
      className="fixed top-0 left-0 h-[2px] z-[9999] pointer-events-none"
      style={{
        background: 'linear-gradient(90deg, #7A5CFF, #00D1FF, #6EF7FF)',
        boxShadow:  '0 0 8px rgba(0,209,255,0.6)',
        width:      '0%',
      }}
    />
  );
}
