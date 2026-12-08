import {
  ArrowUpRight,
  Award,
  Briefcase,
  GraduationCap,
  MapPin,
  Users,
} from "lucide-react";
import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { localized } from "@/lib/content";
import type {
  Certification,
  Education,
  Experience as Job,
  Organization,
} from "@/lib/data";

export async function Experience({
  experiences,
  educations,
  certifications,
  organizations,
}: {
  experiences: Job[];
  educations: Education[];
  certifications: Certification[];
  organizations: Organization[];
}) {
  const [locale, format, t, common] = await Promise.all([
    getLocale(),
    getFormatter(),
    getTranslations("Experience"),
    getTranslations("Common"),
  ]);

  const month = (date: string) =>
    format.dateTime(new Date(date), { month: "short", year: "numeric" });
  const period = (start: string, end: string | null) =>
    `${month(start)} – ${end ? month(end) : common("present")}`;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-border/75 py-20 md:py-28"
    >
      <Container>
        <SectionHeader
          id="experience-heading"
          eyebrow={t("eyebrow")}
          title={t("title")}
          align="center"
        />

        {/* Baris 1: Pengalaman Kerja dalam grid 3-kolom penuh yang seimbang */}
        {experiences.length > 0 && (
          <div>
            <div className="mb-6 flex items-center gap-3">
              <h3 className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold tracking-[0.16em] text-muted uppercase">
                <Briefcase
                  aria-hidden="true"
                  className="size-4 text-accent-secondary-text"
                />
                {t("work")}
              </h3>
              <span aria-hidden="true" className="h-px flex-1 bg-border/75" />
            </div>

            <Stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {experiences.map((job, index) => {
                const location = localized(
                  locale,
                  job.location_id,
                  job.location_en,
                );
                const highlights = localized(
                  locale,
                  job.highlights_id,
                  job.highlights_en,
                );
                const num = String(index + 1).padStart(2, "0");

                return (
                  <StaggerItem
                    key={job.id}
                    className="group flex h-full flex-col rounded-2xl border border-border/90 bg-surface/95 p-6 shadow-[var(--shadow-card)] transition-all duration-250 ease-out hover:-translate-y-0.5 hover:border-foreground/25 hover:shadow-[var(--shadow-card-hover)] dark:ring-1 dark:ring-white/[0.04] dark:ring-inset"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="inline-flex items-center rounded-full bg-accent-secondary-soft px-3 py-1 text-[11px] font-semibold tracking-wider text-accent-secondary-text uppercase tabular-nums">
                        {period(job.start_date, job.end_date)}
                      </p>
                      <span
                        aria-hidden="true"
                        className="font-display text-xs font-bold text-muted/60 tabular-nums transition-colors group-hover:text-accent"
                      >
                        {num}
                      </span>
                    </div>

                    <h4 className="mt-4 font-display text-xl leading-snug font-bold tracking-tight">
                      {localized(locale, job.position_id, job.position_en)}
                    </h4>
                    <p className="mt-1 text-sm font-semibold text-foreground/85">
                      {job.company}
                    </p>
                    {location && (
                      <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-muted">
                        <MapPin
                          aria-hidden="true"
                          className="size-3.5 shrink-0 text-accent/80"
                        />
                        <span>{location}</span>
                      </p>
                    )}

                    {highlights.length > 0 && (
                      <ul className="mt-5 flex flex-1 flex-col gap-2.5 border-t border-border/75 pt-5 text-sm leading-relaxed text-foreground/82">
                        {highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </StaggerItem>
                );
              })}
            </Stagger>
          </div>
        )}

        <div id="education">
          {/* Baris 2: Pendidikan & Sertifikat berdampingan dengan tinggi seimbang */}
          {(educations.length > 0 || certifications.length > 0) && (
            <div className="mt-12 grid gap-6 lg:grid-cols-12">
              {educations.length > 0 && (
                <Reveal className="flex flex-col lg:col-span-5">
                  <div className="mb-5 flex items-center gap-3">
                    <h3 className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold tracking-[0.16em] text-muted uppercase">
                      <GraduationCap
                        aria-hidden="true"
                        className="size-4 text-accent-secondary-text"
                      />
                      {t("education")}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="h-px flex-1 bg-border/75"
                    />
                  </div>

                  <ul className="flex flex-1 flex-col gap-4">
                    {educations.map((edu) => (
                      <li
                        key={edu.id}
                        className="flex flex-1 items-start gap-4 rounded-2xl border border-border/90 bg-surface/95 p-6 shadow-[var(--shadow-card)] transition-colors duration-200 hover:border-foreground/25 dark:ring-1 dark:ring-white/[0.04] dark:ring-inset"
                      >
                        <span
                          aria-hidden="true"
                          className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent-secondary text-white shadow-sm"
                        >
                          <GraduationCap className="size-5" strokeWidth={1.9} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="inline-flex items-center rounded-full bg-accent-secondary-soft px-3 py-0.5 text-[11px] font-semibold tracking-wider text-accent-secondary-text uppercase tabular-nums">
                            {period(edu.start_date, edu.end_date)}
                          </p>
                          <h4 className="mt-2.5 font-display text-lg leading-snug font-bold tracking-tight">
                            {edu.institution}
                          </h4>
                          <p className="mt-1 text-sm text-muted">
                            {localized(locale, edu.program_id, edu.program_en)}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              )}

              {certifications.length > 0 && (
                <Reveal delay={0.08} className="flex flex-col lg:col-span-7">
                  <div className="mb-5 flex items-center gap-3">
                    <h3 className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold tracking-[0.16em] text-muted uppercase">
                      <Award
                        aria-hidden="true"
                        className="size-4 text-accent-secondary-text"
                      />
                      {t("certifications")}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="h-px flex-1 bg-border/75"
                    />
                  </div>

                  <ul className="grid flex-1 gap-4 sm:grid-cols-2">
                    {certifications.map((cert) => (
                      <li
                        key={cert.id}
                        className="flex h-full items-start justify-between gap-4 rounded-2xl border border-border/90 bg-surface/95 p-6 shadow-[var(--shadow-card)] transition-colors duration-200 hover:border-foreground/25 dark:ring-1 dark:ring-white/[0.04] dark:ring-inset"
                      >
                        <div className="flex items-start gap-3.5">
                          <span
                            aria-hidden="true"
                            className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent-secondary-soft text-accent-secondary-text"
                          >
                            <Award className="size-5" strokeWidth={1.9} />
                          </span>
                          <div className="min-w-0">
                            <h4 className="font-display text-base leading-snug font-bold tracking-tight">
                              {cert.name}
                            </h4>
                            {(cert.issuer || cert.issued_at) && (
                              <p className="mt-1.5 text-xs text-muted">
                                {[
                                  cert.issuer,
                                  cert.issued_at && month(cert.issued_at),
                                ]
                                  .filter(Boolean)
                                  .join(" · ")}
                              </p>
                            )}
                          </div>
                        </div>
                        {cert.credential_url && (
                          <a
                            href={cert.credential_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${t("credential")}: ${cert.name}`}
                            className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-accent hover:text-accent"
                          >
                            <ArrowUpRight
                              aria-hidden="true"
                              className="size-4"
                            />
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              )}
            </div>
          )}

          {/* Baris 3: Organisasi */}
          {organizations.length > 0 && (
            <Reveal className="mt-12">
              <div className="mb-5 flex items-center gap-3">
                <h3 className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold tracking-[0.16em] text-muted uppercase">
                  <Users
                    aria-hidden="true"
                    className="size-4 text-accent-secondary-text"
                  />
                  {t("organizations")}
                </h3>
                <span aria-hidden="true" className="h-px flex-1 bg-border/75" />
              </div>

              <ul className="grid gap-4 md:grid-cols-2">
                {organizations.map((org) => {
                  const description = localized(
                    locale,
                    org.description_id,
                    org.description_en,
                  );
                  return (
                    <li
                      key={org.id}
                      className="flex h-full items-start gap-4 rounded-2xl border border-border/90 bg-surface/95 p-6 shadow-[var(--shadow-card)] transition-colors duration-200 hover:border-foreground/25 dark:ring-1 dark:ring-white/[0.04] dark:ring-inset"
                    >
                      <span
                        aria-hidden="true"
                        className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent-secondary-soft text-accent-secondary-text"
                      >
                        <Users className="size-5" strokeWidth={1.9} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="inline-flex items-center rounded-full bg-accent-secondary-soft px-3 py-0.5 text-[11px] font-semibold tracking-wider text-accent-secondary-text uppercase tabular-nums">
                          {period(org.start_date, org.end_date)}
                        </p>
                        <h4 className="mt-2.5 font-display text-lg leading-snug font-bold tracking-tight">
                          {org.name}
                        </h4>
                        <p className="mt-1 text-sm font-semibold text-foreground/85">
                          {localized(locale, org.position_id, org.position_en)}
                        </p>
                        {description && (
                          <p className="mt-2 text-sm leading-relaxed text-muted">
                            {description}
                          </p>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          )}
        </div>
      </Container>
    </section>
  );
}
