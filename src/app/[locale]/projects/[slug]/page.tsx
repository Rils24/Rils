import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { pageMetadata, siteUrl } from "@/lib/seo";
import { getLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { ProjectCard, toProjectCard } from "@/components/project-card";
import {
  ProjectCaseStudy,
  ProjectGallery,
  ProjectMeta,
  projectView,
} from "@/components/project-detail";
import { Container } from "@/components/ui/container";
import { ProjectMediaSlider } from "@/components/project-media-slider";
import { Link } from "@/i18n/navigation";
import { localized } from "@/lib/content";
import { getProfile, getProject, getProjects } from "@/lib/data";

export async function generateStaticParams() {
  const projects = await getProjects();
  // Cache Components mewajibkan minimal satu param; "_" akan berujung 404.
  return projects.length
    ? projects.map((p) => ({ slug: p.slug }))
    : [{ slug: "_" }];
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/projects/[slug]">): Promise<Metadata> {
  const [{ slug }, locale] = await Promise.all([params, getLocale()]);
  const project = await getProject(slug);
  if (!project) return {};
  return pageMetadata({
    locale,
    path: `/projects/${project.slug}`,
    title: localized(locale, project.title_id, project.title_en),
    description: localized(locale, project.summary_id, project.summary_en),
  });
}

export default async function ProjectPage({
  params,
}: PageProps<"/[locale]/projects/[slug]">) {
  const { slug } = await params;
  const [locale, t, common, project, all, profile] = await Promise.all([
    getLocale(),
    getTranslations("Project"),
    getTranslations("Common"),
    getProject(slug),
    getProjects(),
    getProfile(),
  ]);
  if (!project) notFound();

  const view = projectView(project, locale);
  const { title, summary, category } = view;
  const others = all.filter((p) => p.slug !== project.slug).slice(0, 3);
  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: title,
    description: summary,
    url: `${siteUrl()}/${locale}/projects/${project.slug}`,
    inLanguage: locale,
    ...(project.thumbnail_url ? { image: project.thumbnail_url } : {}),
    ...(project.tech_stack.length
      ? { keywords: project.tech_stack.join(", ") }
      : {}),
    ...(category ? { genre: category } : {}),
    author: {
      "@type": "Person",
      name: profile?.name ?? "Syahril Aprialsyah",
      url: siteUrl(),
    },
  };

  return (
    <article className="pt-28 pb-20 md:pt-36 md:pb-28">
      <JsonLd data={projectSchema} />
      <Container>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-foreground"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          {t("back")}
        </Link>

        <header className="mt-8 max-w-4xl">
          {category && (
            <p className="font-medium text-accent-text">{category}</p>
          )}
          <h1 className="mt-3 font-display text-4xl leading-[1.05] font-bold tracking-tight sm:text-6xl">
            {title}
          </h1>
          <p className="mt-6 text-xl leading-relaxed text-muted">{summary}</p>
        </header>

        <div className="mt-12">
          <ProjectMeta view={view} />
        </div>

        <div className="mt-12">
          <ProjectMediaSlider
            key={project.slug}
            thumbnailUrl={project.thumbnail_url}
            gallery={project.gallery}
            title={title}
            placeholder={common("imageComingSoon")}
            sizes="(min-width: 1248px) 1200px, 100vw"
            aspectClass="aspect-[16/9]"
            frameClassName="rounded-2xl border border-border bg-surface"
            controlsPlacement="below"
            priority
          />
        </div>

        <div className="mt-16 md:mt-20">
          <ProjectCaseStudy view={view} />
        </div>

        {project.gallery.length > 0 && (
          <div className="mt-20">
            <ProjectGallery
              view={view}
              placeholder={common("imageComingSoon")}
              headingId="gallery"
            />
          </div>
        )}
      </Container>

      {others.length > 0 && (
        <section
          aria-labelledby="others"
          className="mt-24 border-t border-border pt-20"
        >
          <Container>
            <h2
              id="others"
              className="mb-10 font-display text-3xl font-bold tracking-tight"
            >
              {t("others")}
            </h2>
            <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {others.map((p) => (
                <li key={p.id}>
                  <ProjectCard
                    project={toProjectCard(p, locale)}
                    placeholder={common("imageComingSoon")}
                  />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}
    </article>
  );
}
