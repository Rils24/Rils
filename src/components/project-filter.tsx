"use client";

import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { ProjectCard, type ProjectCardData } from "@/components/project-card";

export function ProjectFilter({
  projects,
  categories,
}: {
  projects: ProjectCardData[];
  categories: { slug: string; name: string }[];
}) {
  const t = useTranslations("Projects");
  const common = useTranslations("Common");
  const [active, setActive] = useState<string | null>(null);

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of projects) {
      if (p.categorySlug) {
        map.set(p.categorySlug, (map.get(p.categorySlug) ?? 0) + 1);
      }
    }
    return map;
  }, [projects]);

  const visible = useMemo(
    () =>
      active
        ? projects.filter((p) => p.categorySlug === active)
        : projects,
    [active, projects],
  );

  const options = useMemo(
    () => [{ slug: null, name: t("all") }, ...categories],
    [categories, t],
  );

  return (
    <>
      {categories.length > 1 && (
        <div
          role="group"
          aria-label={t("filterLabel")}
          className="mb-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-border/75 pb-2"
        >
          {options.map((option) => {
            const isSelected = active === option.slug;
            const count = option.slug
              ? (counts.get(option.slug) ?? 0)
              : projects.length;
            return (
              <button
                key={option.slug ?? "all"}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActive(option.slug)}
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
      )}

      {visible.length > 0 ? (
        <ul
          key={active ?? "all"}
          className="grid gap-5 motion-safe:animate-fade-up md:grid-cols-2 lg:grid-cols-3"
        >
          {visible.map((project) => (
            <li key={project.slug}>
              <ProjectCard
                project={project}
                placeholder={common("imageComingSoon")}
                headingLevel="h2"
              />
            </li>
          ))}
        </ul>
      ) : (
        <p className="py-12 text-muted">{t("empty")}</p>
      )}
    </>
  );
}
