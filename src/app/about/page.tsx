"use client";

import Image from "next/image";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useEffect, useState, useRef, useCallback } from "react";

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

function Badge({ label, bg = "bg-white dark:bg-[#1E293B]" }: { label: string; bg?: string }) {
  return (
    <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#E2E8F0] dark:border-[#334155] ${bg} mb-6`}>
      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
      <span className="text-[11px] font-semibold tracking-[0.1em] uppercase text-muted dark:text-[#94A3B8]">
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
    <section
      className="relative w-full overflow-hidden"
      style={{ background: "linear-gradient(180deg, #FFFFFF 0%, #F8FBFF 50%, #EEF6FF 100%)" }}
    >
      <div className="absolute inset-0 bg-navy dark:block hidden" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#2563EB 1px, transparent 1px), linear-gradient(90deg, #2563EB 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Ambient glow */}
      <div className="absolute top-[-12%] left-1/2 -translate-x-1/2 w-[720px] h-[500px] bg-[#2563EB]/[0.05] dark:bg-[#2563EB]/[0.08] rounded-full blur-[130px] pointer-events-none" />

      {/* ── Floating decorative UI ── */}
      {/* Software UI card — top left */}
      <div className="hidden lg:block absolute top-[16%] left-[5%] animate-float-slow pointer-events-none">
        <div className="rounded-xl bg-white/80 dark:bg-[#0F172A]/80 backdrop-blur-md border border-[#E2E8F0] dark:border-[#334155] shadow-[0_12px_40px_-12px_rgba(0,0,0,0.12)] p-3.5 w-[200px]">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[9px] font-bold text-[#111827] dark:text-white">Deployments</span>
            <span className="text-[8px] font-bold text-emerald-500">+24%</span>
          </div>
          <div className="flex items-end gap-[3px] h-[38px]">
            {[30, 48, 40, 62, 55, 78, 70, 92].map((h, i) => (
              <div key={i} className="flex-1 rounded-t-[2px]" style={{ height: `${h}%`, background: i >= 6 ? "#2563EB" : "rgba(37,99,235,0.18)" }} />
            ))}
          </div>
        </div>
      </div>

      {/* AI node — top right */}
      <div className="hidden lg:block absolute top-[13%] right-[6%] animate-float pointer-events-none">
        <div className="flex items-center gap-2.5 rounded-full bg-white/80 dark:bg-[#0F172A]/80 backdrop-blur-md border border-[#E2E8F0] dark:border-[#334155] shadow-[0_12px_40px_-12px_rgba(0,0,0,0.12)] pl-3 pr-4 py-2.5">
          <span className="w-8 h-8 rounded-full bg-primary/10 dark:bg-primary/15 flex items-center justify-center">
            <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
            </svg>
          </span>
          <div>
            <p className="text-[10px] font-bold text-[#111827] dark:text-white leading-tight">AI Automation</p>
            <p className="text-[9px] text-[#94A3B8]">learning &amp; adapting</p>
          </div>
        </div>
      </div>

      {/* Code snippet — bottom right */}
      <div className="hidden lg:block absolute bottom-[18%] right-[9%] animate-float-delayed pointer-events-none">
        <div className="rounded-xl bg-white/80 dark:bg-[#0F172A]/80 backdrop-blur-md border border-[#E2E8F0] dark:border-[#334155] shadow-[0_12px_40px_-12px_rgba(0,0,0,0.12)] p-3.5 w-[180px] font-mono">
          <div className="flex gap-1.5 mb-2.5">
            <span className="text-[9px] text-violet-500 dark:text-violet-400">function</span>
            <span className="text-[9px] text-[#111827] dark:text-white">ship()</span>
          </div>
          <div className="space-y-1.5">
            <div className="w-full h-1.5 rounded-full bg-[#E2E8F0]/70 dark:bg-[#334155]/70" />
            <div className="w-2/3 h-1.5 rounded-full bg-primary/20 ml-3" />
            <div className="w-1/2 h-1.5 rounded-full bg-emerald-400/30 ml-3" />
          </div>
        </div>
      </div>

      {/* Node graph — bottom left */}
      <div className="hidden lg:block absolute bottom-[20%] left-[8%] animate-float pointer-events-none">
        <div className="relative w-[130px] h-[76px]">
          <span className="absolute top-0 left-2 w-2.5 h-2.5 rounded-full bg-primary/60" />
          <span className="absolute top-9 left-16 w-2 h-2 rounded-full bg-violet-400/60" />
          <span className="absolute bottom-0 right-3 w-2.5 h-2.5 rounded-full bg-emerald-400/60" />
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 130 76" fill="none">
            <path d="M8 5 L68 45 L118 68" stroke="#2563EB" strokeWidth="1" strokeDasharray="3 3" opacity="0.35" />
          </svg>
        </div>
      </div>

      {/* ── Content ── */}
      <div className="relative z-10 max-w-[920px] mx-auto px-5 md:px-8 pt-20 md:pt-28 pb-24 md:pb-32 text-center flex flex-col items-center">
        <div className="hero-fade-up">
          <Badge label="Who We Are" bg="bg-white/60 dark:bg-[#1E293B]/60 backdrop-blur-sm" />
        </div>

        <h1 className="hero-fade-up hero-delay-1 text-[38px] sm:text-[52px] md:text-[64px] lg:text-[70px] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#111827] dark:text-white mb-6">
          We&apos;re building software with{" "}
          <span className="text-primary">purpose, precision, and people.</span>
        </h1>

        <p className="hero-fade-up hero-delay-2 text-[15px] md:text-[17px] leading-[1.7] text-[#6B7280] dark:text-[#94A3B8] max-w-[620px] mb-9">
          Waglogy is a team of engineers, designers, and problem-solvers
          building digital products that help businesses work smarter, move
          faster, and grow.
        </p>

        <div className="hero-fade-up hero-delay-3 flex flex-col sm:flex-row gap-3.5 sm:gap-4">
          <a
            href="#story"
            className="group inline-flex items-center justify-center gap-2 h-[52px] px-8 text-[14px] font-semibold text-white bg-[#2563EB] rounded-full shadow-[0_8px_24px_rgba(37,99,235,0.18)] hover:bg-[#1D4ED8] hover:shadow-[0_8px_24px_rgba(37,99,235,0.28)] hover:-translate-y-[1px] active:translate-y-0 transition-all duration-[250ms] ease-in-out"
          >
            Our Story
            <Arrow className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </a>
          <a
            href="#team"
            className="inline-flex items-center justify-center h-[52px] px-8 text-[14px] font-semibold text-[#111827] dark:text-white border border-[#E2E8F0] dark:border-[#334155] rounded-full hover:border-[#2563EB] hover:text-[#2563EB] hover:-translate-y-[1px] active:translate-y-0 transition-all duration-[250ms] ease-in-out bg-white/50 dark:bg-[#1E293B]/50 backdrop-blur-sm"
          >
            Meet the Team
          </a>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   SECTION 2 — OUR STORY
   ═══════════════════════════════════════════ */
function OurStory() {
  const textReveal = useReveal();
  const imageReveal = useReveal();

  return (
    <section id="story" className="w-full bg-white dark:bg-navy py-24 md:py-36 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left — story */}
          <div
            ref={textReveal.ref}
            className={`transition-all duration-[800ms] ease-out ${textReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <Badge label="Our Story" bg="bg-[#F8FAFC] dark:bg-[#1E293B]" />
            <h2 className="text-[32px] sm:text-[42px] md:text-[50px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.08] mb-8">
              Started with curiosity.
              <br />
              <span className="text-primary">Growing with purpose.</span>
            </h2>

            <div className="space-y-5 text-[15px] md:text-[16px] leading-[1.8] text-body dark:text-[#94A3B8] max-w-lg">
              <p>
                Waglogy started from a simple belief — great software
                shouldn&apos;t only belong to large companies.
              </p>
              <p>
                We began as builders who loved solving problems, experimenting
                with technology, and creating digital products.
              </p>
              <p>
                Today, we work with businesses to transform ideas into reliable
                websites, applications, AI solutions, and scalable platforms.
              </p>
            </div>

            {/* Signature line */}
            <div className="mt-9 flex items-center gap-4">
              <div className="w-10 h-[2px] bg-primary rounded-full" />
              <p className="text-[13px] font-semibold text-muted dark:text-[#64748B] uppercase tracking-[0.14em]">
                Small team. Serious engineering.
              </p>
            </div>
          </div>

          {/* Right — image */}
          <div
            ref={imageReveal.ref}
            className={`relative transition-all duration-[1000ms] ease-out ${imageReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-14"}`}
          >
            <div className="absolute -inset-8 bg-primary/[0.04] dark:bg-primary/[0.06] rounded-full blur-[70px] pointer-events-none" />

            <div className="relative rounded-[28px] overflow-hidden border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#1E293B]">
              <Image
                src="/images/team.jpeg"
                alt="The Waglogy team"
                width={720}
                height={560}
                className="w-full h-full object-cover"
                sizes="(max-width: 1024px) 100vw, 600px"
              />
              <div className="absolute bottom-0 left-0 right-0 px-6 py-5 bg-gradient-to-t from-black/60 via-black/20 to-transparent">
                <p className="text-[14px] font-black text-white mb-0.5">Team Waglogy</p>
                <p className="text-[11px] text-white/60 font-medium">Engineers · Designers · AI Builders</p>
              </div>
            </div>

            {/* Floating stat chip */}
            <div className="absolute -bottom-5 -left-3 sm:-left-5 hidden sm:block">
              <div className="rounded-2xl bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#1E293B] shadow-[0_16px_50px_-12px_rgba(0,0,0,0.15)] px-5 py-4">
                <p className="text-[26px] font-black text-[#111827] dark:text-white leading-none tracking-tight">100%</p>
                <p className="text-[11px] font-semibold text-muted dark:text-[#64748B] mt-1">In-House Team</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   SECTION 3 — OUR MISSION
   ═══════════════════════════════════════════ */
const pillars = [
  {
    label: "Mission",
    text: "To make powerful technology accessible to businesses of every size.",
    iconPath: "M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z",
    tone: "blue" as const,
  },
  {
    label: "Vision",
    text: "To become a trusted technology partner known for quality, transparency, and innovation.",
    iconPath: "M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178zM15 12a3 3 0 11-6 0 3 3 0 016 0z",
    tone: "violet" as const,
  },
  {
    label: "Belief",
    text: "Technology works best when it solves real human problems.",
    iconPath: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z",
    tone: "emerald" as const,
  },
];

const PILLAR_TONE = {
  blue: { icon: "text-blue-600 dark:text-blue-400", iconBg: "bg-blue-50 dark:bg-blue-500/10" },
  violet: { icon: "text-violet-600 dark:text-violet-400", iconBg: "bg-violet-50 dark:bg-violet-500/10" },
  emerald: { icon: "text-emerald-600 dark:text-emerald-400", iconBg: "bg-emerald-50 dark:bg-emerald-500/10" },
};

function PillarCard({ item, index }: { item: typeof pillars[0]; index: number }) {
  const { ref, visible } = useReveal();
  const t = PILLAR_TONE[item.tone];
  return (
    <div
      ref={ref}
      className={`transition-all duration-[800ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      <div className="group relative h-full rounded-[24px] p-8 sm:p-10 bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#1E293B] hover:border-primary/20 dark:hover:border-primary/20 hover:-translate-y-[6px] hover:shadow-[0_28px_80px_-20px_rgba(37,99,235,0.12)] dark:hover:shadow-[0_28px_80px_-20px_rgba(37,99,235,0.2)] transition-all duration-500 overflow-hidden">
        {/* Corner glow */}
        <div className="absolute -top-16 -right-16 w-40 h-40 bg-primary/[0.04] rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <div className="relative z-10">
          <div className={`w-16 h-16 rounded-2xl ${t.iconBg} flex items-center justify-center mb-7 group-hover:scale-110 group-hover:rotate-[-4deg] transition-all duration-500`}>
            <svg className={`w-8 h-8 ${t.icon}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d={item.iconPath} />
            </svg>
          </div>

          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary mb-4">
            {item.label}
          </p>

          <p className="text-[19px] sm:text-[21px] font-bold text-[#111827] dark:text-white leading-[1.45] tracking-tight">
            {item.text}
          </p>
        </div>
      </div>
    </div>
  );
}

function OurMission() {
  const headerReveal = useReveal();
  return (
    <section className="w-full bg-[#F8FAFC] dark:bg-[#0B1120] py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div
          ref={headerReveal.ref}
          className={`text-center mb-16 md:mb-20 transition-all duration-[800ms] ease-out ${headerReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <Badge label="What Drives Us" />
          <h2 className="text-[34px] sm:text-[46px] md:text-[56px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.06]">
            Why we do
            <span className="text-primary"> what we do.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-7">
          {pillars.map((item, i) => (
            <PillarCard key={item.label} item={item} index={i} />
          ))}
        </div>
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
      <div className="group relative h-full rounded-[20px] p-7 sm:p-8 bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#1E293B] hover:border-primary/20 dark:hover:border-primary/20 hover:-translate-y-[5px] hover:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.08)] dark:hover:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.15)] transition-all duration-500 overflow-hidden">
        <span className="absolute -top-5 -right-3 text-[8rem] font-black leading-none text-[#F5F7FA] dark:text-[#151e30] select-none pointer-events-none transition-all duration-500 group-hover:text-[#E4E9F0] dark:group-hover:text-[#1e2d48]">
          {item.num}
        </span>
        <div className="relative z-10">
          <div className="w-12 h-12 rounded-xl bg-primary/5 dark:bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-[8deg] transition-all duration-500">
            <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d={item.iconPath} />
            </svg>
          </div>
          <h3 className="text-[16px] font-black text-[#111827] dark:text-white tracking-tight mb-2.5 group-hover:text-primary transition-colors duration-300">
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
  const headerReveal = useReveal();
  return (
    <section className="w-full bg-white dark:bg-navy py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div
          ref={headerReveal.ref}
          className={`text-center mb-16 md:mb-20 transition-all duration-[800ms] ease-out ${headerReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <Badge label="What Makes Us Different" bg="bg-[#F8FAFC] dark:bg-[#1E293B]" />
          <h2 className="text-[34px] sm:text-[46px] md:text-[56px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.06] mb-5">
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
   SECTION 5 — COMPANY NUMBERS
   ═══════════════════════════════════════════ */
const stats = [
  { value: 25, suffix: "+", label: "Projects Delivered" },
  { value: 5, suffix: "+", label: "Industries Served" },
  { value: 100, suffix: "%", label: "In-House" },
  { display: "Multiple", label: "Technologies Mastered" },
];

function useCountUp(target: number, visible: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!visible) return;
    const duration = 1800;
    const startTime = performance.now();
    function tick(now: number) {
      const p = Math.min(1, (now - startTime) / duration);
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }, [visible, target]);
  return count;
}

function StatItem({ stat, index, visible }: { stat: typeof stats[0]; index: number; visible: boolean }) {
  const count = useCountUp(stat.value ?? 0, visible);
  return (
    <div
      className={`text-center transition-all duration-[800ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      <p className="text-[40px] sm:text-[48px] md:text-[58px] font-black text-[#111827] dark:text-white tracking-tighter leading-none mb-3">
        {stat.display ?? `${count}${stat.suffix ?? ""}`}
      </p>
      <p className="text-[12px] font-semibold text-muted dark:text-[#64748B] uppercase tracking-wider">
        {stat.label}
      </p>
    </div>
  );
}

function CompanyNumbers() {
  const statsReveal = useReveal();
  return (
    <section className="w-full bg-[#FAFBFD] dark:bg-[#080E1A] py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1100px] mx-auto px-5 md:px-8">
        <div ref={statsReveal.ref}>
          <div
            className="relative rounded-[28px] border border-blue-100/80 dark:border-[#1E293B] py-14 md:py-20 px-6 overflow-hidden"
            style={{ background: "linear-gradient(145deg, #F8FBFF 0%, #EDF3FF 45%, #F8FBFF 100%)" }}
          >
            <div className="absolute inset-0 bg-[#0F172A] dark:block hidden" />
            <div
              className="absolute inset-0 opacity-[0.04] pointer-events-none"
              style={{
                backgroundImage:
                  "linear-gradient(#2563EB 1px, transparent 1px), linear-gradient(90deg, #2563EB 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            />
            <div className="relative z-10">
              <div className="text-center mb-12 md:mb-14">
                <Badge label="Company Numbers" bg="bg-white/70 dark:bg-[#1E293B]/70 backdrop-blur-sm" />
                <h2 className="text-[26px] sm:text-[34px] md:text-[40px] font-black text-[#111827] dark:text-white tracking-tight">
                  Proof, not promises.
                </h2>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
                {stats.map((stat, i) => (
                  <StatItem key={stat.label} stat={stat} index={i} visible={statsReveal.visible} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   SECTION 6 — OUR VALUES
   ═══════════════════════════════════════════ */
const coreValues = [
  {
    title: "Ownership",
    description: "We take responsibility like every product is our own.",
    iconPath: "M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.562.562 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.562.562 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z",
  },
  {
    title: "Curiosity",
    description: "We keep learning because technology never stops changing.",
    iconPath: "M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z",
  },
  {
    title: "Transparency",
    description: "Clear communication. Honest decisions.",
    iconPath: "M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178zM15 12a3 3 0 11-6 0 3 3 0 016 0z",
  },
  {
    title: "Quality",
    description: "Small details create great experiences.",
    iconPath: "M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  },
];

function ValueCard({ item, index }: { item: typeof coreValues[0]; index: number }) {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      className={`transition-all duration-[800ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="group h-full rounded-[20px] p-7 sm:p-8 bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#1E293B] hover:border-primary/20 dark:hover:border-primary/20 hover:-translate-y-[5px] hover:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.08)] dark:hover:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.15)] transition-all duration-500 flex items-start gap-5">
        <div className="shrink-0 w-12 h-12 rounded-xl bg-primary/5 dark:bg-primary/10 flex items-center justify-center group-hover:scale-110 group-hover:rotate-[8deg] transition-all duration-500">
          <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d={item.iconPath} />
          </svg>
        </div>
        <div>
          <h3 className="text-[17px] font-black text-[#111827] dark:text-white tracking-tight mb-2 group-hover:text-primary transition-colors duration-300">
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

function OurValues() {
  const headerReveal = useReveal();
  return (
    <section className="w-full bg-white dark:bg-navy py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1100px] mx-auto px-5 md:px-8">
        <div
          ref={headerReveal.ref}
          className={`text-center mb-16 md:mb-20 transition-all duration-[800ms] ease-out ${headerReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <Badge label="Our Values" bg="bg-[#F8FAFC] dark:bg-[#1E293B]" />
          <h2 className="text-[34px] sm:text-[46px] md:text-[54px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.06]">
            The principles behind
            <br />
            <span className="text-primary">every project.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {coreValues.map((item, i) => (
            <ValueCard key={item.title} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   SECTION 7 — TEAM
   ═══════════════════════════════════════════ */
const team = [
  {
    name: "Bhupesh Sharma",
    role: "Founder / Software Engineer",
    philosophy: "Building simple solutions for complex problems.",
    image: "/images/carosel.png",
    skills: ["Architecture", "Backend", "AI", "Cloud"],
  },
  {
    name: "Avishek Adhikari",
    role: "Co-Founder / Cloud Infrastructure",
    philosophy: "Reliable systems are invisible — they just work.",
    image: "/images/avishek.png",
    skills: ["AWS", "DevOps", "Security", "Scaling"],
  },
  {
    name: "Roshan Chhetri",
    role: "Co-Founder / AI Engineer",
    philosophy: "Automation should make people better, not replace them.",
    image: "/images/roshan.png",
    skills: ["LLMs", "AI Agents", "Automation", "Python"],
  },
  {
    name: "Rahul Sharma",
    role: "Business Development",
    philosophy: "Great software has to solve a real business problem.",
    image: null,
    skills: ["Strategy", "Growth", "Partnerships", "Clients"],
  },
];

function TeamCard({ member, index }: { member: typeof team[0]; index: number }) {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      className={`transition-all duration-[800ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      style={{ transitionDelay: `${index * 130}ms` }}
    >
      <div className="group h-full rounded-[24px] overflow-hidden bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#1E293B] hover:border-primary/20 dark:hover:border-primary/20 hover:-translate-y-[5px] hover:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.08)] dark:hover:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.15)] transition-all duration-500">
        {/* Portrait */}
        <div className="relative h-[240px] sm:h-[260px] md:h-[280px] bg-[#F1F5F9] dark:bg-[#1E293B] overflow-hidden">
          {member.image ? (
            <Image
              src={member.image}
              alt={member.name}
              fill
              className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-700"
              sizes="(max-width: 640px) 100vw, 25vw"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-[#E2E8F0] dark:bg-[#334155] flex items-center justify-center">
                <svg className="w-10 h-10 text-[#94A3B8] dark:text-[#64748B]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                </svg>
              </div>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6 sm:p-7">
          <h3 className="text-[17px] font-black text-[#111827] dark:text-white tracking-tight mb-1">
            {member.name}
          </h3>
          <p className="text-[12px] font-semibold text-primary mb-4">
            {member.role}
          </p>
          <p className="text-[13px] leading-relaxed text-body dark:text-[#94A3B8] italic mb-5">
            &ldquo;{member.philosophy}&rdquo;
          </p>
          <div className="flex flex-wrap gap-1.5">
            {member.skills.map((skill) => (
              <span
                key={skill}
                className="px-2.5 py-0.5 text-[10px] font-semibold text-[#475569] dark:text-[#94A3B8] bg-[#F1F5F9] dark:bg-[#1E293B] rounded-full border border-[#E2E8F0] dark:border-[#334155]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function TeamSection() {
  const headerReveal = useReveal();
  return (
    <section id="team" className="w-full bg-[#F8FAFC] dark:bg-[#0B1120] py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div
          ref={headerReveal.ref}
          className={`text-center mb-16 md:mb-20 transition-all duration-[800ms] ease-out ${headerReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <Badge label="The Team" />
          <h2 className="text-[34px] sm:text-[46px] md:text-[56px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.06] mb-5">
            The builders behind
            <br />
            <span className="text-primary">Waglogy.</span>
          </h2>
          <p className="text-[14px] text-muted dark:text-[#64748B] max-w-lg mx-auto leading-relaxed">
            Real people who design, build, and ship every product — no outsourcing, no middle layers.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-7">
          {team.map((member, i) => (
            <TeamCard key={member.name} member={member} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   SECTION 8 — JOURNEY TIMELINE
   ═══════════════════════════════════════════ */
const journey = [
  {
    year: "2024",
    title: "The Beginning",
    description: "Waglogy started with a vision to help businesses grow through technology.",
    iconPath: "M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.5c-2.291 0-4.545.16-6.75.47V21M3 21h18M12 6.75h.008v.008H12V6.75z",
    color: "blue" as const,
  },
  {
    year: "2025",
    title: "Building Real Solutions",
    description: "Expanded into websites, applications, AI solutions, and enterprise software.",
    iconPath: "M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5",
    color: "violet" as const,
  },
  {
    year: "Future",
    title: "Growing With Innovation",
    description: "Continuing to explore AI, automation, and next-generation software.",
    iconPath: "M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z",
    color: "emerald" as const,
  },
];

type JColor = typeof journey[number]["color"];
const J_COLORS: Record<JColor, { iconBg: string; icon: string; dot: string }> = {
  blue: { iconBg: "bg-blue-50 dark:bg-blue-500/10", icon: "text-blue-600 dark:text-blue-400", dot: "bg-blue-500" },
  violet: { iconBg: "bg-violet-50 dark:bg-violet-500/10", icon: "text-violet-600 dark:text-violet-400", dot: "bg-violet-500" },
  emerald: { iconBg: "bg-emerald-50 dark:bg-emerald-500/10", icon: "text-emerald-600 dark:text-emerald-400", dot: "bg-emerald-500" },
};

function useScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  const handleScroll = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const start = rect.top - vh * 0.7;
    const end = rect.bottom - vh * 0.4;
    const total = end - start;
    if (total <= 0) return;
    setProgress(Math.min(1, Math.max(0, -start / total)));
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return { ref, progress };
}

function JourneyCard({ item, index, active }: { item: typeof journey[0]; index: number; active: boolean }) {
  const { ref, visible } = useReveal(0.1);
  const c = J_COLORS[item.color];
  return (
    <div
      ref={ref}
      className={`transition-all duration-[800ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      <div className="group relative flex items-start gap-8 md:gap-14">
        {/* Node */}
        <div className="shrink-0 w-[52px] flex flex-col items-center relative z-10">
          <div className={`w-[52px] h-[52px] rounded-xl ${c.iconBg} backdrop-blur-sm border border-white/60 dark:border-white/5 flex items-center justify-center transition-all duration-500 ${active ? "shadow-[0_6px_20px_-4px_rgba(37,99,235,0.15)] scale-105" : "shadow-[0_4px_16px_-4px_rgba(0,0,0,0.05)]"} group-hover:scale-110 group-hover:rotate-[8deg]`}>
            <svg className={`w-6 h-6 ${c.icon}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d={item.iconPath} />
            </svg>
          </div>
        </div>

        {/* Card */}
        <div className="flex-1 relative pt-4">
          <div className="absolute inset-x-4 bottom-1 top-0 rounded-[20px] bg-white/50 dark:bg-[#0F172A]/40 border border-[#E2E8F0]/40 dark:border-[#334155]/25 -translate-y-3 rotate-[1deg] origin-bottom" />
          <div className="absolute inset-x-2 bottom-0.5 top-0 rounded-[20px] bg-white/70 dark:bg-[#0F172A]/60 border border-[#E2E8F0]/60 dark:border-[#334155]/40 -translate-y-1.5 rotate-[0.4deg] origin-bottom" />

          <div className={`relative z-10 rounded-[20px] p-7 sm:p-8 md:p-9 transition-all duration-500 overflow-hidden border ${active ? "bg-[#FBFCFF] dark:bg-[#111b2e] border-primary/15 dark:border-primary/15 shadow-[0_20px_60px_-15px_rgba(37,99,235,0.08)] dark:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.12)] -translate-y-0.5" : "bg-white dark:bg-[#0F172A] border-[#E2E8F0] dark:border-[#1E293B]"} group-hover:border-primary/20 dark:group-hover:border-primary/20 group-hover:-translate-y-[5px] group-hover:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.1)] dark:group-hover:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.18)]`}>
            <span className="absolute -top-8 -right-4 text-[110px] md:text-[130px] font-black leading-none select-none pointer-events-none text-[#F3F5F8] dark:text-[#151e30] transition-all duration-500 group-hover:text-[#E4E9F0] dark:group-hover:text-[#1e2d48]">
              {item.year === "Future" ? "∞" : item.year.slice(-2)}
            </span>

            <div className="relative z-10">
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-primary mb-3">
                {item.year}
              </span>
              <h3 className="text-[20px] sm:text-[24px] font-black text-[#111827] dark:text-white tracking-tight mb-2.5 group-hover:text-primary transition-colors duration-300">
                {item.title}
              </h3>
              <p className="text-[13px] leading-[1.7] text-body dark:text-[#94A3B8] max-w-lg">
                {item.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function JourneyTimeline() {
  const headerReveal = useReveal();
  const { ref: timelineRef, progress } = useScrollProgress();
  const activeIndex = Math.min(journey.length - 1, Math.floor(progress * journey.length));

  return (
    <section className="w-full bg-[#FAFBFD] dark:bg-[#080E1A] py-24 md:py-36 overflow-hidden">
      <div className="max-w-[1000px] mx-auto px-5 md:px-8">
        <div
          ref={headerReveal.ref}
          className={`text-center mb-20 md:mb-28 transition-all duration-[800ms] ease-out ${headerReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <Badge label="Our Journey" />
          <h2 className="text-[34px] sm:text-[46px] md:text-[56px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.06] mb-5">
            From a small idea to
            <br />
            <span className="text-primary">something lasting.</span>
          </h2>
          <p className="text-[14px] text-muted dark:text-[#64748B] max-w-lg mx-auto leading-relaxed">
            The road so far — and where we&apos;re headed next.
          </p>
        </div>

        <div ref={timelineRef} className="relative">
          {/* Animated line */}
          <div className="hidden md:block absolute left-[25px] top-[26px] bottom-[26px] w-[2px] z-0">
            <div className="absolute inset-0 bg-[#E5E7EB] dark:bg-[#1E293B] rounded-full" />
            <div className="absolute top-0 left-0 w-full bg-primary rounded-full" style={{ height: `${progress * 100}%`, transition: "height 80ms linear" }} />
            <div className="absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_2px_rgba(37,99,235,0.4)] transition-[top] duration-100 ease-out" style={{ top: `calc(${progress * 100}% - 4px)` }} />
          </div>

          {/* Dots */}
          {journey.map((item, i) => {
            const stepPosition = i / (journey.length - 1);
            const isPast = progress >= stepPosition;
            const c = J_COLORS[item.color];
            return (
              <div
                key={`dot-${item.year}`}
                className="hidden md:block absolute left-[19px] w-[14px] h-[14px] z-20"
                style={{ top: `calc(${stepPosition * 100}% * ((100% - 52px) / 100%) + 26px - 7px)` }}
              >
                <div className={`w-full h-full rounded-full border-[2.5px] transition-all duration-500 ${isPast ? `${c.dot} border-white dark:border-[#080E1A] shadow-[0_0_0_3px] shadow-primary/20` : "bg-white dark:bg-[#0F172A] border-[#E5E7EB] dark:border-[#334155]"}`} />
              </div>
            );
          })}

          <div className="space-y-14 md:space-y-16">
            {journey.map((item, i) => (
              <JourneyCard key={item.year} item={item} index={i} active={i === activeIndex} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   SECTION 9 — FINAL CTA
   ═══════════════════════════════════════════ */
function FinalCTA() {
  const reveal = useReveal();
  return (
    <section className="w-full bg-white dark:bg-navy py-24 md:py-36 overflow-hidden">
      <div className="max-w-[1100px] mx-auto px-5 md:px-8">
        <div
          ref={reveal.ref}
          className={`transition-all duration-[800ms] ease-out ${reveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div
            className="relative text-center rounded-[28px] px-8 py-16 sm:px-14 sm:py-24 border border-blue-100/80 dark:border-[#334155] overflow-hidden w-full"
            style={{ background: "linear-gradient(145deg, #F8FBFF 0%, #EDF3FF 40%, #F0F4FF 70%, #F8FBFF 100%)" }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#111827] to-[#1E293B] dark:block hidden" />
            <div
              className="absolute inset-0 opacity-[0.04] pointer-events-none"
              style={{
                backgroundImage:
                  "linear-gradient(#2563EB 1px, transparent 1px), linear-gradient(90deg, #2563EB 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            />
            <div className="absolute left-1/2 bottom-[25%] -translate-x-1/2 w-[420px] h-[220px] bg-primary/[0.07] dark:bg-primary/[0.1] rounded-full blur-[90px] pointer-events-none" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#E2E8F0] dark:border-[#334155] bg-white/70 dark:bg-[#1E293B]/70 backdrop-blur-sm mb-7">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                <span className="text-[11px] font-semibold tracking-[0.1em] uppercase text-muted dark:text-[#94A3B8]">
                  Let&apos;s Build Together
                </span>
              </div>

              <h2 className="text-[32px] sm:text-[44px] md:text-[54px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.08] mb-5">
                Have an idea
                <br />
                <span className="text-primary">worth building?</span>
              </h2>

              <p className="text-[15px] md:text-[16px] text-muted dark:text-[#94A3B8] max-w-lg mx-auto leading-relaxed mb-10">
                Let&apos;s turn your vision into reliable technology.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/start-project"
                  className="group inline-flex items-center justify-center gap-2.5 h-[52px] px-8 text-[14px] font-bold text-white bg-primary rounded-full hover:bg-primary-dark transition-all duration-300 shadow-[0_8px_28px_-6px_rgba(37,99,235,0.45)] hover:shadow-[0_12px_36px_-6px_rgba(37,99,235,0.5)]"
                >
                  Start Your Project
                  <Arrow className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                </Link>
                <a
                  href="#team"
                  className="group inline-flex items-center justify-center gap-2 h-[52px] px-8 text-[14px] font-bold text-[#111827] dark:text-white border border-[#E2E8F0] dark:border-[#334155] rounded-full bg-white/60 dark:bg-[#1E293B]/60 backdrop-blur-sm hover:border-primary hover:text-primary transition-all duration-300"
                >
                  Meet Our Team
                  <Arrow className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                </a>
              </div>
            </div>
          </div>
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
        <OurMission />
        <WhatMakesUsDifferent />
        <CompanyNumbers />
        <OurValues />
        <TeamSection />
        <JourneyTimeline />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
