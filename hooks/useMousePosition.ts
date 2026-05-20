'use client';
import { useState, useEffect } from 'react';

interface MousePosition {
  x: number; // normalized -1 → 1
  y: number; // normalized -1 → 1
  rawX: number;
  rawY: number;
}

/** Returns normalized mouse position as React state. */
export function useMousePosition(): MousePosition {
  const [pos, setPos] = useState<MousePosition>({ x: 0, y: 0, rawX: 0, rawY: 0 });

  useEffect(() => {
    const update = (e: MouseEvent) => {
      setPos({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: -(e.clientY / window.innerHeight - 0.5) * 2,
        rawX: e.clientX,
        rawY: e.clientY,
      });
    };
    window.addEventListener('mousemove', update, { passive: true });
    return () => window.removeEventListener('mousemove', update);
  }, []);

  return pos;
}
