"use client";

import { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { useTheme } from "@/components/ThemeToggle/ThemeContext";
import HackerCharacter from "./HackerCharacter";
import MatrixParticles from "./MatrixParticles";
import styles from "./HackerScene.module.css";

function SceneLighting() {
  const { isDark } = useTheme();
  return isDark ? (
    <>
      <ambientLight color={0xffffff} intensity={1.5} />
      <spotLight position={[0, 2, 2]} color={0x00ff88} intensity={5} castShadow={false} />
      <pointLight position={[0, 1.5, 3]} color={0xffffff} intensity={3} distance={8} decay={2} />
    </>
  ) : (
    <>
      <ambientLight color={0xffffff} intensity={3.5} />
      <spotLight position={[0, 2, 2]} color={0x00aa55} intensity={4} castShadow={false} />
      <pointLight position={[0, 1.5, 3]} color={0xffffff} intensity={4} distance={8} decay={2} />
      <pointLight position={[0, 4, 0]}  color={0xffffff} intensity={2} distance={8} decay={2} />
    </>
  );
}

export default function HackerScene() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const { isDark } = useTheme();

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setMouse({
        x:  (e.clientX / window.innerWidth)  * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <>
      {/* ── Matrix particle canvas (fixed background) ── */}
      <div
        className={styles.wrapper}
        style={{ background: isDark ? "#050810" : "#f0f4f8" }}
        aria-hidden="true"
      >
        <Canvas
          camera={{ position: [0, 1, 3], fov: 75 }}
          gl={{
            antialias: true,
            alpha: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: isDark ? 1.0 : 1.3,
          }}
          dpr={[1, 1.5]}
        >
          <SceneLighting />
          <MatrixParticles />
        </Canvas>

        <div
          className={styles.vignette}
          style={{
            background: isDark
              ? "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 20%, rgba(5,8,16,0.6) 65%, rgba(5,8,16,0.92) 100%)"
              : "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 20%, rgba(240,244,248,0.55) 65%, rgba(240,244,248,0.90) 100%)",
          }}
        />
      </div>

      {/* ── Lottie character — DOM overlay, NOT inside Canvas ── */}
      <HackerCharacter mouseX={mouse.x} mouseY={mouse.y} />
    </>
  );
}