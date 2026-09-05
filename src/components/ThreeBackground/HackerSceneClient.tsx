"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const HackerScene = dynamic(
  () => import("@/components/ThreeBackground/HackerScene"),
  { ssr: false }
);

export default function HackerSceneClient() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  if (!isDesktop) return null;
  return <HackerScene />;
}