'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

export function DNAHelix() {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.005;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      {/* DNA Spheres */}
      {Array.from({ length: 20 }).map((_, i) => {
        const angle = (i / 20) * Math.PI * 4;
        const y = (i - 10) * 0.3;
        const radius = 1;
        
        return (
          <group key={i} position={[0, y, 0]}>
            <Sphere args={[0.1, 16, 16]} position={[Math.cos(angle) * radius, 0, Math.sin(angle) * radius]}>
              <MeshDistortMaterial
                color="#3b82f6"
                speed={2}
                distort={0.3}
                radius={1}
                emissive="#3b82f6"
                emissiveIntensity={0.5}
              />
            </Sphere>
            <Sphere args={[0.1, 16, 16]} position={[-Math.cos(angle) * radius, 0, -Math.sin(angle) * radius]}>
              <MeshDistortMaterial
                color="#8b5cf6"
                speed={2}
                distort={0.3}
                radius={1}
                emissive="#8b5cf6"
                emissiveIntensity={0.5}
              />
            </Sphere>
          </group>
        );
      })}
    </group>
  );
}

export default DNAHelix;
