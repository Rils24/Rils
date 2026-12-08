import { ArrowUpRight, Download, MapPin } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import {
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
} from "@/components/icons/brand";
import { Magnetic } from "@/components/motion/magnetic";
import { Reveal } from "@/components/motion/reveal";
import { buttonClass } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Link } from "@/i18n/navigation";
import { cvLinkProps, localized } from "@/lib/content";
import type { Profile } from "@/lib/data";
import { CopyEmailRow } from "./copy-email-row";

export async function Cta({
  email,
  profile,
}: {
  email: string | null;
  profile?: Profile | null;
}) {
  const [locale, t, hero, footer] = await Promise.all([
    getLocale(),
    getTranslations("Cta"),
    getTranslations("Hero"),
    getTranslations("Footer"),
  ]);

  const contactEmail = email ?? profile?.email ?? null;
  const location = profile?.location_id
    ? localized(locale, profile.location_id, profile.location_en)
    : null;

  const socials = [
    profile?.linkedin_url
      ? { href: profile.linkedin_url, label: "LinkedIn", Icon: LinkedinIcon }
      : null,
    profile?.github_url
      ? { href: profile.github_url, label: "GitHub", Icon: GithubIcon }
      : null,
    profile?.instagram_url
      ? { href: profile.instagram_url, label: "Instagram", Icon: InstagramIcon }
      : null,
  ].filter(Boolean) as {
    href: string;
    label: string;
    Icon: typeof LinkedinIcon;
  }[];

  return (
    <section
      aria-labelledby="cta"
      className="border-t border-border/75 py-12 md:py-16"
    >
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-border/90 bg-surface text-foreground shadow-[var(--shadow-card)] dark:ring-1 dark:ring-white/[0.05] dark:ring-inset">
            <div className="grid divide-y divide-border/80 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
              {/* Kolom Kiri — Editorial Swiss Grid */}
              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7 lg:p-12">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-accent-secondary-text uppercase">
                      {t("eyebrow")}
                    </span>
                    <span
                      aria-hidden="true"
                      className="size-1 rounded-full bg-border"
                    />
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-border/90 bg-surface-2/80 px-2.5 py-0.5 text-[11px] font-medium text-foreground/85">
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full bg-success"
                      />
                      {hero("available")}
                    </span>
                  </div>

                  <h2
                    id="cta"
                    className="mt-5 max-w-[18ch] font-display text-3xl leading-[1.08] font-bold tracking-tight text-balance text-foreground sm:text-4xl lg:text-[2.6rem]"
                  >
                    {t("title")}
                  </h2>

                  <p className="mt-4 max-w-[42ch] text-sm leading-relaxed text-pretty text-muted sm:text-base">
                    {t("body")}
                  </p>
                </div>

                {(location || socials.length > 0) && (
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border/75 pt-5">
                    {location ? (
                      <p className="inline-flex items-center gap-1.5 text-xs font-medium text-muted">
                        <MapPin
                          aria-hidden="true"
                          className="size-3.5 shrink-0 text-accent"
                        />
                        <span>{location}</span>
                      </p>
                    ) : (
                      <span />
                    )}

                    {socials.length > 0 && (
                      <ul
                        aria-label={footer("social")}
                        className="flex items-center gap-2"
                      >
                        {socials.map(({ href, label, Icon }) => (
                          <li key={label}>
                            <a
                              href={href}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={label}
                              title={label}
                              className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-border bg-surface-2/60 text-muted transition-colors duration-200 hover:border-foreground/30 hover:bg-surface-2 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                            >
                              <Icon className="size-4" />
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>

              {/* Kolom Kanan — Panel Aksi Tonal Adaptif */}
              <div className="flex flex-col justify-center bg-surface-2/65 p-7 sm:p-10 lg:col-span-5 lg:p-11 dark:bg-surface-2/40">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">
                  {t("directLabel")}
                </p>

                <div className="mt-4 flex flex-col gap-3">
                  <Magnetic strength={0.12} className="flex w-full">
                    <Link
                      href="/contact"
                      className={buttonClass(
                        "primary",
                        "lg",
                        "group w-full gap-2",
                      )}
                    >
                      <span>{t("button")}</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>
                  </Magnetic>

                  {profile?.cv_url && (
                    <a
                      {...cvLinkProps(profile.cv_url, profile.name)}
                      className={buttonClass("secondary", "lg", "w-full gap-2")}
                    >
                      <Download aria-hidden="true" className="size-4" />
                      <span>{hero("downloadCv")}</span>
                    </a>
                  )}
                </div>

                {contactEmail && (
                  <div className="mt-5 border-t border-border/75 pt-5">
                    <CopyEmailRow
                      email={contactEmail}
                      copyLabel={t("copyEmail")}
                      copiedLabel={t("copied")}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
