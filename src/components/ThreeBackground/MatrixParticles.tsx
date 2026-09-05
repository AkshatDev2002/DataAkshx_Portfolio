"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useTheme } from "@/components/ThemeToggle/ThemeContext";

const PARTICLE_COUNT = 1000;

export default function MatrixParticles() {
  const meshRef    = useRef<THREE.Points>(null);
  const { isDark } = useTheme();

  /*
   * Dark mode  — bright #00ff88, high opacity → punchy glow on black
   * Light mode — deeper #007744, lower opacity → subtle on white bg
   */
  const particleColor   = isDark ? "#00ff88" : "#007744";
  const particleOpacity = isDark ? 0.8 : 0.45;

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT * 3; i++) {
      pos[i] = (Math.random() - 0.5) * 10;
    }
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return geo;
  }, []);

  useFrame(() => {
    if (!meshRef.current) return;
    const time = Date.now() * 0.001;

    meshRef.current.rotation.y = time * 0.05;

    const positions = geometry.attributes.position.array as Float32Array;
    for (let i = 1; i < positions.length; i += 3) {
      positions[i] -= 0.01;
      if (positions[i] < -5) positions[i] = 5;
    }
    geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={meshRef} geometry={geometry}>
      <pointsMaterial
        size={0.02}
        color={particleColor}
        transparent
        opacity={particleOpacity}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}