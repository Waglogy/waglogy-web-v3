"use client";

import Image from "next/image";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useEffect, useState, useRef, useCallback } from "react";

/* ═══════════════════════════════════════════
   Shared scroll-reveal hook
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

/* Small arrow used across CTAs */
function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2.5}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  );
}

/* Reusable section badge pill */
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
   SECTION 1 — CAREERS HERO
   ═══════════════════════════════════════════ */
function CareersHero() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #FFFFFF 0%, #F8FBFF 50%, #EEF6FF 100%)",
      }}
    >
      {/* Dark mode base */}
      <div className="absolute inset-0 bg-navy dark:block hidden" />

      {/* Grid pattern — same as homepage hero */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#2563EB 1px, transparent 1px), linear-gradient(90deg, #2563EB 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Ambient blue glow */}
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-[#2563EB]/[0.05] dark:bg-[#2563EB]/[0.08] rounded-full blur-[130px] pointer-events-none" />

      {/* ── Floating decorative elements ── */}
      {/* Code snippet — top left */}
      <div className="hidden lg:block absolute top-[18%] left-[5%] animate-float-slow pointer-events-none">
        <div className="rounded-xl bg-white/80 dark:bg-[#0F172A]/80 backdrop-blur-md border border-[#E2E8F0] dark:border-[#334155] shadow-[0_12px_40px_-12px_rgba(0,0,0,0.12)] p-3.5 w-[190px]">
          <div className="flex gap-1.5 mb-2.5">
            <span className="w-2 h-2 rounded-full bg-[#FF5F57]" />
            <span className="w-2 h-2 rounded-full bg-[#FEBC2E]" />
            <span className="w-2 h-2 rounded-full bg-[#28C840]" />
          </div>
          <div className="space-y-1.5 font-mono">
            <div className="flex gap-1.5">
              <span className="text-[9px] text-violet-500 dark:text-violet-400">const</span>
              <span className="text-[9px] text-[#111827] dark:text-white">team</span>
              <span className="text-[9px] text-[#94A3B8]">=</span>
              <span className="text-[9px] text-emerald-500">&#123;...&#125;</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-[#E2E8F0]/70 dark:bg-[#334155]/70" />
            <div className="w-3/4 h-1.5 rounded-full bg-primary/20" />
          </div>
        </div>
      </div>

      {/* AI node — top right */}
      <div className="hidden lg:block absolute top-[14%] right-[7%] animate-float pointer-events-none">
        <div className="flex items-center gap-2.5 rounded-full bg-white/80 dark:bg-[#0F172A]/80 backdrop-blur-md border border-[#E2E8F0] dark:border-[#334155] shadow-[0_12px_40px_-12px_rgba(0,0,0,0.12)] pl-3 pr-4 py-2.5">
          <span className="w-8 h-8 rounded-full bg-primary/10 dark:bg-primary/15 flex items-center justify-center">
            <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
            </svg>
          </span>
          <div>
            <p className="text-[10px] font-bold text-[#111827] dark:text-white leading-tight">AI Workflows</p>
            <p className="text-[9px] text-[#94A3B8]">automating tasks</p>
          </div>
        </div>
      </div>

      {/* Cloud element — bottom right */}
      <div className="hidden lg:block absolute bottom-[16%] right-[10%] animate-float-delayed pointer-events-none">
        <div className="flex items-center gap-2 rounded-xl bg-white/80 dark:bg-[#0F172A]/80 backdrop-blur-md border border-[#E2E8F0] dark:border-[#334155] shadow-[0_12px_40px_-12px_rgba(0,0,0,0.12)] px-3.5 py-2.5">
          <svg className="w-5 h-5 text-sky-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z" />
          </svg>
          <span className="text-[10px] font-bold text-[#111827] dark:text-white">Cloud · 99.9% uptime</span>
        </div>
      </div>

      {/* Node dots — bottom left */}
      <div className="hidden lg:block absolute bottom-[22%] left-[8%] animate-float pointer-events-none">
        <div className="relative w-[120px] h-[70px]">
          <span className="absolute top-0 left-0 w-2.5 h-2.5 rounded-full bg-primary/60" />
          <span className="absolute top-8 left-14 w-2 h-2 rounded-full bg-violet-400/60" />
          <span className="absolute bottom-0 right-2 w-2.5 h-2.5 rounded-full bg-emerald-400/60" />
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 120 70" fill="none">
            <path d="M5 5 L62 40 L110 62" stroke="#2563EB" strokeWidth="1" strokeDasharray="3 3" opacity="0.35" />
          </svg>
        </div>
      </div>

      {/* ── Main content ── */}
      <div className="relative z-10 max-w-[900px] mx-auto px-5 md:px-8 pt-20 md:pt-28 pb-24 md:pb-32 text-center flex flex-col items-center">
        <div className="hero-fade-up">
          <Badge label="Join the Builders" bg="bg-white/60 dark:bg-[#1E293B]/60 backdrop-blur-sm" />
        </div>

        <h1 className="hero-fade-up hero-delay-1 text-[38px] sm:text-[52px] md:text-[64px] lg:text-[72px] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#111827] dark:text-white mb-6">
          Build software that
          <br />
          <span className="text-primary">moves businesses forward.</span>
        </h1>

        <p className="hero-fade-up hero-delay-2 text-[15px] md:text-[17px] leading-[1.7] text-[#6B7280] dark:text-[#94A3B8] max-w-[600px] mb-9">
          At Waglogy, we are a small team of engineers, designers, and
          problem-solvers creating software used by real businesses. We care
          about ownership, curiosity, and building things that last.
        </p>

        <div className="hero-fade-up hero-delay-3 flex flex-col sm:flex-row gap-3.5 sm:gap-4">
          <a
            href="#open-roles"
            className="group inline-flex items-center justify-center gap-2 h-[52px] px-8 text-[14px] font-semibold text-white bg-[#2563EB] rounded-full shadow-[0_8px_24px_rgba(37,99,235,0.18)] hover:bg-[#1D4ED8] hover:shadow-[0_8px_24px_rgba(37,99,235,0.28)] hover:-translate-y-[1px] active:translate-y-0 transition-all duration-[250ms] ease-in-out"
          >
            View Open Roles
            <Arrow className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </a>
          <a
            href="#culture"
            className="inline-flex items-center justify-center h-[52px] px-8 text-[14px] font-semibold text-[#111827] dark:text-white border border-[#E2E8F0] dark:border-[#334155] rounded-full hover:border-[#2563EB] hover:text-[#2563EB] hover:-translate-y-[1px] active:translate-y-0 transition-all duration-[250ms] ease-in-out bg-white/50 dark:bg-[#1E293B]/50 backdrop-blur-sm"
          >
            Our Culture
          </a>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   SECTION 2 — WHY JOIN WAGLOGY
   ═══════════════════════════════════════════ */
const reasons = [
  {
    num: "01",
    title: "Think Like Owners",
    description:
      "We don't just complete tasks. Every team member understands problems, suggests ideas, and helps shape solutions.",
    iconPath:
      "M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18",
  },
  {
    num: "02",
    title: "Learn By Building",
    description:
      "Work on real products, real clients, and real engineering challenges from day one.",
    iconPath: "M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5",
  },
  {
    num: "03",
    title: "Small Team. Big Impact.",
    description:
      "No unnecessary layers. Your decisions directly influence what we create.",
    iconPath:
      "M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z",
  },
  {
    num: "04",
    title: "Future Focused",
    description:
      "We experiment with AI, automation, and modern technologies to stay ahead.",
    iconPath:
      "M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z",
  },
];

function ReasonCard({ item, index }: { item: typeof reasons[0]; index: number }) {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      className={`transition-all duration-[800ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="group relative h-full rounded-[20px] p-7 sm:p-8 bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#1E293B] hover:border-primary/20 dark:hover:border-primary/20 hover:-translate-y-[5px] hover:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.08)] dark:hover:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.15)] transition-all duration-500 overflow-hidden">
        {/* Watermark */}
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

function WhyJoin() {
  const headerReveal = useReveal();
  return (
    <section id="culture" className="w-full bg-[#F8FAFC] dark:bg-[#0B1120] py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div
          ref={headerReveal.ref}
          className={`text-center mb-16 md:mb-20 transition-all duration-[800ms] ease-out ${headerReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <Badge label="Why Join Waglogy" />
          <h2 className="text-[34px] sm:text-[46px] md:text-[56px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.06] mb-5">
            Not just another workplace.
            <br />
            <span className="text-primary">A place to build.</span>
          </h2>
          <p className="text-[14px] text-muted dark:text-[#64748B] max-w-lg mx-auto leading-relaxed">
            We keep the team small on purpose — so everyone owns their work and sees the impact of what they build.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {reasons.map((item, i) => (
            <ReasonCard key={item.num} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   SECTION 3 — LIFE AT WAGLOGY
   ═══════════════════════════════════════════ */
const values = [
  "Build with purpose",
  "Stay curious",
  "Share knowledge",
  "Move fast",
  "Keep learning",
];

function LifeAtWaglogy() {
  const headerReveal = useReveal();
  const imageReveal = useReveal();

  return (
    <section className="w-full bg-white dark:bg-navy py-24 md:py-36 overflow-hidden">
      <div className="max-w-[1100px] mx-auto px-5 md:px-8">
        <div
          ref={headerReveal.ref}
          className={`text-center mb-14 md:mb-20 max-w-2xl mx-auto transition-all duration-[800ms] ease-out ${headerReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <Badge label="Life at Waglogy" bg="bg-[#F8FAFC] dark:bg-[#1E293B]" />
          <h2 className="text-[34px] sm:text-[46px] md:text-[56px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.06] mb-5">
            The people behind
            <br />
            <span className="text-primary">the code.</span>
          </h2>
          <p className="text-[15px] text-muted dark:text-[#64748B] max-w-lg mx-auto leading-relaxed">
            We believe great software comes from curious people working together
            with trust, ownership, and creativity.
          </p>
        </div>

        {/* Team image + floating values */}
        <div
          ref={imageReveal.ref}
          className={`relative transition-all duration-[1000ms] ease-out ${imageReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-14"}`}
        >
          <div className="absolute -inset-10 bg-primary/[0.03] dark:bg-primary/[0.05] rounded-full blur-[80px] pointer-events-none" />

          <div className="relative rounded-[28px] overflow-hidden border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#1E293B]">
            <Image
              src="/images/team.jpeg"
              alt="The Waglogy team at work"
              width={1100}
              height={620}
              className="w-full h-auto object-cover"
              sizes="(max-width: 1024px) 100vw, 1100px"
            />
            {/* Bottom overlay */}
            <div className="absolute bottom-0 left-0 right-0 px-6 py-5 sm:px-8 sm:py-6 bg-gradient-to-t from-black/60 via-black/25 to-transparent">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[14px] sm:text-[16px] font-black text-white mb-0.5">Team Waglogy</p>
                  <p className="text-[11px] sm:text-[12px] text-white/60 font-medium">Curious people, building together</p>
                </div>
                <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/10">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[11px] font-semibold text-white/80">We&apos;re hiring</span>
                </div>
              </div>
            </div>
          </div>

          {/* Floating value pills */}
          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 mt-10 md:mt-12">
            {values.map((value, i) => (
              <span
                key={value}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#1E293B] shadow-[0_4px_16px_-6px_rgba(0,0,0,0.08)] text-[13px] font-semibold text-[#111827] dark:text-white hover:border-primary/30 hover:-translate-y-[3px] hover:text-primary transition-all duration-300 ${imageReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
                style={{ transitionDelay: `${300 + i * 90}ms` }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                {value}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   SECTION 4 — HOW WE WORK (animated timeline)
   ═══════════════════════════════════════════ */
const workSteps = [
  {
    num: "01",
    title: "Understand",
    description: "We understand the problem before writing code.",
    iconPath: "M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z",
    color: "blue" as const,
  },
  {
    num: "02",
    title: "Design",
    description: "We plan user experiences and technical solutions.",
    iconPath:
      "M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42",
    color: "violet" as const,
  },
  {
    num: "03",
    title: "Build",
    description: "We create scalable products using modern technology.",
    iconPath: "M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5",
    color: "emerald" as const,
  },
  {
    num: "04",
    title: "Improve",
    description: "We keep learning, improving, and growing together.",
    iconPath:
      "M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941",
    color: "sky" as const,
  },
];

type WorkColor = typeof workSteps[number]["color"];
const WORK_COLORS: Record<WorkColor, { iconBg: string; icon: string; dot: string }> = {
  blue: { iconBg: "bg-blue-50 dark:bg-blue-500/10", icon: "text-blue-600 dark:text-blue-400", dot: "bg-blue-500" },
  violet: { iconBg: "bg-violet-50 dark:bg-violet-500/10", icon: "text-violet-600 dark:text-violet-400", dot: "bg-violet-500" },
  emerald: { iconBg: "bg-emerald-50 dark:bg-emerald-500/10", icon: "text-emerald-600 dark:text-emerald-400", dot: "bg-emerald-500" },
  sky: { iconBg: "bg-sky-50 dark:bg-sky-500/10", icon: "text-sky-600 dark:text-sky-400", dot: "bg-sky-500" },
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

function WorkStepCard({ step, index, active, completed }: { step: typeof workSteps[0]; index: number; active: boolean; completed: boolean }) {
  const { ref, visible } = useReveal(0.1);
  const c = WORK_COLORS[step.color];

  return (
    <div
      ref={ref}
      className={`transition-all duration-[800ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      <div className="group relative flex items-start gap-8 md:gap-14">
        {/* Timeline node */}
        <div className="shrink-0 w-[52px] flex flex-col items-center relative z-10">
          <div className={`w-[52px] h-[52px] rounded-xl ${c.iconBg} backdrop-blur-sm border border-white/60 dark:border-white/5 flex items-center justify-center transition-all duration-500 ${active ? "shadow-[0_6px_20px_-4px_rgba(37,99,235,0.15)] scale-105" : "shadow-[0_4px_16px_-4px_rgba(0,0,0,0.05)]"} group-hover:scale-110 group-hover:rotate-[8deg]`}>
            <svg className={`w-6 h-6 ${c.icon}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d={step.iconPath} />
            </svg>
          </div>
        </div>

        {/* Content card */}
        <div className="flex-1 relative pt-4">
          <div className="absolute inset-x-4 bottom-1 top-0 rounded-[20px] bg-white/50 dark:bg-[#0F172A]/40 border border-[#E2E8F0]/40 dark:border-[#334155]/25 -translate-y-3 rotate-[1deg] origin-bottom" />
          <div className="absolute inset-x-2 bottom-0.5 top-0 rounded-[20px] bg-white/70 dark:bg-[#0F172A]/60 border border-[#E2E8F0]/60 dark:border-[#334155]/40 -translate-y-1.5 rotate-[0.4deg] origin-bottom" />

          <div className={`relative z-10 rounded-[20px] p-7 sm:p-8 md:p-9 transition-all duration-500 overflow-hidden border ${active ? "bg-[#FBFCFF] dark:bg-[#111b2e] border-primary/15 dark:border-primary/15 shadow-[0_20px_60px_-15px_rgba(37,99,235,0.08)] dark:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.12)] -translate-y-0.5" : "bg-white dark:bg-[#0F172A] border-[#E2E8F0] dark:border-[#1E293B]"} group-hover:border-primary/20 dark:group-hover:border-primary/20 group-hover:-translate-y-[5px] group-hover:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.1)] dark:group-hover:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.18)]`}>
            <span className="absolute -top-10 -right-6 text-[150px] md:text-[170px] font-black leading-none select-none pointer-events-none transition-all duration-500 group-hover:text-[#E4E9F0] dark:group-hover:text-[#1e2d48]">
              {completed ? (
                <svg className="w-[130px] h-[130px] md:w-[150px] md:h-[150px] text-emerald-200/40 dark:text-emerald-500/[0.06]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              ) : (
                <span className="text-[#F3F5F8] dark:text-[#151e30]">{step.num}</span>
              )}
            </span>

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                {completed ? (
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-emerald-600 dark:text-emerald-400">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    Completed
                  </span>
                ) : (
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                    Step {step.num}
                  </span>
                )}
              </div>

              <h3 className="text-[20px] sm:text-[22px] font-black text-[#111827] dark:text-white tracking-tight mb-2.5 group-hover:text-primary transition-colors duration-300">
                {step.title}
              </h3>

              <p className="text-[13px] leading-[1.7] text-body dark:text-[#94A3B8] max-w-lg">
                {step.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HowWeWork() {
  const headerReveal = useReveal();
  const { ref: timelineRef, progress } = useScrollProgress();
  const activeIndex = Math.min(workSteps.length - 1, Math.floor(progress * workSteps.length));

  return (
    <section className="w-full bg-[#FAFBFD] dark:bg-[#080E1A] py-24 md:py-36 overflow-hidden">
      <div className="max-w-[1100px] mx-auto px-5 md:px-8">
        <div
          ref={headerReveal.ref}
          className={`text-center mb-20 md:mb-28 transition-all duration-[800ms] ease-out ${headerReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <Badge label="How We Work" />
          <h2 className="text-[34px] sm:text-[46px] md:text-[56px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.06] mb-5">
            How great software
            <br />
            <span className="text-primary">comes together.</span>
          </h2>
          <p className="text-[14px] text-muted dark:text-[#64748B] max-w-lg mx-auto leading-relaxed">
            A simple, honest way of working — the same rhythm you&apos;ll be part of from day one.
          </p>
        </div>

        <div ref={timelineRef} className="relative">
          {/* Animated vertical line */}
          <div className="hidden md:block absolute left-[25px] top-[26px] bottom-[26px] w-[2px] z-0">
            <div className="absolute inset-0 bg-[#E5E7EB] dark:bg-[#1E293B] rounded-full" />
            <div
              className="absolute top-0 left-0 w-full bg-primary rounded-full"
              style={{ height: `${progress * 100}%`, transition: "height 80ms linear" }}
            />
            <div
              className="absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_2px_rgba(37,99,235,0.4)] transition-[top] duration-100 ease-out"
              style={{ top: `calc(${progress * 100}% - 4px)` }}
            />
          </div>

          {/* Step dots */}
          {workSteps.map((step, i) => {
            const stepPosition = i / (workSteps.length - 1);
            const isPast = progress >= stepPosition;
            const c = WORK_COLORS[step.color];
            return (
              <div
                key={`dot-${step.num}`}
                className="hidden md:block absolute left-[19px] w-[14px] h-[14px] z-20"
                style={{ top: `calc(${stepPosition * 100}% * ((100% - 52px) / 100%) + 26px - 7px)` }}
              >
                <div className={`w-full h-full rounded-full border-[2.5px] transition-all duration-500 ${isPast ? `${c.dot} border-white dark:border-[#080E1A] shadow-[0_0_0_3px] shadow-primary/20` : "bg-white dark:bg-[#0F172A] border-[#E5E7EB] dark:border-[#334155]"}`} />
              </div>
            );
          })}

          <div className="space-y-14 md:space-y-16">
            {workSteps.map((step, i) => (
              <WorkStepCard key={step.num} step={step} index={i} active={i === activeIndex} completed={i < activeIndex} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   SECTION 5 — WHO WE LOOK FOR
   ═══════════════════════════════════════════ */
const traits = [
  {
    num: "01",
    title: "Problem Solvers",
    description: "People who enjoy breaking complex problems into simple solutions.",
    iconPath:
      "M14.25 6.087c0-.355.186-.676.401-.959.221-.29.349-.634.349-1.003 0-1.036-1.007-1.875-2.25-1.875s-2.25.84-2.25 1.875c0 .369.128.713.349 1.003.215.283.401.604.401.959v0a.64.64 0 01-.657.643 48.39 48.39 0 01-4.163-.3c.186 1.613.293 3.25.315 4.907a.656.656 0 01-.658.663v0c-.355 0-.676-.186-.959-.401a1.647 1.647 0 00-1.003-.349c-1.036 0-1.875 1.007-1.875 2.25s.84 2.25 1.875 2.25c.369 0 .713-.128 1.003-.349.283-.215.604-.401.959-.401v0c.31 0 .555.26.542.57a48.39 48.39 0 01-.31 4.485c1.618-.187 3.26-.294 4.923-.315a.65.65 0 01.65.658v0c0 .355-.187.676-.401.959-.221.29-.349.634-.349 1.003 0 1.035 1.008 1.875 2.25 1.875 1.243 0 2.25-.84 2.25-1.875 0-.369-.128-.713-.349-1.003-.215-.283-.401-.604-.401-.959v0a.65.65 0 01.65-.657 48.9 48.9 0 014.485.312c-.187-1.618-.294-3.26-.315-4.924a.65.65 0 01.657-.66v0c.355 0 .676.187.959.401.29.221.634.349 1.003.349 1.035 0 1.875-1.007 1.875-2.25s-.84-2.25-1.875-2.25c-.369 0-.713.128-1.003.349-.283.215-.604.401-.959.401v0a.656.656 0 01-.664-.663 48.717 48.717 0 01.312-4.821A48.667 48.667 0 0014.25 6.087z",
  },
  {
    num: "02",
    title: "Self Learners",
    description: "Technology changes fast. Curiosity matters more than memorization.",
    iconPath:
      "M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5",
  },
  {
    num: "03",
    title: "Team Players",
    description: "Great products are created through communication and collaboration.",
    iconPath:
      "M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z",
  },
  {
    num: "04",
    title: "Craft Mindset",
    description: "Care about small details because users notice them.",
    iconPath:
      "M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42",
  },
];

function TraitCard({ item, index }: { item: typeof traits[0]; index: number }) {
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

function WhoWeLookFor() {
  const headerReveal = useReveal();
  return (
    <section className="w-full bg-white dark:bg-navy py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div
          ref={headerReveal.ref}
          className={`text-center mb-16 md:mb-20 transition-all duration-[800ms] ease-out ${headerReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <Badge label="Who We Look For" bg="bg-[#F8FAFC] dark:bg-[#1E293B]" />
          <h2 className="text-[34px] sm:text-[46px] md:text-[56px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.06] mb-5">
            We don&apos;t look for perfect resumes.
            <br />
            <span className="text-primary">We look for builders.</span>
          </h2>
          <p className="text-[14px] text-muted dark:text-[#64748B] max-w-lg mx-auto leading-relaxed">
            Skills can be learned. What we really care about is how you think and how much you care.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {traits.map((item, i) => (
            <TraitCard key={item.num} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   SECTION 6 — OPEN POSITIONS
   ═══════════════════════════════════════════ */

/* Toggle this to true when roles open up. When false, apply buttons
   are non-active and clicking them opens the "no openings" popup. */
const HIRING_OPEN = false;

/* ── "No openings" popup ── */
function NoOpeningsModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  // Lock body scroll + close on Escape while open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <div
      className={`fixed inset-0 z-[60] flex items-center justify-center px-5 transition-opacity duration-300 ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      aria-hidden={!open}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#0F172A]/40 dark:bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Card */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="No open positions"
        className={`relative z-10 w-full max-w-[440px] rounded-[24px] bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#1E293B] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.25)] p-8 sm:p-9 text-center transition-all duration-300 ${open ? "translate-y-0 scale-100" : "translate-y-4 scale-95"}`}
      >
        {/* Close */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-lg text-muted dark:text-[#94A3B8] hover:text-navy dark:hover:text-white hover:bg-[#F8FAFC] dark:hover:bg-[#1E293B] transition-all duration-200"
        >
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="4" y1="4" x2="16" y2="16" />
            <line x1="16" y1="4" x2="4" y2="16" />
          </svg>
        </button>

        {/* Icon */}
        <div className="w-16 h-16 rounded-2xl bg-primary/5 dark:bg-primary/10 flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
          </svg>
        </div>

        <h3 className="text-[22px] font-black text-[#111827] dark:text-white tracking-tight mb-3">
          No open roles right now
        </h3>
        <p className="text-[14px] leading-relaxed text-body dark:text-[#94A3B8] mb-8">
          We&apos;ve filled our current positions — but we&apos;re always meeting
          talented builders. Leave your profile and we&apos;ll reach out the
          moment something opens up.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="mailto:contact@waglogy.in?subject=Open Application — Waglogy Careers"
            className="group inline-flex items-center justify-center gap-2 h-[48px] w-full sm:w-auto px-7 text-[13px] font-bold text-white bg-primary rounded-full hover:bg-primary-dark transition-all duration-300 shadow-[0_4px_16px_-4px_rgba(37,99,235,0.35)] hover:shadow-[0_8px_24px_-4px_rgba(37,99,235,0.45)]"
          >
            Send Your Profile
            <Arrow className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </a>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center h-[48px] w-full sm:w-auto px-6 text-[13px] font-bold text-[#111827] dark:text-white border border-[#E2E8F0] dark:border-[#334155] rounded-full hover:border-primary hover:text-primary transition-all duration-300"
          >
            Maybe Later
          </button>
        </div>
      </div>
    </div>
  );
}

const positions = [
  {
    title: "Software Developer",
    type: "Full Time / Internship",
    skills: ["React", "Node.js", "PostgreSQL", "Cloud"],
    iconPath: "M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5",
  },
  {
    title: "AI Engineer",
    type: "Full Time / Internship",
    skills: ["Python", "LLMs", "Automation", "APIs"],
    iconPath:
      "M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z",
  },
  {
    title: "UI/UX Designer",
    type: "Full Time / Freelance",
    skills: ["Figma", "User Experience", "Design Systems"],
    iconPath:
      "M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42",
  },
];

function JobCard({ job, index, onClosedApply }: { job: typeof positions[0]; index: number; onClosedApply: () => void }) {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      className={`transition-all duration-[800ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      style={{ transitionDelay: `${index * 110}ms` }}
    >
      <div className={`group relative h-full rounded-[24px] p-7 sm:p-8 bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#1E293B] transition-all duration-500 flex flex-col ${HIRING_OPEN ? "hover:border-primary/25 dark:hover:border-primary/25 hover:-translate-y-[5px] hover:shadow-[0_24px_70px_-18px_rgba(37,99,235,0.1)] dark:hover:shadow-[0_24px_70px_-18px_rgba(37,99,235,0.18)]" : ""}`}>
        {/* Icon + type */}
        <div className="flex items-start justify-between mb-6">
          <div className={`w-14 h-14 rounded-2xl bg-primary/5 dark:bg-primary/10 flex items-center justify-center transition-all duration-500 ${HIRING_OPEN ? "group-hover:scale-110 group-hover:rotate-[-4deg]" : ""}`}>
            <svg className="w-7 h-7 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d={job.iconPath} />
            </svg>
          </div>
          {HIRING_OPEN ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F8FAFC] dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] text-[10px] font-bold uppercase tracking-[0.08em] text-muted dark:text-[#94A3B8]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              {job.type}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 dark:bg-amber-500/10 border border-amber-200/70 dark:border-amber-500/20 text-[10px] font-bold uppercase tracking-[0.08em] text-amber-600 dark:text-amber-400">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              Filled
            </span>
          )}
        </div>

        <h3 className={`text-[22px] font-black text-[#111827] dark:text-white tracking-tight mb-5 transition-colors duration-300 ${HIRING_OPEN ? "group-hover:text-primary" : ""}`}>
          {job.title}
        </h3>

        {/* Skills */}
        <div className="mb-8">
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted dark:text-[#64748B] mb-3">Skills</p>
          <div className="flex flex-wrap gap-2">
            {job.skills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 text-[11px] font-semibold text-[#475569] dark:text-[#94A3B8] bg-[#F1F5F9] dark:bg-[#1E293B] rounded-full border border-[#E2E8F0] dark:border-[#334155]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Apply — real link when hiring, otherwise a non-active popup trigger */}
        {HIRING_OPEN ? (
          <a
            href="#apply"
            className="mt-auto group/btn inline-flex items-center justify-center gap-2 h-[48px] w-full text-[13px] font-bold text-white bg-primary rounded-full hover:bg-primary-dark transition-all duration-300 shadow-[0_4px_16px_-4px_rgba(37,99,235,0.35)] hover:shadow-[0_8px_24px_-4px_rgba(37,99,235,0.45)]"
          >
            Apply Now
            <Arrow className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
          </a>
        ) : (
          <button
            type="button"
            onClick={onClosedApply}
            aria-disabled="true"
            className="mt-auto inline-flex items-center justify-center gap-2 h-[48px] w-full text-[13px] font-bold text-muted dark:text-[#94A3B8] bg-[#F1F5F9] dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] rounded-full cursor-not-allowed hover:border-[#CBD5E1] dark:hover:border-[#475569] transition-all duration-300"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
            </svg>
            Applications Closed
          </button>
        )}
      </div>
    </div>
  );
}

function OpenPositions() {
  const headerReveal = useReveal();
  const bannerReveal = useReveal();
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section id="open-roles" className="w-full bg-[#F8FAFC] dark:bg-[#0B1120] py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div
          ref={headerReveal.ref}
          className={`text-center mb-16 md:mb-20 transition-all duration-[800ms] ease-out ${headerReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <Badge label={HIRING_OPEN ? "Open Positions" : "No Open Positions"} />
          <h2 className="text-[34px] sm:text-[46px] md:text-[56px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.06] mb-5">
            Find your seat
            <br />
            <span className="text-primary">at the table.</span>
          </h2>
          <p className="text-[14px] text-muted dark:text-[#64748B] max-w-lg mx-auto leading-relaxed">
            {HIRING_OPEN
              ? "A few roles we're actively hiring for. Don't see a perfect fit? Send your profile anyway."
              : "We don't have open roles at the moment — but we're always meeting talented builders. Send your profile and we'll be in touch."}
          </p>
        </div>

        {/* Job cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
          {positions.map((job, i) => (
            <JobCard key={job.title} job={job} index={i} onClosedApply={() => setModalOpen(true)} />
          ))}
        </div>

        {/* No-openings popup */}
        <NoOpeningsModal open={modalOpen} onClose={() => setModalOpen(false)} />

        {/* Always-open banner */}
        <div
          ref={bannerReveal.ref}
          className={`mt-8 md:mt-10 transition-all duration-[800ms] ease-out ${bannerReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="relative rounded-[24px] px-8 py-10 sm:px-12 border border-dashed border-[#CBD5E1] dark:border-[#334155] bg-white/60 dark:bg-[#0F172A]/60 overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
            <div>
              <p className="text-[18px] sm:text-[20px] font-black text-[#111827] dark:text-white tracking-tight mb-1.5">
                We&apos;re always looking for talented builders.
              </p>
              <p className="text-[13px] text-muted dark:text-[#64748B] leading-relaxed max-w-md">
                No open role that fits? Share your work — if you care about craft, we want to hear from you.
              </p>
            </div>
            <a
              href="#apply"
              className="group shrink-0 inline-flex items-center justify-center gap-2 h-[50px] px-7 text-[13px] font-bold text-[#111827] dark:text-white border border-[#E2E8F0] dark:border-[#334155] rounded-full bg-white dark:bg-[#1E293B] hover:border-primary hover:text-primary transition-all duration-300"
            >
              Send Your Profile
              <Arrow className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   SECTION 7 — FINAL CTA
   ═══════════════════════════════════════════ */
function FinalCTA() {
  const reveal = useReveal();
  return (
    <section id="apply" className="w-full bg-white dark:bg-navy py-24 md:py-36 overflow-hidden">
      <div className="max-w-[1100px] mx-auto px-5 md:px-8">
        <div
          ref={reveal.ref}
          className={`transition-all duration-[800ms] ease-out ${reveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div
            className="relative text-center rounded-[28px] px-8 py-16 sm:px-14 sm:py-24 border border-blue-100/80 dark:border-[#334155] overflow-hidden w-full"
            style={{ background: "linear-gradient(145deg, #F8FBFF 0%, #EDF3FF 40%, #F0F4FF 70%, #F8FBFF 100%)" }}
          >
            {/* Dark mode bg */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#111827] to-[#1E293B] dark:block hidden" />

            {/* Grid pattern */}
            <div
              className="absolute inset-0 opacity-[0.04] pointer-events-none"
              style={{
                backgroundImage:
                  "linear-gradient(#2563EB 1px, transparent 1px), linear-gradient(90deg, #2563EB 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            />

            {/* Radial glow */}
            <div className="absolute left-1/2 bottom-[25%] -translate-x-1/2 w-[420px] h-[220px] bg-primary/[0.07] dark:bg-primary/[0.1] rounded-full blur-[90px] pointer-events-none" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#E2E8F0] dark:border-[#334155] bg-white/70 dark:bg-[#1E293B]/70 backdrop-blur-sm mb-7">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                <span className="text-[11px] font-semibold tracking-[0.1em] uppercase text-muted dark:text-[#94A3B8]">
                  Let&apos;s Build Together
                </span>
              </div>

              <h2 className="text-[32px] sm:text-[44px] md:text-[54px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.08] mb-5">
                Want to build the
                <br />
                <span className="text-primary">future with us?</span>
              </h2>

              <p className="text-[15px] md:text-[16px] text-muted dark:text-[#94A3B8] max-w-xl mx-auto leading-relaxed mb-10">
                If you love solving problems, learning new technology, and
                creating meaningful software — we&apos;d love to meet you.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="mailto:contact@waglogy.in?subject=Joining Waglogy"
                  className="group inline-flex items-center justify-center gap-2.5 h-[52px] px-8 text-[14px] font-bold text-white bg-primary rounded-full hover:bg-primary-dark transition-all duration-300 shadow-[0_8px_28px_-6px_rgba(37,99,235,0.45)] hover:shadow-[0_12px_36px_-6px_rgba(37,99,235,0.5)]"
                >
                  Join Waglogy
                  <Arrow className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                </a>
                <a
                  href="mailto:contact@waglogy.in?subject=Resume — Waglogy Careers"
                  className="group inline-flex items-center justify-center gap-2 h-[52px] px-8 text-[14px] font-bold text-[#111827] dark:text-white border border-[#E2E8F0] dark:border-[#334155] rounded-full bg-white/60 dark:bg-[#1E293B]/60 backdrop-blur-sm hover:border-primary hover:text-primary transition-all duration-300"
                >
                  Send Resume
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
export default function CareersPage() {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col pt-[72px]">
        <CareersHero />
        <WhyJoin />
        <LifeAtWaglogy />
        <HowWeWork />
        <WhoWeLookFor />
        <OpenPositions />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
