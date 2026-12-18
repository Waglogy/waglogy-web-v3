import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import Analytics from "@/components/util/Analytics";
import BottomNav from "@/components/layout/BottomNav";
import "./globals.css";
import { siteConfig } from "@/config/site";
import ThemeProvider from "@/context/ThemeProvider";
import JsonLd from "@/components/seo/JsonLd";
import EnquiryTracking from "@/components/util/EnquiryTracking";
import HashScroll from "@/components/util/HashScroll";


const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["500", "600", "700"],
  display: "swap",
});

// Logotype only — the "Waglogy" wordmark. Body/headings stay Inter/Jakarta.
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-logo",
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  authors: [...siteConfig.authors],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "technology",
  // No site-wide canonical: each public page sets its own. A default here would
  // leak onto 404s and noindex pages, pointing them at the homepage.
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    // Title, description and image fall back to each page's Open Graph values.
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // Set siteConfig.googleSiteVerification to enable; "" omits the tag.
    google: siteConfig.googleSiteVerification || undefined,
  },
  other: {
    "geo.region": "IN-SK",
    "geo.placename": "Gangtok",
    "geo.position": `${siteConfig.location.lat};${siteConfig.location.lng}`,
    ICBM: `${siteConfig.location.lat}, ${siteConfig.location.lng}`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable} ${spaceGrotesk.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col font-sans bg-bg text-body dark:bg-navy dark:text-bg-secondary" suppressHydrationWarning>
        <ThemeProvider>
          <JsonLd />
          <HashScroll />
          <EnquiryTracking />
          {children}
          <BottomNav />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
