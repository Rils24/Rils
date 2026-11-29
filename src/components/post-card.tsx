import { ArrowUpRight } from "lucide-react";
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
          ? "border-accent-secondary/70 bg-gradient-to-br from-[#3b5bff] to-[#2744d6] text-white shadow-[0_22px_50px_-20px_rgba(59,91,255,0.6)]"
          : "border-border/90 bg-surface shadow-[var(--shadow-card)] hover:border-accent-secondary/50 hover:shadow-[var(--shadow-card-hover)] dark:ring-1 dark:ring-inset dark:ring-white/[0.04]"
      }`}
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-black/10 dark:border-white/10">
        <div className="absolute inset-0 transition-transform duration-500 ease-out motion-safe:group-hover:scale-105">
          <CoverImage
            src={post.coverUrl}
            alt=""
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
