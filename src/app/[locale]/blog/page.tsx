import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import { PostCard, toPostCard } from "@/components/post-card";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { getPosts } from "@/lib/data";

export async function generateMetadata(): Promise<Metadata> {
  const [t, locale] = await Promise.all([
    getTranslations("Metadata"),
    getLocale(),
  ]);
  return pageMetadata({
    locale,
    path: "/blog",
    title: t("blogTitle"),
    description: t("blogDescription"),
  });
}

export default async function BlogPage() {
  const [locale, format, t, common, posts] = await Promise.all([
    getLocale(),
    getFormatter(),
    getTranslations("Blog"),
    getTranslations("Common"),
    getPosts(),
  ]);

  const formatDate = (date: Date) =>
    format.dateTime(date, {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  const formatReadingTime = (minutes: number) => t("readingTime", { minutes });
  const cards = posts.map((post) =>
    toPostCard(post, locale, formatDate, formatReadingTime),
  );

  return (
    <Container className="pt-32 pb-20 md:pt-40 md:pb-28">
      <SectionHeader
        as="h1"
        eyebrow={t("eyebrow")}
        title={t("title")}
        intro={t("intro")}
      />
      {cards.length > 0 ? (
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {cards.map((post) => (
            <li key={post.id}>
              <PostCard
                post={post}
                placeholder={common("imageComingSoon")}
                headingLevel="h2"
              />
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-muted">{t("empty")}</p>
      )}
    </Container>
  );
}
