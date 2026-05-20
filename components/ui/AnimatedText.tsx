'use client';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
  /** 'words' (default) | 'chars' */
  mode?: 'words' | 'chars';
  once?: boolean;
}

const WORD_VARIANTS = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.07 } },
};

const ITEM_VARIANTS = {
  hidden:  { opacity: 0, y: 22, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
  },
};

const CHAR_VARIANTS = {
  hidden:  { opacity: 0, y: '110%', rotate: 6 },
  visible: {
    opacity: 1,
    y: '0%',
    rotate: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function AnimatedText({
  text,
  className,
  delay = 0,
  mode = 'words',
  once = true,
}: AnimatedTextProps) {
  if (mode === 'chars') {
    const chars = text.split('');
    return (
      <motion.span
        className={cn('inline-flex flex-wrap', className)}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.025, delayChildren: delay } } }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once, margin: '-80px' }}
        aria-label={text}
      >
        {chars.map((ch, i) => (
          <motion.span
            key={i}
            variants={CHAR_VARIANTS}
            className="inline-block overflow-hidden"
            style={{ display: ch === ' ' ? 'inline' : 'inline-block' }}
          >
            {ch === ' ' ? ' ' : ch}
          </motion.span>
        ))}
      </motion.span>
    );
  }

  const words = text.split(' ');
  return (
    <motion.span
      className={cn('inline', className)}
      variants={{ ...WORD_VARIANTS, visible: { transition: { staggerChildren: 0.07, delayChildren: delay } } }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: '-80px' }}
    >
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.3em]">
          <motion.span variants={ITEM_VARIANTS} className="inline-block">
            {word}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
