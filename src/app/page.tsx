import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import Services from "@/components/sections/Services";
import Projects from "@/components/sections/Projects";
import Process from "@/components/sections/Process";
import Team from "@/components/sections/Team";
import GlobalReach from "@/components/sections/GlobalReach";
import Testimonials from "@/components/sections/Testimonials";
import TechStack from "@/components/sections/TechStack";
import FAQ from "@/components/sections/FAQ";
import ReachOut from "@/components/sections/ReachOut";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Waglogy LLP — Website Developer & Software Company in Gangtok, Sikkim | Northeast India",
  description:
    "Looking for a website developer near you? Waglogy LLP is a top-rated web development and software company in Gangtok, Sikkim. We build custom websites, web apps, AI automation, and SaaS products for startups and businesses across Northeast India.",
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
      <Header />
      <main className="flex flex-1 flex-col pt-24">
        <HeroSection />
        <Projects />
        <Services />
        <Process />
        <Team />
        <GlobalReach />
        <Testimonials />
        <TechStack />
        <FAQ />
        <ReachOut />
      </main>
      <Footer />
    </>
  );
}
