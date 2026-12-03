import Link from "next/link";
import { getPublishedInsights } from "@/lib/api/content";
import { resolveExcerpt } from "./insight";

/**
 * Plain list of articles for service pages, picked by CMS category. Categories
 * are in order of relevance; renders nothing when no article matches.
 */
export default async function RelatedGuides({
  categories,
  heading,
  limit = 4,
  onePerCategory = false,
}: {
  categories: string[];
  heading: string;
  limit?: number;
  /** Homepage layout: the top article from each category, in three columns. */
  onePerCategory?: boolean;
}) {
  const all = await getPublishedInsights();
  const guides = categories
    .flatMap((category) =>
      all.filter((i) => i.category === category).slice(0, onePerCategory ? 1 : undefined)
    )
    .slice(0, limit);

  if (guides.length === 0) return null;

  return (
    <section className="w-full bg-bg dark:bg-navy py-14 md:py-20">
      <div className={`mx-auto ${onePerCategory ? "max-w-[1200px] px-5 md:px-8" : "max-w-7xl px-6"}`}>
        <h2
          className={`text-navy dark:text-white mb-8 ${
            onePerCategory
              ? "text-[28px] md:text-[36px] font-extrabold tracking-[-0.03em] leading-[1.1]"
              : "text-2xl md:text-3xl font-black"
          }`}
          style={onePerCategory ? { fontFamily: "var(--font-jakarta), sans-serif" } : undefined}
        >
          {heading}
        </h2>
        <ul className={`grid grid-cols-1 gap-x-10 ${onePerCategory ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
          {guides.map((guide) => (
            <li key={guide.slug} className="border-t border-border dark:border-[#334155] py-6">
              <Link
                href={`/insights/${guide.slug}`}
                className="text-[17px] font-bold leading-snug text-navy dark:text-white hover:text-primary dark:hover:text-primary-light transition-colors"
              >
                {guide.title}
              </Link>
              <p className="mt-2 text-sm leading-relaxed text-body dark:text-[#CBD5E1]">{resolveExcerpt(guide)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
