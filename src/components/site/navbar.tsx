import { getTranslations } from "next-intl/server";
import { BrandMark } from "@/components/icons/brand";
import { Link } from "@/i18n/navigation";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { Magnetic } from "@/components/motion/magnetic";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { ThemeToggle } from "@/components/theme-toggle";
import { buttonClass } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { getProfile } from "@/lib/data";
import { MobileMenu } from "./mobile-menu";
import { NavLinks, type NavItem } from "./nav-links";

export async function Navbar() {
  const [t, profile] = await Promise.all([
    getTranslations("Nav"),
    getProfile(),
  ]);

  const name = profile?.name ?? "Syahril Aprialsyah";
  const shortName = name.split(" ")[0] ?? name;

  const items: NavItem[] = [
    { href: "/", label: t("home") },
    { href: "/#about", label: t("about") },
    { href: "/#education", label: t("education") },
    { href: "/projects", label: t("projects") },
    { href: "/contact", label: t("contact") },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border/75 bg-background/85 backdrop-blur-xl">
      <Container className="relative flex h-[4.5rem] items-center justify-between gap-4">
        <Link
          href="/"
          className="group inline-flex cursor-pointer items-center gap-2.5 font-display text-base font-extrabold tracking-[0.12em] uppercase"
        >
          <BrandMark className="h-8" priority />
          <span>{shortName}</span>
        </Link>

        <nav aria-label={t("label")} className="hidden lg:block">
          <NavLinks items={items} />
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden lg:block">
            <LocaleSwitcher />
          </div>
          <ThemeToggle />
          <Magnetic strength={0.18}>
            <Link
              href="/contact"
              className={buttonClass(
                "primary",
                "md",
                "text-xs tracking-[0.04em] max-[359px]:px-3.5",
              )}
            >
              {t("hireMe")}
            </Link>
          </Magnetic>
          <MobileMenu items={items} />
        </div>
      </Container>
      <ScrollProgress />
    </header>
  );
}
