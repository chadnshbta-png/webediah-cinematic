'use client';
import { PARTNERS } from '@/lib/siteData';

// Duplicated list for seamless infinite loop
const ITEMS = [...PARTNERS, ...PARTNERS];

export default function Partners() {
  return (
    <section
      id="partners"
      className="py-20 overflow-hidden"
      style={{ background: 'rgba(11,15,23,0.85)', backdropFilter: 'blur(4px)' }}
    >
      <p
        className="text-center mb-11"
        style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '3px', textTransform: 'uppercase', color: 'rgba(156,163,175,0.45)' }}
      >
        Trusted by forward-thinking companies worldwide
      </p>

      {/* Marquee */}
      <div className="relative">
        {/* Fade edges */}
        <div
          className="absolute left-0 top-0 bottom-0 w-44 pointer-events-none z-10"
          style={{ background: 'linear-gradient(90deg,rgba(11,15,23,0.85),transparent)' }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-44 pointer-events-none z-10"
          style={{ background: 'linear-gradient(-90deg,rgba(11,15,23,0.85),transparent)' }}
        />

        <div
          className="flex w-max animate-marquee hover:[animation-play-state:paused]"
        >
          {ITEMS.map((name, i) => (
            <div
              key={i}
              className="flex items-center gap-2.5 px-11 py-4 cursor-none group border-r border-white/[0.04] whitespace-nowrap"
              style={{ color: 'rgba(255,255,255,0.2)', fontSize: '17px', fontWeight: 700, letterSpacing: '-0.2px' }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.color = '#F5F7FA';
                (e.currentTarget as HTMLDivElement).style.textShadow = '0 0 24px #00D1FF';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.color = 'rgba(255,255,255,0.2)';
                (e.currentTarget as HTMLDivElement).style.textShadow = 'none';
              }}
            >
              <span
                className="w-[5px] h-[5px] rounded-full flex-shrink-0 transition-all duration-300"
                style={{ background: 'rgba(0,209,255,0.25)' }}
              />
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
