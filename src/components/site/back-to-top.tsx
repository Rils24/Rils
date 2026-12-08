"use client";

import { ArrowUp } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/components/motion/hooks";
import { getLenis } from "@/components/motion/smooth-scroll";

const SHOW_AFTER_PX = 420;
const RING_RADIUS = 20;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

/**
 * Tombol melayang "Kembali ke atas" yang muncul saat halaman sudah digulir
 * melewati ambang batas, dilengkapi cincin progres baca tipis (tanpa re-render
 * per frame) dan terintegrasi dengan Lenis SmoothScroll.
 */
export function BackToTop() {
  const t = useTranslations("Common");
  const reducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);
  const visibleRef = useRef(false);
  const ringRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      const nextVisible = y > SHOW_AFTER_PX;
      if (nextVisible !== visibleRef.current) {
        visibleRef.current = nextVisible;
        setVisible(nextVisible);
      }

      if (ringRef.current) {
        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress =
          maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
        ringRef.current.style.strokeDashoffset = String(
          RING_CIRCUMFERENCE * (1 - progress),
        );
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  function scrollToTop() {
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(0, { immediate: reducedMotion });
      return;
    }
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label={t("backToTop")}
      title={t("backToTop")}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`group fixed right-5 bottom-5 z-30 inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-border/90 bg-surface/92 text-foreground shadow-[var(--shadow-card-hover)] backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-accent-solid hover:bg-accent-solid hover:text-accent-foreground active:scale-95 sm:right-7 sm:bottom-7 sm:size-12 dark:ring-1 dark:ring-white/[0.06] dark:ring-inset ${
        visible
          ? "translate-y-0 scale-100 opacity-100"
          : "pointer-events-none translate-y-3 scale-90 opacity-0"
      }`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 44 44"
        className="pointer-events-none absolute inset-0 size-full -rotate-90 transition-opacity duration-200 group-hover:opacity-0"
      >
        <circle
          ref={ringRef}
          cx="22"
          cy="22"
          r={RING_RADIUS}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={RING_CIRCUMFERENCE}
          strokeDashoffset={RING_CIRCUMFERENCE}
        />
      </svg>
      <ArrowUp
        aria-hidden="true"
        className="relative size-4.5 transition-transform duration-200 group-hover:-translate-y-0.5"
      />
    </button>
  );
}
