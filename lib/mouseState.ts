/**
 * Mutable global mouse state — updated by a single mousemove listener.
 * Values are normalized: x/y range from -1 to 1.
 * Read directly in useFrame() without causing React re-renders.
 */
export const mouseState = {
  x: 0, // -1 (left) → 1 (right)
  y: 0, // -1 (bottom) → 1 (top)
  rawX: 0,
  rawY: 0,
};

if (typeof window !== 'undefined') {
  window.addEventListener(
    'mousemove',
    (e) => {
      mouseState.rawX = e.clientX;
      mouseState.rawY = e.clientY;
      mouseState.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseState.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    },
    { passive: true }
  );
}
