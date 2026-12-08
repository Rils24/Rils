import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { TechIcon } from "@/components/icons/tech-icons";
import { ProjectMediaSlider } from "@/components/project-media-slider";
import { Link } from "@/i18n/navigation";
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
  gallery: string[];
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
    gallery: project.gallery,
  };
}

function TechList({ techStack, max }: { techStack: string[]; max: number }) {
  if (!techStack.length) return null;
  const shown = techStack.slice(0, max);
  const rest = techStack.length - shown.length;
  const chip =
    "inline-flex items-center gap-1 rounded-lg border border-border/80 bg-surface-2/75 px-2 py-0.5 text-[11px] font-medium text-foreground/90";
  return (
    <ul className="flex flex-wrap gap-1.5">
      {shown.map((tech) => (
        <li key={tech} className={chip}>
          <TechIcon name={tech} className="size-3" />
          <span>{tech}</span>
        </li>
      ))}
      {rest > 0 && <li className={`${chip} text-muted`}>+{rest}</li>}
    </ul>
  );
}

/**
 * Kartu proyek ringkas berstandar UI/UX Pro Max (Home 3-kolom, /projects,
 * dan "Proyek lainnya"), lengkap dengan slider galeri bila proyek memiliki
 * lebih dari 1 gambar.
 */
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
  const description = project.summary || project.solution || project.problem;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/90 bg-surface shadow-[var(--shadow-card)] transition-all duration-250 ease-out focus-within:ring-2 focus-within:ring-accent hover:-translate-y-1 hover:border-foreground/25 hover:shadow-[var(--shadow-card-hover)] dark:ring-1 dark:ring-white/[0.04] dark:ring-inset">
      <ProjectMediaSlider
        key={project.slug}
        thumbnailUrl={project.thumbnailUrl}
        gallery={project.gallery}
        title={project.title}
        placeholder={placeholder}
        sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
        aspectClass="aspect-[16/10]"
        frameClassName="border-b border-border/75 bg-surface-2"
        controlsPlacement="overlay"
        compact
        decorative
        zoomOnGroupHover
      />

      <div className="flex flex-1 flex-col p-5">
        {(project.categoryName || project.role) && (
          <div className="flex items-center justify-between gap-2">
            {project.categoryName ? (
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-accent-secondary-soft px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.12em] text-accent-secondary-text uppercase">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-accent-secondary"
                />
                {project.categoryName}
              </span>
            ) : (
              <span />
            )}
            {project.role && (
              <span className="min-w-0 truncate text-[11px] font-medium text-muted">
                {project.role}
              </span>
            )}
          </div>
        )}

        <Heading className="mt-3 font-display text-lg leading-snug font-bold tracking-tight text-foreground transition-colors duration-200 group-hover:text-accent-text">
          <Link
            href={`/projects/${project.slug}`}
            // Dibuka sebagai pop-up (@modal): halaman di belakang tidak digulir.
            scroll={false}
            className="cursor-pointer after:absolute after:inset-0 after:z-10 after:content-[''] focus-visible:outline-none"
          >
            <span className="line-clamp-2">{project.title}</span>
          </Link>
        </Heading>

        {description && (
          <p className="mt-2 line-clamp-2 text-[13.5px] leading-relaxed text-muted">
            {description}
          </p>
        )}

        {project.techStack.length > 0 && (
          <div className="mt-3.5">
            <TechList techStack={project.techStack} max={3} />
          </div>
        )}

        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between gap-2 border-t border-border/70 pt-3.5">
            <span className="text-xs font-semibold text-foreground/90 transition-colors duration-200 group-hover:text-accent-text">
              {t("caseStudy")}
            </span>
            <span
              aria-hidden="true"
              className="inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-border text-muted transition-all duration-200 group-hover:border-accent-solid group-hover:bg-accent-solid group-hover:text-accent-foreground"
            >
              <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
