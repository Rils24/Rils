import { getLocale, getTranslations } from "next-intl/server";
import { TechIcon } from "@/components/icons/tech-icons";
import { localized } from "@/lib/content";
import type { Skill } from "@/lib/data";

/*
 * Pita logo teknologi yang berjalan halus di bawah hero (murni CSS `.marquee`
 * di globals.css). Setiap keahlian ditampilkan dengan logo resminya dalam pill
 * studio; berhenti saat di-hover dan diam pada prefers-reduced-motion.
 */
export async function SkillMarquee({ skills }: { skills: Skill[] }) {
  if (!skills.length) return null;
  const [locale, t] = await Promise.all([
    getLocale(),
    getTranslations("Skills"),
  ]);
  const items = skills.map((s) => ({
    key: s.id,
    name: localized(locale, s.name_id, s.name_en),
    iconName: s.name_en || s.name_id,
  }));
  const track = items.length < 8 ? [...items, ...items] : items;

  const row = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-3 pr-3"
    >
      {track.map((item, i) => (
        <li
          key={`${item.key}-${i}`}
          className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-border/85 bg-surface/90 px-4 py-2 shadow-[var(--shadow-card)] transition-colors duration-200 hover:border-accent-secondary/50 dark:ring-1 dark:ring-inset dark:ring-white/[0.04]"
        >
          <TechIcon name={item.iconName} className="size-4.5" />
          <span className="font-display text-sm font-semibold tracking-[0.03em] whitespace-nowrap text-foreground/90">
            {item.name}
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <section
      aria-label={t("label")}
      className="group overflow-hidden border-b border-border/75 bg-surface/35 py-5"
      style={{
        maskImage:
          "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
      }}
    >
      <div className="marquee">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}
