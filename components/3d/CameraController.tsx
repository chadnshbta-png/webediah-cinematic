'use client';
import { useThree, useFrame } from '@react-three/fiber';
import { scrollState } from '@/lib/scrollState';
import { mouseState } from '@/lib/mouseState';

/**
 * Drives the R3F camera from global scroll + mouse state.
 * No React state — runs purely in useFrame for 60fps performance.
 */
export default function CameraController() {
  const { camera } = useThree();

  useFrame(() => {
    const sp = scrollState.progress;
    const mx = mouseState.x;
    const my = mouseState.y;

    // Update smoothed progress on the scrollState object
    scrollState.smoothProgress += (sp - scrollState.smoothProgress) * 0.04;

    const ssp = scrollState.smoothProgress;

    // Camera flight path: z pulls forward, y drifts down, gentle sway
    const targetZ = 6 - ssp * 15;
    const targetY = -ssp * 6 + Math.sin(performance.now() * 0.00015) * 0.15;
    const targetX = mx * 0.28;

    camera.position.z += (targetZ - camera.position.z) * 0.04;
    camera.position.y += (targetY - camera.position.y) * 0.04;
    camera.position.x += (targetX - camera.position.x) * 0.04;

    // Subtle camera rotation toward mouse
    camera.rotation.y += (mx * 0.04 - camera.rotation.y) * 0.04;
    camera.rotation.x += (my * 0.025 - camera.rotation.x) * 0.04;
  });

  return null;
}
