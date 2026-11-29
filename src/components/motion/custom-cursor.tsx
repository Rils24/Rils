"use client";

import { m, useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { usePointerEffects } from "./hooks";

const INTERACTIVE = "a, button, [role=button], input, textarea, select, label";

/**
 * Cincin halus yang mengikuti kursor dan membesar di atas elemen interaktif.
 * Dioptimalkan agar tidak memicu re-render React maupun traversal DOM
 * berulang di setiap piksel pointermove.
 */
export function CustomCursor() {
  const enabled = usePointerEffects();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 520, damping: 42, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 520, damping: 42, mass: 0.35 });
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  const visibleRef = useRef(false);
  const hoverRef = useRef(false);
  const lastTargetRef = useRef<EventTarget | null>(null);

  useEffect(() => {
    if (!enabled) return;

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      if (e.target !== lastTargetRef.current) {
        lastTargetRef.current = e.target;
        const nextHover = Boolean(
          (e.target as Element | null)?.closest?.(INTERACTIVE),
        );
        if (nextHover !== hoverRef.current) {
          hoverRef.current = nextHover;
          setHovering(nextHover);
        }
      }
    };

    const leave = () => {
      visibleRef.current = false;
      lastTargetRef.current = null;
      setVisible(false);
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <m.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[100] -mt-4 -ml-4 size-8 rounded-full border border-accent/85"
      style={{ x: springX, y: springY }}
      animate={{
        scale: hovering ? 1.55 : 1,
        opacity: visible ? (hovering ? 0.5 : 0.9) : 0,
      }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    />
  );
}
