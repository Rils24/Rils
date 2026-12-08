import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { GithubIcon } from "@/components/icons/brand";
import { TechIcon } from "@/components/icons/tech-icons";
import { buttonClass } from "@/components/ui/button";
import { CoverImage } from "@/components/ui/cover-image";
import { localized } from "@/lib/content";
import type { Project } from "@/lib/data";

/*
 * Potongan isi studi kasus yang dipakai bersama oleh halaman penuh
 * (`/projects/[slug]`) dan pop-up (`@modal/(.)projects/[slug]`).
 */

export type ProjectView = ReturnType<typeof projectView>;

export function projectView(project: Project, locale: string) {
  return {
    project,
    title: localized(locale, project.title_id, project.title_en),
    summary: localized(locale, project.summary_id, project.summary_en),
    problem: localized(locale, project.problem_id, project.problem_en),
    solution: localized(locale, project.solution_id, project.solution_en),
    role: localized(locale, project.role_id, project.role_en),
    category: project.category
      ? localized(locale, project.category.name_id, project.category.name_en)
      : null,
  };
}

export function ProjectMeta({
  view,
  compact = false,
}: {
  view: ProjectView;
  compact?: boolean;
}) {
  const t = useTranslations("Project");
  const { project, role, category } = view;

  return (
    <dl
      className={`grid gap-x-8 gap-y-6 border-y border-border py-6 sm:grid-cols-2 ${
        compact ? "" : "lg:grid-cols-4 lg:py-8"
      }`}
    >
      {role && <Meta label={t("role")}>{role}</Meta>}
      {category && <Meta label={t("category")}>{category}</Meta>}
      {project.tech_stack.length > 0 && (
        <Meta label={t("stack")}>
          <ul className="flex flex-wrap gap-2">
            {project.tech_stack.map((tech) => (
              <li
                key={tech}
                className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface/90 px-2.5 py-1 text-sm font-medium text-foreground"
              >
                <TechIcon name={tech} className="size-4" />
                <span>{tech}</span>
              </li>
            ))}
          </ul>
        </Meta>
      )}
      {(project.demo_url || project.github_url) && (
        <Meta label={t("links")}>
          <div className="flex flex-wrap gap-2">
            {project.demo_url && (
              <a
                href={project.demo_url}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClass("primary")}
              >
                {t("demo")}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            )}
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClass("secondary")}
              >
                <GithubIcon className="size-4" />
                {t("source")}
              </a>
            )}
          </div>
        </Meta>
      )}
    </dl>
  );
}

export function ProjectCaseStudy({
  view,
  compact = false,
  headingLevel: Heading = "h2",
}: {
  view: ProjectView;
  compact?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const t = useTranslations("Project");
  const sections = [
    { label: t("problem"), body: view.problem },
    { label: t("solution"), body: view.solution },
  ].filter((s): s is { label: string; body: string } => Boolean(s.body));

  if (!sections.length) return <p className="text-muted">{t("pending")}</p>;

  return (
    <div className={`flex flex-col ${compact ? "gap-8" : "gap-12"}`}>
      {sections.map((section) => (
        <section
          key={section.label}
          className={compact ? "" : "grid gap-4 lg:grid-cols-12"}
        >
          <Heading
            className={`font-display font-bold tracking-tight ${
              compact ? "text-xl" : "text-2xl lg:col-span-3"
            }`}
          >
            {section.label}
          </Heading>
          <p
            className={`leading-relaxed whitespace-pre-line text-foreground/85 ${
              compact ? "mt-3" : "text-lg lg:col-span-8 lg:col-start-5"
            }`}
          >
            {section.body}
          </p>
        </section>
      ))}
    </div>
  );
}

export function ProjectGallery({
  view,
  placeholder,
  headingId,
  headingLevel: Heading = "h2",
}: {
  view: ProjectView;
  placeholder: string;
  headingId: string;
  headingLevel?: "h2" | "h3";
}) {
  const t = useTranslations("Project");
  const { project, title } = view;
  if (!project.gallery.length) return null;

  return (
    <section aria-labelledby={headingId}>
      <Heading
        id={headingId}
        className="font-display text-2xl font-bold tracking-tight"
      >
        {t("gallery")}
      </Heading>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {project.gallery.map((src, i) => (
          <li
            key={src}
            className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border"
          >
            <CoverImage
              src={src}
              alt={t("galleryImage", { number: i + 1, title })}
              placeholder={placeholder}
              sizes="(min-width: 640px) 600px, 100vw"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

function Meta({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="mt-2 font-medium">{children}</dd>
    </div>
  );
}
