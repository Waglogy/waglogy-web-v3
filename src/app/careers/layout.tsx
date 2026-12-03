import type { Metadata } from "next";
import { sharedOpenGraph } from "@/lib/seo/og";

export const metadata: Metadata = {
  title: "Careers — Build Software That Moves Businesses Forward",
  description:
    "Join Waglogy — a small team of engineers, designers, and builders creating websites, mobile apps, custom software, AI workflows, and cloud solutions used by real businesses. We hire for curiosity, ownership, and craft.",
  keywords: [
    "software jobs Sikkim",
    "developer jobs Gangtok",
    "AI engineer jobs India",
    "React developer careers",
    "UI UX designer jobs Northeast India",
    "software internship Sikkim",
    "Waglogy careers",
    "startup engineering jobs India",
  ],
  alternates: {
    canonical: "https://waglogy.com/careers",
  },
  openGraph: {
    ...sharedOpenGraph,
    url: "https://waglogy.com/careers",
    title: "Careers — Waglogy LLP",
    description:
      "We're a small team of builders who care deeply about quality. Come build software used by real businesses.",
  },
};

export default function CareersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
