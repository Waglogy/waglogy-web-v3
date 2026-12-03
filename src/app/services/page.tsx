import type { Metadata } from "next";
import { sharedOpenGraph } from "@/lib/seo/og";
import ServicesView from "./ServicesView";

export const metadata: Metadata = {
  title: "Services — Software, AI, Web, Mobile & Cloud",
  description:
    "Waglogy designs and builds technology solutions around your business — AI automation, custom software, websites, mobile apps, cloud infrastructure, product design, and technical strategy.",
  keywords: [
    "software development services Sikkim",
    "AI automation company India",
    "custom software development Gangtok",
    "web development services",
    "mobile app development Sikkim",
    "cloud infrastructure services",
    "UI UX design company",
    "technical consulting India",
  ],
  alternates: {
    canonical: "https://waglogy.com/services",
  },
  openGraph: {
    ...sharedOpenGraph,
    url: "https://waglogy.com/services",
    title: "Services — Waglogy LLP",
    description:
      "Technology solutions built around your business — from websites and apps to AI-powered systems and cloud.",
  },
};

export default function ServicesPage() {
  return <ServicesView />;
}
