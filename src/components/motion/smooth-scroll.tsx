"use client";

import type Lenis from "lenis";
import { useEffect, useRef } from "react";
import { usePathname } from "@/i18n/navigation";
import { usePointerEffects } from "./hooks";

let instance: Lenis | null = null;

/*
 * Diset oleh pop-up proyek (components/project-modal.tsx) lewat
 * useLayoutEffect, yang selalu berjalan sebelum useEffect di bawah dalam
 * commit yang sama, baik saat pop-up dibuka maupun ditutup.
 */
let projectModalOpen = false;
export function setProjectModalOpen(open: boolean) {
  projectModalOpen = open;
}

/** Instance Lenis aktif (dipakai GSAP ScrollTrigger di hero agar sinkron). */
export function getLenis() {
  return instance;
}

/**
 * Smooth scroll global (Lenis) khusus desktop pointer. Nonaktif di perangkat
 * sentuh (scroll native lebih ringan & responsif) dan saat prefers-reduced-motion.
 * Dimuat secara tunda (idle / wheel pertama) agar tidak membebani TBT awal.
 */
export function SmoothScroll() {
  const pathname = usePathname();
  const enabled = usePointerEffects();
  const modalBefore = useRef(false);

  useEffect(() => {
    if (!enabled) return;
    let lenis: Lenis | null = null;
    let cancelled = false;
    let started = false;
    let idleId: number | null = null;
    let timerId: ReturnType<typeof setTimeout> | null = null;

    const boot = () => {
      if (started || cancelled) return;
      started = true;
      window.removeEventListener("wheel", boot);
      import("lenis").then(({ default: LenisClass }) => {
        if (cancelled) return;
        lenis = new LenisClass({
          autoRaf: true,
          anchors: true,
          lerp: 0.14,
          stopInertiaOnNavigate: true,
        });
        instance = lenis;
      });
    };

    window.addEventListener("wheel", boot, { passive: true, once: true });
    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(boot, { timeout: 1400 });
    } else {
      timerId = setTimeout(boot, 900);
    }

    return () => {
      cancelled = true;
      window.removeEventListener("wheel", boot);
      if (idleId !== null && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId);
      }
      if (timerId !== null) clearTimeout(timerId);
      lenis?.destroy();
      instance = null;
    };
  }, [enabled]);

  useEffect(() => {
    // Membuka, berpindah di dalam, atau menutup pop-up proyek mengubah URL
    // tetapi halaman di belakangnya tetap: jangan gulir ke atas.
    const modalNow = projectModalOpen;
    const skip = modalNow || modalBefore.current;
    modalBefore.current = modalNow;
    if (skip || window.location.hash) return;
    if (instance) {
      instance.scrollTo(0, { immediate: true, force: true });
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [pathname]);

  return null;
}
