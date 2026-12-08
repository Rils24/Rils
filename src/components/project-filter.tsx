"use client";

import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { CategoryTabs, countByCategory } from "@/components/category-tabs";
import { ProjectCard, type ProjectCardData } from "@/components/project-card";
import { buttonClass } from "@/components/ui/button";

/** Jumlah kartu per "halaman" (3 baris × 3 kolom di desktop). */
const PAGE_SIZE = 9;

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
  const [limit, setLimit] = useState(PAGE_SIZE);

  const counts = useMemo(() => countByCategory(projects), [projects]);
  const visible = useMemo(
    () =>
      active ? projects.filter((p) => p.categorySlug === active) : projects,
    [active, projects],
  );

  return (
    <>
      {categories.length > 1 && (
        <CategoryTabs
          categories={categories}
          counts={counts}
          total={projects.length}
          active={active}
          onChange={(slug) => {
            setActive(slug);
            setLimit(PAGE_SIZE);
          }}
        />
      )}

      {visible.length > 0 ? (
        <>
          <ul
            key={active ?? "all"}
            className="grid gap-5 motion-safe:animate-fade-up sm:grid-cols-2 lg:grid-cols-3"
          >
            {visible.slice(0, limit).map((project) => (
              <li key={project.slug}>
                <ProjectCard
                  project={project}
                  placeholder={common("imageComingSoon")}
                  headingLevel="h2"
                />
              </li>
            ))}
          </ul>
          {visible.length > limit && (
            <div className="mt-12 flex justify-center">
              <button
                type="button"
                onClick={() => setLimit((n) => n + PAGE_SIZE)}
                className={buttonClass("secondary", "lg")}
              >
                {t("showMore", {
                  count: Math.min(PAGE_SIZE, visible.length - limit),
                })}
              </button>
            </div>
          )}
        </>
      ) : (
        <p className="py-12 text-muted">{t("empty")}</p>
      )}
    </>
  );
}
