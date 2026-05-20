'use client';
import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { PARTICLE_VERTEX, PARTICLE_FRAGMENT } from '@/shaders/particles';
import { scrollState } from '@/lib/scrollState';
import { mouseState } from '@/lib/mouseState';
import { isMobile } from '@/lib/utils';

const PALETTE: [number, number, number][] = [
  [0.0,  0.82, 1.0 ],  // neon blue  #00D1FF
  [0.47, 0.36, 1.0 ],  // electric purple #7A5CFF
  [0.43, 0.97, 1.0 ],  // cyan #6EF7FF
  [0.18, 0.70, 0.95],  // mid blue
  [0.55, 0.45, 0.98],  // soft lavender
];

export default function ParticleField() {
  const COUNT = typeof window !== 'undefined' && isMobile() ? 1200 : 2400;

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader: PARTICLE_VERTEX,
      fragmentShader: PARTICLE_FRAGMENT,
      uniforms: {
        uTime:       { value: 0 },
        uScroll:     { value: 0 },
        uMouseX:     { value: 0 },
        uMouseY:     { value: 0 },
        uPixelRatio: { value: typeof window !== 'undefined' ? Math.min(window.devicePixelRatio, 2) : 1 },
      },
      transparent: true,
      depthWrite:  false,
      blending:    THREE.AdditiveBlending,
    });
  }, []);

  const geometry = useMemo(() => {
    const geo    = new THREE.BufferGeometry();
    const pos    = new Float32Array(COUNT * 3);
    const sizes  = new Float32Array(COUNT);
    const phases = new Float32Array(COUNT);
    const colors = new Float32Array(COUNT * 3);

    for (let i = 0; i < COUNT; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 26;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 24;

      sizes[i]  = Math.random() * 2.2 + 0.3;
      phases[i] = Math.random() * Math.PI * 2;

      const c = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      colors[i * 3]     = c[0];
      colors[i * 3 + 1] = c[1];
      colors[i * 3 + 2] = c[2];
    }

    geo.setAttribute('position', new THREE.BufferAttribute(pos,    3));
    geo.setAttribute('aSize',    new THREE.BufferAttribute(sizes,  1));
    geo.setAttribute('aPhase',   new THREE.BufferAttribute(phases, 1));
    geo.setAttribute('aColor',   new THREE.BufferAttribute(colors, 3));

    return geo;
  }, [COUNT]);

  useFrame((_, delta) => {
    material.uniforms.uTime.value   += delta;
    material.uniforms.uScroll.value  = scrollState.smoothProgress;
    material.uniforms.uMouseX.value  = mouseState.x;
    material.uniforms.uMouseY.value  = mouseState.y;
  });

  return <points geometry={geometry} material={material} />;
}
