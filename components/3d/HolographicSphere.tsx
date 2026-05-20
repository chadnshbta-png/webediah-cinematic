'use client';
import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { scrollState } from '@/lib/scrollState';
import { mouseState } from '@/lib/mouseState';

export default function HolographicSphere() {
  const groupRef = useRef<THREE.Group>(null!);

  // Transparent shell
  const shellMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: 0x00d1ff,
        wireframe: false,
        transparent: true,
        opacity: 0.025,
      }),
    []
  );

  // Wireframe overlay
  const wireMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: 0x00d1ff,
        wireframe: true,
        transparent: true,
        opacity: 0.13,
      }),
    []
  );

  // Orbital rings
  const ringMats = useMemo(
    () => [
      new THREE.MeshBasicMaterial({ color: 0x00d1ff, transparent: true, opacity: 0.35 }),
      new THREE.MeshBasicMaterial({ color: 0x7a5cff, transparent: true, opacity: 0.28 }),
      new THREE.MeshBasicMaterial({ color: 0x6ef7ff, transparent: true, opacity: 0.22 }),
    ],
    []
  );

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const g = groupRef.current;

    // Rotate sphere
    g.rotation.y += delta * 0.35;
    g.rotation.x += delta * 0.12;

    // Mouse tracking (parallax)
    g.position.x += (mouseState.x * 0.45 - g.position.x) * 0.04;
    g.position.y += (mouseState.y * 0.28 - g.position.y) * 0.04;

    // Breathe scale
    const t = performance.now() * 0.001;
    const breathe = 1 + Math.sin(t * 0.7) * 0.016;
    g.scale.setScalar(breathe);

    // Pulse wireframe opacity
    wireMat.opacity = 0.08 + Math.sin(t * 1.4) * 0.04;

    // Fade out as camera scrolls past hero
    const vis = Math.max(0, 1 - scrollState.smoothProgress * 9);
    g.visible = vis > 0.01;
    shellMat.opacity = 0.025 * vis;
    wireMat.opacity  = wireMat.opacity * vis;
    ringMats.forEach((m, i) => {
      m.opacity = [0.35, 0.28, 0.22][i] * vis;
    });
  });

  const ringRotations: [number, number, number][] = [
    [Math.PI / 3, 0,          0.6],
    [-Math.PI / 4, Math.PI / 5, 0],
    [Math.PI / 6, Math.PI / 3, Math.PI / 2],
  ];

  return (
    <group ref={groupRef}>
      {/* Transparent shell */}
      <mesh>
        <icosahedronGeometry args={[1.4, 5]} />
        <primitive object={shellMat} attach="material" />
      </mesh>

      {/* Wireframe */}
      <mesh>
        <icosahedronGeometry args={[1.46, 2]} />
        <primitive object={wireMat} attach="material" />
      </mesh>

      {/* Orbital rings */}
      {ringRotations.map((rot, i) => (
        <mesh key={i} rotation={rot}>
          <torusGeometry args={[1.55 + i * 0.18, 0.004, 8, 90]} />
          <primitive object={ringMats[i]} attach="material" />
        </mesh>
      ))}

      {/* Outer energy ring */}
      <mesh rotation={[0, 0, Math.PI / 4]}>
        <torusGeometry args={[2.1, 0.007, 8, 120]} />
        <meshBasicMaterial color={0x7a5cff} transparent opacity={0.15} />
      </mesh>
    </group>
  );
}
