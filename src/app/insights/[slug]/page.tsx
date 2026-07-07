import Link from "next/link";
import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import JsonLdScript from "@/components/seo/JsonLdScript";
import InsightCard, { CategoryBadge } from "@/components/insights/InsightCard";
import {
  type Insight,
  formatDate,
  resolveExcerpt,
  authorInitials,
} from "@/components/insights/insight";
import { apiClient } from "@/lib/api/client";
import { articleSchema, breadcrumbSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/config/site";

/* ── Data ── */
async function getInsight(slug: string): Promise<Insight | null> {
  try {
    const res = await apiClient<{ data: Insight }>(
      `/api/v1/insights/slug/${slug}`,
      { next: { revalidate: 300 } }
    );
    return res.data ?? null;
  } catch {
    return null;
  }
}

async function getRelated(current: Insight): Promise<Insight[]> {
  try {
    const res = await apiClient<{ data: Insight[] }>(
      "/api/v1/insights?limit=50&sort=-priority,-date",
      { next: { revalidate: 300 } }
    );
    const all = (res.data ?? []).filter(
      (i) => i.isPublished !== false && i.slug !== current.slug
    );
    const sameCategory = all.filter((i) => i.category === current.category);
    return [...sameCategory, ...all.filter((i) => i.category !== current.category)]
      .slice(0, 3);
  } catch {
    return [];
  }
}

/* ── SEO ── */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const insight = await getInsight(slug);

  if (!insight) {
    return { title: "Insight Not Found", robots: { index: false, follow: true } };
  }

  const title = `${insight.title} — Waglogy Insights`;
  const description = resolveExcerpt(insight).slice(0, 300);
  const canonical = `${siteConfig.url}/insights/${slug}`;
  const image = insight.heroImage || insight.image;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "article",
      ...(image ? { images: [image] } : {}),
    },
  };
}

/* ── Not found ── */
function NotFoundState() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120] pt-28 pb-20 flex items-center justify-center">
        <div className="text-center px-6">
          <h1 className="text-3xl md:text-4xl font-black text-[#0F172A] dark:text-white mb-4">
            Insight not found
          </h1>
          <p className="text-body dark:text-[#94A3B8] mb-8">
            The article you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 text-primary dark:text-primary-light font-bold hover:gap-3 transition-all"
          >
            ← Back to Insights
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}

/* ── Page ── */
export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const insight = await getInsight(slug);

  if (!insight) return <NotFoundState />;

  const related = await getRelated(insight);
  const heroImg = insight.heroImage || insight.image;
  const authorName = insight.author?.name ?? "Waglogy Team";

  const schema = [
    articleSchema({
      title: insight.title,
      description: resolveExcerpt(insight),
      slug: insight.slug,
      image: heroImg,
      datePublished: insight.date,
      authorName,
      category: insight.category,
    }),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Insights", path: "/insights" },
      { name: insight.title, path: `/insights/${insight.slug}` },
    ]),
  ];

  return (
    <>
      <JsonLdScript schema={schema} />
      <Header />
      <main className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120]">
        {/* ── Hero ── */}
        <section className="relative overflow-hidden border-b border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-navy">
          {/* grid pattern */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.6] dark:opacity-30 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #E2E8F0 1px, transparent 1px), linear-gradient(to bottom, #E2E8F0 1px, transparent 1px)",
              backgroundSize: "56px 56px",
            }}
          />
          {/* glow */}
          <div className="footer-aurora pointer-events-none absolute left-1/2 top-[-120px] h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.16),transparent_65%)] blur-2xl" />

          <div className="relative mx-auto max-w-[820px] px-5 md:px-8 pt-12 pb-12 md:pt-20 md:pb-16">
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 text-[13px] font-semibold text-muted dark:text-[#94A3B8] transition-colors hover:text-primary dark:hover:text-primary-light"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
              </svg>
              Back to Insights
            </Link>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <CategoryBadge category={insight.category} />
              {insight.readTime && (
                <span className="text-[12.5px] font-medium text-muted dark:text-[#94A3B8]">
                  {insight.readTime}
                </span>
              )}
              <span className="h-1 w-1 rounded-full bg-border dark:bg-[#334155]" />
              <span className="text-[12.5px] font-medium text-muted dark:text-[#94A3B8]">
                {formatDate(insight.date)}
              </span>
            </div>

            <h1 className="mt-5 text-[32px] sm:text-[42px] md:text-[50px] font-black leading-[1.08] tracking-tight text-[#0F172A] dark:text-white">
              {insight.title}
            </h1>

            {resolveExcerpt(insight) && (
              <p className="mt-5 max-w-2xl text-[16px] md:text-[18px] leading-relaxed text-body dark:text-[#94A3B8]">
                {resolveExcerpt(insight)}
              </p>
            )}

            {/* author */}
            <div className="mt-8 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-[13px] font-bold text-primary dark:text-primary-light">
                {authorInitials(authorName)}
              </span>
              <div className="leading-tight">
                <p className="text-[14px] font-bold text-[#0F172A] dark:text-white">
                  {authorName}
                </p>
                {insight.author?.role && (
                  <p className="text-[12.5px] text-muted dark:text-[#64748B]">
                    {insight.author.role}
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ── Hero image ── */}
        {heroImg && (
          <div className="mx-auto max-w-[900px] px-5 md:px-8 -mt-8 md:-mt-10">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[24px] border border-[#E2E8F0] dark:border-[#1E293B] shadow-[0_30px_60px_-30px_rgba(15,23,42,0.35)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={heroImg}
                alt={insight.heroImageAltText ?? insight.imageAltText ?? insight.title}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>
        )}

        {/* ── Article body ── */}
        <article className="mx-auto max-w-[720px] px-5 md:px-8 py-14 md:py-20">
          {insight.content && insight.content.length > 0 ? (
            <div className="space-y-6">
              {insight.content.map((block, i) =>
                block.type === "heading" ? (
                  <h2
                    key={i}
                    className="pt-4 text-[24px] md:text-[28px] font-black tracking-tight text-[#0F172A] dark:text-white"
                  >
                    {block.text}
                  </h2>
                ) : (
                  <p
                    key={i}
                    className="text-[16px] md:text-[17px] leading-[1.8] text-body dark:text-[#CBD5E1]"
                  >
                    {block.text}
                  </p>
                )
              )}
            </div>
          ) : (
            <p className="text-[16px] leading-[1.8] text-body dark:text-[#CBD5E1]">
              {resolveExcerpt(insight)}
            </p>
          )}

          {/* share / back footer */}
          <div className="mt-14 flex items-center justify-between border-t border-[#E2E8F0] dark:border-[#1E293B] pt-8">
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-primary dark:text-primary-light transition-all hover:gap-3"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
              </svg>
              All insights
            </Link>
            <span className="text-[13px] text-muted dark:text-[#64748B]">
              {formatDate(insight.date)}
            </span>
          </div>
        </article>

        {/* ── Related ── */}
        {related.length > 0 && (
          <section className="border-t border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-navy">
            <div className="mx-auto max-w-[1200px] px-5 md:px-8 py-16 md:py-20">
              <div className="mb-8 flex items-center gap-3">
                <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-primary dark:text-primary-light">
                  Keep reading
                </span>
                <span className="h-px flex-1 bg-gradient-to-r from-[#E2E8F0] to-transparent dark:from-[#1E293B]" />
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((item, i) => (
                  <InsightCard key={item._id} insight={item} index={i} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
