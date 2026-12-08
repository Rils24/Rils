"use client";

import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { CategoryTabs, countByCategory } from "@/components/category-tabs";
import { ProjectCard, type ProjectCardData } from "@/components/project-card";

/**
 * Home menampilkan maksimal 3 proyek teratas dalam satu baris 3-kolom yang
 * ringkas dan seimbang. Daftar lengkap tersedia di /projects.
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

      {visible.length > 0 ? (
        <ul
          key={active ?? "all"}
          className="grid gap-5 motion-safe:animate-fade-up sm:grid-cols-2 lg:grid-cols-3"
        >
          {visible.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} placeholder={placeholder} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="py-12 text-center text-muted">{t("empty")}</p>
      )}
    </div>
  );
}
