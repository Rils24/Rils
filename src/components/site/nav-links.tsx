"use client";

import { useLinkStatus } from "next/link";
import { Link, usePathname } from "@/i18n/navigation";

export type NavItem = {
  href: "/" | "/#about" | "/#education" | "/projects" | "/contact";
  label: string;
};

function isActive(pathname: string, href: string) {
  // Link ke bagian di Home tidak ditandai aktif; "Beranda" yang aktif di sana.
  if (href.includes("#")) return false;
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

/** Indikator loading halus di bawah link saat transisi route berlangsung >100ms. */
function NavLinkContent({
  label,
  active,
  orientation,
}: {
  label: string;
  active: boolean;
  orientation: "horizontal" | "vertical";
}) {
  const { pending } = useLinkStatus();

  return (
    <span className="relative inline-flex items-center gap-1.5">
      <span className={pending ? "opacity-75" : undefined}>{label}</span>
      <span
        aria-hidden="true"
        className={`link-hint size-1.5 rounded-full bg-accent ${
          pending ? "is-pending" : ""
        }`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 rounded-full bg-accent transition-transform duration-200 ease-out ${
          orientation === "horizontal"
            ? "-bottom-2 h-[2px] origin-left"
            : "-bottom-1.5 h-0.5 origin-left"
        } ${active ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"}`}
      />
    </span>
  );
}

export function NavLinks({
  items,
  onNavigate,
  orientation = "horizontal",
}: {
  items: NavItem[];
  onNavigate?: () => void;
  orientation?: "horizontal" | "vertical";
}) {
  const pathname = usePathname();

  return (
    <ul
      className={
        orientation === "horizontal"
          ? "flex items-center gap-1.5"
          : "flex flex-col gap-1"
      }
    >
      {items.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={
                orientation === "horizontal"
                  ? "relative inline-flex min-h-10 cursor-pointer whitespace-nowrap items-center rounded-full px-3.5 py-2 text-xs font-semibold tracking-[0.14em] text-muted uppercase transition-colors duration-200 hover:text-foreground aria-[current=page]:text-foreground"
                  : "flex min-h-11 cursor-pointer items-center rounded-xl px-3 py-3 text-base font-semibold tracking-[0.08em] text-muted uppercase transition-colors duration-200 hover:bg-surface-2/60 hover:text-foreground aria-[current=page]:text-foreground"
              }
            >
              <NavLinkContent
                label={item.label}
                active={active}
                orientation={orientation}
              />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
