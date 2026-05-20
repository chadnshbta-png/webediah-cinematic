'use client';
import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_ITEMS = [
  { label: 'About',        href: '#about'        },
  { label: 'Services',     href: '#services'     },
  { label: 'Process',      href: '#process'      },
  { label: 'Partners',     href: '#partners'     },
  { label: 'Pricing',      href: '#pricing'      },
  { label: 'Contact',      href: '#contact'      },
];

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function MobileMenu({ open, onClose }: Props) {
  // Lock scroll while open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const handleNav = (href: string) => {
    onClose();
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }, 400);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[800] flex flex-col items-center justify-center gap-7"
          style={{ background: 'rgba(5,5,5,0.97)', backdropFilter: 'blur(30px)' }}
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-6 right-7 text-2xl text-muted cursor-none hover:text-white transition-colors"
          >
            ✕
          </button>

          {NAV_ITEMS.map((item, i) => (
            <motion.button
              key={item.href}
              onClick={() => handleNav(item.href)}
              className="text-[28px] font-bold tracking-tight cursor-none hover:text-neon transition-colors"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
            >
              {item.label}
            </motion.button>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
