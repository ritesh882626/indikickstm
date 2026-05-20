"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { registerAnimations } from "@/lib/animations";

export function MotionRuntime() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanupAnimations = registerAnimations();
    let lenis: Lenis | null = null;
    let frame = 0;

    if (!reduceMotion) {
      lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
      const raf = (time: number) => {
        lenis?.raf(time);
        frame = requestAnimationFrame(raf);
      };
      frame = requestAnimationFrame(raf);
    }

    return () => {
      cleanupAnimations?.();
      if (frame) cancelAnimationFrame(frame);
      lenis?.destroy();
    };
  }, []);

  return null;
}
