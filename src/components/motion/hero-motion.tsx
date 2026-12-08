"use client";

import {
  AnimatePresence,
  m,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePointerEffects, usePrefersReducedMotion } from "./hooks";
import { getLenis } from "./smooth-scroll";

/* -------------------------------------------------------------------------- */
/* Jabatan: transisi vertikal halus (selalu terbaca utuh, tidak pernah kosong)*/
/* -------------------------------------------------------------------------- */

export function HeroRoles({
  roles,
  label,
  startDelay,
}: {
  roles: string[];
  label: string;
  startDelay: number;
}) {
  const reduced = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduced || roles.length < 2) return;
    let intervalId: ReturnType<typeof setInterval> | undefined;
    const startId = setTimeout(
      () => {
        intervalId = setInterval(() => {
          setIndex((i) => (i + 1) % roles.length);
        }, 3400);
      },
      Math.max(1200, startDelay * 1000 + 800),
    );
    return () => {
      clearTimeout(startId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [reduced, roles.length, startDelay]);

  const current = roles[index] ?? roles[0] ?? "";
  const words = current.split(" ");
  const firstLine = words[0] ?? "";
  const restLines = words.slice(1).join(" ");

  if (reduced || roles.length < 2) {
    return (
      <p className="font-display text-2xl leading-[1.02] font-extrabold tracking-[-0.02em] text-role-tint uppercase sm:text-3xl lg:text-[clamp(1.85rem,3vw,2.85rem)]">
        <span className="sr-only">{label}: </span>
        {roles.map((role, i) => (
          <span key={role} className={i > 0 ? "block opacity-75" : "block"}>
            {role}
          </span>
        ))}
      </p>
    );
  }

  return (
    <div className="min-h-[4.4rem] sm:min-h-[5.4rem] lg:min-h-[6.2rem]">
      <span className="sr-only">
        {label}: {roles.join(", ")}
      </span>
      <AnimatePresence mode="wait" initial={false}>
        <m.p
          key={current}
          aria-hidden="true"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-2xl leading-[1.02] font-extrabold tracking-[-0.02em] text-role-tint uppercase sm:text-3xl lg:text-[clamp(1.85rem,3vw,2.85rem)]"
        >
          <span className="block">{firstLine}</span>
          {restLines && <span className="block">{restLines}</span>}
        </m.p>
      </AnimatePresence>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Foto: potret tanpa latar dengan tilt halus berbasis koordinat viewport     */
/* (bebas getBoundingClientRect di pointermove agar tidak memicu reflow).     */
/* -------------------------------------------------------------------------- */

const MAX_TILT = 4.5;

export function HeroPhoto({
  children,
  delay,
}: {
  /** Gambar potret transparan (fill, object-contain, rata bawah). */
  children: ReactNode;
  delay: number;
}) {
  const tiltEnabled = usePointerEffects();
  const ref = useRef<HTMLDivElement>(null);
  const inViewRef = useRef(true);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 140, damping: 24, mass: 0.65 };
  const rotateY = useSpring(
    useTransform(px, [-1, 1], [-MAX_TILT, MAX_TILT]),
    spring,
  );
  const rotateX = useSpring(
    useTransform(py, [-1, 1], [MAX_TILT, -MAX_TILT]),
    spring,
  );

  useEffect(() => {
    if (!tiltEnabled) {
      px.set(0);
      py.set(0);
      return;
    }

    const el = ref.current;
    let observer: IntersectionObserver | undefined;
    if (el && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        ([entry]) => {
          inViewRef.current = Boolean(entry?.isIntersecting);
          if (!inViewRef.current) {
            px.set(0);
            py.set(0);
          }
        },
        { threshold: 0.05 },
      );
      observer.observe(el);
    }

    const onMove = (e: PointerEvent) => {
      if (!inViewRef.current) return;
      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      const clamp = (v: number) => Math.max(-1, Math.min(1, v));
      px.set(clamp((e.clientX / vw) * 2 - 1));
      py.set(clamp((e.clientY / vh) * 2 - 1));
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      observer?.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [tiltEnabled, px, py]);

  return (
    <div ref={ref} className="relative">
      <m.div
        style={{
          rotateX,
          rotateY,
          transformPerspective: 1100,
          transformOrigin: "50% 100%",
        }}
        className="relative aspect-[3/4]"
      >
        {/* Cahaya key-light studio monokrom di belakang kepala & bahu */}
        <div
          aria-hidden="true"
          className="hero-head-glow pointer-events-none absolute top-[-4%] left-1/2 aspect-square w-[92%] -translate-x-1/2 rounded-full motion-safe:animate-fade-in"
          style={{ animationDelay: `${delay}s` }}
        />

        {/* Potret tanpa bingkai, berdiri rata di garis bawah hero */}
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="absolute inset-0 motion-safe:animate-mask-up motion-reduce:animate-fade-in"
            style={{ animationDelay: `${delay}s` }}
          >
            <div className="hero-portrait absolute inset-0">{children}</div>
          </div>
        </div>
      </m.div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Parallax multi-lapis saat scroll (GSAP ScrollTrigger, dimuat terpisah)     */
/* -------------------------------------------------------------------------- */

export function HeroParallax({ targetId }: { targetId: string }) {
  const enabled = usePointerEffects();

  useEffect(() => {
    if (!enabled) return;
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    let started = false;
    let idleId: number | null = null;
    let timerId: ReturnType<typeof setTimeout> | null = null;

    const boot = async () => {
      if (started || cancelled) return;
      started = true;
      window.removeEventListener("scroll", boot);
      window.removeEventListener("wheel", boot);

      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const section = document.getElementById(targetId);
      if (!section) return;

      const ctx = gsap.context(() => {
        const scrollTrigger = {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
        };
        gsap.to('[data-parallax="bg"]', {
          y: 30,
          ease: "none",
          scrollTrigger,
        });
        gsap.to('[data-parallax="name"]', {
          y: 36,
          ease: "none",
          scrollTrigger,
        });
        gsap.to('[data-parallax="photo"]', {
          y: 24,
          ease: "none",
          scrollTrigger,
        });
        gsap.to('[data-parallax="role"]', {
          y: 32,
          ease: "none",
          scrollTrigger,
        });
      }, section);

      const lenis = getLenis();
      const update = () => ScrollTrigger.update();
      lenis?.on("scroll", update);

      cleanup = () => {
        lenis?.off("scroll", update);
        ctx.revert();
      };
    };

    window.addEventListener("scroll", boot, { passive: true, once: true });
    window.addEventListener("wheel", boot, { passive: true, once: true });
    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(() => void boot(), { timeout: 2200 });
    } else {
      timerId = setTimeout(() => void boot(), 1600);
    }

    return () => {
      cancelled = true;
      window.removeEventListener("scroll", boot);
      window.removeEventListener("wheel", boot);
      if (idleId !== null && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId);
      }
      if (timerId !== null) clearTimeout(timerId);
      cleanup?.();
    };
  }, [enabled, targetId]);

  return null;
}
