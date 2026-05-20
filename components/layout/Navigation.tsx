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
  const navRef    = useRef<HTMLElement>(null);
  const [solid, setSolid]           = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    gsap.from(navRef.current, { y: -60, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.2 });
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    setTimeout(() => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' }), 200);
  };

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-[900] flex items-center justify-between transition-all duration-500
          ${solid
            ? 'px-4 sm:px-6 lg:px-12 py-3 bg-bg/85 backdrop-blur-2xl border-b border-white/[0.06]'
            : 'px-4 sm:px-6 lg:px-12 py-4 sm:py-5 bg-transparent border-b border-transparent'
          }`}
      >
        {/* Logo */}
        <a
          href="#"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="text-[18px] sm:text-[20px] font-bold tracking-tight"
          style={{
            background:          'linear-gradient(135deg, #F5F7FA 30%, #00D1FF)',
            WebkitBackgroundClip:'text',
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

        {/* Desktop CTA */}
        <button
          onClick={() => scrollTo('#contact')}
          className="hidden lg:block px-5 py-2.5 rounded-full text-[12px] font-semibold cursor-none text-white transition-all duration-300 hover:-translate-y-0.5"
          style={{ background: 'linear-gradient(135deg, #7A5CFF, #00D1FF)', boxShadow: '0 0 24px rgba(0,209,255,0.2)' }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 40px rgba(0,209,255,0.45)')}
          onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 24px rgba(0,209,255,0.2)')}
        >
          Get Started
        </button>

        {/* Mobile CTA (compact) + Hamburger */}
        <div className="lg:hidden flex items-center gap-3">
          <button
            onClick={() => scrollTo('#contact')}
            className="text-[11px] font-semibold px-3.5 py-1.5 rounded-full text-white"
            style={{ background: 'linear-gradient(135deg,#7A5CFF,#00D1FF)' }}
          >
            Get Started
          </button>

          <button
            onClick={() => setMobileOpen(true)}
            className="flex flex-col gap-[5px] p-2 -mr-1 rounded-lg transition-colors active:bg-white/5"
            aria-label="Open navigation"
          >
            <span className="block w-[22px] h-[1.5px] bg-white rounded-full transition-all" />
            <span className="block w-[22px] h-[1.5px] bg-white rounded-full transition-all" />
            <span className="block w-[14px] h-[1.5px] bg-white/60 rounded-full transition-all" />
          </button>
        </div>
      </nav>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} links={NAV_LINKS} onNav={scrollTo} />
    </>
  );
}
