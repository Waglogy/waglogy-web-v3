import { siteConfig } from "@/config/site";
import { getPublishedInsights } from "@/lib/api/content";

export const revalidate = 3600;

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function GET() {
  const insights = (await getPublishedInsights()).sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const items = insights
    .map((i) => {
      const link = `${siteConfig.url}/insights/${i.slug}`;
      const date = new Date(i.date);
      const pubDate = Number.isNaN(date.getTime()) ? "" : `<pubDate>${date.toUTCString()}</pubDate>`;
      return `<item><title>${esc(i.title)}</title><link>${link}</link><guid>${link}</guid>${pubDate}<description>${esc(i.excerpt ?? "")}</description></item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>Waglogy Insights</title>
<link>${siteConfig.url}/insights</link>
<description>Practical guides on websites, AI and software for businesses in Sikkim.</description>
<language>en-IN</language>
<atom:link href="${siteConfig.url}/insights/rss.xml" rel="self" type="application/rss+xml"/>
${items}
</channel></rss>`;

  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
