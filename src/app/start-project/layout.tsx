import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Start Your Project",
  description:
    "Tell us about your project — websites, applications, AI systems and more. Share a few details and the Waglogy team will get back to you within 24 hours.",
  alternates: { canonical: "https://waglogy.com/start-project" },
  robots: { index: false, follow: true },
};

export default function StartProjectLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
