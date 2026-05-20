'use client';
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { scrollState } from '@/lib/scrollState';
import { clamp } from '@/lib/utils';

/** Section-specific 3D objects that appear as the camera travels. */
export default function FloatingObjects() {
  const icoRef = useRef<THREE.Mesh>(null!);
  const boxRef = useRef<THREE.Mesh>(null!);
  const octRef = useRef<THREE.Mesh>(null!);
  const tor1Ref = useRef<THREE.Mesh>(null!);
  const tor2Ref = useRef<THREE.Mesh>(null!);

  const icoMat = useRef(
    new THREE.MeshBasicMaterial({ color: 0x7a5cff, wireframe: true, transparent: true, opacity: 0 })
  );
  const boxMat = useRef(
    new THREE.MeshBasicMaterial({ color: 0x6ef7ff, wireframe: true, transparent: true, opacity: 0 })
  );
  const octMat = useRef(
    new THREE.MeshBasicMaterial({ color: 0x00d1ff, wireframe: true, transparent: true, opacity: 0 })
  );
  const tor1Mat = useRef(
    new THREE.MeshBasicMaterial({ color: 0x7a5cff, wireframe: true, transparent: true, opacity: 0 })
  );
  const tor2Mat = useRef(
    new THREE.MeshBasicMaterial({ color: 0x6ef7ff, wireframe: true, transparent: true, opacity: 0 })
  );

  useFrame((_, delta) => {
    const sp = scrollState.smoothProgress;

    // Icosahedron — about section (0.10 → 0.35)
    if (icoRef.current) {
      icoRef.current.rotation.y += delta * 0.55;
      icoRef.current.rotation.x += delta * 0.25;
      icoRef.current.position.y = Math.sin(performance.now() * 0.001) * 0.3;
      icoMat.current.opacity = 0.22 *
        clamp((sp - 0.10) * 8, 0, 1) *
        clamp(1 - (sp - 0.38) * 8, 0, 1);
    }

    // Box — services section (0.30 → 0.55)
    if (boxRef.current) {
      boxRef.current.rotation.x += delta * 0.6;
      boxRef.current.rotation.y += delta * 0.45;
      boxMat.current.opacity = 0.18 *
        clamp((sp - 0.30) * 8, 0, 1) *
        clamp(1 - (sp - 0.58) * 8, 0, 1);
    }

    // Octahedron — process/pricing section (0.55 → 0.80)
    if (octRef.current) {
      octRef.current.rotation.y += delta * 0.7;
      octRef.current.rotation.z += delta * 0.35;
      octMat.current.opacity = 0.2 *
        clamp((sp - 0.55) * 8, 0, 1) *
        clamp(1 - (sp - 0.82) * 8, 0, 1);
    }

    // Tori — testimonials / contact (0.65 → 0.95)
    const torVis = clamp((sp - 0.65) * 8, 0, 1) * clamp(1 - (sp - 0.95) * 6, 0, 1);
    if (tor1Ref.current) {
      tor1Ref.current.rotation.x += delta * 0.4;
      tor1Ref.current.rotation.y += delta * 0.3;
      tor1Mat.current.opacity = 0.16 * torVis;
    }
    if (tor2Ref.current) {
      tor2Ref.current.rotation.x -= delta * 0.3;
      tor2Ref.current.rotation.z += delta * 0.5;
      tor2Mat.current.opacity = 0.14 * torVis;
    }
  });

  return (
    <>
      {/* About zone — icosahedron */}
      <mesh ref={icoRef} position={[4.5, 0.5, -5]}>
        <icosahedronGeometry args={[0.85, 1]} />
        <primitive object={icoMat.current} attach="material" />
      </mesh>

      {/* Services zone — box */}
      <mesh ref={boxRef} position={[-4.2, -2.5, -4]}>
        <boxGeometry args={[1.2, 1.2, 1.2]} />
        <primitive object={boxMat.current} attach="material" />
      </mesh>

      {/* Pricing zone — octahedron */}
      <mesh ref={octRef} position={[3.8, -7, -3.5]}>
        <octahedronGeometry args={[0.95, 0]} />
        <primitive object={octMat.current} attach="material" />
      </mesh>

      {/* Testimonials zone — torus pair */}
      <mesh ref={tor1Ref} position={[-3.5, -9, -4]}>
        <torusGeometry args={[1.0, 0.06, 8, 40]} />
        <primitive object={tor1Mat.current} attach="material" />
      </mesh>
      <mesh ref={tor2Ref} position={[4, -11, -3]}>
        <torusGeometry args={[0.75, 0.04, 8, 30]} />
        <primitive object={tor2Mat.current} attach="material" />
      </mesh>
    </>
  );
}
