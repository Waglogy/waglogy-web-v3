"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { apiClient } from "@/lib/api/client";
import InsightCard, { InsightCardSkeleton } from "@/components/insights/InsightCard";
import {
  type Insight,
  formatDate,
  resolveExcerpt,
  authorInitials,
} from "@/components/insights/insight";

const jakarta = { fontFamily: "var(--font-jakarta), sans-serif" };

/* ────────────────────────────────────────────────────────────
   Hero — knowledge-hub landing
──────────────────────────────────────────────────────────── */
function InsightsHero({ count }: { count: number }) {
  return (
    <section className="relative overflow-hidden bg-bg dark:bg-navy">
      <div className="absolute -top-40 -right-24 w-[520px] h-[520px] rounded-full bg-primary/[0.07] dark:bg-primary/[0.12] blur-[130px] pointer-events-none" />
      <div
        className="absolute inset-0 opacity-[0.035] dark:opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#2563EB 1px, transparent 1px), linear-gradient(90deg, #2563EB 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1180px] px-5 md:px-10 lg:px-12 pt-16 md:pt-24 pb-14 md:pb-16">
        <div className="hero-fade-up flex items-center gap-3 mb-6">
          <div className="w-1 h-4 bg-primary rounded-full" />
          <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-muted dark:text-[#94A3B8]" style={jakarta}>
            Waglogy insights
          </span>
        </div>

        <h1 className="hero-fade-up hero-delay-1 hero-headline font-extrabold text-navy dark:text-white max-w-[16ch]" style={jakarta}>
          Insights shaping the future of{" "}
          <span className="relative inline-block text-primary">
            digital products.
            <svg
              className="absolute -bottom-2 md:-bottom-3 left-0 w-full"
              height="16"
              viewBox="0 0 300 16"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path className="hero-underline-path" d="M3 11C61 5 143 3 297 8" stroke="#2563EB" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </span>
        </h1>

        <p className="hero-fade-up hero-delay-2 mt-8 text-[17px] md:text-[19px] leading-[1.7] text-body dark:text-[#CBD5E1] max-w-[620px]">
          Ideas, engineering stories, and AI innovation from the team building
          scalable software for businesses everywhere.
        </p>

        {count > 0 && (
          <p className="hero-fade-up hero-delay-3 mt-6 text-[13px] font-medium text-muted dark:text-[#94A3B8]">
            {count} article{count === 1 ? "" : "s"} and counting
          </p>
        )}
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────
   Featured article
──────────────────────────────────────────────────────────── */
function FeaturedArticle({ insight }: { insight: Insight }) {
  return (
    <section className="mx-auto max-w-[1200px] px-5 md:px-8 pt-14 md:pt-20">
      <div className="mb-6 flex items-center gap-3">
        <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-primary dark:text-primary-light">
          Featured
        </span>
        <span className="h-px flex-1 bg-gradient-to-r from-[#E2E8F0] to-transparent dark:from-[#1E293B]" />
      </div>

      <Link
        href={`/insights/${insight.slug}`}
        className="group grid grid-cols-1 overflow-hidden rounded-[28px] border border-border dark:border-[#1E293B] bg-white dark:bg-[#0F172A] shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-500 ease-out hover:border-primary/30 hover:shadow-[0_40px_80px_-40px_rgba(37,99,235,0.4)] lg:grid-cols-2"
      >
        {/* Image */}
        <div className="relative aspect-[16/11] overflow-hidden lg:aspect-auto">
          {insight.heroImage || insight.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={insight.heroImage || insight.image}
              alt={insight.heroImageAltText ?? insight.imageAltText ?? insight.title}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[700ms] ease-out group-hover:scale-[1.04]"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-[#F8FAFC] to-accent/15 dark:from-primary/25 dark:via-[#1E293B] dark:to-accent/10" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent lg:bg-gradient-to-r" />
        </div>

        {/* Content */}
        <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
          <div className="mb-5 flex flex-wrap items-center gap-3">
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

          <h2 className="text-[24px] sm:text-[30px] md:text-[34px] font-black leading-[1.12] tracking-tight text-navy dark:text-white transition-colors duration-300 group-hover:text-primary dark:group-hover:text-primary-light">
            {insight.title}
          </h2>

          <p className="mt-4 line-clamp-3 text-[14.5px] leading-relaxed text-body dark:text-[#94A3B8]">
            {resolveExcerpt(insight)}
          </p>

          <div className="mt-7 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-[12px] font-bold text-primary dark:text-primary-light">
                {authorInitials(insight.author?.name)}
              </span>
              <div className="leading-tight">
                <p className="text-[13px] font-bold text-navy dark:text-white">
                  {insight.author?.name ?? "Waglogy Team"}
                </p>
                {insight.author?.role && (
                  <p className="text-[11.5px] text-muted dark:text-[#64748B]">
                    {insight.author.role}
                  </p>
                )}
              </div>
            </div>

            <span className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-[13px] font-bold text-white shadow-[0_8px_24px_-6px_rgba(37,99,235,0.5)] transition-all duration-300 group-hover:bg-primary-dark group-hover:shadow-[0_12px_32px_-6px_rgba(37,99,235,0.6)]">
              Read Insight
              <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </span>
          </div>
        </div>
      </Link>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────
   Category filter bar
──────────────────────────────────────────────────────────── */
function FilterBar({
  categories,
  active,
  onChange,
}: {
  categories: string[];
  active: string;
  onChange: (c: string) => void;
}) {
  return (
    <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
      {categories.map((cat) => {
        const isActive = cat === active;
        return (
          <button
            key={cat}
            type="button"
            onClick={() => onChange(cat)}
            className={`shrink-0 rounded-full border px-4 py-2 text-[13px] font-semibold transition-all duration-300 ${
              isActive
                ? "border-primary bg-primary text-white shadow-[0_8px_20px_-8px_rgba(37,99,235,0.6)]"
                : "border-border dark:border-[#334155] bg-white dark:bg-[#1E293B] text-body dark:text-[#94A3B8] hover:border-primary/40 hover:text-primary dark:hover:text-primary-light"
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}

/* ────────────────────────────────────────────────────────────
   Newsletter CTA
──────────────────────────────────────────────────────────── */
function NewsletterCTA() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [subscribing, setSubscribing] = useState(false);

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || subscribing) return;
    setSubscribing(true);
    try {
      await apiClient("/api/v1/subscribers", {
        method: "POST",
        body: JSON.stringify({ email: email.trim(), source: "insights" }),
      });
    } catch {
      /* non-blocking — still acknowledge */
    } finally {
      setSubscribing(false);
      setSubscribed(true);
      setEmail("");
    }
  }

  return (
    <section className="mx-auto max-w-[1200px] px-5 md:px-8 py-20 md:py-28">
      <div className="relative overflow-hidden rounded-3xl border border-border dark:border-[#1E293B] bg-white dark:bg-[#0F172A] px-6 py-14 sm:px-12 md:py-20 text-center">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.05] to-transparent dark:from-primary/[0.09] pointer-events-none" />

        <div className="relative">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-1 h-4 bg-primary rounded-full" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted dark:text-[#94A3B8]" style={jakarta}>
              Newsletter
            </span>
          </div>

          <h2 className="mx-auto max-w-xl text-[28px] sm:text-[38px] font-extrabold leading-[1.1] tracking-[-0.02em] text-navy dark:text-white" style={jakarta}>
            Stay ahead with{" "}
            <span className="text-primary dark:text-primary-light">technology insights</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-[14.5px] leading-relaxed text-body dark:text-[#94A3B8]">
            Engineering deep-dives, AI trends, and product lessons — delivered
            occasionally, never spammy.
          </p>

          {subscribed ? (
            <p className="mt-8 inline-flex items-center gap-2 text-[14px] font-semibold text-success">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
              You&apos;re subscribed — talk soon.
            </p>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="mx-auto mt-8 flex w-full max-w-md flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full rounded-full border border-border dark:border-[#334155] bg-white dark:bg-[#1E293B] px-5 py-3.5 text-[14px] text-navy dark:text-white placeholder-[#94A3B8] transition-all focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/20"
              />
              <button
                type="submit"
                disabled={subscribing}
                className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-[14px] font-bold text-white transition-all duration-300 hover:bg-primary-dark hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {subscribing ? "Subscribing…" : "Subscribe"}
                <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────
   Empty state
──────────────────────────────────────────────────────────── */
function EmptyState({ filtered }: { filtered: boolean }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-[24px] border border-dashed border-border dark:border-[#334155] bg-[#F8FAFC]/60 dark:bg-[#0F172A]/40 px-6 py-20 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
        <svg className="h-7 w-7 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
        </svg>
      </div>
      <h3 className="mt-5 text-[18px] font-bold text-navy dark:text-white">
        {filtered ? "No articles in this category yet" : "No insights published yet"}
      </h3>
      <p className="mt-2 max-w-sm text-[14px] text-muted dark:text-[#94A3B8]">
        {filtered
          ? "Try a different category — we're always publishing new engineering stories."
          : "We're busy writing. Check back soon for engineering stories and AI insights."}
      </p>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────
   Main view
──────────────────────────────────────────────────────────── */
export default function InsightsView({ initialInsights }: { initialInsights: Insight[] }) {
  // Server-rendered list; the browser only fetches if the server had none.
  const hasInitial = initialInsights.length > 0;
  const [insights, setInsights] = useState<Insight[]>(initialInsights);
  const [loading, setLoading] = useState(!hasInitial);
  const [error, setError] = useState(false);
  const [active, setActive] = useState("All");

  useEffect(() => {
    if (hasInitial) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await apiClient<{ data: Insight[] }>(
          "/api/v1/insights?limit=50&sort=-priority,-date"
        );
        if (!cancelled) {
          setInsights((res.data ?? []).filter((i) => i.isPublished !== false));
        }
      } catch {
        if (!cancelled) setError(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [hasInitial]);

  const featured = useMemo(
    () => insights.find((i) => i.featured) ?? insights[0],
    [insights]
  );

  const categories = useMemo(() => {
    const set = new Set<string>();
    insights.forEach((i) => i.category && set.add(i.category));
    return ["All", ...Array.from(set)];
  }, [insights]);

  // Grid excludes the featured article when viewing "All"
  const gridItems = useMemo(() => {
    const base =
      active === "All"
        ? insights.filter((i) => i._id !== featured?._id)
        : insights.filter((i) => i.category === active);
    return base;
  }, [insights, active, featured]);

  return (
    <main className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120]">
      <InsightsHero count={insights.length} />

      {/* Loading */}
      {loading && (
        <section className="mx-auto max-w-[1200px] px-5 md:px-8 pt-14 md:pt-20">
          <div className="skeleton-shimmer mb-10 h-[300px] w-full rounded-[28px]" />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <InsightCardSkeleton key={i} />
            ))}
          </div>
        </section>
      )}

      {/* Error */}
      {!loading && error && (
        <section className="mx-auto max-w-[1200px] px-5 md:px-8 pt-16">
          <EmptyState filtered={false} />
        </section>
      )}

      {/* Content */}
      {!loading && !error && (
        <>
          {featured && active === "All" && <FeaturedArticle insight={featured} />}

          <section className="mx-auto max-w-[1200px] px-5 md:px-8 pt-14 md:pt-16">
            <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-[22px] md:text-[26px] font-black tracking-tight text-navy dark:text-white">
                  {active === "All" ? "Latest insights" : active}
                </h2>
                <p className="mt-1 text-[13.5px] text-muted dark:text-[#94A3B8]">
                  Engineering stories, AI innovation, and product thinking.
                </p>
              </div>
              {categories.length > 1 && (
                <div className="md:max-w-[62%]">
                  <FilterBar categories={categories} active={active} onChange={setActive} />
                </div>
              )}
            </div>

            {gridItems.length === 0 ? (
              <EmptyState filtered={active !== "All"} />
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {gridItems.map((insight, i) => (
                  <div key={insight._id} className="hero-fade-up" style={{ animationDelay: `${(i % 3) * 80}ms` }}>
                    <InsightCard insight={insight} index={i} />
                  </div>
                ))}
              </div>
            )}
          </section>

          <NewsletterCTA />
        </>
      )}
    </main>
  );
}
