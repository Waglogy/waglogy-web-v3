import { siteConfig } from "@/config/site";
import { SERVICES, INDUSTRIES, TECHNOLOGIES } from "@/lib/seo/schema";
import { SIKKIM_DISTRICTS } from "@/lib/seo/areas";
import { packages } from "@/components/hospitality/content";
import { getPublishedInsights, getPublishedProjects } from "@/lib/api/content";

// llms.txt — a concise, machine-readable brief for AI answer engines (GEO).
// Served at /llms.txt. Plain text, cached.
export const revalidate = 3600;

export async function GET() {
  const { url, contact, location } = siteConfig;
  const [projects, insights] = await Promise.all([getPublishedProjects(), getPublishedInsights()]);
  const oneLine = (s = "") => s.replace(/\s+/g, " ").trim();

  const body = `# Waglogy

> Waglogy (Tech Waglogy LLP) is a website design, software and AI development company in Sikkim, India, with its office in Gangtok. Waglogy builds websites, custom software, web and mobile applications, AI chatbots, AI agents, and business workflow automation that help businesses improve operations and scale. Waglogy is a technology partner — not just a development agency — that turns ideas into scalable digital products.

## Facts
- Entity: Waglogy (Tech Waglogy LLP)
- Type: Software Development Company, AI Solutions Company, Technology Partner
- Founded: 2024
- Location: Tadong Metro Point, ${location.city}, ${location.state}, India
- Serves: all of Sikkim, plus clients across India and worldwide
- Sikkim districts served: ${SIKKIM_DISTRICTS.map((d) => `${d.name} (${d.places.join(", ")})`).join("; ")}
- Contact: ${contact.email} · ${contact.phone}
- Website: ${url}

## What Waglogy does
${SERVICES.map((s) => `- ${s.name}: ${s.description}`).join("\n")}

## Who Waglogy helps
${INDUSTRIES.map((i) => `- ${i}`).join("\n")}

## Website pricing
- Business website: starts around ₹25,000. Booking websites, online stores, custom software and AI projects are quoted individually.

## Hotel and homestay plans (Sikkim)
${packages.map((p) => `- ${p.name}: ${p.forWho}. Setup ${p.setup}, then ${p.monthly} per month (${p.term}).`).join("\n")}

## Technologies
${TECHNOLOGIES.join(", ")}

## Why choose Waglogy
- AI-first: builds AI automation, agents, and chatbots into products, not bolted on.
- 100% in-house engineering — no outsourcing; clients work directly with the builders.
- Transparent process: understand → prototype → build → launch → grow.
- Long-term partnership with ongoing support after launch.

## Key pages
- Home: ${url}/
- Services: ${url}/services
- Website design in Sikkim: ${url}/services/web-development
- Hotel and homestay websites in Sikkim: ${url}/hospitality
- Projects / Case studies: ${url}/projects
- Insights / Blog: ${url}/insights
- About: ${url}/about
- Contact: ${url}/contact

## Projects
${projects.map((p) => `- [${p.title}](${url}/projects/${p.slug}): ${oneLine(p.description)}`).join("\n")}

## Guides and articles
${insights.map((i) => `- [${i.title}](${url}/insights/${i.slug}): ${oneLine(i.excerpt)}`).join("\n")}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
