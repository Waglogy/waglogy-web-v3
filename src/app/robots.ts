import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/**
 * robots.txt — 2026 posture.
 *
 * We WANT AI answer engines (ChatGPT, Gemini, Perplexity, Claude, Google AI
 * Overviews, etc.) to crawl and cite Waglogy, so their bots are explicitly
 * allowed. Only private/admin and utility routes are disallowed for everyone.
 */
const disallow = ["/mission-control/", "/start-project"];

// AI + generative-engine crawlers we explicitly welcome.
const aiCrawlers = [
  "GPTBot", // OpenAI training
  "OAI-SearchBot", // ChatGPT Search
  "ChatGPT-User", // ChatGPT browsing
  "ClaudeBot", // Anthropic
  "anthropic-ai",
  "Claude-Web",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended", // Gemini / AI Overviews
  "Applebot-Extended",
  "Amazonbot",
  "cohere-ai",
  "CCBot", // Common Crawl (feeds many LLMs)
];

// Traditional search engines.
const searchCrawlers = ["Googlebot", "Bingbot", "DuckDuckBot"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      ...searchCrawlers.map((userAgent) => ({ userAgent, allow: "/", disallow })),
      ...aiCrawlers.map((userAgent) => ({ userAgent, allow: "/", disallow })),
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
