"use client";

/**
 * HackerCharacter.tsx
 *
 * Renders the coder.json Lottie animation as the "character" on the
 * homepage. Replaces the old procedural Three.js geometry character.
 *
 * Sits outside the R3F Canvas — it's a regular DOM element absolutely
 * positioned over the canvas, bottom-right area of the viewport.
 * The Canvas (MatrixParticles + lighting) continues to run behind it.
 */

import Lottie from "lottie-react";
import { useTheme } from "@/components/ThemeToggle/ThemeContext";
import styles from "./HackerCharacter.module.css";

// coder.json must be in /public/coder.json
// Next.js serves /public statically so we fetch it via useEffect or
// import it directly — direct import is simplest and works with Next.js.
import coderAnimation from "../../../public/coder.json";

interface Props {
  mouseX: number;
  mouseY: number;
}

export default function HackerCharacter({ mouseX, mouseY }: Props) {
  const { isDark } = useTheme();

  // Subtle parallax tilt based on mouse position
  const rotateY = mouseX * 6;   // degrees
  const rotateX = -mouseY * 3;  // degrees

  return (
    <div
      className={styles.wrapper}
      style={{
        transform: `perspective(800px) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`,
        filter: isDark
          ? "drop-shadow(0 0 32px rgba(0,255,136,0.25))"
          : "drop-shadow(0 4px 24px rgba(0,100,60,0.18))",
      }}
      aria-hidden="true"
    >
      <Lottie
        animationData={coderAnimation}
        loop
        autoplay
        className={styles.lottie}
        // Slight green tint overlay via CSS — keeps the hacker aesthetic
        style={{
          filter: isDark
            ? "hue-rotate(0deg) saturate(1.1)"
            : "hue-rotate(0deg) saturate(0.9) brightness(0.95)",
        }}
      />
    </div>
  );
}