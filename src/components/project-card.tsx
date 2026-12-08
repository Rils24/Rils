import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { TechIcon } from "@/components/icons/tech-icons";
import { Link } from "@/i18n/navigation";
import { CoverImage } from "@/components/ui/cover-image";
import { localized } from "@/lib/content";
import type { Project } from "@/lib/data";

export type ProjectCardData = {
  slug: string;
  title: string;
  summary: string;
  role: string | null;
  problem: string | null;
  solution: string | null;
  categorySlug: string | null;
  categoryName: string | null;
  techStack: string[];
  thumbnailUrl: string | null;
};

function text(value: string | null) {
  return value?.trim() ? value.trim() : null;
}

export function toProjectCard(
  project: Project,
  locale: string,
): ProjectCardData {
  return {
    slug: project.slug,
    title: localized(locale, project.title_id, project.title_en),
    summary: localized(locale, project.summary_id, project.summary_en),
    role: text(localized(locale, project.role_id, project.role_en)),
    problem: text(localized(locale, project.problem_id, project.problem_en)),
    solution: text(localized(locale, project.solution_id, project.solution_en)),
    categorySlug: project.category?.slug ?? null,
    categoryName: project.category
      ? localized(locale, project.category.name_id, project.category.name_en)
      : null,
    techStack: project.tech_stack,
    thumbnailUrl: project.thumbnail_url,
  };
}

/** Peran → Masalah → Solusi: hanya baris yang terisi yang ditampilkan. */
function useCaseRows(project: ProjectCardData) {
  const t = useTranslations("Projects");
  return [
    { label: t("role"), body: project.role },
    { label: t("problem"), body: project.problem },
    { label: t("solution"), body: project.solution },
  ].filter((row): row is { label: string; body: string } => Boolean(row.body));
}

function TechList({
  techStack,
  max,
  size = "md",
}: {
  techStack: string[];
  max: number;
  size?: "sm" | "md";
}) {
  if (!techStack.length) return null;
  const shown = techStack.slice(0, max);
  const rest = techStack.length - shown.length;
  const chip =
    "inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-2/75 font-medium text-foreground/90";
  const pad = size === "sm" ? "px-2.5 py-1 text-xs" : "px-3 py-1 text-[13px]";
  return (
    <ul className="flex flex-wrap gap-1.5">
      {shown.map((tech) => (
        <li key={tech} className={`${chip} ${pad}`}>
          <TechIcon name={tech} className="size-3.5" />
          <span>{tech}</span>
        </li>
      ))}
      {rest > 0 && <li className={`${chip} ${pad} text-muted`}>+{rest}</li>}
    </ul>
  );
}

/** Kartu grid ringkas (halaman /projects dan "Proyek lainnya"). */
export function ProjectCard({
  project,
  placeholder,
  headingLevel: Heading = "h3",
}: {
  project: ProjectCardData;
  placeholder: string;
  headingLevel?: "h2" | "h3";
}) {
  const t = useTranslations("Projects");
  const rows = useCaseRows(project);
  const hasCase = Boolean(project.problem || project.solution);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/90 bg-surface shadow-[var(--shadow-card)] transition-all duration-300 ease-out focus-within:ring-2 focus-within:ring-accent hover:-translate-y-1 hover:border-foreground/25 hover:shadow-[var(--shadow-card-hover)] dark:ring-1 dark:ring-white/[0.04] dark:ring-inset">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border/80">
        <div className="absolute inset-0 transition-transform duration-500 ease-out motion-safe:group-hover:scale-105">
          <CoverImage
            src={project.thumbnailUrl}
            alt=""
            placeholder={placeholder}
            sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        {project.categoryName && (
          <p className="text-xs font-semibold tracking-[0.12em] text-accent-secondary-text uppercase">
            {project.categoryName}
          </p>
        )}
        <Heading className="mt-2 font-display text-xl leading-snug font-bold tracking-tight">
          <Link
            href={`/projects/${project.slug}`}
            // Dibuka sebagai pop-up (@modal): halaman di belakang tidak digulir.
            scroll={false}
            className="cursor-pointer after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {project.title}
          </Link>
        </Heading>

        {!hasCase && (
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">
            {project.summary}
          </p>
        )}

        {rows.length > 0 && (
          <dl className="mt-4 space-y-2.5 text-sm">
            {rows.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-[4.75rem_1fr] gap-3"
              >
                <dt className="pt-px text-[11px] font-semibold tracking-[0.1em] text-muted uppercase">
                  {row.label}
                </dt>
                <dd className="line-clamp-2 leading-relaxed text-foreground/85">
                  {row.body}
                </dd>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-auto pt-6">
          <TechList techStack={project.techStack} max={4} size="sm" />
          <p className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors duration-200 group-hover:text-accent-text">
            {t("caseStudy")}
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </p>
        </div>
      </div>
    </article>
  );
}

/**
 * Baris studi kasus untuk Home: gambar besar + Peran / Masalah / Solusi /
 * Tech stack di sampingnya, sisi gambar berselang-seling di desktop.
 */
export function ProjectCaseRow({
  project,
  index,
  placeholder,
}: {
  project: ProjectCardData;
  index: number;
  placeholder: string;
}) {
  const t = useTranslations("Projects");
  const rows = useCaseRows(project);
  const flip = index % 2 === 1;

  return (
    <article className="group relative grid items-center gap-7 lg:grid-cols-12 lg:gap-14">
      <div
        className={`relative aspect-[16/10] overflow-hidden rounded-2xl border border-border/90 bg-surface shadow-[var(--shadow-card)] transition-shadow duration-300 group-hover:shadow-[var(--shadow-card-hover)] lg:col-span-7 ${
          flip ? "lg:order-last" : ""
        }`}
      >
        <div className="absolute inset-0 transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04]">
          <CoverImage
            src={project.thumbnailUrl}
            alt=""
            placeholder={placeholder}
            sizes="(min-width: 1248px) 680px, (min-width: 1024px) 56vw, 100vw"
          />
        </div>
      </div>

      <div className="lg:col-span-5">
        <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.14em] uppercase">
          <span className="font-display text-sm text-accent-text tabular-nums">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span aria-hidden="true" className="h-px w-8 bg-border" />
          {project.categoryName && (
            <span className="text-accent-secondary-text">
              {project.categoryName}
            </span>
          )}
        </p>

        <h3 className="mt-4 font-display text-2xl leading-tight font-bold tracking-tight sm:text-3xl">
          <Link
            href={`/projects/${project.slug}`}
            // Dibuka sebagai pop-up (@modal): halaman di belakang tidak digulir.
            scroll={false}
            className="cursor-pointer after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 leading-relaxed text-muted">
          {project.summary}
        </p>

        {rows.length > 0 && (
          <dl className="mt-6 divide-y divide-border/70 border-y border-border/70">
            {rows.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-[5.5rem_1fr] gap-4 py-3.5 text-sm"
              >
                <dt className="pt-px text-[11px] font-semibold tracking-[0.12em] text-muted uppercase">
                  {row.label}
                </dt>
                <dd className="line-clamp-3 leading-relaxed text-foreground/90">
                  {row.body}
                </dd>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-5">
          <TechList techStack={project.techStack} max={6} />
        </div>

        <p className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors duration-200 group-hover:text-accent-text">
          {t("caseStudy")}
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </p>
      </div>
    </article>
  );
}
