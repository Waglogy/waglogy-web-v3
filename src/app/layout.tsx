import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { GoogleTagManager, GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import ThemeProvider from "@/context/ThemeProvider";
import JsonLd from "@/components/seo/JsonLd";
import EnquiryTracking from "@/components/util/EnquiryTracking";
import HashScroll from "@/components/util/HashScroll";

const GTM_ID = "GTM-T5RFL63F";
const GA_ID = "G-EJT4ZKRJHG";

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
  alternates: {
    canonical: siteConfig.url,
  },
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
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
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
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable} h-full antialiased`} suppressHydrationWarning>
      <GoogleTagManager gtmId={GTM_ID} />
      <body className="min-h-full flex flex-col font-sans bg-bg text-body dark:bg-navy dark:text-bg-secondary" suppressHydrationWarning>
        <ThemeProvider>
          <JsonLd />
          <HashScroll />
          <EnquiryTracking />
          {children}
        </ThemeProvider>
      </body>
      <GoogleAnalytics gaId={GA_ID} />
    </html>
  );
}
