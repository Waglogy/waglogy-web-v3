import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import InsightsView from "./InsightsView";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Insights — Engineering Stories & AI Innovation | Waglogy",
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
  },
  openGraph: {
    title: "Waglogy Insights — Engineering Stories & AI Innovation",
    description:
      "Ideas, engineering stories, and AI innovation from the team building scalable software for businesses everywhere.",
    url: "https://waglogy.com/insights",
    type: "website",
  },
};

export default function InsightsPage() {
  return (
    <>
      <Header />
      <div className="pt-[72px]">
        <InsightsView />
      </div>
      <Footer />
    </>
  );
}
