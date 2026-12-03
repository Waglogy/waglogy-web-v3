import type { Insight } from "@/components/insights/insight";
import { resolveExcerpt } from "@/components/insights/insight";
import type { Project } from "@/app/projects/ProjectsView";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "https://api.waglogy.com";

// During a build an unreachable API yields [] so the build never fails (the list
// pages then fetch in the browser). At runtime it throws instead: Next.js keeps
// serving the last good page rather than caching an empty list.
async function fetchList<T>(path: string): Promise<T[]> {
  try {
    const res = await fetch(`${API_BASE_URL}${path}`, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) throw new Error(`Content API returned ${res.status}`);
    const json = await res.json();
    return Array.isArray(json.data) ? json.data : [];
  } catch (error) {
    if (process.env.NEXT_PHASE === "phase-production-build") return [];
    throw error;
  }
}

/** Published articles for lists and feeds, without the full article bodies. */
export async function getPublishedInsights(): Promise<Insight[]> {
  const all = await fetchList<Insight>("/api/v1/insights?limit=100&sort=-priority,-date");
  return all
    .filter((i) => i.isPublished !== false && i.slug)
    .map((i) => ({ ...i, excerpt: resolveExcerpt(i), content: undefined }));
}

export async function getPublishedProjects(): Promise<Project[]> {
  const all = await fetchList<Project & { isPublished?: boolean }>(
    "/api/v1/projects?limit=100&sort=-priority,-createdAt&fields=slug,tag,title,description,metric,metricLabel,image,imageAlt,imageAltText,color,techStack,liveUrl,isPublished"
  );
  return all.filter((p) => p.isPublished !== false && p.slug);
}
