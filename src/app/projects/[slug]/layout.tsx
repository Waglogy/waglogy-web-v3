import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { sharedOpenGraph } from "@/lib/seo/og";
import JsonLdScript from "@/components/seo/JsonLdScript";
import { projectSchema, breadcrumbSchema } from "@/lib/seo/schema";

/* Shape needed for metadata + structured data (client page fetches the rest). */
interface ProjectMeta {
  title?: string;
  tag?: string;
  description?: string;
  overview?: string;
  image?: string;
  heroImage?: string;
  client?: string;
  techStack?: string[];
  createdAt?: string;
  updatedAt?: string;
}

async function getProject(slug: string): Promise<ProjectMeta | null> {
  const base = process.env.NEXT_PUBLIC_API_URL ?? "https://api.waglogy.com";
  const response = await fetch(`${base}/api/v1/projects/slug/${slug}`, {
    next: { revalidate: 300 }, signal: AbortSignal.timeout(10000),
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("Project service is temporarily unavailable");
  const json = await response.json();
  return json.data ?? null;
}

/* ── SEO ── */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) {
    return { title: "Project Not Found", robots: { index: false, follow: true } };
  }

  const title = `${project.title} — Waglogy Projects`;
  const description = (
    project.description ||
    project.overview ||
    `${project.title} — a project built by Waglogy.`
  ).slice(0, 300);
  const canonical = `${siteConfig.url}/projects/${slug}`;
  const image = project.heroImage || project.image;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      ...sharedOpenGraph,
      title,
      description,
      url: canonical,
      type: "article",
      ...(image ? { images: [image] } : {}),
    },
  };
}

export default async function ProjectDetailLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProject(slug);

  const schema = project
    ? [
        projectSchema({
          title: project.title || slug,
          description:
            project.description ||
            project.overview ||
            `${project.title || "Project"} — a project built by Waglogy.`,
          slug,
          image: project.heroImage || project.image,
          tag: project.tag,
          client: project.client,
          techStack: project.techStack,
          datePublished: project.createdAt,
          dateModified: project.updatedAt,
        }),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: project.title || slug, path: `/projects/${slug}` },
        ]),
      ]
    : null;

  return (
    <>
      {schema && <JsonLdScript schema={schema} />}
      {children}
    </>
  );
}
