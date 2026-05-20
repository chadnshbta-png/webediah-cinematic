/**
 * Mutable global scroll state — updated by a single scroll listener.
 * Read directly in useFrame() without causing React re-renders.
 */
export const scrollState = {
  progress: 0,      // 0→1 across full page
  velocity: 0,      // delta per frame (signed)
  smoothProgress: 0, // lerped version (updated by CameraController)
};

if (typeof window !== 'undefined') {
  let lastProgress = 0;

  const updateScroll = () => {
    const total = document.body.scrollHeight - window.innerHeight;
    const next = total > 0 ? window.scrollY / total : 0;
    scrollState.velocity = next - lastProgress;
    scrollState.progress = next;
    lastProgress = next;
  };

  window.addEventListener('scroll', updateScroll, { passive: true });
}
