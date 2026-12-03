import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { generateStaticParams } from "@/app/services/[slug]/page";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "https://api.waglogy.com";

// Revalidate the sitemap hourly so new projects/insights appear automatically.
export const revalidate = 3600;

type Slugged = { slug: string; updatedAt?: string; date?: string };

// Page size per request and a hard safety ceiling. The ceiling caps a runaway
// loop if the API ever ignores the `page` param and keeps returning full pages;
// PAGE_SIZE * MAX_PAGES is the most URLs we will emit per content type.
const PAGE_SIZE = 100;
const MAX_PAGES = 50;

function validDate(value?: string): Date | undefined {
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

// Fetch every published item by paging through the list endpoint until the API
// signals the last page (via totalPages or a short final page). Returns whatever
// was collected — an empty array if the API is unreachable, so the build never
// fails. Deduplicates by slug to stay correct even if the API repeats rows.
async function fetchAllSlugs(basePath: string): Promise<Slugged[]> {
  const bySlug = new Map<string, Slugged>();
  const sep = basePath.includes("?") ? "&" : "?";

  for (let page = 1; page <= MAX_PAGES; page++) {
    let json: { data?: Slugged[]; totalPages?: number } | undefined;
    try {
      const res = await fetch(
        `${API_BASE_URL}${basePath}${sep}page=${page}&limit=${PAGE_SIZE}`,
        { next: { revalidate: 3600 } }
      );
      if (!res.ok) break;
      json = await res.json();
    } catch {
      break;
    }

    const batch = Array.isArray(json?.data) ? json.data : [];
    for (const item of batch) {
      if (item?.slug) bySlug.set(item.slug, item);
    }

    const totalPages = typeof json?.totalPages === "number" ? json.totalPages : undefined;
    if (batch.length < PAGE_SIZE) break; // last (or only) page
    if (totalPages !== undefined && page >= totalPages) break;
    if (page === MAX_PAGES && (totalPages === undefined || totalPages > MAX_PAGES)) {
      // Surfaced at build time rather than silently truncating the sitemap.
      console.warn(
        `[sitemap] Reached the ${MAX_PAGES}-page cap for ${basePath}; some URLs may be omitted.`
      );
    }
  }

  return [...bySlug.values()];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {


  const staticPages: MetadataRoute.Sitemap = [
    { url: siteConfig.url, changeFrequency: "weekly", priority: 1 },
    { url: `${siteConfig.url}/services`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteConfig.url}/projects`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteConfig.url}/hospitality`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteConfig.url}/insights`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteConfig.url}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteConfig.url}/careers`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteConfig.url}/contact`, changeFrequency: "yearly", priority: 0.7 },
    { url: `${siteConfig.url}/start-project`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteConfig.url}/privacy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${siteConfig.url}/terms`, changeFrequency: "yearly", priority: 0.2 },
  ];

  // Static service pages — sourced from the same slug list the pages render from,
  // so every generated service page appears here.
  const servicePages: MetadataRoute.Sitemap = generateStaticParams().map(({ slug }) => ({
    url: `${siteConfig.url}/services/${slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // Dynamic content from the API (graceful if unreachable at build time).
  const [projects, insights] = await Promise.all([
    fetchAllSlugs("/api/v1/projects"),
    fetchAllSlugs("/api/v1/insights"),
  ]);

  const projectPages: MetadataRoute.Sitemap = projects
    .filter((p) => p.slug)
    .map((p) => ({
      url: `${siteConfig.url}/projects/${p.slug}`,
      lastModified: validDate(p.updatedAt),
      changeFrequency: "monthly",
      priority: 0.7,
    }));

  const insightPages: MetadataRoute.Sitemap = insights
    .filter((i) => i.slug)
    .map((i) => ({
      url: `${siteConfig.url}/insights/${i.slug}`,
      lastModified: validDate(i.updatedAt) ?? validDate(i.date),
      changeFrequency: "monthly",
      priority: 0.7,
    }));

  return [...staticPages, ...servicePages, ...projectPages, ...insightPages];
}
