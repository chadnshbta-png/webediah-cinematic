'use client';
import { useContext } from 'react';
import { LenisContext } from '@/components/providers/SmoothScrollProvider';

/** Returns the Lenis instance from context. */
export function useSmoothScroll() {
  return useContext(LenisContext);
}
