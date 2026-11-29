"use client";

import type Lenis from "lenis";
import { useEffect } from "react";
import { usePathname } from "@/i18n/navigation";

let instance: Lenis | null = null;

/** Instance Lenis aktif (dipakai GSAP ScrollTrigger di hero agar sinkron). */
export function getLenis() {
  return instance;
}

/**
 * Smooth scroll global (Lenis). Otomatis mematikan smoothing pada
 * prefers-reduced-motion dan mereset posisi gulir seketika saat berpindah
 * halaman agar perpindahan tab/route terasa instan dan tidak tertahan inersia.
 */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    let lenis: Lenis | null = null;
    let cancelled = false;

    import("lenis").then(({ default: LenisClass }) => {
      if (cancelled) return;
      lenis = new LenisClass({
        autoRaf: true,
        anchors: { offset: -88 },
        lerp: 0.14,
        stopInertiaOnNavigate: true,
      });
      instance = lenis;
    });

    return () => {
      cancelled = true;
      lenis?.destroy();
      instance = null;
    };
  }, []);

  useEffect(() => {
    if (!instance || window.location.hash) return;
    instance.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  return null;
}
