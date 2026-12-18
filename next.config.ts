import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    // Serve modern formats (AVIF first, WebP fallback) — smaller than JP/PNG.
    formats: ["image/avif", "image/webp"],
    // Cache optimized images for 30 days.
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
    ],
  },
  // One canonical host: www duplicates every page otherwise.
  async redirects() {
    return [
      // Old addresses Google still knows about
      {
        source: "/projects/himato",
        destination: "/projects/himato-ai-powered-travel-planner-for-sikkim",
        permanent: true,
      },
      {
        source: "/insights/local-seo-northeast-india-businesses",
        destination: "/insights/how-to-claim-and-fix-your-google-maps-listing-a-guide-for-sikkim-homestays",
        permanent: true,
      },
      // Deleted insights, sent to the closest live page
      {
        source: "/insights/ecommerce-shopify-vs-custom-indian-retail",
        destination: "/insights/custom-software-vs-off-the-shelf-tools-how-should-a-business-decide",
        permanent: true,
      },
      {
        source: "/insights/seo-for-react-spas-ssr-meta-tags",
        destination: "/services/web-development",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.waglogy.com" }],
        destination: "https://waglogy.com/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
