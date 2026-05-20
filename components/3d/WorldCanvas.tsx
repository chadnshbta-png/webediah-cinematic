'use client';
import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { isMobile } from '@/lib/utils';
import CameraController  from './CameraController';
import ParticleField     from './ParticleField';
import HolographicSphere from './HolographicSphere';
import NeuralLines       from './NeuralLines';
import FloatingObjects   from './FloatingObjects';

export default function WorldCanvas() {
  const mobile = typeof window !== 'undefined' && isMobile();

  return (
    <Canvas
      style={{
        position:      'fixed',
        inset:         0,
        width:         '100%',
        height:        '100%',
        zIndex:        0,
        pointerEvents: 'none',
      }}
      gl={{
        antialias:       !mobile,
        alpha:           true,
        powerPreference: 'high-performance',
        stencil:         false,
        depth:           false,
      }}
      dpr={[1, mobile ? 1.5 : 2]}
      camera={{ position: [0, 0, 6], fov: mobile ? 80 : 70, near: 0.1, far: 200 }}
      frameloop="always"
    >
      <Suspense fallback={null}>
        <CameraController />
        <ParticleField />
        {!mobile && <HolographicSphere />}
        <NeuralLines />
        {!mobile && <FloatingObjects />}
      </Suspense>
    </Canvas>
  );
}
