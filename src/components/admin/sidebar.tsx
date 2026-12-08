"use client";

import {
  Award,
  Briefcase,
  FolderKanban,
  GraduationCap,
  LayoutDashboard,
  Mail,
  Sparkles,
  Tags,
  UserRound,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import Link, { useLinkStatus } from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { adminPath } from "@/lib/admin/entities";

type Item = {
  href: string;
  label: string;
  Icon: LucideIcon;
  badge?: ReactNode;
};

function SidebarLinkBody({
  Icon,
  label,
  badge,
}: {
  Icon: LucideIcon;
  label: string;
  badge?: ReactNode;
}) {
  const { pending } = useLinkStatus();
  return (
    <>
      <Icon aria-hidden="true" className="size-4 shrink-0" />
      <span className="flex-1 truncate">{label}</span>
      <span
        aria-hidden="true"
        className={`link-hint size-1.5 shrink-0 rounded-full bg-accent ${
          pending ? "is-pending" : ""
        }`}
      />
      {badge}
    </>
  );
}

export function AdminNav({ unreadBadge }: { unreadBadge: ReactNode }) {
  const pathname = usePathname();
  const groups: { title?: string; items: Item[] }[] = [
    {
      items: [
        { href: "/admin", label: "Dashboard", Icon: LayoutDashboard },
        {
          href: "/admin/messages",
          label: "Pesan",
          Icon: Mail,
          badge: unreadBadge,
        },
      ],
    },
    {
      title: "Konten",
      items: [
        { href: adminPath("projects"), label: "Proyek", Icon: FolderKanban },
        { href: adminPath("categories"), label: "Kategori", Icon: Tags },
        { href: adminPath("services"), label: "Layanan", Icon: Wrench },
      ],
    },
    {
      title: "Tentang saya",
      items: [
        { href: "/admin/profile", label: "Profil", Icon: UserRound },
        { href: adminPath("skills"), label: "Skill", Icon: Sparkles },
        {
          href: adminPath("experiences"),
          label: "Pengalaman",
          Icon: Briefcase,
        },
        {
          href: adminPath("educations"),
          label: "Pendidikan",
          Icon: GraduationCap,
        },
        { href: adminPath("organizations"), label: "Organisasi", Icon: Users },
        { href: adminPath("certifications"), label: "Sertifikat", Icon: Award },
      ],
    },
  ];

  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

  return (
    <nav aria-label="Menu admin" className="flex flex-col gap-6">
      {groups.map((group, i) => (
        <div key={group.title ?? i}>
          {group.title && (
            <p className="mb-2 px-3 text-xs font-semibold tracking-wide text-muted uppercase">
              {group.title}
            </p>
          )}
          <ul className="flex flex-col gap-0.5">
            {groups[i].items.map(({ href, label, Icon, badge }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={isActive(href) ? "page" : undefined}
                  className="flex min-h-10 cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-muted transition-colors duration-150 hover:bg-surface-2 hover:text-foreground aria-[current=page]:bg-surface-2 aria-[current=page]:text-foreground"
                >
                  <SidebarLinkBody Icon={Icon} label={label} badge={badge} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
