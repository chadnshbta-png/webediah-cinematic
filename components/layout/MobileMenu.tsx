'use client';
import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  open:    boolean;
  onClose: () => void;
  links:   { label: string; href: string }[];
  onNav:   (href: string) => void;
}

const SOCIAL = ['𝕏', 'in', 'f'];

export default function MobileMenu({ open, onClose, links, onNav }: Props) {
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[800] flex flex-col overflow-hidden"
          style={{ background: 'rgba(5,5,5,0.96)', backdropFilter: 'blur(40px)' }}
          initial={{ clipPath: 'inset(0 0 100% 0)', opacity: 0 }}
          animate={{ clipPath: 'inset(0 0 0% 0)',   opacity: 1 }}
          exit={{    clipPath: 'inset(0 0 100% 0)', opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Ambient glow */}
          <div
            className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[40vw] rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(ellipse,rgba(0,209,255,0.06) 0%,rgba(122,92,255,0.04) 50%,transparent 70%)', filter: 'blur(30px)' }}
          />

          {/* Horizontal rule top */}
          <motion.div
            className="absolute top-0 left-0 right-0 h-px"
            style={{ background: 'linear-gradient(90deg,transparent,#00D1FF,#7A5CFF,transparent)' }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />

          {/* Header bar */}
          <div className="flex items-center justify-between px-6 pt-5 pb-4">
            <span
              className="text-[18px] font-bold tracking-tight"
              style={{
                background: 'linear-gradient(135deg,#F5F7FA 30%,#00D1FF)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor:  'transparent',
              }}
            >
              WEB<span style={{ WebkitTextFillColor: '#00D1FF' }}>EDIAH</span>
            </span>

            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full flex items-center justify-center border border-white/10 bg-white/[0.04] transition-colors active:bg-white/10"
              aria-label="Close menu"
            >
              <span className="text-[18px] text-muted leading-none">✕</span>
            </button>
          </div>

          {/* Nav items */}
          <nav className="flex-1 flex flex-col justify-center px-8 gap-1">
            {links.map((item, i) => (
              <motion.button
                key={item.href}
                onClick={() => onNav(item.href)}
                className="group flex items-center justify-between w-full py-4 border-b border-white/[0.05] text-left last:border-b-0"
                initial={{ opacity: 0, x: -32 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="text-[28px] sm:text-[34px] font-bold tracking-tight text-white group-active:text-neon transition-colors">
                  {item.label}
                </span>
                <span
                  className="text-[20px] opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-[-8px] group-hover:translate-x-0"
                  style={{ color: '#00D1FF' }}
                >
                  →
                </span>
              </motion.button>
            ))}
          </nav>

          {/* Footer */}
          <motion.div
            className="px-8 pb-10 pt-4 flex items-center justify-between"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55 }}
          >
            <div className="text-[11px] text-muted font-inter">info@webediah.com</div>
            <div className="flex gap-2.5">
              {SOCIAL.map((icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-8 h-8 rounded-full flex items-center justify-center text-[12px] text-muted border border-white/[0.08] bg-white/[0.03] transition-colors active:bg-neon/10 active:border-neon/30"
                >
                  {icon}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Horizontal rule bottom */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-px"
            style={{ background: 'linear-gradient(90deg,transparent,#7A5CFF,#00D1FF,transparent)' }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
