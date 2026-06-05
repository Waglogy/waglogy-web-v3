import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Projects — Website Development Case Studies",
  description:
    "Explore Waglogy's portfolio of website development, AI automation, and SaaS projects. See real results we've driven for businesses across Northeast India, Sikkim, and beyond.",
  keywords: [
    "website development portfolio",
    "web development case studies",
    "website developer projects Sikkim",
    "Waglogy projects",
    "software development portfolio India",
    "AI automation projects",
    "SaaS development case studies",
  ],
  openGraph: {
    title: "Our Projects — Waglogy LLP",
    description:
      "Real results for real businesses. Explore our case studies and see how we've helped clients grow.",
  },
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
