import { siteConfig } from "@/config/site";
import { SERVICES, INDUSTRIES, TECHNOLOGIES } from "@/lib/seo/schema";

// llms.txt — a concise, machine-readable brief for AI answer engines (GEO).
// Served at /llms.txt. Plain text, cached.
export const revalidate = 86400;

export async function GET() {
  const { url, contact, location } = siteConfig;

  const body = `# Waglogy

> Waglogy (Tech Waglogy LLP) is an AI-first software development company based in Gangtok, Sikkim, India. Waglogy builds custom software, web and mobile applications, AI chatbots, AI agents, and business workflow automation that help businesses improve operations and scale. Waglogy is a technology partner — not just a development agency — that turns ideas into scalable digital products.

## Facts
- Entity: Waglogy (Tech Waglogy LLP)
- Type: Software Development Company, AI Solutions Company, Technology Partner
- Founded: 2024
- Location: Tadong Metro Point, ${location.city}, ${location.state}, India
- Serves: India and worldwide
- Contact: ${contact.email} · ${contact.phone}
- Website: ${url}

## What Waglogy does
${SERVICES.map((s) => `- ${s.name}: ${s.description}`).join("\n")}

## Who Waglogy helps
${INDUSTRIES.map((i) => `- ${i}`).join("\n")}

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
- Projects / Case studies: ${url}/projects
- Insights / Blog: ${url}/insights
- About: ${url}/about
- Contact: ${url}/contact
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
