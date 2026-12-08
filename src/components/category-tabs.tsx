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
      role="group"
      aria-label={t("filterLabel")}
      className={`mb-12 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-border/75 pb-2 ${
        align === "center" ? "justify-center" : ""
      }`}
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
            className="relative inline-flex min-h-10 cursor-pointer items-center gap-2 px-2 py-2 text-xs font-semibold tracking-[0.12em] text-muted uppercase transition-colors duration-150 hover:text-foreground aria-pressed:text-foreground"
          >
            <span>{option.name}</span>
            <span
              aria-hidden="true"
              className={`rounded-full px-2 py-0.5 text-[11px] tabular-nums transition-colors ${
                isSelected
                  ? "bg-accent-solid/15 text-accent-text"
                  : "bg-surface-2 text-muted"
              }`}
            >
              {count}
            </span>
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 -bottom-[9px] h-[2px] origin-center rounded-full bg-accent transition-transform duration-200 ease-out ${
                isSelected ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
              }`}
            />
          </button>
        );
      })}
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
