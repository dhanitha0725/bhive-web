/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PillButton } from "@/components/ui/pill-button";
import { BlogCard } from "@/components/blog/blog-card";
import { Reveal } from "@/components/motion/reveal";
import { FinalCtaSection } from "@/components/sections/final-cta-section";
import { createMetadata } from "@/seo/metadata";
import { client } from "@/sanity/client";
import {
  INSIGHT_BY_SLUG_QUERY,
  INSIGHT_COUNT_QUERY,
  INSIGHT_SLUGS_QUERY,
  INSIGHT_SUMMARIES_QUERY,
} from "@/sanity/queries";
import type {
  INSIGHT_BY_SLUG_QUERY_RESULT,
  INSIGHT_COUNT_QUERY_RESULT,
  INSIGHT_SLUGS_QUERY_RESULT,
  INSIGHT_SUMMARIES_QUERY_RESULT,
} from "../../../../sanity.types";
import { mapInsightArticle, mapInsightSummary } from "@/lib/blog/map";
import { ArticleBody } from "@/components/sanity/article-body";

export const dynamicParams = false;

export async function generateStaticParams() {
  const insights = await client.fetch<INSIGHT_SLUGS_QUERY_RESULT>(INSIGHT_SLUGS_QUERY, {}, { useCdn: false });
  return (insights || []).map((x) => ({ slug: x.slug ?? "" })).filter((x) => Boolean(x.slug));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const rawPost = await client.fetch<INSIGHT_BY_SLUG_QUERY_RESULT>(INSIGHT_BY_SLUG_QUERY, { slug }, { useCdn: false });
  if (!rawPost) return {};

  const post = mapInsightArticle(rawPost);
  const publishedCount = await client.fetch<INSIGHT_COUNT_QUERY_RESULT>(INSIGHT_COUNT_QUERY, {}, { useCdn: false });
  const isNoIndex = (publishedCount ?? 0) < 3;

  return createMetadata({
    title: post.seo?.metaTitle ?? post.title,
    description: post.seo?.metaDescription ?? post.excerpt,
    path: `/insights/${post.slug}`,
    noIndex: isNoIndex,
  });
}

