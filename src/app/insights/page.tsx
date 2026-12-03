import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import InsightsView from "./InsightsView";
import { getPublishedInsights } from "@/lib/api/content";
import type { Metadata } from "next";
import { sharedOpenGraph } from "@/lib/seo/og";

export const metadata: Metadata = {
  title: "Insights on Websites, AI & Business in Sikkim",
  description:
    "Ideas, engineering deep-dives, and AI innovation from Waglogy — the software studio building scalable web apps, custom software, and AI-powered systems from Gangtok, Sikkim for businesses everywhere.",
  keywords: [
    "software engineering blog",
    "AI insights",
    "web development articles",
    "Waglogy blog",
    "AI automation insights",
    "product design articles",
    "technology blog Northeast India",
  ],
  alternates: {
    canonical: "https://waglogy.com/insights",
    types: { "application/rss+xml": "https://waglogy.com/insights/rss.xml" },
  },
  openGraph: {
    ...sharedOpenGraph,
    title: "Waglogy Insights — Engineering Stories & AI Innovation",
    description:
      "Ideas, engineering stories, and AI innovation from the team building scalable software for businesses everywhere.",
    url: "https://waglogy.com/insights",
    type: "website",
  },
};

export default async function InsightsPage() {
  const insights = await getPublishedInsights();

  return (
    <>
      <Header />
      <div className="pt-[72px]">
        <InsightsView initialInsights={insights} />
      </div>
      <Footer />
    </>
  );
}
