'use client';
import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { isMobile } from '@/lib/utils';

const LINE_COLORS = [0x00d1ff, 0x7a5cff, 0x6ef7ff];

export default function NeuralLines() {
  const groupRef = useRef<THREE.Group>(null!);
  const COUNT    = typeof window !== 'undefined' && isMobile() ? 50 : 100;

  const lines = useMemo(() => {
    return Array.from({ length: COUNT }, (_, i) => {
      const pts: THREE.Vector3[] = [];
      const ax = (Math.random() - 0.5) * 22;
      const ay = (Math.random() - 0.5) * 16;
      const az = (Math.random() - 0.5) * 18;
      pts.push(new THREE.Vector3(ax, ay, az));
      pts.push(
        new THREE.Vector3(
          ax + (Math.random() - 0.5) * 5,
          ay + (Math.random() - 0.5) * 4,
          az + (Math.random() - 0.5) * 3
        )
      );
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({
        color:       LINE_COLORS[i % 3],
        transparent: true,
        opacity:     Math.random() * 0.06 + 0.02,
      });
      return { geo, mat };
    });
  }, [COUNT]);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.022;
      groupRef.current.rotation.x += Math.sin(performance.now() * 0.0001) * 0.0004;
    }
  });

  return (
    <group ref={groupRef}>
      {lines.map(({ geo, mat }, i) => (
        // @ts-ignore – R3F lowercase element
        <line key={i}>
          <primitive object={geo} attach="geometry" />
          <primitive object={mat} attach="material" />
        </line>
      ))}
    </group>
  );
}
