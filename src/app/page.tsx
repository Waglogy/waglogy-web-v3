import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import Services from "@/components/sections/Services";
import Projects from "@/components/sections/Projects";
import Vision from "@/components/sections/Vision";
import AboutUs from "@/components/sections/AboutUs";
import ReachOut from "@/components/sections/ReachOut";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col gap-8 p-8">
        <HeroSection />
        <Services />
        <Projects />
        <Vision />
        <AboutUs />
        <ReachOut />
      </main>
      <Footer />
    </>
  );
}
