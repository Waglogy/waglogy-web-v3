import type { Metadata } from "next";
import { sharedOpenGraph } from "@/lib/seo/og";

export const metadata: Metadata = {
  title: "Contact — Let's Build Something Valuable Together",
  description:
    "Have an idea? Waglogy builds websites, mobile apps, custom software, AI automation, and cloud solutions. Tell us about your project and we'll reply within 24 hours — no sales pitch, just a conversation.",
  keywords: [
    "contact Waglogy",
    "hire software developer Sikkim",
    "web development enquiry Gangtok",
    "AI automation company contact",
    "custom software quote India",
    "software project consultation",
    "get a website built Sikkim",
  ],
  alternates: {
    canonical: "https://waglogy.com/contact",
  },
  openGraph: {
    ...sharedOpenGraph,
    url: "https://waglogy.com/contact",
    title: "Contact Waglogy — Let's Build Together",
    description:
      "Tell us about your project. One conversation can turn a thought into a product used by thousands.",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
