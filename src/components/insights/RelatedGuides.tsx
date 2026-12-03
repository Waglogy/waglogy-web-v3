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
}: {
  categories: string[];
  heading: string;
  limit?: number;
}) {
  const all = await getPublishedInsights();
  const guides = categories
    .flatMap((category) => all.filter((i) => i.category === category))
    .slice(0, limit);

  if (guides.length === 0) return null;

  return (
    <section className="w-full bg-bg dark:bg-navy py-14 md:py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-2xl md:text-3xl font-black text-navy dark:text-white mb-8">{heading}</h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10">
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
