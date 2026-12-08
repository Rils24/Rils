"use client";

import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import {
  getLenis,
  setProjectModalOpen,
} from "@/components/motion/smooth-scroll";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { modalTitleId } from "@/lib/project-modal";

/**
 * Kerangka pop-up studi kasus (dipakai di layout `@modal/(.)projects`, jadi
 * tetap terpasang saat berpindah proyek sebelumnya/berikutnya).
 * <dialog> + showModal() memberi focus trap, tombol Esc, dan `inert` untuk
 * halaman di belakangnya secara bawaan.
 */
export function ProjectModal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  // Beri tahu SmoothScroll sebelum efeknya berjalan: jangan gulir halaman
  // di belakang ke atas saat pop-up dibuka/ditutup.
  useLayoutEffect(() => {
    setProjectModalOpen(true);
    return () => setProjectModalOpen(false);
  }, []);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    // showModal() memfokuskan elemen pertama (tombol "sebelumnya"); tombol
    // tutup lebih aman sebagai fokus awal.
    dialog.querySelector<HTMLElement>("[data-modal-close]")?.focus();

    // Kunci scroll halaman di belakang (tanpa layout bergeser karena scrollbar).
    const root = document.documentElement;
    const gap = window.innerWidth - root.clientWidth;
    const prev = {
      overflow: root.style.overflow,
      pad: root.style.paddingRight,
    };
    root.style.overflow = "hidden";
    if (gap > 0) root.style.paddingRight = `${gap}px`;
    getLenis()?.stop();

    return () => {
      // Juga dipanggil saat Next menyembunyikan route ini (riwayat): dialog
      // modal yang tetap terbuka akan membuat seluruh halaman tidak bisa diklik.
      if (dialog.open) dialog.close();
      root.style.overflow = prev.overflow;
      root.style.paddingRight = prev.pad;
      getLenis()?.start();
    };
  }, []);

  // Pindah proyek di dalam pop-up: mulai lagi dari atas.
  useEffect(() => {
    ref.current?.scrollTo({ top: 0 });
  }, [pathname]);

  return (
    <dialog
      ref={ref}
      data-project-modal
      data-lenis-prevent
      aria-labelledby={modalTitleId(pathname.split("/").pop() ?? "")}
      onCancel={(e) => {
        e.preventDefault();
        router.back();
      }}
      className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain border-0 bg-transparent p-0 text-foreground backdrop:bg-black/70 backdrop:backdrop-blur-sm motion-safe:backdrop:animate-fade-in"
    >
      <div
        className="flex min-h-full justify-center sm:px-6 sm:py-10 md:py-14"
        onClick={(e) => {
          if (e.target === e.currentTarget) router.back();
        }}
      >
        <div className="relative min-h-dvh w-full max-w-4xl bg-background shadow-[var(--shadow-elevated)] motion-safe:animate-fade-up sm:min-h-0 sm:self-start sm:rounded-3xl sm:border sm:border-border">
          {children}
        </div>
      </div>
    </dialog>
  );
}

type NavTarget = { slug: string; title: string } | null;

/** Bilah atas pop-up: sebelumnya/berikutnya, buka halaman penuh, tutup. */
export function ProjectModalToolbar({
  prev,
  next,
  fullHref,
  labels,
}: {
  prev: NavTarget;
  next: NavTarget;
  /** URL lengkap dengan awalan bahasa; dibuka sebagai full page load. */
  fullHref: string;
  labels: { close: string; prev: string; next: string; openFull: string };
}) {
  const router = useRouter();

  // ← / → untuk berpindah proyek (diabaikan saat mengetik).
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const el = e.target as HTMLElement | null;
      if (el?.closest("input, textarea, [contenteditable]")) return;
      const target =
        e.key === "ArrowLeft" ? prev : e.key === "ArrowRight" ? next : null;
      if (!target) return;
      e.preventDefault();
      router.replace(`/projects/${target.slug}`, { scroll: false });
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next, router]);

  const iconButton =
    "inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors duration-200 hover:border-foreground/30 hover:bg-surface-2 aria-disabled:pointer-events-none aria-disabled:opacity-35";

  return (
    <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-border/80 bg-background/90 px-4 py-3 backdrop-blur-xl sm:rounded-t-3xl sm:px-6">
      <div className="flex items-center gap-2">
        <NavButton target={prev} label={labels.prev} className={iconButton}>
          <ChevronLeft aria-hidden="true" className="size-4" />
        </NavButton>
        <NavButton target={next} label={labels.next} className={iconButton}>
          <ChevronRight aria-hidden="true" className="size-4" />
        </NavButton>
      </div>

      <div className="flex items-center gap-2">
        {/* <a> biasa: harus full page load, kalau tidak akan dicegat jadi pop-up lagi. */}
        <a
          href={fullHref}
          className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-surface px-3.5 text-sm font-medium text-foreground transition-colors duration-200 hover:border-foreground/30 hover:bg-surface-2"
        >
          <Maximize2 aria-hidden="true" className="size-4" />
          <span className="hidden sm:inline">{labels.openFull}</span>
          <span className="sr-only sm:hidden">{labels.openFull}</span>
        </a>
        <button
          type="button"
          data-modal-close
          onClick={() => router.back()}
          aria-label={labels.close}
          title={labels.close}
          className={iconButton}
        >
          <X aria-hidden="true" className="size-4" />
        </button>
      </div>
    </div>
  );
}

function NavButton({
  target,
  label,
  className,
  children,
}: {
  target: NavTarget;
  label: string;
  className: string;
  children: ReactNode;
}) {
  if (!target) {
    return (
      <span aria-disabled="true" className={className}>
        {children}
      </span>
    );
  }
  return (
    <Link
      href={`/projects/${target.slug}`}
      replace
      scroll={false}
      aria-label={`${label}: ${target.title}`}
      title={target.title}
      className={className}
    >
      {children}
    </Link>
  );
}
