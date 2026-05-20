'use client';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import React from 'react';

interface GlowButtonProps {
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export default function GlowButton({
  variant = 'primary',
  children,
  className,
  onClick,
  type = 'button',
  disabled,
}: GlowButtonProps) {
  const sharedMotion = {
    whileHover: { y: -3 } as const,
    whileTap:   { scale: 0.97 } as const,
    transition: { type: 'spring' as const, stiffness: 400, damping: 30 },
  };

  if (variant === 'primary') {
    return (
      <motion.button
        {...sharedMotion}
        type={type}
        disabled={disabled}
        onClick={onClick}
        className={cn(
          'relative px-8 py-4 rounded-full overflow-hidden cursor-none',
          'text-white font-semibold text-sm tracking-wide',
          className
        )}
        style={{
          background: 'linear-gradient(135deg, #7A5CFF, #00D1FF)',
          boxShadow:  '0 0 40px rgba(0,209,255,0.22), 0 0 80px rgba(122,92,255,0.12)',
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLButtonElement).style.boxShadow =
            '0 0 60px rgba(0,209,255,0.42), 0 0 120px rgba(122,92,255,0.2)';
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLButtonElement).style.boxShadow =
            '0 0 40px rgba(0,209,255,0.22), 0 0 80px rgba(122,92,255,0.12)';
        }}
      >
        <motion.span
          className="absolute inset-0 rounded-full opacity-0"
          style={{ background: 'linear-gradient(135deg, #00D1FF, #7A5CFF)' }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.35 }}
        />
        <span className="relative z-10">{children}</span>
      </motion.button>
    );
  }

  return (
    <motion.button
      {...sharedMotion}
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        'px-8 py-4 rounded-full cursor-none',
        'bg-white/[0.04] border border-white/[0.12] backdrop-blur-md',
        'text-off-white font-semibold text-sm tracking-wide',
        'hover:bg-neon/[0.07] hover:border-neon/[0.3] transition-colors duration-300',
        className
      )}
    >
      {children}
    </motion.button>
  );
}
