import type { Metadata } from "next";
import { sharedOpenGraph } from "@/lib/seo/og";

export const metadata: Metadata = {
  title: "About — Small Team, Serious Engineering",
  description:
    "Waglogy is a small team of developers, designers, and AI builders creating reliable websites, mobile apps, custom software, AI automation, and cloud solutions that solve real business problems.",
  keywords: [
    "about Waglogy",
    "software company Sikkim",
    "AI development company India",
    "software studio Gangtok",
    "custom software team Northeast India",
    "engineering team Sikkim",
    "Waglogy story",
    "software developers Gangtok",
  ],
  alternates: {
    canonical: "https://waglogy.com/about",
  },
  openGraph: {
    ...sharedOpenGraph,
    url: "https://waglogy.com/about",
    title: "About Waglogy — Small Team. Serious Engineering.",
    description:
      "A team of engineers, designers, and problem-solvers building digital products that help businesses work smarter, move faster, and grow.",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
