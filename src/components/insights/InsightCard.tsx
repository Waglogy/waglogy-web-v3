import Link from "next/link";
import {
  type Insight,
  getCategoryColor,
  formatDate,
  resolveExcerpt,
  authorInitials,
} from "./insight";

/* ── Category badge ── */
export function CategoryBadge({ category }: { category: string }) {
  const c = getCategoryColor(category);
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold ${c.bg} ${c.text}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${c.dot}`} />
      {category}
    </span>
  );
}

/* ── Author + meta row ── */
function MetaRow({ insight }: { insight: Insight }) {
  return (
    <div className="flex items-center gap-3 text-[12px] text-muted dark:text-[#94A3B8]">
      <div className="flex items-center gap-2">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-[10px] font-bold text-primary dark:text-primary-light">
          {authorInitials(insight.author?.name)}
        </span>
        <span className="font-medium text-body dark:text-[#CBD5E1]">
          {insight.author?.name ?? "Waglogy Team"}
        </span>
      </div>
      {insight.readTime && (
        <>
          <span className="h-1 w-1 rounded-full bg-border dark:bg-[#334155]" />
          <span>{insight.readTime}</span>
        </>
      )}
    </div>
  );
}

/* ── Image / gradient placeholder ── */
function CardImage({ src, alt }: { src?: string; alt: string }) {
  if (!src) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/10 via-[#F8FAFC] to-accent/10 dark:from-primary/20 dark:via-[#1E293B] dark:to-accent/10">
        <svg className="h-10 w-10 text-primary/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M18 6h.008v.008H18V6z" />
        </svg>
      </div>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className="absolute inset-0 h-full w-full object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.06]"
    />
  );
}

/* ────────────────────────────────────────────────────────────
   Standard blog card
──────────────────────────────────────────────────────────── */
export default function InsightCard({ insight, index = 0 }: { insight: Insight; index?: number }) {
  return (
    <Link
      href={`/insights/${insight.slug}`}
      className="group flex flex-col overflow-hidden rounded-[20px] border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#0F172A] shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-[400ms] ease-out hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-[0_24px_50px_-24px_rgba(37,99,235,0.35)]"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <CardImage src={insight.image} alt={insight.imageAltText ?? insight.imageAlt ?? insight.title} />
        <div className="absolute left-3 top-3 z-10">
          <span className="rounded-full bg-white/90 dark:bg-[#0F172A]/85 px-1 py-1 backdrop-blur">
            <CategoryBadge category={insight.category} />
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-[17px] font-bold leading-snug text-[#0F172A] dark:text-white transition-colors duration-300 group-hover:text-primary dark:group-hover:text-primary-light">
          {insight.title}
        </h3>
        <p className="mt-2.5 line-clamp-2 text-[13.5px] leading-relaxed text-body dark:text-[#94A3B8]">
          {resolveExcerpt(insight)}
        </p>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#F1F5F9] dark:border-[#1E293B] pt-4">
          <MetaRow insight={insight} />
          <span className="text-[12px] font-medium text-muted dark:text-[#64748B]">
            {formatDate(insight.date)}
          </span>
        </div>
      </div>
    </Link>
  );
}

/* ────────────────────────────────────────────────────────────
   Skeleton loading card
──────────────────────────────────────────────────────────── */
export function InsightCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-[20px] border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#0F172A]">
      <div className="skeleton-shimmer aspect-[16/10] w-full" />
      <div className="space-y-3 p-5">
        <div className="skeleton-shimmer h-3 w-24 rounded-full" />
        <div className="skeleton-shimmer h-4 w-full rounded-full" />
        <div className="skeleton-shimmer h-4 w-3/4 rounded-full" />
        <div className="flex items-center gap-3 pt-3">
          <div className="skeleton-shimmer h-6 w-6 rounded-full" />
          <div className="skeleton-shimmer h-3 w-28 rounded-full" />
        </div>
      </div>
    </div>
  );
}
