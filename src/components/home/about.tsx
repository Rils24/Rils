import {
  ArrowUpRight,
  Compass,
  Database,
  Download,
  Layout,
  Server,
  type LucideIcon,
} from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { TechIcon } from "@/components/icons/tech-icons";
import { Magnetic } from "@/components/motion/magnetic";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { SocialLinks } from "@/components/site/social-links";
import { buttonClass } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Link } from "@/i18n/navigation";
import { localized } from "@/lib/content";
import type { Profile, Skill } from "@/lib/data";

const GROUPS = ["frontend", "backend", "database", "other"] as const;
type GroupKey = (typeof GROUPS)[number];

const GROUP_ICONS: Record<GroupKey, LucideIcon> = {
  frontend: Layout,
  backend: Server,
  database: Database,
  other: Compass,
};

export async function About({
  profile,
  skills,
  stats,
}: {
  profile: Profile;
  skills: Skill[];
  stats?: {
    projects: number;
    experiences: number;
    skills: number;
  };
}) {
  const [locale, t, hero, footer] = await Promise.all([
    getLocale(),
    getTranslations("About"),
    getTranslations("Hero"),
    getTranslations("Footer"),
  ]);
  const about = localized(locale, profile.about_id, profile.about_en);

  const metricItems = stats
    ? [
        { value: `${stats.projects}+`, label: t("stats.projects") },
        { value: `${stats.experiences}`, label: t("stats.experiences") },
        { value: `${stats.skills}+`, label: t("stats.skills") },
      ]
    : [];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-border/75 py-20 md:py-28"
    >
      <Container className="grid gap-12 lg:grid-cols-12 lg:items-start">
        <Reveal className="lg:col-span-5">
          <p className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-border/90 bg-surface/90 px-3.5 py-1 text-xs font-semibold tracking-[0.16em] text-accent-secondary-text uppercase dark:ring-1 dark:ring-inset dark:ring-white/[0.04]">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-accent-secondary"
            />
            {t("eyebrow")}
          </p>
          <h2
            id="about-heading"
            className="font-display text-3xl leading-[1.12] font-bold tracking-tight text-balance sm:text-4xl lg:text-[2.75rem]"
          >
            {t("title")}
          </h2>
          {about && (
            <p className="mt-6 max-w-prose text-base leading-relaxed text-muted sm:text-[1.05rem]">
              {about}
            </p>
          )}

          {/* Ringkasan metrik nyata dari portofolio */}
          {metricItems.length > 0 && (
            <dl className="mt-8 grid grid-cols-3 gap-3">
              {metricItems.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-border/90 bg-surface/95 p-4 shadow-[var(--shadow-card)] dark:ring-1 dark:ring-inset dark:ring-white/[0.04]"
                >
                  <dt className="text-[11px] font-medium leading-snug text-muted">
                    {metric.label}
                  </dt>
                  <dd className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-foreground tabular-nums sm:text-3xl">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {profile.cv_url ? (
              <Magnetic strength={0.2}>
                <a
                  href={profile.cv_url}
                  download
                  className={buttonClass("primary", "lg")}
                >
                  <Download aria-hidden="true" className="size-4" />
                  {hero("downloadCv")}
                </a>
              </Magnetic>
            ) : (
              <Magnetic strength={0.2}>
                <Link
                  href="/contact"
                  prefetch={true}
                  className={buttonClass("secondary", "lg")}
                >
                  {hero("contact")}
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </Link>
              </Magnetic>
            )}
            <SocialLinks profile={profile} label={footer("social")} />
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <h3 className="mb-5 text-xs font-semibold tracking-[0.16em] text-muted uppercase">
            {t("skills")}
          </h3>
          <Stagger className="grid gap-4 sm:grid-cols-2">
            {GROUPS.map((group) => {
              const items = skills.filter((s) => s.group_name === group);
              if (!items.length) return null;
              const GroupIcon = GROUP_ICONS[group];
              return (
                <StaggerItem
                  key={group}
                  className="rounded-2xl border border-border/90 bg-surface/95 p-5 shadow-[var(--shadow-card)] transition-colors duration-200 hover:border-accent-secondary/50 dark:ring-1 dark:ring-inset dark:ring-white/[0.04]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className="inline-flex size-8 items-center justify-center rounded-lg bg-accent-secondary-soft text-accent-secondary-text"
                      >
                        <GroupIcon className="size-4" strokeWidth={1.9} />
                      </span>
                      <p className="font-display text-sm font-bold tracking-[0.06em] text-foreground uppercase">
                        {t(`groups.${group}`)}
                      </p>
                    </div>
                    <span className="rounded-full bg-surface-2 px-2 py-0.5 text-[11px] font-semibold text-muted tabular-nums">
                      {items.length}
                    </span>
                  </div>

                  <ul className="mt-4 flex flex-wrap gap-2">
                    {items.map((skill) => {
                      const label = localized(
                        locale,
                        skill.name_id,
                        skill.name_en,
                      );
                      const iconKey = skill.name_en || skill.name_id;
                      return (
                        <li
                          key={skill.id}
                          className="inline-flex items-center gap-2 rounded-xl border border-border/90 bg-surface-2/65 px-3 py-1.5 text-xs font-medium text-foreground/95 transition-all duration-150 hover:-translate-y-0.5 hover:border-accent-secondary/50 hover:bg-surface-2"
                        >
                          <TechIcon name={iconKey} className="size-4" />
                          <span>{label}</span>
                        </li>
                      );
                    })}
                  </ul>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </Container>
    </section>
  );
}
