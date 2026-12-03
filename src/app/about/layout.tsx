import type { Metadata } from "next";
import { sharedOpenGraph } from "@/lib/seo/og";

export const metadata: Metadata = {
  title: "About Us — IT Company in Sikkim",
  description:
    "Waglogy (Tech Waglogy LLP) is an IT and software company in Sikkim, founded in 2024. Meet the Gangtok team building websites, apps, software and AI tools.",
  keywords: [
    "about Waglogy",
    "IT company in Sikkim",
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
