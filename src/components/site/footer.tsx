import { getTranslations } from "next-intl/server";
import { BrandMark } from "@/components/icons/brand";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/container";
import { getCurrentYear, getProfile } from "@/lib/data";
import { SocialLinks } from "./social-links";

export async function Footer() {
  const [t, nav, profile, year] = await Promise.all([
    getTranslations("Footer"),
    getTranslations("Nav"),
    getProfile(),
    getCurrentYear(),
  ]);
  const name = profile?.name ?? "Syahril Aprialsyah";
  const shortName = name.split(" ")[0] ?? name;

  return (
    <footer className="border-t border-border/80 bg-surface/40">
      <Container className="flex flex-col items-start justify-between gap-8 py-12 md:flex-row md:items-center">
        <div>
          <Link
            href="/"
            className="group inline-flex items-center gap-2.5 font-display text-base font-extrabold tracking-[0.12em] uppercase"
          >
            <BrandMark className="size-7" />
            {shortName}
          </Link>
          <p className="mt-2.5 max-w-sm text-sm text-muted">{t("tagline")}</p>
        </div>

        <nav aria-label={nav("label")}>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold tracking-[0.14em] uppercase">
            {(
              [
                ["/", nav("home")],
                ["/#about", nav("about")],
                ["/#education", nav("education")],
                ["/projects", nav("projects")],
                ["/contact", nav("contact")],
              ] as const
            ).map(([href, label]) => (
              <li key={href}>
                <Link
                  href={href}
                  className="cursor-pointer text-muted transition-colors duration-150 hover:text-foreground"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <SocialLinks profile={profile} label={t("social")} />
      </Container>

      <Container className="border-t border-border/70 py-5">
        <p className="text-xs text-muted">
          © {year} {name}. {t("rights")}
        </p>
      </Container>
    </footer>
  );
}
