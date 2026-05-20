'use client';
import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function CinematicIntro() {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef  = useRef<HTMLDivElement>(null);
  const textRef    = useRef<HTMLDivElement>(null);
  const glowRef    = useRef<HTMLDivElement>(null);
  const ringsRef   = useRef<HTMLDivElement>(null);
  const canvasRef  = useRef<HTMLCanvasElement>(null);
  const rafRef     = useRef<number>(0);

  /* ── Particle canvas ── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const COLORS = ['#00D1FF', '#7A5CFF', '#6EF7FF'];
    type P = { orbit: number; angle: number; speed: number; size: number; alpha: number; color: string };

    const particles: P[] = Array.from({ length: 220 }, () => ({
      orbit:  80 + Math.random() * 420,
      angle:  Math.random() * Math.PI * 2,
      speed:  (Math.random() * 0.0018 + 0.0004) * (Math.random() > 0.5 ? 1 : -1),
      size:   Math.random() * 2.2 + 0.4,
      alpha:  Math.random() * 0.65 + 0.1,
      color:  COLORS[Math.floor(Math.random() * 3)],
    }));

    let frame = 0;
    const draw = () => {
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width  / 2;
      const cy = canvas.height / 2;

      /* Ambient halo */
      const halo = ctx.createRadialGradient(cx, cy, 0, cx, cy, 380);
      halo.addColorStop(0,   'rgba(0,209,255,0.028)');
      halo.addColorStop(0.5, 'rgba(122,92,255,0.018)');
      halo.addColorStop(1,   'transparent');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.angle += p.speed;
        const x = cx + Math.cos(p.angle) * p.orbit + Math.sin(frame * 0.003 + p.angle) * 14;
        const y = cy + Math.sin(p.angle) * p.orbit + Math.cos(frame * 0.0022 + p.angle) * 9;

        ctx.save();
        ctx.globalAlpha = p.alpha * (0.55 + 0.45 * Math.sin(frame * 0.018 + p.angle));
        ctx.shadowBlur  = 10;
        ctx.shadowColor = p.color;
        ctx.fillStyle   = p.color;
        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      /* Neural connection lines */
      for (let i = 0; i < particles.length; i++) {
        const pi = particles[i];
        const xi = cx + Math.cos(pi.angle) * pi.orbit;
        const yi = cy + Math.sin(pi.angle) * pi.orbit;
        for (let j = i + 1; j < particles.length; j++) {
          const pj = particles[j];
          const xj = cx + Math.cos(pj.angle) * pj.orbit;
          const yj = cy + Math.sin(pj.angle) * pj.orbit;
          const d  = Math.hypot(xi - xj, yi - yj);
          if (d < 70) {
            ctx.save();
            ctx.globalAlpha = (1 - d / 70) * 0.07;
            ctx.strokeStyle = '#00D1FF';
            ctx.lineWidth   = 0.4;
            ctx.beginPath();
            ctx.moveTo(xi, yi);
            ctx.lineTo(xj, yj);
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  /* ── Scroll-driven exit animation ── */
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger:  sectionRef.current,
          start:    'top top',
          end:      'bottom top',
          scrub:    1.8,
        },
      });

      /* Text: massive zoom-out + fade */
      tl.to(textRef.current, {
        scale:  0.08,
        opacity: 0,
        filter: 'blur(24px)',
        ease:   'power2.in',
        duration: 1,
      }, 0);

      /* Glow expands and fades */
      tl.to(glowRef.current, {
        scale:   2.8,
        opacity: 0,
        ease:    'power1.in',
        duration: 1,
      }, 0);

      /* Rings expand outward */
      tl.to(ringsRef.current, {
        scale:   3.5,
        opacity: 0,
        ease:    'power1.in',
        duration: 1,
      }, 0.04);

      /* Background fades to transparent, revealing 3D world */
      tl.to(stickyRef.current, {
        backgroundColor: 'rgba(5,5,5,0)',
        ease:   'power1.in',
        duration: 0.8,
      }, 0.2);
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="intro" style={{ height: '260vh', position: 'relative', zIndex: 20 }}>
      <div
        ref={stickyRef}
        style={{
          position:       'sticky',
          top:            0,
          height:         '100vh',
          width:          '100%',
          overflow:       'hidden',
          display:        'flex',
          alignItems:     'center',
          justifyContent: 'center',
          backgroundColor: '#050505',
        }}
      >
        {/* Particle canvas */}
        <canvas
          ref={canvasRef}
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1 }}
        />

        {/* Energy rings */}
        <div
          ref={ringsRef}
          style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', zIndex: 2 }}
        >
          {[240, 360, 500, 660, 820].map((r, i) => (
            <div
              key={i}
              style={{
                position:     'absolute',
                width:        r,
                height:       r,
                borderRadius: '50%',
                border:       `1px solid rgba(${i % 2 === 0 ? '0,209,255' : '122,92,255'}, ${0.055 - i * 0.008})`,
                animation:    `introRing ${5 + i * 0.9}s ease-in-out infinite`,
                animationDelay: `${i * 0.5}s`,
              }}
            />
          ))}
          {/* Horizontal + vertical cross lines */}
          <div style={{ position: 'absolute', width: '60vw', height: 1, background: 'linear-gradient(90deg,transparent,rgba(0,209,255,0.06),transparent)' }} />
          <div style={{ position: 'absolute', height: '50vh', width: 1, background: 'linear-gradient(180deg,transparent,rgba(0,209,255,0.06),transparent)' }} />
        </div>

        {/* Ambient glow */}
        <div
          ref={glowRef}
          style={{
            position:     'absolute',
            width:        '55vw',
            height:       '45vh',
            borderRadius: '50%',
            background:   'radial-gradient(ellipse, rgba(0,209,255,0.07) 0%, rgba(122,92,255,0.05) 45%, transparent 70%)',
            filter:       'blur(50px)',
            pointerEvents:'none',
            zIndex:       3,
          }}
        />

        {/* WEBEDIAH text stack */}
        <div
          ref={textRef}
          style={{ position: 'relative', textAlign: 'center', zIndex: 10, willChange: 'transform, opacity, filter' }}
        >
          <div style={{
            fontSize:       9,
            fontWeight:     700,
            letterSpacing:  '6px',
            textTransform:  'uppercase',
            color:          'rgba(0,209,255,0.55)',
            marginBottom:   28,
            fontFamily:     'var(--font-inter)',
          }}>
            SYSTEM INITIALIZATION ◈ v4.7.0
          </div>

          <div style={{ position: 'relative', display: 'inline-block' }}>
            {/* Chromatic glow layers */}
            {[
              { blur: 22, opacity: 0.2, color: '#00D1FF', offset: [0, 0] },
              { blur:  8, opacity: 0.28, color: '#7A5CFF', offset: [3, -2] },
              { blur:  2, opacity: 0.12, color: '#6EF7FF', offset: [-2, 1] },
            ].map((g, i) => (
              <div
                key={i}
                aria-hidden
                style={{
                  position:       'absolute',
                  inset:          0,
                  fontSize:       'clamp(70px,13.5vw,178px)',
                  fontWeight:     900,
                  letterSpacing:  '-5px',
                  color:          g.color,
                  filter:         `blur(${g.blur}px)`,
                  opacity:        g.opacity,
                  userSelect:     'none',
                  transform:      `translate(${g.offset[0]}px,${g.offset[1]}px)`,
                  pointerEvents:  'none',
                }}
              >
                WEBEDIAH
              </div>
            ))}

            <h1
              style={{
                fontSize:            'clamp(70px,13.5vw,178px)',
                fontWeight:          900,
                letterSpacing:       '-5px',
                background:          'linear-gradient(145deg, #F5F7FA 0%, #00D1FF 30%, #7A5CFF 62%, #6EF7FF 100%)',
                WebkitBackgroundClip:'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip:      'text',
                position:            'relative',
                margin:              0,
              }}
            >
              WEBEDIAH
            </h1>
          </div>

          {/* Scan line under text */}
          <div style={{
            width:      '80%',
            height:     1,
            margin:     '22px auto 0',
            background: 'linear-gradient(90deg,transparent,#00D1FF,#7A5CFF,transparent)',
            opacity:    0.45,
          }} />

          <div style={{
            marginTop:    18,
            fontSize:     'clamp(10px,1vw,13px)',
            fontWeight:   400,
            letterSpacing:'5px',
            textTransform:'uppercase',
            color:        'rgba(156,163,175,0.45)',
            fontFamily:   'var(--font-inter)',
          }}>
            Advanced Technology Solutions
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position:  'absolute',
          bottom:    40,
          left:      '50%',
          transform: 'translateX(-50%)',
          display:   'flex',
          flexDirection:'column',
          alignItems:'center',
          gap:       8,
          opacity:   0.38,
          zIndex:    10,
        }}>
          <div style={{ width: 1, height: 48, background: 'linear-gradient(#00D1FF,transparent)', animation: 'introPipe 2s ease infinite' }} />
          <span style={{ fontSize: 9, letterSpacing: '3px', textTransform: 'uppercase', color: '#9CA3AF', fontFamily: 'var(--font-inter)' }}>
            Scroll to Enter
          </span>
        </div>
      </div>

      <style>{`
        @keyframes introRing {
          0%,100% { opacity:0.5; transform:scale(1); }
          50%      { opacity:1;   transform:scale(1.035); }
        }
        @keyframes introPipe {
          0%   { transform:scaleY(0); transform-origin:top; }
          50%  { transform:scaleY(1); transform-origin:top; }
          51%  { transform:scaleY(1); transform-origin:bottom; }
          100% { transform:scaleY(0); transform-origin:bottom; }
        }
      `}</style>
    </section>
  );
}
