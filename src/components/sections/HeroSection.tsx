"use client";

import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useRef, useState, useEffect, useCallback } from "react";

// Lazy-load the dotted-map (heavy ~dotted-map lib) so it stays out of the
// initial JS bundle — it hydrates client-side after the hero paints.
const WorldMap = dynamic(() => import("@/components/ui/world-map"), { ssr: false });

/* ── Mini global-reach map (Gangtok → across India) ── */
const GANGTOK = { lat: 27.3314, lng: 88.6138 };
const heroConnections = [
  { start: GANGTOK, end: { lat: 34.1526, lng: 77.577 } },  // Leh
  { start: GANGTOK, end: { lat: 26.1445, lng: 91.7362 } }, // Guwahati
  { start: GANGTOK, end: { lat: 23.7271, lng: 92.7176 } }, // Aizawl
  { start: GANGTOK, end: { lat: 15.2993, lng: 74.124 } },  // Goa
  { start: GANGTOK, end: { lat: 8.0883, lng: 77.5385 } },  // Kanyakumari
];

/* ── Project carousel data ── */
const heroProjects = [
  { title: "Great Himalayan Escape", tag: "Travel", image: "/images/1.png" },
  { title: "SB Vidyalaya", tag: "Education", image: "/images/2.png" },
  { title: "Himato", tag: "AI · Technology", image: "/images/4.png" },
  { title: "DH Enterprise", tag: "Business", image: "/images/5.png" },
  { title: "AlphaBytes", tag: "Technology", image: "/images/6.png" },
  { title: "Turtles Morjim", tag: "Business · Goa", image: "/images/7.png" },
];

/* ── Industries we build for ── */
const industries = [
  { label: "Education", color: "#EF4444" },
  { label: "Travel & AI", color: "#8B5CF6" },
  { label: "Construction", color: "#F59E0B" },
  { label: "Hospitality", color: "#2563EB" },
  { label: "Organizations", color: "#0EA5E9" },
];

