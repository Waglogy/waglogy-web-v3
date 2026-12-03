import { siteConfig } from "@/config/site";

/**
 * Shared Open Graph fields. Next.js merges metadata shallowly, so a page that
 * sets its own `openGraph` loses the root layout's image — spread this in.
 */
export const sharedOpenGraph = {
  type: "website" as const,
  locale: "en_IN",
  siteName: siteConfig.name,
  images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: siteConfig.name }],
};
