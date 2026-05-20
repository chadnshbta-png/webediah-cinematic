'use client';
import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import CameraController from './CameraController';
import ParticleField    from './ParticleField';
import HolographicSphere from './HolographicSphere';
import NeuralLines      from './NeuralLines';
import FloatingObjects  from './FloatingObjects';

/**
 * The persistent Three.js world — always fixed behind all HTML content.
 * As the user scrolls, the camera travels through this scene.
 */
export default function WorldCanvas() {
  return (
    <Canvas
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
      gl={{
        antialias:       true,
        alpha:           true,
        powerPreference: 'high-performance',
        stencil:         false,
        depth:           false,
      }}
      dpr={[1, 2]}
      camera={{ position: [0, 0, 6], fov: 70, near: 0.1, far: 200 }}
      frameloop="always"
    >
      <Suspense fallback={null}>
        <CameraController />
        <ParticleField />
        <HolographicSphere />
        <NeuralLines />
        <FloatingObjects />
      </Suspense>
    </Canvas>
  );
}