function ShowcaseRotator() {
  const [active, setActive] = useState(0);

  const next = useCallback(() => {
    setActive((prev) => (prev + 1) % industries.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 3000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <div className="relative z-10">
      {/* Stacked cards behind — tilted with faux content */}
      <div className="relative pt-8">
        <div className="absolute inset-x-5 bottom-2 top-0 rounded-2xl bg-white/60 dark:bg-[#0F172A]/50 border border-[#E2E8F0]/50 dark:border-[#334155]/30 -translate-y-6 rotate-[1.8deg] origin-bottom overflow-hidden">
          <div className="flex items-center gap-3 px-5 pt-3">
            <div className="w-10 h-2.5 rounded-full bg-[#E2E8F0]/80 dark:bg-[#334155]/60" />
            <div className="w-16 h-2.5 rounded-full bg-[#E2E8F0]/60 dark:bg-[#334155]/40" />
            <div className="ml-auto w-6 h-2.5 rounded-full bg-[#E2E8F0]/50 dark:bg-[#334155]/30" />
          </div>
        </div>
        <div className="absolute inset-x-2.5 bottom-1 top-0 rounded-2xl bg-white/80 dark:bg-[#0F172A]/70 border border-[#E2E8F0]/70 dark:border-[#334155]/50 -translate-y-3 rotate-[0.7deg] origin-bottom overflow-hidden">
          <div className="flex items-center gap-3 px-5 pt-3">
            <div className="w-12 h-2.5 rounded-full bg-[#E2E8F0] dark:bg-[#334155]/80" />
            <div className="w-20 h-2.5 rounded-full bg-[#E2E8F0]/80 dark:bg-[#334155]/60" />
            <div className="ml-auto w-8 h-2.5 rounded-full bg-primary/15 dark:bg-primary/10" />
          </div>
        </div>

        {/* Dashboard card */}
        <div className="relative z-10 bg-white dark:bg-[#0F172A] rounded-2xl border border-[#E2E8F0] dark:border-[#334155] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.1)] dark:shadow-[0_30px_80px_-20px_rgba(0,0,0,0.4)] overflow-hidden">
        {/* Chrome */}
        <div className="flex items-center gap-2 px-4 py-2.5 bg-[#F8FAFC] dark:bg-[#1E293B] border-b border-[#E2E8F0] dark:border-[#334155]">
          <div className="flex gap-1.5">
            <span className="w-[10px] h-[10px] rounded-full bg-[#FF5F57]" />
            <span className="w-[10px] h-[10px] rounded-full bg-[#FEBC2E]" />
            <span className="w-[10px] h-[10px] rounded-full bg-[#28C840]" />
          </div>
          <div className="flex-1 h-6 bg-white dark:bg-[#0F172A] rounded-lg flex items-center px-3 border border-[#E2E8F0] dark:border-[#334155]">
            <svg className="w-2.5 h-2.5 text-[#94A3B8] mr-1.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>
            <span className="text-[10px] text-[#94A3B8]">app.waglogy.com/dashboard</span>
          </div>
        </div>

        {/* Dashboard content */}
        <div className="p-4 md:p-5">
          {/* Header */}
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="text-[10px] text-[#94A3B8] mb-0.5">Real-Time Analytics</p>
              <p className="text-[16px] font-bold text-[#111827] dark:text-white tracking-tight">Project Command Center</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 text-[8px] font-bold text-[#22C55E] bg-[#22C55E]/10 rounded-full flex items-center gap-1">
                <span className="w-1 h-1 rounded-full bg-[#22C55E] animate-pulse" /> 99.9% Uptime
              </span>
            </div>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-3 gap-3 mb-5">
            {[
              { label: "Active Projects", value: "18", icon: "M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z", color: "#2563EB" },
              { label: "Response Time", value: "<2h", icon: "M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z", color: "#F59E0B" },
              { label: "Deployments", value: "150+", icon: "M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5", color: "#8B5CF6" },
            ].map((m) => (
              <div key={m.label} className="bg-[#F8FAFC] dark:bg-[#1E293B] rounded-xl p-3 border border-[#E2E8F0]/60 dark:border-[#334155]/60">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-[8px] text-[#94A3B8] font-medium">{m.label}</p>
                  <svg className="w-3.5 h-3.5" style={{ color: m.color }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d={m.icon} /></svg>
                </div>
                <p className="text-[20px] font-bold text-[#111827] dark:text-white tracking-tight leading-none">{m.value}</p>
              </div>
            ))}
          </div>

          {/* Industries row — animated highlight */}
          <div className="bg-[#F8FAFC] dark:bg-[#1E293B] rounded-xl p-3 border border-[#E2E8F0]/60 dark:border-[#334155]/60 mb-4">
            <p className="text-[8px] font-semibold text-[#111827] dark:text-white mb-2.5">Industries We Build For</p>
            <div className="flex flex-wrap gap-1.5">
              {industries.map((ind, i) => (
                <span
                  key={ind.label}
                  className={`text-[8px] font-medium px-2.5 py-1 rounded-full border transition-all duration-500 ${
                    i === active
                      ? "text-white border-transparent shadow-sm"
                      : "text-[#64748B] dark:text-[#94A3B8] border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#0F172A]"
                  }`}
                  style={i === active ? { background: ind.color } : {}}
                >
                  {ind.label}
                </span>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div className="bg-[#F8FAFC] dark:bg-[#1E293B] rounded-xl p-3 border border-[#E2E8F0]/60 dark:border-[#334155]/60 mb-4">
            <p className="text-[8px] font-semibold text-[#111827] dark:text-white mb-2.5">Tech Stack</p>
            <div className="flex flex-wrap gap-1.5">
              {[
                { name: "React", icon: "/icons/icons8-react-30.png" },
                { name: "Node.js", icon: "/icons/icons8-nodejs-48.png" },
                { name: "Next.js", icon: "/icons/icons8-nextjs-48.png" },
                { name: "PostgreSQL", icon: "/icons/icons8-postgres-48.png" },
                { name: "AWS", icon: "/icons/icons8-aws.svg" },
                { name: "Docker", icon: "/icons/icons8-docker-50.png" },
              ].map((t) => (
                <span key={t.name} className="inline-flex items-center gap-1 px-2 py-0.5 text-[7px] font-medium text-[#64748B] dark:text-[#94A3B8] bg-white dark:bg-[#0F172A] rounded-full border border-[#E2E8F0] dark:border-[#334155]">
                  <img src={t.icon} alt={t.name} className="w-2.5 h-2.5 object-contain" />
                  {t.name}
                </span>
              ))}
            </div>
          </div>

          {/* Activity + chart row */}
          <div className="grid grid-cols-2 gap-3">
            {/* Chart */}
            <div className="bg-[#F8FAFC] dark:bg-[#1E293B] rounded-xl p-3 border border-[#E2E8F0]/60 dark:border-[#334155]/60">
              <p className="text-[8px] font-semibold text-[#111827] dark:text-white mb-2">Growth</p>
              <div className="flex items-end gap-[3px] h-[50px]">
                {[25, 40, 35, 55, 45, 70, 50, 75, 60, 85, 90, 95].map((h, i) => (
                  <div key={i} className="flex-1 rounded-t-[2px] transition-all duration-700" style={{ height: `${h}%`, background: i >= 10 ? "#2563EB" : i >= 7 ? "rgba(37,99,235,0.35)" : "rgba(37,99,235,0.1)" }} />
                ))}
              </div>
            </div>

            {/* Global reach — mini map */}
            <div className="relative bg-[#F8FAFC] dark:bg-[#1E293B] rounded-xl border border-[#E2E8F0]/60 dark:border-[#334155]/60 overflow-hidden flex items-stretch p-2.5">
              <div className="flex-1 flex flex-col justify-center pr-1">
                <p className="text-[9px] font-bold text-[#111827] dark:text-white leading-tight">Building from Gangtok.</p>
                <p className="text-[9px] font-bold text-[#2563EB] leading-tight">Creating for the world.</p>
              </div>
              <div className="w-[68px] shrink-0 self-center opacity-95">
                <WorldMap dots={heroConnections} hub={GANGTOK} animate />
              </div>
            </div>
          </div>
          </div>
        </div>
      </div>

      {/* Industry pills below */}
      <div className="flex items-center justify-center gap-2 mt-4">
        {industries.map((ind, i) => (
          <a
            key={ind.label}
            href="/projects"
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-medium transition-all duration-[250ms] ${
              i === active
                ? "bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] shadow-sm text-[#111827] dark:text-white"
                : "text-[#94A3B8] hover:text-[#475569]"
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full transition-all duration-[250ms]" style={{ background: i === active ? ind.color : "#CBD5E1" }} />
            <span className="hidden sm:inline">{ind.label}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={heroRef}
      className="relative w-full overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #FFFFFF 0%, #F8FBFF 50%, #EEF6FF 100%)",
      }}
    >
      {/* Dark mode overlay */}
      <div className="absolute inset-0 bg-navy dark:block hidden" />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#2563EB 1px, transparent 1px), linear-gradient(90deg, #2563EB 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* ── Main container ── */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-5 md:pl-12 md:pr-8 pt-16 md:pt-24 lg:pt-20 pb-4 md:pb-6">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-14">
          {/* ════════════════════════════════════════════
              LEFT SIDE — Copy + CTAs
              ════════════════════════════════════════════ */}
          <div className="flex-1 flex flex-col justify-center items-start max-w-[560px]">
            {/* Small label */}
            <div className="hero-fade-up inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#E2E8F0] dark:border-[#334155] bg-white/60 dark:bg-[#1E293B]/60 backdrop-blur-sm mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-pulse" />
              <span
                className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#6B7280] dark:text-[#94A3B8]"
                style={{ fontFamily: "var(--font-jakarta), sans-serif" }}
              >
                Software &amp; AI Development Company
              </span>
            </div>

            {/* Main heading */}
            <h1
              className="hero-fade-up hero-delay-1 text-[36px] sm:text-[44px] md:text-[52px] lg:text-[56px] xl:text-[62px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#111827] dark:text-white mb-5 md:mb-6"
              style={{ fontFamily: "var(--font-jakarta), sans-serif" }}
            >
              We Engineer Growth Through{" "}
              <span className="text-[#2563EB]">Software.</span>
            </h1>

            {/* Subheading */}
            <p className="hero-fade-up hero-delay-2 text-[15px] md:text-[16px] lg:text-[17px] leading-[1.7] text-[#6B7280] dark:text-[#94A3B8] max-w-[480px] mb-7 md:mb-8">
              We design, develop, and deploy websites, mobile applications,
              AI-powered solutions, cloud infrastructure, and custom software
              that help businesses automate, scale, and grow.
            </p>

            {/* Buttons */}
            <div className="hero-fade-up hero-delay-3 flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto mb-7 md:mb-8">
              <Link
                href="/start-project"
                className="inline-flex items-center justify-center h-[50px] px-7 text-[14px] font-semibold text-white bg-[#2563EB] rounded-full shadow-[0_8px_24px_rgba(37,99,235,0.18)] hover:bg-[#1D4ED8] hover:shadow-[0_8px_24px_rgba(37,99,235,0.28)] hover:-translate-y-[1px] active:translate-y-0 transition-all duration-[250ms] ease-in-out"
              >
                Start Your Project
                <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
              <a
                href="#projects"
                className="inline-flex items-center justify-center h-[50px] px-7 text-[14px] font-semibold text-[#111827] dark:text-white border border-[#E2E8F0] dark:border-[#334155] rounded-full hover:border-[#2563EB] hover:text-[#2563EB] hover:-translate-y-[1px] active:translate-y-0 transition-all duration-[250ms] ease-in-out bg-white/50 dark:bg-[#1E293B]/50 backdrop-blur-sm"
              >
                Explore Our Work
              </a>
            </div>

            {/* Tech stack */}
            <div className="hero-fade-up hero-delay-4 flex flex-nowrap items-center gap-3 md:gap-4 text-[#94A3B8]">
              <div className="flex items-center gap-1">
                <img src="/icons/icons8-react-30.png" alt="React" className="w-3 h-3 object-contain" />
                <span className="text-[10px] font-medium text-[#475569] dark:text-[#94A3B8]">React</span>
              </div>
              <div className="flex items-center gap-1">
                <img src="/icons/icons8-nodejs-48.png" alt="Node.js" className="w-3 h-3 object-contain" />
                <span className="text-[10px] font-medium text-[#475569] dark:text-[#94A3B8]">Node.js</span>
              </div>
              <div className="flex items-center gap-1">
                <img src="/icons/icons8-nextjs-48.png" alt="Next.js" className="w-3 h-3 object-contain" />
                <span className="text-[10px] font-medium text-[#475569] dark:text-[#94A3B8]">Next.js</span>
              </div>
              <div className="flex items-center gap-1">
                <img src="/icons/icons8-postgres-48.png" alt="PostgreSQL" className="w-3 h-3 object-contain" />
                <span className="text-[10px] font-medium text-[#475569] dark:text-[#94A3B8]">PostgreSQL</span>
              </div>
              <div className="flex items-center gap-1">
                <img src="/icons/icons8-aws.svg" alt="AWS" className="w-3.5 h-3 object-contain" />
                <span className="text-[10px] font-medium text-[#475569] dark:text-[#94A3B8]">AWS</span>
              </div>
              <div className="flex items-center gap-1">
                <img src="/icons/icons8-docker-50.png" alt="Docker" className="w-3 h-3 object-contain" />
                <span className="text-[10px] font-medium text-[#475569] dark:text-[#94A3B8]">Docker</span>
              </div>
              <div className="flex items-center gap-1">
                <img src="/icons/icons8-chatgpt-30.png" alt="OpenAI" className="w-3 h-3 object-contain" />
                <span className="text-[10px] font-medium text-[#475569] dark:text-[#94A3B8]">OpenAI</span>
              </div>
            </div>

          </div>

          {/* ════════════════════════════════════════════
              RIGHT SIDE — Rotating project showcase
              ════════════════════════════════════════════ */}
          <div className="flex-1 w-full lg:max-w-[620px] relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#2563EB]/[0.04] rounded-full blur-[120px] pointer-events-none" />
            <ShowcaseRotator />
          </div>
        </div>

        {/* ════════════════════════════════════════════
            RECENT PROJECTS CAROUSEL
            ════════════════════════════════════════════ */}
        <div className="mt-10 md:mt-14 pb-2">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="w-1 h-4 bg-[#2563EB] rounded-full" />
              <p
                className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#94A3B8]"
                style={{ fontFamily: "var(--font-jakarta), sans-serif" }}
              >
                Trusted by Businesses and Startups
              </p>
            </div>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById("hero-marquee");
                  if (el) el.style.animationDirection = "reverse";
                  setTimeout(() => {
                    if (el) el.style.animationDirection = "normal";
                  }, 1500);
                }}
                className="w-7 h-7 rounded-full border border-[#E2E8F0] dark:border-[#334155] flex items-center justify-center hover:border-[#2563EB] hover:text-[#2563EB] text-[#94A3B8] transition-all duration-[250ms]"
              >
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById("hero-marquee");
                  if (el) {
                    el.style.animationDuration = "5s";
                    setTimeout(() => {
                      if (el) el.style.animationDuration = "20s";
                    }, 1500);
                  }
                }}
                className="w-7 h-7 rounded-full border border-[#E2E8F0] dark:border-[#334155] flex items-center justify-center hover:border-[#2563EB] hover:text-[#2563EB] text-[#94A3B8] transition-all duration-[250ms]"
              >
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </button>
            </div>
          </div>

          {/* Carousel with fade edges */}
          <div className="relative overflow-hidden">
            <div className="absolute top-0 left-0 w-12 md:w-20 h-full bg-gradient-to-r from-white dark:from-navy to-transparent z-10 pointer-events-none" />
            <div className="absolute top-0 right-0 w-12 md:w-20 h-full bg-gradient-to-l from-white dark:from-navy to-transparent z-10 pointer-events-none" />

            <div
              id="hero-marquee"
              className="flex w-max animate-marquee hover:[animation-play-state:paused]"
              style={{ animationDuration: "20s" }}
            >
              {[...heroProjects, ...heroProjects].map((project, i) => (
                <div
                  key={`${project.title}-${i}`}
                  className="group relative shrink-0 w-[180px] md:w-[220px] h-[110px] md:h-[130px] rounded-xl overflow-hidden cursor-pointer mx-1.5 border border-[#E2E8F0]/50 dark:border-[#334155]/50 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-[250ms]"
                >
                  <Image
                    src={project.image}
                    alt={`${project.title} — ${project.tag} project by Waglogy`}
                    fill
                    loading={i === 0 ? "eager" : "lazy"}
                    priority={i === 0}
                    className="object-cover group-hover:scale-105 transition-transform duration-500 grayscale group-hover:grayscale-0"
                    sizes="220px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-2.5 md:p-3">
                    <p className="text-[8px] md:text-[9px] font-semibold text-white/60 uppercase tracking-wider mb-0.5">
                      {project.tag}
                    </p>
                    <p className="text-[11px] md:text-[12px] font-bold text-white leading-tight">
                      {project.title}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
