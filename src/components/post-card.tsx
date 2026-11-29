import { ArrowUpRight } from "lucide-react";
import { TechIcon } from "@/components/icons/tech-icons";
import { Link } from "@/i18n/navigation";
import { CoverImage } from "@/components/ui/cover-image";
import { localized, readingMinutes } from "@/lib/content";
import type { Post } from "@/lib/data";

export type PostCardData = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  coverUrl: string | null;
  publishedAt: string | null;
  formattedDate: string | null;
  readingTimeLabel: string;
};

export function toPostCard(
  post: Post,
  locale: string,
  formatDate: (date: Date) => string,
  formatReadingTime: (minutes: number) => string,
): PostCardData {
  const content = localized(locale, post.content_id, post.content_en);
  return {
    id: post.id,
    slug: post.slug,
    title: localized(locale, post.title_id, post.title_en),
    excerpt: localized(locale, post.excerpt_id, post.excerpt_en) || null,
    coverUrl: post.cover_url,
    publishedAt: post.published_at,
    formattedDate: post.published_at
      ? formatDate(new Date(post.published_at))
      : null,
    readingTimeLabel: formatReadingTime(readingMinutes(content)),
  };
}

function journalArtworkMeta(slug: string, title: string) {
  const text = `${slug} ${title}`.toLowerCase();
  if (text.includes("erp")) {
    return {
      tag: "SYSTEM ARCHITECTURE",
      techs: ["Laravel", "PostgreSQL", "React"],
    };
  }
  if (text.includes("filament") || text.includes("laravel")) {
    return {
      tag: "BACKEND & ADMIN",
      techs: ["Laravel", "Filament", "MySQL"],
    };
  }
  if (
    text.includes("klien") ||
    text.includes("kebutuhan") ||
    text.includes("requirement")
  ) {
    return {
      tag: "SYSTEM ANALYSIS",
      techs: ["Requirements Analysis", "Figma", "Git"],
    };
  }
  return {
    tag: "ENGINEERING NOTE",
    techs: ["Next.js", "TypeScript", "Tailwind CSS"],
  };
}

/** Cover editorial monokrom studio untuk artikel Jurnal yang belum mengunggah foto. */
export function JournalCover({
  slug,
  title,
  coverUrl,
  placeholder,
  sizes,
  priority = false,
}: {
  slug: string;
  title: string;
  coverUrl: string | null | undefined;
  placeholder: string;
  sizes: string;
  priority?: boolean;
}) {
  if (coverUrl) {
    return (
      <CoverImage
        src={coverUrl}
        alt=""
        placeholder={placeholder}
        sizes={sizes}
        priority={priority}
      />
    );
  }

  const art = journalArtworkMeta(slug, title);

  return (
    <div
      aria-hidden="true"
      className="relative flex size-full flex-col justify-between overflow-hidden bg-[#141417] p-5 text-white"
    >
      <div className="bg-dot-grid pointer-events-none absolute inset-0 opacity-30" />

      {/* Top window bar + tag */}
      <div className="relative flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-white/20" />
          <span className="size-2 rounded-full bg-white/20" />
          <span className="size-2 rounded-full bg-white/20" />
        </div>
        <span className="rounded-full border border-white/12 bg-white/[0.06] px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.14em] text-white/75">
          {art.tag}
        </span>
      </div>

      {/* Centered tech logo cluster */}
      <div className="relative my-auto flex items-center justify-center gap-3 py-2">
        {art.techs.map((tech, idx) => (
          <div
            key={tech}
            className={`inline-flex items-center justify-center rounded-2xl border border-white/12 bg-[#1c1c21] shadow-md ${
              idx === 1 ? "size-14 scale-105 ring-1 ring-white/15" : "size-11 opacity-90"
            }`}
          >
            <TechIcon
              name={tech}
              className={idx === 1 ? "size-7" : "size-5"}
            />
          </div>
        ))}
      </div>

      {/* Subtle architectural hairline */}
      <div className="relative flex items-center gap-2">
        <span className="h-[2px] w-10 rounded-full bg-accent" />
        <span className="h-[2px] w-5 rounded-full bg-white/20" />
      </div>
    </div>
  );
}

export function PostCard({
  post,
  placeholder,
  headingLevel: Heading = "h3",
  featured = false,
}: {
  post: PostCardData;
  placeholder: string;
  headingLevel?: "h2" | "h3";
  featured?: boolean;
}) {
  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border transition-all duration-250 ease-out focus-within:ring-2 focus-within:ring-accent hover:-translate-y-1 ${
        featured
          ? "border-[#1d4ed8] bg-[#2563eb] text-white shadow-[var(--shadow-elevated)] dark:bg-[#1e4fd6]"
          : "border-border/90 bg-surface shadow-[var(--shadow-card)] hover:border-foreground/25 hover:shadow-[var(--shadow-card-hover)] dark:ring-1 dark:ring-inset dark:ring-white/[0.04]"
      }`}
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-black/10 dark:border-white/10">
        <div className="absolute inset-0 transition-transform duration-500 ease-out motion-safe:group-hover:scale-105">
          <JournalCover
            slug={post.slug}
            title={post.title}
            coverUrl={post.coverUrl}
            placeholder={placeholder}
            sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p
          className={`text-xs font-medium tracking-wide ${
            featured ? "text-white/85" : "text-muted"
          }`}
        >
          {post.publishedAt && post.formattedDate && (
            <>
              <time dateTime={post.publishedAt}>{post.formattedDate}</time>
              <span aria-hidden="true"> · </span>
            </>
          )}
          {post.readingTimeLabel}
        </p>

        <Heading
          className={`mt-2.5 font-display text-lg leading-snug font-bold tracking-tight sm:text-xl ${
            featured ? "text-white" : "text-foreground"
          }`}
        >
          <Link
            href={`/blog/${post.slug}`}
            className="cursor-pointer after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {post.title}
          </Link>
        </Heading>

        {post.excerpt && (
          <p
            className={`mt-2.5 line-clamp-3 text-sm leading-relaxed ${
              featured ? "text-white/85" : "text-muted"
            }`}
          >
            {post.excerpt}
          </p>
        )}

        <div className="mt-auto flex items-center justify-end pt-5">
          <span
            aria-hidden="true"
            className={`inline-flex size-8 items-center justify-center rounded-full border transition-all duration-200 ${
              featured
                ? "border-white/30 bg-white/15 text-white group-hover:bg-white group-hover:text-accent-secondary"
                : "border-border text-muted group-hover:border-accent group-hover:bg-accent-solid group-hover:text-white"
            }`}
          >
            <ArrowUpRight className="size-4" />
          </span>
        </div>
      </div>
    </article>
  );
}
