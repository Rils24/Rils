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

        {/* Baris 2: Bento 2-kolom terpadu (Kiri: Pendidikan & Sertifikat, Kanan: Timeline Organisasi) */}
        {(educations.length > 0 ||
          certifications.length > 0 ||
          organizations.length > 0) && (
          <div
            id="education"
            className="mt-12 grid items-stretch gap-5 lg:grid-cols-12"
          >
            {(educations.length > 0 || certifications.length > 0) && (
              <Reveal
                className={`flex flex-col gap-5 ${
                  organizations.length > 0
                    ? "lg:col-span-5"
                    : "md:grid md:grid-cols-2 lg:col-span-12"
                }`}
              >
                {educations.length > 0 && (
                  <div className="flex flex-col rounded-2xl border border-border/90 bg-surface/95 p-6 shadow-[var(--shadow-card)] transition-colors duration-200 hover:border-foreground/25 dark:ring-1 dark:ring-white/[0.04] dark:ring-inset">
                    <div className="flex items-center justify-between gap-2 border-b border-border/70 pb-3.5">
                      <h3 className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">
                        <GraduationCap
                          aria-hidden="true"
                          className="size-4 text-accent-secondary-text"
                        />
                        {t("education")}
                      </h3>
                      {educations.length > 1 && (
                        <span className="rounded-full bg-surface-2 px-2 py-0.5 text-[11px] font-semibold text-muted tabular-nums">
                          {educations.length}
                        </span>
                      )}
                    </div>

                    <ul className="mt-4 flex flex-col gap-4">
                      {educations.map((edu) => (
                        <li
                          key={edu.id}
                          className="flex items-start gap-4 border-b border-border/60 pb-4 last:border-b-0 last:pb-0"
                        >
                          <span
                            aria-hidden="true"
                            className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent-secondary text-white shadow-sm"
                          >
                            <GraduationCap
                              className="size-5"
                              strokeWidth={1.9}
                            />
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="inline-flex items-center rounded-full bg-accent-secondary-soft px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-accent-secondary-text uppercase tabular-nums">
                              {period(edu.start_date, edu.end_date)}
                            </p>
                            <h4 className="mt-2 font-display text-base leading-snug font-bold tracking-tight sm:text-lg">
                              {edu.institution}
                            </h4>
                            <p className="mt-0.5 text-sm text-muted">
                              {localized(
                                locale,
                                edu.program_id,
                                edu.program_en,
                              )}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {certifications.length > 0 && (
                  <div className="flex flex-1 flex-col rounded-2xl border border-border/90 bg-surface/95 p-6 shadow-[var(--shadow-card)] transition-colors duration-200 hover:border-foreground/25 dark:ring-1 dark:ring-white/[0.04] dark:ring-inset">
                    <div className="flex items-center justify-between gap-2 border-b border-border/70 pb-3.5">
                      <h3 className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">
                        <Award
                          aria-hidden="true"
                          className="size-4 text-accent-secondary-text"
                        />
                        {t("certifications")}
                      </h3>
                      <span className="rounded-full bg-surface-2 px-2 py-0.5 text-[11px] font-semibold text-muted tabular-nums">
                        {certifications.length}
                      </span>
                    </div>

                    <ul className="mt-4 flex flex-col gap-2.5">
                      {certifications.map((cert) => {
                        const meta = [
                          cert.issuer,
                          cert.issued_at && month(cert.issued_at),
                        ]
                          .filter(Boolean)
                          .join(" · ");
                        const inner = (
                          <>
                            <div className="flex min-w-0 items-center gap-3">
                              <span
                                aria-hidden="true"
                                className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-accent-secondary-soft text-accent-secondary-text"
                              >
                                <Award className="size-4" strokeWidth={1.9} />
                              </span>
                              <div className="min-w-0">
                                <h4 className="truncate font-display text-sm leading-snug font-bold tracking-tight text-foreground transition-colors group-hover/cert:text-accent-text sm:text-[15px]">
                                  {cert.name}
                                </h4>
                                {meta && (
                                  <p className="mt-0.5 truncate text-xs text-muted">
                                    {meta}
                                  </p>
                                )}
                              </div>
                            </div>
                            {cert.credential_url && (
                              <span
                                aria-hidden="true"
                                className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-muted transition-all duration-200 group-hover/cert:border-accent-solid group-hover/cert:bg-accent-solid group-hover/cert:text-accent-foreground"
                              >
                                <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover/cert:translate-x-0.5 group-hover/cert:-translate-y-0.5" />
                              </span>
                            )}
                          </>
                        );
                        const rowClass =
                          "group/cert flex items-center justify-between gap-3 rounded-xl border border-border/75 bg-surface-2/45 px-3.5 py-3 transition-all duration-200 hover:border-foreground/20 hover:bg-surface-2/80";

                        return (
                          <li key={cert.id}>
                            {cert.credential_url ? (
                              <a
                                href={cert.credential_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${t("credential")}: ${cert.name}`}
                                className={`${rowClass} cursor-pointer`}
                              >
                                {inner}
                              </a>
                            ) : (
                              <div className={rowClass}>{inner}</div>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </Reveal>
            )}

            {organizations.length > 0 && (
              <Reveal
                delay={0.08}
                className={`flex flex-col ${
                  educations.length > 0 || certifications.length > 0
                    ? "lg:col-span-7"
                    : "lg:col-span-12"
                }`}
              >
                <div className="flex h-full flex-col rounded-2xl border border-border/90 bg-surface/95 p-6 shadow-[var(--shadow-card)] transition-colors duration-200 hover:border-foreground/25 dark:ring-1 dark:ring-white/[0.04] dark:ring-inset">
                  <div className="flex items-center justify-between gap-2 border-b border-border/70 pb-3.5">
                    <h3 className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">
                      <Users
                        aria-hidden="true"
                        className="size-4 text-accent-secondary-text"
                      />
                      {t("organizations")}
                    </h3>
                    <span className="rounded-full bg-surface-2 px-2 py-0.5 text-[11px] font-semibold text-muted tabular-nums">
                      {organizations.length}
                    </span>
                  </div>

                  <ol className="mt-5 flex flex-1 flex-col">
                    {organizations.map((org, index) => {
                      const description = localized(
                        locale,
                        org.description_id,
                        org.description_en,
                      );
                      const isFirst = index === 0;
                      const isLast = index === organizations.length - 1;
                      return (
                        <li
                          key={org.id}
                          className={`group/org relative pl-9 ${
                            isLast ? "pb-0" : "pb-5"
                          }`}
                        >
                          {!isLast && (
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute top-7 bottom-0 left-[11px] w-px bg-border/85"
                            />
                          )}
                          <span
                            aria-hidden="true"
                            className={`absolute top-1 left-0 inline-flex size-6 items-center justify-center rounded-full border bg-surface transition-colors duration-200 ${
                              isFirst
                                ? "border-accent-secondary/60"
                                : "border-border group-hover/org:border-accent/60"
                            }`}
                          >
                            <span
                              className={`size-2 rounded-full transition-colors duration-200 ${
                                isFirst
                                  ? "bg-accent-secondary"
                                  : "bg-muted/45 group-hover/org:bg-accent"
                              }`}
                            />
                          </span>

                          <div
                            className={
                              isLast ? "" : "border-b border-border/60 pb-5"
                            }
                          >
                            <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1.5">
                              <h4 className="font-display text-base leading-snug font-bold tracking-tight text-foreground sm:text-[17px]">
                                {org.name}
                              </h4>
                              <p className="inline-flex shrink-0 items-center rounded-full bg-accent-secondary-soft px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-accent-secondary-text uppercase tabular-nums">
                                {period(org.start_date, org.end_date)}
                              </p>
                            </div>
                            <p className="mt-1 text-xs font-semibold text-foreground/80">
                              {localized(
                                locale,
                                org.position_id,
                                org.position_en,
                              )}
                            </p>
                            {description && (
                              <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">
                                {description}
                              </p>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              </Reveal>
            )}
          </div>
        )}
      </Container>
    </section>
  );
}
