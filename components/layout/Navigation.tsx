'use client';
import { useEffect, useRef, useState } from 'react';
import { gsap } from '@/lib/gsap';
import MobileMenu from './MobileMenu';

const NAV_LINKS = [
  { label: 'About',    href: '#about'    },
  { label: 'Services', href: '#services' },
  { label: 'Process',  href: '#process'  },
  { label: 'Partners', href: '#partners' },
  { label: 'Pricing',  href: '#pricing'  },
  { label: 'Contact',  href: '#contact'  },
];

export default function Navigation() {
  const navRef     = useRef<HTMLElement>(null);
  const [solid, setSolid]   = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Entrance animation
  useEffect(() => {
    gsap.from(navRef.current, {
      y: -60, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.2,
    });
  }, []);

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-[900] flex items-center justify-between transition-all duration-500
          ${solid
            ? 'px-16 py-3.5 bg-bg/80 backdrop-blur-2xl border-b border-white/[0.06]'
            : 'px-16 py-5 bg-transparent border-b border-transparent'
          }`}
      >
        {/* Logo */}
        <a
          href="#"
          className="text-[20px] font-bold tracking-tight cursor-none"
          style={{
            background: 'linear-gradient(135deg, #F5F7FA 30%, #00D1FF)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          WEB<span style={{ WebkitTextFillColor: '#00D1FF' }}>EDIAH</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden lg:flex gap-8 list-none">
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <button
                onClick={() => scrollTo(item.href)}
                className="text-[11px] font-medium tracking-[1px] uppercase text-muted hover:text-white transition-colors cursor-none"
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button
          onClick={() => scrollTo('#contact')}
          className="hidden lg:block px-5 py-2.5 rounded-full text-[12px] font-semibold cursor-none text-white transition-all duration-300 hover:-translate-y-0.5"
          style={{
            background:  'linear-gradient(135deg, #7A5CFF, #00D1FF)',
            boxShadow:   '0 0 24px rgba(0,209,255,0.2)',
          }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 40px rgba(0,209,255,0.45)')}
          onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 24px rgba(0,209,255,0.2)')}
        >
          Get Started
        </button>

        {/* Hamburger */}
        <button
          onClick={() => setMobileOpen(true)}
          className="lg:hidden flex flex-col gap-[5px] cursor-none p-1"
          aria-label="Open menu"
        >
          <span className="block w-5 h-[1.5px] bg-white" />
          <span className="block w-5 h-[1.5px] bg-white" />
          <span className="block w-3 h-[1.5px] bg-white" />
        </button>
      </nav>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
