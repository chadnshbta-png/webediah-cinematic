'use client';
import { useRef } from 'react';
import { cn } from '@/lib/utils';
import React from 'react';

type GlowColor = 'neon' | 'purple' | 'cyan';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: GlowColor;
  tilt?: boolean;
  float?: boolean;
  floatDelay?: number;
  /** Override the initial border color (e.g. per-card accent). */
  borderOverride?: string;
}

const glowHover: Record<GlowColor, string> = {
  neon:   'hover:border-neon/20   hover:shadow-[0_20px_60px_rgba(0,0,0,.5),0_0_40px_rgba(0,209,255,.08)]',
  purple: 'hover:border-purple/20 hover:shadow-[0_20px_60px_rgba(0,0,0,.5),0_0_40px_rgba(122,92,255,.08)]',
  cyan:   'hover:border-cyan/20   hover:shadow-[0_20px_60px_rgba(0,0,0,.5),0_0_40px_rgba(110,247,255,.08)]',
};

const floatAnim = ['animate-float-1', 'animate-float-2', 'animate-float-3'];

export default function GlassCard({
  children,
  className,
  glowColor = 'neon',
  tilt = false,
  float = false,
  floatDelay = 0,
  borderOverride,
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!tilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const cx   = rect.left + rect.width  / 2;
    const cy   = rect.top  + rect.height / 2;
    const dx   = (e.clientX - cx) / rect.width;
    const dy   = (e.clientY - cy) / rect.height;
    cardRef.current.style.transform =
      `perspective(900px) rotateY(${dx * 12}deg) rotateX(${-dy * 9}deg) translateZ(8px)`;
  };

  const handleMouseLeave = () => {
    if (!tilt || !cardRef.current) return;
    cardRef.current.style.transform = '';
  };

  const floatClass = float ? floatAnim[floatDelay % 3] : '';

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        'glass rounded-2xl transition-all duration-500',
        glowHover[glowColor],
        floatClass,
        className
      )}
      style={{ transitionProperty: 'border-color, box-shadow, transform', ...(borderOverride ? { borderColor: borderOverride } : {}) }}
    >
      {children}
    </div>
  );
}
