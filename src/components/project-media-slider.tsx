"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  useMemo,
  useRef,
  useState,
  type MouseEvent,
  type TouchEvent,
} from "react";
import { CoverImage } from "@/components/ui/cover-image";

/**
 * Pratinjau gambar proyek dengan navigasi galeri (thumbnail + gallery).
 * Jika proyek hanya memiliki 0 atau 1 gambar, tampil sebagai gambar statis
 * tanpa kontrol tambahan.
 */
export function ProjectMediaSlider({
  thumbnailUrl,
  gallery = [],
  title,
  placeholder,
  sizes,
  aspectClass = "aspect-[16/9]",
  frameClassName = "",
  controlsPlacement = "overlay",
  compact = false,
  priority = false,
  decorative = false,
  zoomOnGroupHover = false,
}: {
  thumbnailUrl: string | null | undefined;
  gallery?: string[];
  title: string;
  placeholder: string;
  sizes: string;
  aspectClass?: string;
  frameClassName?: string;
  /** "below" menampilkan indikator titik di bawah bingkai agar gambar tidak tertutup. */
  controlsPlacement?: "overlay" | "below";
  compact?: boolean;
  priority?: boolean;
  decorative?: boolean;
  zoomOnGroupHover?: boolean;
}) {
  const t = useTranslations("Projects");

  const slides = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    for (const url of [thumbnailUrl, ...gallery]) {
      const trimmed = url?.trim();
      if (trimmed && !seen.has(trimmed)) {
        seen.add(trimmed);
        list.push(trimmed);
      }
    }
    return list;
  }, [thumbnailUrl, gallery]);

  const [index, setIndex] = useState(0);
  const [mountedAll, setMountedAll] = useState(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const total = slides.length;
  const active = total > 0 ? Math.min(index, total - 1) : 0;
  const hasMultiple = total > 1;

  function go(nextIndex: number, e?: MouseEvent) {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (total <= 1) return;
    if (!mountedAll) setMountedAll(true);
    setIndex((nextIndex + total) % total);
  }

  function handleTouchStart(e: TouchEvent) {
    if (!hasMultiple || e.touches.length !== 1) return;
    if (!mountedAll) setMountedAll(true);
    const touch = e.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  }

  function handleTouchEnd(e: TouchEvent) {
    if (!hasMultiple || !touchStart.current || e.changedTouches.length !== 1) {
      touchStart.current = null;
      return;
    }
    const touch = e.changedTouches[0];
    const dx = touch.clientX - touchStart.current.x;
    const dy = touch.clientY - touchStart.current.y;
    touchStart.current = null;

    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      go(dx < 0 ? active + 1 : active - 1);
    }
  }

  const arrowBase = compact ? "size-9" : "size-9 sm:size-10";
  const arrowIcon = compact ? "size-4" : "size-4 sm:size-[18px]";
  const arrowClass = `absolute top-1/2 z-20 inline-flex -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-white/90 text-zinc-900 shadow-md backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:border-white/15 dark:bg-zinc-900/85 dark:text-zinc-100 dark:hover:bg-zinc-900 ${arrowBase}`;

  const zoomClass = zoomOnGroupHover
    ? "transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.03]"
    : "";

  return (
    <div className="w-full">
      <div
        className={`relative w-full overflow-hidden ${aspectClass} ${frameClassName}`}
        onPointerEnter={
          hasMultiple && !mountedAll ? () => setMountedAll(true) : undefined
        }
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {total === 0 ? (
          <div className={`absolute inset-0 ${zoomClass}`}>
            <CoverImage
              src={null}
              alt={decorative ? "" : title}
              placeholder={placeholder}
              sizes={sizes}
              priority={priority}
            />
          </div>
        ) : total === 1 ? (
          <div className={`absolute inset-0 ${zoomClass}`}>
            <CoverImage
              src={slides[0]}
              alt={decorative ? "" : title}
              placeholder={placeholder}
              sizes={sizes}
              priority={priority}
            />
          </div>
        ) : (
          <div
            className="flex size-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            style={{ transform: `translate3d(-${active * 100}%, 0, 0)` }}
          >
            {slides.map((src, i) => (
              <div
                key={src}
                aria-hidden={i !== active}
                className="relative size-full shrink-0 overflow-hidden"
              >
                {(mountedAll || i === 0) && (
                  <div className={`absolute inset-0 ${zoomClass}`}>
                    <CoverImage
                      src={src}
                      alt={
                        decorative
                          ? ""
                          : i === 0
                            ? title
                            : t("galleryImage", { number: i + 1, title })
                      }
                      placeholder={placeholder}
                      sizes={sizes}
                      priority={priority && i === 0}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 ring-1 ring-black/[0.05] ring-inset dark:ring-white/[0.08]"
        />

        {hasMultiple && (
          <>
            <span
              aria-live="polite"
              aria-atomic="true"
              className={`pointer-events-none absolute z-20 inline-flex items-center rounded-full bg-zinc-950/70 font-semibold text-white tabular-nums shadow-sm backdrop-blur-md ${
                compact
                  ? "top-2.5 right-2.5 px-2 py-0.5 text-[10px]"
                  : "top-3 right-3 px-2.5 py-1 text-[11px]"
              }`}
            >
              {active + 1} / {total}
            </span>

            <button
              type="button"
              onClick={(e) => go(active - 1, e)}
              onMouseDown={(e) => e.stopPropagation()}
              aria-label={t("prevImage")}
              title={t("prevImage")}
              className={`${arrowClass} ${compact ? "left-2.5" : "left-3"}`}
            >
              <ChevronLeft aria-hidden="true" className={arrowIcon} />
            </button>

            <button
              type="button"
              onClick={(e) => go(active + 1, e)}
              onMouseDown={(e) => e.stopPropagation()}
              aria-label={t("nextImage")}
              title={t("nextImage")}
              className={`${arrowClass} ${compact ? "right-2.5" : "right-3"}`}
            >
              <ChevronRight aria-hidden="true" className={arrowIcon} />
            </button>

            {controlsPlacement === "overlay" && (
              <div
                role="tablist"
                aria-label={t("gallery")}
                className="absolute bottom-2.5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 rounded-full bg-zinc-950/60 px-2 py-1 backdrop-blur-md"
              >
                {slides.map((src, i) => {
                  const isCurrent = i === active;
                  return (
                    <button
                      key={src}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      aria-label={t("goToImage", { number: i + 1 })}
                      onClick={(e) => go(i, e)}
                      onMouseDown={(e) => e.stopPropagation()}
                      className="inline-flex cursor-pointer items-center justify-center p-1 focus-visible:outline-none"
                    >
                      <span
                        className={`block h-1.5 rounded-full transition-all duration-200 ${
                          isCurrent
                            ? "w-5 bg-white"
                            : "w-1.5 bg-white/45 hover:bg-white/75"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>

      {hasMultiple && controlsPlacement === "below" && (
        <div
          role="tablist"
          aria-label={t("gallery")}
          className="relative z-20 mt-3.5 flex items-center justify-center gap-1.5"
        >
          {slides.map((src, i) => {
            const isCurrent = i === active;
            return (
              <button
                key={src}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={t("goToImage", { number: i + 1 })}
                onClick={(e) => go(i, e)}
                onMouseDown={(e) => e.stopPropagation()}
                className="inline-flex cursor-pointer items-center justify-center rounded-full p-1 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-200 ${
                    isCurrent
                      ? "w-6 bg-foreground"
                      : "w-1.5 bg-foreground/25 hover:bg-foreground/50"
                  }`}
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
