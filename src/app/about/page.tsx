"use client";

import Image from "next/image";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useEffect, useState, useRef } from "react";
import { siteConfig } from "@/config/site";
import { PEOPLE } from "@/lib/seo/schema";
import { SIKKIM_DISTRICTS } from "@/lib/seo/areas";

/* ═══════════════════════════════════════════
   Shared helpers
   ═══════════════════════════════════════════ */
function useReveal(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return { ref, visible };
}

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  );
}

const jakarta = { fontFamily: "var(--font-jakarta), sans-serif" };

function Badge({ label }: { label: string; bg?: string }) {
  return (
    <div className="inline-flex items-center gap-3 mb-6">
      <div className="w-1 h-4 bg-primary rounded-full" />
      <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-muted dark:text-[#94A3B8]" style={jakarta}>
        {label}
      </span>
    </div>
  );
}

/* ═══════════════════════════════════════════
   SECTION 1 — ABOUT HERO
   ═══════════════════════════════════════════ */
function AboutHero() {
  return (
    <section className="relative w-full overflow-hidden bg-bg dark:bg-navy">
      <div
        className="absolute inset-0 dark:hidden pointer-events-none"
        style={{ background: "linear-gradient(180deg, #FFFFFF 0%, #F8FBFF 55%, #EEF6FF 100%)" }}
      />
      <div className="absolute -top-40 -right-24 w-[520px] h-[520px] rounded-full bg-primary/[0.07] dark:bg-primary/[0.12] blur-[130px] pointer-events-none" />
      <div
        className="absolute inset-0 opacity-[0.035] dark:opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#2563EB 1px, transparent 1px), linear-gradient(90deg, #2563EB 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <div className="relative z-10 max-w-[1180px] mx-auto px-5 md:px-10 lg:px-12 pt-16 md:pt-24 pb-16 md:pb-20">
        <div className="hero-fade-up">
          <Badge label="Who we are" />
        </div>

        <h1 className="hero-fade-up hero-delay-1 hero-headline font-extrabold text-navy dark:text-white max-w-[16ch]" style={jakarta}>
          We build software with purpose, precision, and{" "}
          <span className="relative inline-block text-primary">
            people.
            <svg
              className="absolute -bottom-2 md:-bottom-3 left-0 w-full"
              height="16"
              viewBox="0 0 300 16"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path className="hero-underline-path" d="M3 11C61 5 143 3 297 8" stroke="#2563EB" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </span>
        </h1>

        <p className="hero-fade-up hero-delay-2 mt-8 text-[17px] md:text-[19px] leading-[1.7] text-body dark:text-[#CBD5E1] max-w-[620px]">
          Waglogy is a small, in-house team of engineers, designers, and
          problem-solvers building digital products that help businesses work
          smarter, move faster, and grow.
        </p>

        <div className="hero-fade-up hero-delay-3 flex flex-col sm:flex-row gap-3 sm:gap-4 mt-9">
          <a
            href="#story"
            className="group inline-flex items-center justify-center gap-2 h-[54px] px-8 text-[15px] font-semibold text-white bg-primary rounded-full shadow-[0_10px_30px_rgba(37,99,235,0.22)] hover:bg-primary-dark hover:shadow-[0_12px_34px_rgba(37,99,235,0.32)] hover:-translate-y-[2px] active:translate-y-0 transition-all duration-[250ms]"
          >
            Our story
            <Arrow className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center h-[54px] px-8 text-[15px] font-semibold text-navy dark:text-white border border-border dark:border-[#334155] rounded-full bg-white/60 dark:bg-[#1E293B]/50 backdrop-blur-sm hover:border-primary hover:text-primary dark:hover:text-primary-light hover:-translate-y-[2px] active:translate-y-0 transition-all duration-[250ms]"
          >
            Work with us
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   SECTION 2 — OUR STORY
   ═══════════════════════════════════════════ */
function OurStory() {
  const { ref: textRef, visible: textVisible } = useReveal();
  const { ref: imageRef, visible: imageVisible } = useReveal();

  return (
    <section id="story" className="w-full bg-bg-secondary dark:bg-[#0B1120] py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left — story */}
          <div
            ref={textRef}
            className={`lg:col-span-6 transition-all duration-[800ms] ease-out ${textVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <Badge label="Our story" />
            <h2 className="text-[32px] sm:text-[42px] md:text-[48px] font-extrabold text-navy dark:text-white tracking-[-0.03em] leading-[1.05] mb-7" style={jakarta}>
              Started with curiosity.
              <br />
              <span className="text-primary">Growing with purpose.</span>
            </h2>

            <div className="space-y-5 text-[16px] leading-[1.8] text-body dark:text-[#94A3B8] max-w-xl">
              <p>
                Waglogy started from a simple belief — great software
                shouldn&apos;t only belong to large companies with big budgets.
                The tools that help a business grow — a fast website, a smart
                app, an automation that saves hours every week — should be
                within reach of any ambitious team, anywhere.
              </p>
              <p>
                We began as a small group of builders in Gangtok who genuinely
                loved the craft: solving hard problems, experimenting with new
                technology, and shipping products people actually use. What
                started as curiosity turned into a studio.
              </p>
              <p>
                Today, we work directly with businesses to turn ideas into
                reliable websites, mobile and web applications, AI-powered
                solutions, and cloud platforms built to scale. Every project is
                designed, engineered, and shipped in-house — no outsourcing, no
                account managers, and no layers between you and the people
                writing your code.
              </p>
              <p>
                We build in the AI era, but we think before we build. We use
                modern tools to move faster, and human judgment to make sure
                what we ship actually solves your problem — and keeps working
                long after launch.
              </p>
              <p className="text-navy dark:text-white font-semibold">
                We&apos;re not trying to be the biggest studio. We&apos;re trying
                to be the one our clients trust — the team they call first when
                they have something worth building.
              </p>
            </div>

            <div className="mt-9 flex items-center gap-4">
              <div className="w-10 h-[2px] bg-primary rounded-full" />
              <p className="text-[13px] font-semibold text-muted dark:text-[#94A3B8] uppercase tracking-[0.14em]" style={jakarta}>
                Small team. Serious engineering.
              </p>
            </div>
          </div>

          {/* Right — team image */}
          <div
            ref={imageRef}
            className={`lg:col-span-6 transition-all duration-[1000ms] ease-out ${imageVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <div
              className="relative rounded-3xl overflow-hidden border border-border dark:border-[#1E293B]"
              style={{ background: "linear-gradient(180deg, #FFFFFF 0%, #EEF4FF 100%)" }}
            >
              <div className="absolute inset-0 hidden dark:block bg-gradient-to-b from-[#0F172A] to-[#111b2e]" />
              <div className="absolute left-1/2 top-1/4 -translate-x-1/2 w-[420px] h-[280px] bg-primary/[0.08] dark:bg-primary/[0.16] rounded-full blur-[90px] pointer-events-none" />
              <Image
                src="/images/newteam.png"
                alt="The Waglogy team"
                width={720}
                height={540}
                className="relative w-full h-auto object-contain pt-8"
                sizes="(max-width: 1024px) 100vw, 600px"
              />
              <div className="relative px-6 pb-5 pt-3 border-t border-border/70 dark:border-white/10 mx-6 flex items-center justify-between">
                <p className="text-[14px] font-extrabold text-navy dark:text-white" style={jakarta}>Team Waglogy</p>
                <p className="text-[11px] text-muted dark:text-[#94A3B8] font-medium">Engineers · Designers · AI Builders</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   SECTION 3 — IT COMPANY IN SIKKIM (plain facts, quotable by search + AI)
   ═══════════════════════════════════════════ */
const companyFacts = [
  { label: "Registered name", value: "Tech Waglogy LLP" },
  { label: "Founded", value: "2024" },
  { label: "Founders", value: PEOPLE.map((p) => p.name).join(", ") },
  { label: "Office", value: siteConfig.location.address },
  { label: "Districts served", value: SIKKIM_DISTRICTS.map((d) => d.name).join(", ") },
];

const companyServices = [
  { label: "Website design", href: "/services/web-development" },
  { label: "Software and mobile apps", href: "/services/application-development" },
  { label: "AI and automation", href: "/services/ai-automation" },
  { label: "Hosting", href: "/services/hosting" },
  { label: "Hotel and homestay websites", href: "/hospitality" },
];

function SikkimCompany() {
  return (
    <section id="it-company-sikkim" className="w-full bg-bg dark:bg-navy py-24 md:py-28 border-b border-border dark:border-[#1E293B]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-6">
          <h2 className="text-[32px] sm:text-[42px] font-extrabold text-navy dark:text-white tracking-[-0.03em] leading-[1.08] mb-6" style={jakarta}>
            An IT company in Sikkim, for Sikkim and beyond
          </h2>
          <div className="space-y-5 text-[16px] leading-[1.8] text-body dark:text-[#CBD5E1] max-w-xl">
            <p>
              Waglogy is an IT and software company based in Gangtok, Sikkim. We
              design and build websites, mobile apps, custom software, and AI
              automation for businesses and organisations.
            </p>
            <p>
              Our work in the state includes hotels, travel companies, and the
              official website of the Sikkim State Allied &amp; Healthcare Council.{" "}
              <Link href="/projects" className="font-semibold text-primary dark:text-primary-light hover:underline">
                See our projects
              </Link>
              .
            </p>
          </div>
          <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
            {companyServices.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="text-[15px] font-semibold text-primary dark:text-primary-light hover:underline">
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <dl className="lg:col-span-6 border-t border-border dark:border-[#334155]">
          {companyFacts.map((f) => (
            <div key={f.label} className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-6 border-b border-border dark:border-[#334155] py-4">
              <dt className="text-[14px] text-muted dark:text-[#94A3B8]">{f.label}</dt>
              <dd className="sm:col-span-2 text-[15px] font-semibold text-navy dark:text-white">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   SECTION 4 — WHAT MAKES US DIFFERENT
   ═══════════════════════════════════════════ */
const differentiators = [
  {
    num: "01",
    title: "Think Before Building",
    description: "Every project starts with understanding the business, users, and goals.",
    iconPath: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
  },
  {
    num: "02",
    title: "Engineering First",
    description: "We focus on clean architecture, scalability, security, and maintainability.",
    iconPath: "M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5",
  },
  {
    num: "03",
    title: "AI Powered Future",
    description: "We integrate modern AI technologies to create smarter workflows.",
    iconPath: "M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z",
  },
  {
    num: "04",
    title: "Long Term Partnership",
    description: "We support products even after launch because real growth happens after deployment.",
    iconPath: "M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z",
  },
];

function DiffCard({ item, index }: { item: typeof differentiators[0]; index: number }) {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      className={`transition-all duration-[800ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="group relative h-full rounded-[20px] p-7 sm:p-8 bg-white dark:bg-[#0F172A] border border-border dark:border-[#1E293B] hover:border-primary/20 dark:hover:border-primary/20 hover:-translate-y-[5px] hover:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.08)] dark:hover:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.15)] transition-all duration-500 overflow-hidden">
        <span className="absolute -top-5 -right-3 text-[8rem] font-extrabold leading-none text-[#F5F7FA] dark:text-[#151e30] select-none pointer-events-none transition-all duration-500 group-hover:text-[#E4E9F0] dark:group-hover:text-[#1e2d48]">
          {item.num}
        </span>
        <div className="relative z-10">
          <div className="w-12 h-12 rounded-xl bg-primary/5 dark:bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-[8deg] transition-all duration-500">
            <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d={item.iconPath} />
            </svg>
          </div>
          <h3 className="text-[16px] font-extrabold text-navy dark:text-white tracking-tight mb-2.5 group-hover:text-primary transition-colors duration-300">
            {item.title}
          </h3>
          <p className="text-[13px] leading-relaxed text-body dark:text-[#94A3B8]">
            {item.description}
          </p>
        </div>
      </div>
    </div>
  );
}

function WhatMakesUsDifferent() {
  const { ref: headerRef, visible: headerVisible } = useReveal();
  return (
    <section className="w-full bg-bg dark:bg-navy py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div
          ref={headerRef}
          className={`text-center mb-16 md:mb-20 transition-all duration-[800ms] ease-out ${headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <Badge label="What makes us different" />
          <h2 className="text-[34px] sm:text-[46px] md:text-[56px] font-extrabold text-navy dark:text-white tracking-tight leading-[1.06] mb-5">
            We don&apos;t just write code.
            <br />
            <span className="text-primary">We build solutions.</span>
          </h2>
          <p className="text-[14px] text-muted dark:text-[#64748B] max-w-lg mx-auto leading-relaxed">
            The habits and standards that shape everything we ship.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {differentiators.map((item, i) => (
            <DiffCard key={item.num} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}



/* ═══════════════════════════════════════════
   PAGE
   ═══════════════════════════════════════════ */
export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col pt-[72px]">
        <AboutHero />
        <OurStory />
        <SikkimCompany />
        <WhatMakesUsDifferent />
      </main>
      <Footer />
    </>
  );
}
