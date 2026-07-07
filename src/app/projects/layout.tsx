import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects & Case Studies — Real Problems, Real Impact",
  description:
    "Explore how Waglogy turns business challenges into reliable software — websites, mobile apps, custom platforms, and AI solutions. Real problems, real solutions, measurable results across Sikkim, Northeast India, and beyond.",
  keywords: [
    "website development portfolio",
    "web development case studies",
    "website developer projects Sikkim",
    "Waglogy projects",
    "software development portfolio India",
    "AI automation projects",
    "SaaS development case studies",
  ],
  alternates: {
    canonical: "https://waglogy.com/projects",
  },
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
