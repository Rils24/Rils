"use client";

import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { CategoryTabs, countByCategory } from "@/components/category-tabs";
import {
  ProjectCard,
  ProjectCaseRow,
  type ProjectCardData,
} from "@/components/project-card";

/**
 * Home hanya memamerkan beberapa proyek teratas agar section tidak memanjang
 * seiring bertambahnya portofolio: 1 baris studi kasus besar + 2 kartu.
 * Daftar lengkap ada di /projects.
 */
const HOME_LIMIT = 3;

export function HomeProjectsShowcase({
  projects,
  categories,
}: {
  /** Semua proyek, sudah diurutkan (unggulan dulu). */
  projects: ProjectCardData[];
  categories: { slug: string; name: string }[];
}) {
  const t = useTranslations("Projects");
  const common = useTranslations("Common");
  const [active, setActive] = useState<string | null>(null);

  const counts = useMemo(() => countByCategory(projects), [projects]);
  const visible = useMemo(
    () =>
      (active
        ? projects.filter((p) => p.categorySlug === active)
        : projects
      ).slice(0, HOME_LIMIT),
    [active, projects],
  );
  const [lead, ...rest] = visible;
  const placeholder = common("imageComingSoon");

  return (
    <div>
      {categories.length > 1 && (
        <CategoryTabs
          categories={categories}
          counts={counts}
          total={projects.length}
          active={active}
          onChange={setActive}
          align="center"
        />
      )}

      {lead ? (
        <div
          key={active ?? "all"}
          className="flex flex-col gap-12 motion-safe:animate-fade-up md:gap-16"
        >
          <ProjectCaseRow project={lead} index={0} placeholder={placeholder} />
          {rest.length > 0 && (
            <ul className="grid gap-5 md:grid-cols-2">
              {rest.map((project) => (
                <li key={project.slug}>
                  <ProjectCard project={project} placeholder={placeholder} />
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        <p className="py-12 text-center text-muted">{t("empty")}</p>
      )}
    </div>
  );
}
