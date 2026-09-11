import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { SERVICES } from "@/lib/seo/schema";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "https://api.waglogy.com";

// Revalidate the sitemap hourly so new projects/insights appear automatically.
export const revalidate = 3600;

type Slugged = { slug: string; updatedAt?: string; date?: string };

function validDate(value?: string): Date | undefined {
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

async function fetchSlugs(path: string): Promise<Slugged[]> {
  try {
    const res = await fetch(`${API_BASE_URL}${path}`, { next: { revalidate: 3600 } });
    if (!res.ok) return [];
    const json = await res.json();
    return Array.isArray(json?.data) ? json.data : [];
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {


  const staticPages: MetadataRoute.Sitemap = [
    { url: siteConfig.url, changeFrequency: "weekly", priority: 1 },
    { url: `${siteConfig.url}/services`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteConfig.url}/projects`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteConfig.url}/insights`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteConfig.url}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteConfig.url}/careers`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteConfig.url}/contact`, changeFrequency: "yearly", priority: 0.7 },
    { url: `${siteConfig.url}/start-project`, changeFrequency: "monthly", priority: 0.6 },
  ];

  // Static service pages (known slugs) — always present.
  const servicePages: MetadataRoute.Sitemap = SERVICES.map((s) => ({
    url: `${siteConfig.url}/services/${s.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // Dynamic content from the API (graceful if unreachable at build time).
  const [projects, insights] = await Promise.all([
    fetchSlugs("/api/v1/projects?limit=200"),
    fetchSlugs("/api/v1/insights?limit=200"),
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
