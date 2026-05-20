'use client';
import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';

export default function CustomCursor() {
  const dotRef  = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Skip cursor on touch devices — they have no pointer
    if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;

    const dot  = dotRef.current!;
    const ring = ringRef.current!;
    let rx = window.innerWidth / 2;
    let ry = window.innerHeight / 2;
    let mx = rx, my = ry;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      gsap.set(dot, { x: mx, y: my });
    };
    document.addEventListener('mousemove', onMove, { passive: true });

    // Smooth ring follows with lag
    const ticker = gsap.ticker.add(() => {
      rx += (mx - rx) * 0.13;
      ry += (my - ry) * 0.13;
      gsap.set(ring, { x: rx, y: ry });
    });

    // Expand ring on interactive elements
    const expand = () =>
      gsap.to(ring, { width: 56, height: 56, borderColor: '#7A5CFF', background: 'rgba(122,92,255,0.05)', duration: 0.3 });
    const shrink = () =>
      gsap.to(ring, { width: 38, height: 38, borderColor: 'rgba(0,209,255,0.35)', background: 'transparent', duration: 0.3 });

    document.querySelectorAll('a, button, [data-cursor-expand]').forEach((el) => {
      el.addEventListener('mouseenter', expand);
      el.addEventListener('mouseleave', shrink);
    });

    // Hide on leave / show on enter
    const hide = () => gsap.to([dot, ring], { opacity: 0, duration: 0.3 });
    const show = () => gsap.to([dot, ring], { opacity: 1, duration: 0.3 });
    document.addEventListener('mouseleave', hide);
    document.addEventListener('mouseenter', show);

    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', hide);
      document.removeEventListener('mouseenter', show);
      gsap.ticker.remove(ticker);
    };
  }, []);

  return (
    <>
      {/* Neon dot — hidden via CSS on touch devices */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full bg-neon pointer-events-none z-[99999] mix-blend-screen -translate-x-1/2 -translate-y-1/2"
        style={{ boxShadow: '0 0 14px #00D1FF, 0 0 28px rgba(0,209,255,0.5)' }}
      />
      {/* Trailing ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-[38px] h-[38px] rounded-full border pointer-events-none z-[99998] -translate-x-1/2 -translate-y-1/2 transition-colors"
        style={{ borderColor: 'rgba(0,209,255,0.35)' }}
      />
    </>
  );
}
