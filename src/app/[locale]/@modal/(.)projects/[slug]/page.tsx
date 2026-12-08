import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import {
  ProjectCaseStudy,
  ProjectGallery,
  ProjectMeta,
  projectView,
} from "@/components/project-detail";
import { ProjectModalToolbar } from "@/components/project-modal";
import { ProjectMediaSlider } from "@/components/project-media-slider";
import { getPathname, Link } from "@/i18n/navigation";
import { localized } from "@/lib/content";
import { getProject, getProjects } from "@/lib/data";
import { modalTitleId } from "@/lib/project-modal";

/*
 * Studi kasus sebagai pop-up: dipakai saat kartu proyek diklik (navigasi
 * client). Membuka URL yang sama secara langsung / refresh tetap menampilkan
 * halaman penuh `app/[locale]/projects/[slug]` (bagus untuk SEO & berbagi).
 */

export async function generateStaticParams() {
  const projects = await getProjects();
  // Cache Components mewajibkan minimal satu param; "_" akan berujung 404.
  return projects.length
    ? projects.map((p) => ({ slug: p.slug }))
    : [{ slug: "_" }];
}

// Judul tab ikut berganti saat pop-up terbuka (sama dengan halaman penuh).
export async function generateMetadata({
  params,
}: PageProps<"/[locale]/projects/[slug]">): Promise<Metadata> {
  const [{ slug }, locale] = await Promise.all([params, getLocale()]);
  const project = await getProject(slug);
  return project
    ? { title: localized(locale, project.title_id, project.title_en) }
    : {};
}

export default async function ProjectModalPage({
  params,
}: PageProps<"/[locale]/projects/[slug]">) {
  const { slug } = await params;
  const [locale, t, common, project, all] = await Promise.all([
    getLocale(),
    getTranslations("Project"),
    getTranslations("Common"),
    getProject(slug),
    getProjects(),
  ]);
  if (!project) notFound();

  const view = projectView(project, locale);
  const index = all.findIndex((p) => p.slug === project.slug);
  const toTarget = (i: number) => {
    const p = all[i];
    return p
      ? { slug: p.slug, title: localized(locale, p.title_id, p.title_en) }
      : null;
  };
  const prev = toTarget(index - 1);
  const next = toTarget(index + 1);
  const placeholder = common("imageComingSoon");

  return (
    <>
      <ProjectModalToolbar
        prev={prev}
        next={next}
        fullHref={getPathname({ href: `/projects/${project.slug}`, locale })}
        labels={{
          close: t("close"),
          prev: t("prevProject"),
          next: t("nextProject"),
          openFull: t("openFull"),
        }}
      />

      <article className="px-5 pt-6 pb-10 sm:px-10 sm:pt-8 sm:pb-12">
        <ProjectMediaSlider
          key={project.slug}
          thumbnailUrl={project.thumbnail_url}
          gallery={project.gallery}
          title={view.title}
          placeholder={placeholder}
          sizes="(min-width: 960px) 816px, 100vw"
          aspectClass="aspect-[16/9]"
          frameClassName="rounded-2xl border border-border bg-surface"
          controlsPlacement="below"
        />

        <header className="mt-8">
          {view.category && (
            <p className="text-sm font-semibold tracking-[0.12em] text-accent-secondary-text uppercase">
              {view.category}
            </p>
          )}
          <h2
            id={modalTitleId(project.slug)}
            className="mt-2 font-display text-3xl leading-tight font-bold tracking-tight sm:text-4xl"
          >
            {view.title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            {view.summary}
          </p>
        </header>

        <div className="mt-8">
          <ProjectMeta view={view} compact />
        </div>

        <div className="mt-10">
          <ProjectCaseStudy view={view} compact headingLevel="h3" />
        </div>

        {project.gallery.length > 0 && (
          <div className="mt-12">
            <ProjectGallery
              view={view}
              placeholder={placeholder}
              headingId="project-modal-gallery"
              headingLevel="h3"
            />
          </div>
        )}

        {(prev || next) && (
          <nav
            aria-label={t("moreProjects")}
            className="mt-12 grid gap-3 border-t border-border pt-8 sm:grid-cols-2"
          >
            {prev ? (
              <Link
                href={`/projects/${prev.slug}`}
                replace
                scroll={false}
                className="group rounded-2xl border border-border p-4 transition-colors duration-200 hover:border-foreground/30 hover:bg-surface"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] text-muted uppercase">
                  <ArrowLeft
                    aria-hidden="true"
                    className="size-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
                  />
                  {t("prevProject")}
                </span>
                <span className="mt-1.5 block font-display font-bold">
                  {prev.title}
                </span>
              </Link>
            ) : (
              <span className="hidden sm:block" />
            )}
            {next && (
              <Link
                href={`/projects/${next.slug}`}
                replace
                scroll={false}
                className="group rounded-2xl border border-border p-4 text-right transition-colors duration-200 hover:border-foreground/30 hover:bg-surface"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] text-muted uppercase">
                  {t("nextProject")}
                  <ArrowRight
                    aria-hidden="true"
                    className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </span>
                <span className="mt-1.5 block font-display font-bold">
                  {next.title}
                </span>
              </Link>
            )}
          </nav>
        )}
      </article>
    </>
  );
}
