"use client";

import { m, useScroll, useSpring } from "motion/react";
import { usePrefersReducedMotion } from "./hooks";

/**
 * Garis progres gulir tipis (2px) di tepi bawah navbar.
 * Murni GPU transform (scaleX), nonaktif pada prefers-reduced-motion.
 */
export function ScrollProgress() {
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 34,
    restDelta: 0.001,
  });

  if (reduced) return null;

  return (
    <m.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-accent"
    />
  );
}

