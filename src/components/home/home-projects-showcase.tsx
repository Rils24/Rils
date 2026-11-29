"use client";

import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { ProjectCard, type ProjectCardData } from "@/components/project-card";

export function HomeProjectsShowcase({
  projects,
  categories,
}: {
  projects: ProjectCardData[];
  categories: { slug: string; name: string }[];
}) {
  const t = useTranslations("Projects");
  const common = useTranslations("Common");
  const [active, setActive] = useState<string | null>(null);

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
    <div>
      {categories.length > 1 && (
        <div
          role="group"
          aria-label={t("filterLabel")}
          className="mb-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-b border-border/75 pb-2"
        >
          {options.map((option) => {
            const isSelected = active === option.slug;
            return (
              <button
                key={option.slug ?? "all"}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActive(option.slug)}
                className="relative min-h-10 cursor-pointer px-2.5 py-2 text-xs font-semibold tracking-[0.14em] text-muted uppercase transition-colors duration-150 hover:text-foreground aria-pressed:text-foreground"
              >
                {option.name}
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
          className="grid gap-5 motion-safe:animate-fade-up sm:grid-cols-2 lg:grid-cols-3"
        >
          {visible.slice(0, 6).map((project) => (
            <li key={project.slug}>
              <ProjectCard
                project={project}
                placeholder={common("imageComingSoon")}
                variant="gallery"
              />
            </li>
          ))}
        </ul>
      ) : (
        <p className="py-12 text-center text-muted">{t("empty")}</p>
      )}
    </div>
  );
}
