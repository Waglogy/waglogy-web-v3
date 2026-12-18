import Image from "next/image";
import Link from "next/link";

interface Project {
  slug: string;
  title: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  imageAltText?: string;
  tag?: string;
  services?: string[];
  isPublished?: boolean;
}

async function getWebsiteProjects(): Promise<Project[]> {
  const base = process.env.NEXT_PUBLIC_API_URL ?? "https://api.waglogy.com";
  try {
    const response = await fetch(`${base}/api/v1/projects?limit=100&sort=-priority,-createdAt`, {
      next: { revalidate: 300 }, signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return [];
    const json = await response.json();
    if (!Array.isArray(json.data)) return [];
    const published = (json.data as Project[]).filter((p) => p.isPublished !== false && p.slug && p.title);
    // Website clients, Gangtok first: this section supports the website-design page.
    const slugs = [
      "jewel-himalayan-heights",
      "sikkim-state-allied-healthcare-council-website",
      "turtles-restaurant-bar",
      "bespoke-sikkim",
      "jewel-kongchen",
      "mud-beaverssikkim",
    ];
    return slugs
      .map((slug) => published.find((p) => p.slug === slug))
      .filter((p): p is Project => Boolean(p));
  } catch {
    return [];
  }
}

export default async function WebsiteProof() {
  const projects = await getWebsiteProjects();
  return (
    <section id="website-work" className="scroll-mt-24 bg-neutral-50 dark:bg-neutral-500 py-14 md:py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap justify-between items-end gap-5 mb-9">
          <div><p className="text-sm font-bold text-primary-200 dark:text-primary-100 mb-3">Explore before you enquire</p><h2 className="text-2xl md:text-4xl font-black text-neutral-600 dark:text-white">Websites we&apos;ve built in Gangtok and across Sikkim.</h2><p className="mt-4 max-w-2xl text-neutral-300 dark:text-neutral-100">Hotels, restaurants, travel agencies and public bodies. Explore Waglogy&apos;s work and bring the ideas that fit your business to our first conversation.</p></div>
          <Link href="/projects" className="font-bold text-primary-200 dark:text-primary-100 hover:underline">View our portfolio →</Link>
        </div>
        {projects.length > 0 ? <div className={`grid gap-6 ${projects.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>{projects.map((p) => (
          <Link key={p.slug} href={`/projects/${p.slug}`} className="group overflow-hidden rounded-2xl border border-neutral-100 dark:border-neutral-500 bg-white dark:bg-neutral-600 hover:-translate-y-1 transition-transform focus-visible:outline-2 focus-visible:outline-primary-200">
            {p.image && <div className="relative aspect-[16/10] overflow-hidden"><Image src={p.image} alt={p.imageAltText || p.imageAlt || `${p.title} website project`} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-300" /></div>}
            <div className="p-6"><p className="text-xs font-bold text-primary-200 dark:text-primary-100 mb-2">{p.tag || "Website project"}</p><h3 className="text-xl font-black text-neutral-600 dark:text-white">{p.title}</h3>{p.description && <p className="mt-3 text-sm leading-relaxed text-neutral-300 dark:text-neutral-100">{p.description}</p>}<span className="inline-block mt-5 font-bold text-primary-200 dark:text-primary-100">Explore this project →</span></div>
          </Link>
        ))}</div> : <div className="rounded-2xl border border-neutral-100 dark:border-neutral-500 bg-white dark:bg-neutral-600 p-8"><p className="text-neutral-300 dark:text-neutral-100 mb-5">Looking for a website for your hotel, travel business, store or service company? Browse our portfolio, then tell us which ideas are relevant to your project.</p><Link href="/projects" className="inline-flex rounded-full bg-primary-200 px-6 py-3 font-bold text-white hover:bg-primary-300">Browse Waglogy projects →</Link></div>}
      </div>
    </section>
  );
}