export default async function InsightPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const rawPost = await client.fetch<INSIGHT_BY_SLUG_QUERY_RESULT>(INSIGHT_BY_SLUG_QUERY, { slug }, { useCdn: false });
  if (!rawPost) notFound();

  const post = mapInsightArticle(rawPost);
  const relatedServiceHref = post.relatedService ? `/services#${post.relatedService.slug}` : "/services";

  // Fetch recent insights for the "Recent blogs" section (Figma node 193:418)
  const rawLatest = await client.fetch<INSIGHT_SUMMARIES_QUERY_RESULT>(INSIGHT_SUMMARIES_QUERY, {}, { useCdn: false });
  const allPosts = (rawLatest || []).map(mapInsightSummary);
  // Exclude current article from the recent list
  const recentPosts = allPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  const publishedDate = new Date(post.date);
  const headings = post.body
    .filter((block) => block._type === "block" && block.style === "h2" && block._key)
    .map((block) => ({
      id: `section-${block._key}`,
      text: block.children.map((span) => (typeof span.text === "string" ? span.text : "")).join(""),
    }))
    .filter((heading) => heading.text.trim());

  return (
    <article className="w-full bg-white text-[#0b1220]">
      <header className="bg-[#f5f7fa] pb-10 pt-28 sm:pb-14 sm:pt-32">
        <Container>
          <Link href="/insights" className="mb-8 inline-flex items-center gap-2 text-sm text-[#0b4cc4] hover:underline">
            <ArrowRight className="size-4 rotate-180" /> All insights
          </Link>
          <div className={post.coverImage ? "grid items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14" : "max-w-4xl"}>
            <div>
              {post.pillarName && (
                <p className="mb-4 text-xs font-medium uppercase tracking-[0.15em] text-[#0b4cc4]">{post.pillarName}</p>
              )}
              <h1 className="text-balance text-4xl font-medium leading-[1.05] tracking-[-0.035em] sm:text-5xl xl:text-6xl">
                {post.title}
              </h1>
              {post.excerpt && post.excerpt.trim().toLowerCase() !== post.pillarName?.trim().toLowerCase() && (
                <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-[#5b6475] sm:text-lg">{post.excerpt}</p>
              )}
              <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm text-[#5b6475]">
                {Number.isFinite(publishedDate.getTime()) && (
                  <time dateTime={post.date}>
                    {new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(publishedDate)}
                  </time>
                )}
                {post.readingTime}
              </div>
            </div>
            {post.coverImage && (
              <img
                src={post.coverImage.url}
                srcSet={post.coverImage.srcSet}
                sizes="(min-width: 1024px) 45vw, 100vw"
                alt={post.coverImage.alt || post.title}
                loading="eager"
                fetchPriority="high"
                className="aspect-[4/3] w-full rounded-xl object-cover"
              />
            )}
          </div>
        </Container>
      </header>

      <section className="py-14 sm:py-20">
        <Container>
          <div
            className={
              headings.length > 1
                ? "grid gap-10 lg:grid-cols-[minmax(12rem,1fr)_minmax(0,68ch)_0.4fr] lg:gap-16"
                : "mx-auto max-w-[68ch]"
            }
          >
            {headings.length > 1 && (
              <nav
                aria-label="Article sections"
                className="self-start border-t border-[#c5cbe0] pt-4 lg:sticky lg:top-28 lg:max-h-[70vh] lg:overflow-auto"
                data-lenis-prevent
              >
                <p className="mb-3 text-xs font-medium uppercase tracking-[0.14em] text-[#0b4cc4]">In this article</p>
                <ul className="space-y-2 text-sm leading-relaxed text-[#485668]">
                  {headings.map((heading) => (
                    <li key={heading.id}>
                      <a className="hover:text-[#0b4cc4] hover:underline" href={`#${heading.id}`}>
                        {heading.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
            <div className="min-w-0">
              <ArticleBody value={post.body} />

              {/* Related Service Anchor */}
              {post.relatedService ? (
                <div className="mt-12 sm:mt-16 pt-8 border-t border-[#e5e8ee] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-medium tracking-[0.15em] text-[#3068f9] uppercase block mb-1">
                      RELATED SERVICE
                    </span>
                    <p className="text-base sm:text-lg font-medium text-[#0b1220]">{post.relatedService.name}</p>
                  </div>
                  <Link
                    href={relatedServiceHref}
                    className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-[#3068f9] hover:text-[#1f55e0] transition-colors group"
                  >
                    <span>Explore our services</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
                      strokeWidth={1.5}
                    />
                  </Link>
                </div>
              ) : null}
            </div>
          </div>
        </Container>
      </section>

      {/* 4. Recent Blogs Section (Figma node 193:418 - 193:433) */}
      {recentPosts.length > 0 && (
        <section className="py-16 sm:py-24 lg:py-32 border-t border-[#e5e8ee] bg-[#f5f7fa]">
          <Container>
            {/* Header: Recent blogs title + View all insights button */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-16">
              <div>
                <span className="text-xs sm:text-[13px] font-medium tracking-[0.15em] text-[#3068f9] uppercase mb-3 block">
                  KEEP READING
                </span>
                <h2 className="text-3xl sm:text-5xl lg:text-[60px] font-medium tracking-[-0.03em] leading-[1.05] text-[#0b1220]">
                  Recent blogs
                </h2>
              </div>

              <PillButton treatment="outline" href="/insights" showArrow>
                View all insights
              </PillButton>
            </div>

            {/* 3-Column Card Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
              {recentPosts.map((recent, index) => (
                <Reveal key={recent.slug || recent._id} delay={(index % 3) * 85} y={16} className="h-full">
                  <BlogCard post={recent} />
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* 5. Official Dark Conversion Section */}
      <FinalCtaSection />
    </article>
  );
}
