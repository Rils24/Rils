"use client";

import { useTranslations } from "next-intl";

/**
 * Tab filter kategori proyek (dipakai di Home dan /projects).
 * `null` = semua kategori. Jumlah proyek ditampilkan di tiap tab agar
 * pengunjung tahu isi kategori sebelum mengklik.
 */
export function CategoryTabs({
  categories,
  counts,
  total,
  active,
  onChange,
  align = "start",
}: {
  categories: { slug: string; name: string }[];
  counts: Map<string, number>;
  total: number;
  active: string | null;
  onChange: (slug: string | null) => void;
  align?: "start" | "center";
}) {
  const t = useTranslations("Projects");
  const options = [{ slug: null, name: t("all") }, ...categories];

  return (
    <div
      className={`mb-8 flex md:mb-10 ${
        align === "center" ? "justify-center" : "justify-start"
      }`}
    >
      <div
        role="group"
        aria-label={t("filterLabel")}
        className="inline-flex max-w-full flex-wrap items-center justify-center gap-1 rounded-2xl border border-border/90 bg-surface/95 p-1 shadow-[var(--shadow-card)] sm:rounded-full dark:ring-1 dark:ring-white/[0.04] dark:ring-inset"
      >
        {options.map((option) => {
          const isSelected = active === option.slug;
          const count = option.slug ? (counts.get(option.slug) ?? 0) : total;
          return (
            <button
              key={option.slug ?? "all"}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onChange(option.slug)}
              className={`group inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.08em] uppercase transition-all duration-200 ease-out active:scale-[0.98] ${
                isSelected
                  ? "bg-foreground text-background shadow-sm"
                  : "text-muted hover:bg-surface-2 hover:text-foreground"
              }`}
            >
              {isSelected && (
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-accent"
                />
              )}
              <span>{option.name}</span>
              <span
                aria-hidden="true"
                className={`inline-flex min-w-4.5 items-center justify-center rounded-full px-1.5 py-0.5 text-[10px] leading-none tabular-nums transition-colors ${
                  isSelected
                    ? "bg-background/18 text-background"
                    : "bg-surface-2 text-muted group-hover:bg-border/70 group-hover:text-foreground"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function countByCategory(projects: { categorySlug: string | null }[]) {
  const map = new Map<string, number>();
  for (const p of projects) {
    if (p.categorySlug) {
      map.set(p.categorySlug, (map.get(p.categorySlug) ?? 0) + 1);
    }
  }
  return map;
}
