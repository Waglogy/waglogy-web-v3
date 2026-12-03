import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import Team from "@/components/sections/Team";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import ReachOut from "@/components/sections/ReachOut";
import type { Metadata } from "next";
import JsonLdScript from "@/components/seo/JsonLdScript";
import { faqPageSchema } from "@/lib/seo/schema";
import { homepageFaqs } from "@/lib/seo/faqs";

export const metadata: Metadata = {
  title:
    "Website Design & Software Company in Sikkim | Waglogy",
  description:
    "Waglogy builds websites, apps, custom software and AI automation for businesses across Sikkim. In-house team based in Gangtok. Talk directly to the people who build it.",
  keywords: [
    "website developer",
    "website developer near me",
    "website developer in Sikkim",
    "website developer in Gangtok",
    "website developer Northeast India",
    "web development company Gangtok",
    "software company Sikkim",
    "best website developer Sikkim",
    "IT company Gangtok",
    "web design near me",
    "AI automation company",
    "SaaS development India",
    "startup website developer",
    "ecommerce website developer",
    "app development Sikkim",
    "digital agency Sikkim",
  ],
  alternates: {
    canonical: "https://waglogy.com",
  },
};

export default function Home() {
  return (
    <>
      <JsonLdScript schema={faqPageSchema(homepageFaqs)} />
      <Header />
      <main className="flex flex-1 flex-col pt-24">
        <HeroSection />
        <Services />
        <Testimonials />
        <Team />
        <Process />
        <FAQ />
        <ReachOut />
      </main>
      <Footer />
    </>
  );
}
