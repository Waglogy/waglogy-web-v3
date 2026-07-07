"use client";

import Image from "next/image";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useEffect, useMemo, useState, useRef } from "react";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "https://api.waglogy.com";

interface Project {
  _id: string;
  slug: string;
  tag: string;
  title: string;
  description: string;
  metric: string;
  metricLabel: string;
  image: string;
  imageAlt?: string;
  imageAltText?: string;
  color: "primary" | "accent";
  techStack?: string[];
}

/* ═══════════════════════════════════════════
   Shared helpers
   ═══════════════════════════════════════════ */
const TAG_COLORS: Record<string, { bg: string; text: string; dot: string }> = {
  education:    { bg: "bg-purple-50 dark:bg-purple-500/10",  text: "text-purple-600 dark:text-purple-400",  dot: "bg-purple-500" },
  technology:   { bg: "bg-blue-50 dark:bg-blue-500/10",      text: "text-blue-600 dark:text-blue-400",      dot: "bg-blue-500" },
  ai:           { bg: "bg-emerald-50 dark:bg-emerald-500/10", text: "text-emerald-600 dark:text-emerald-400", dot: "bg-emerald-500" },
  travel:       { bg: "bg-amber-50 dark:bg-amber-500/10",    text: "text-amber-600 dark:text-amber-400",    dot: "bg-amber-500" },
  business:     { bg: "bg-slate-100 dark:bg-slate-500/10",   text: "text-slate-600 dark:text-slate-400",    dot: "bg-slate-500" },
  hospitality:  { bg: "bg-rose-50 dark:bg-rose-500/10",      text: "text-rose-600 dark:text-rose-400",      dot: "bg-rose-500" },
  construction: { bg: "bg-orange-50 dark:bg-orange-500/10",  text: "text-orange-600 dark:text-orange-400",  dot: "bg-orange-500" },
  ecommerce:    { bg: "bg-teal-50 dark:bg-teal-500/10",      text: "text-teal-600 dark:text-teal-400",      dot: "bg-teal-500" },
  healthcare:   { bg: "bg-cyan-50 dark:bg-cyan-500/10",      text: "text-cyan-600 dark:text-cyan-400",      dot: "bg-cyan-500" },
};

function getTagColor(tag: string) {
  const key = tag.toLowerCase().replace(/[^a-z]/g, "");
  for (const [k, v] of Object.entries(TAG_COLORS)) {
    if (key.includes(k)) return v;
  }
  return { bg: "bg-primary/5 dark:bg-primary/10", text: "text-primary dark:text-primary-light", dot: "bg-primary" };
}

const TECH_ICONS: Record<string, string> = {
  react: "/icons/icons8-react-30.png",
  "react.js": "/icons/icons8-react-30.png",
  reactjs: "/icons/icons8-react-30.png",
  "react native": "/icons/icons8-react-30.png",
  node: "/icons/icons8-nodejs-48.png",
  "node.js": "/icons/icons8-nodejs-48.png",
  nodejs: "/icons/icons8-nodejs-48.png",
  next: "/icons/icons8-nextjs-48.png",
  "next.js": "/icons/icons8-nextjs-48.png",
  nextjs: "/icons/icons8-nextjs-48.png",
  postgresql: "/icons/icons8-postgres-48.png",
  postgres: "/icons/icons8-postgres-48.png",
  aws: "/icons/icons8-aws.svg",
  docker: "/icons/icons8-docker-50.png",
  openai: "/icons/icons8-chatgpt-30.png",
  chatgpt: "/icons/icons8-chatgpt-30.png",
};

function TechPill({ tech }: { tech: string }) {
  const icon = TECH_ICONS[tech.toLowerCase()] ?? null;
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[10px] font-semibold text-[#475569] dark:text-[#94A3B8] bg-[#F1F5F9] dark:bg-[#1E293B] rounded-full border border-[#E2E8F0] dark:border-[#334155]">
      {icon && <img src={icon} alt={tech} className="w-3 h-3 object-contain" />}
      {tech}
    </span>
  );
}

function useReveal(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); io.disconnect(); } },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, visible };
}

function useCountUp(target: number, visible: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!visible) return;
    const duration = 1600;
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
   SECTION 1 — HERO
   ═══════════════════════════════════════════ */
function ProjectsHero() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ background: "linear-gradient(180deg, #FFFFFF 0%, #F8FBFF 50%, #EEF6FF 100%)" }}
    >
      <div className="absolute inset-0 bg-navy dark:block hidden" />
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#2563EB 1px, transparent 1px), linear-gradient(90deg, #2563EB 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      <div className="absolute top-[-14%] left-1/2 -translate-x-1/2 w-[720px] h-[460px] bg-[#2563EB]/[0.05] dark:bg-[#2563EB]/[0.08] rounded-full blur-[130px] pointer-events-none" />

      {/* Floating dashboard mini-card — top left */}
      <div className="hidden lg:block absolute top-[16%] left-[5%] animate-float-slow pointer-events-none">
        <div className="rounded-xl bg-white/85 dark:bg-[#0F172A]/85 backdrop-blur-md border border-[#E2E8F0] dark:border-[#334155] shadow-[0_12px_40px_-12px_rgba(0,0,0,0.12)] p-3.5 w-[200px]">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[9px] font-bold text-[#111827] dark:text-white">Conversions</span>
            <span className="text-[8px] font-bold text-emerald-500">+65%</span>
          </div>
          <div className="flex items-end gap-[3px] h-[38px]">
            {[28, 44, 38, 60, 52, 74, 66, 90].map((h, i) => (
              <div key={i} className="flex-1 rounded-t-[2px]" style={{ height: `${h}%`, background: i >= 6 ? "#2563EB" : "rgba(37,99,235,0.18)" }} />
            ))}
          </div>
        </div>
      </div>

      {/* AI node — top right */}
      <div className="hidden lg:block absolute top-[13%] right-[6%] animate-float pointer-events-none">
        <div className="flex items-center gap-2.5 rounded-full bg-white/85 dark:bg-[#0F172A]/85 backdrop-blur-md border border-[#E2E8F0] dark:border-[#334155] shadow-[0_12px_40px_-12px_rgba(0,0,0,0.12)] pl-3 pr-4 py-2.5">
          <span className="w-8 h-8 rounded-full bg-primary/10 dark:bg-primary/15 flex items-center justify-center">
            <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
            </svg>
          </span>
          <div>
            <p className="text-[10px] font-bold text-[#111827] dark:text-white leading-tight">AI Recommendations</p>
            <p className="text-[9px] text-[#94A3B8]">running live</p>
          </div>
        </div>
      </div>

      {/* Code snippet — bottom right */}
      <div className="hidden lg:block absolute bottom-[16%] right-[9%] animate-float-delayed pointer-events-none">
        <div className="rounded-xl bg-white/85 dark:bg-[#0F172A]/85 backdrop-blur-md border border-[#E2E8F0] dark:border-[#334155] shadow-[0_12px_40px_-12px_rgba(0,0,0,0.12)] p-3.5 w-[176px] font-mono">
          <div className="flex gap-1.5 mb-2.5">
            <span className="text-[9px] text-violet-500 dark:text-violet-400">const</span>
            <span className="text-[9px] text-[#111827] dark:text-white">impact</span>
          </div>
          <div className="space-y-1.5">
            <div className="w-full h-1.5 rounded-full bg-[#E2E8F0]/70 dark:bg-[#334155]/70" />
            <div className="w-2/3 h-1.5 rounded-full bg-primary/20 ml-3" />
          </div>
        </div>
      </div>

      {/* Rating card — bottom left */}
      <div className="hidden lg:block absolute bottom-[18%] left-[8%] animate-float pointer-events-none">
        <div className="flex items-center gap-2 rounded-xl bg-white/85 dark:bg-[#0F172A]/85 backdrop-blur-md border border-[#E2E8F0] dark:border-[#334155] shadow-[0_12px_40px_-12px_rgba(0,0,0,0.12)] px-3.5 py-2.5">
          <span className="text-[15px] font-black text-[#111827] dark:text-white">25+</span>
          <span className="text-[10px] font-semibold text-muted dark:text-[#94A3B8]">projects shipped</span>
        </div>
      </div>

      <div className="relative z-10 max-w-[900px] mx-auto px-5 md:px-8 pt-16 md:pt-24 pb-16 md:pb-20 text-center flex flex-col items-center">
        <div className="hero-fade-up">
          <Badge label="Our Work" bg="bg-white/60 dark:bg-[#1E293B]/60 backdrop-blur-sm" />
        </div>

        <h1 className="hero-fade-up hero-delay-1 text-[38px] sm:text-[52px] md:text-[64px] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#111827] dark:text-white mb-6">
          Real problems.
          <br />
          Real solutions.
          <br />
          <span className="text-primary">Real impact.</span>
        </h1>

        <p className="hero-fade-up hero-delay-2 text-[15px] md:text-[17px] leading-[1.7] text-[#6B7280] dark:text-[#94A3B8] max-w-[600px] mb-9">
          Explore how we help businesses transform ideas, challenges, and
          workflows into reliable digital products.
        </p>

        <div className="hero-fade-up hero-delay-3 flex flex-col sm:flex-row gap-3.5 sm:gap-4">
          <a
            href="#all-projects"
            className="group inline-flex items-center justify-center gap-2 h-[52px] px-8 text-[14px] font-semibold text-white bg-[#2563EB] rounded-full shadow-[0_8px_24px_rgba(37,99,235,0.18)] hover:bg-[#1D4ED8] hover:shadow-[0_8px_24px_rgba(37,99,235,0.28)] hover:-translate-y-[1px] active:translate-y-0 transition-all duration-[250ms] ease-in-out"
          >
            Explore Work
            <Arrow className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </a>
          <a
            href="#featured"
            className="inline-flex items-center justify-center h-[52px] px-8 text-[14px] font-semibold text-[#111827] dark:text-white border border-[#E2E8F0] dark:border-[#334155] rounded-full hover:border-[#2563EB] hover:text-[#2563EB] hover:-translate-y-[1px] active:translate-y-0 transition-all duration-[250ms] ease-in-out bg-white/50 dark:bg-[#1E293B]/50 backdrop-blur-sm"
          >
            Featured Case Study
          </a>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   SECTION 2 — FEATURED PROJECT (Himato)
   ═══════════════════════════════════════════ */
const featuredMetrics = [
  { value: 70, suffix: "%+", display: null as string | null, label: "Faster itinerary creation" },
  { value: 15, suffix: "+", display: null as string | null, label: "Destinations managed" },
  { value: 0, suffix: "", display: "AI", label: "Powered recommendations" },
];

function FeaturedMetric({ m, index, visible }: { m: typeof featuredMetrics[0]; index: number; visible: boolean }) {
  const count = useCountUp(m.value, visible);
  return (
    <div
      className={`transition-all duration-[700ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      <p className="text-[30px] sm:text-[36px] font-black text-[#111827] dark:text-white tracking-tighter leading-none mb-1.5">
        {m.display ?? `${count}${m.suffix}`}
      </p>
      <p className="text-[11px] font-semibold text-muted dark:text-[#64748B] leading-snug">
        {m.label}
      </p>
    </div>
  );
}

function FeaturedProject() {
  const { ref, visible } = useReveal(0.15);

  return (
    <section id="featured" className="w-full bg-white dark:bg-navy py-24 md:py-32 overflow-hidden scroll-mt-24">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div
          ref={ref}
          className={`text-center mb-14 md:mb-16 transition-all duration-[800ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <Badge label="Featured Case Study" bg="bg-[#F8FAFC] dark:bg-[#1E293B]" />
          <h2 className="text-[30px] sm:text-[40px] md:text-[48px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.08]">
            A closer look at what
            <span className="text-primary"> we build.</span>
          </h2>
        </div>

        <div className="relative rounded-[28px] border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FBFCFF] dark:bg-[#0F172A] overflow-hidden">
          {/* Ambient glow */}
          <div className="absolute -top-24 -right-24 w-[400px] h-[400px] bg-primary/[0.05] dark:bg-primary/[0.08] rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-6 p-7 sm:p-10 lg:p-14 items-center">
            {/* LEFT — story */}
            <div
              className={`transition-all duration-[800ms] ease-out ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
            >
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-[0.08em] bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                AI + Travel Platform
              </span>

              <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-primary mb-2">Himato</p>
              <h3 className="text-[28px] sm:text-[34px] md:text-[38px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.12] mb-5">
                Making travel planning smarter with AI.
              </h3>
              <p className="text-[15px] leading-[1.75] text-body dark:text-[#94A3B8] max-w-lg mb-8">
                An AI-powered travel platform designed to help travelers discover
                destinations, generate personalized itineraries, and connect with
                local experiences.
              </p>

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-4 mb-8 pb-8 border-b border-[#E2E8F0] dark:border-[#1E293B]">
                {featuredMetrics.map((m, i) => (
                  <FeaturedMetric key={m.label} m={m} index={i} visible={visible} />
                ))}
              </div>

              {/* Challenge / Solution */}
              <div className="space-y-4 mb-8">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted dark:text-[#64748B] mb-1.5">Challenge</p>
                  <p className="text-[13px] leading-relaxed text-body dark:text-[#94A3B8]">
                    Manual travel planning was time-consuming and difficult to personalize.
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted dark:text-[#64748B] mb-1.5">Solution</p>
                  <p className="text-[13px] leading-relaxed text-body dark:text-[#94A3B8]">
                    Built an AI-driven platform combining automation, recommendations, and modern user experience.
                  </p>
                </div>
              </div>

              {/* Tech */}
              <div className="flex flex-wrap gap-1.5 mb-8">
                {["React", "Node.js", "MongoDB", "AI APIs", "Cloud"].map((t) => (
                  <TechPill key={t} tech={t} />
                ))}
              </div>

              <Link
                href="/projects/himato"
                className="group inline-flex items-center gap-2.5 h-[50px] px-7 text-[13px] font-bold text-white bg-primary rounded-full hover:bg-primary-dark transition-all duration-300 shadow-[0_8px_24px_-6px_rgba(37,99,235,0.45)] hover:shadow-[0_12px_32px_-6px_rgba(37,99,235,0.5)]"
              >
                Read Case Study
                <Arrow className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
              </Link>
            </div>

            {/* RIGHT — product showcase */}
            <div
              className={`relative transition-all duration-[1000ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
            >
              {/* Laptop / browser mockup */}
              <div className="relative rounded-[18px] overflow-hidden border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#0F172A] shadow-[0_30px_80px_-24px_rgba(37,99,235,0.25)]">
                {/* Browser chrome */}
                <div className="flex items-center gap-2 px-4 py-2.5 bg-[#F8FAFC] dark:bg-[#1E293B] border-b border-[#E2E8F0] dark:border-[#334155]">
                  <span className="w-[10px] h-[10px] rounded-full bg-[#FF5F57]" />
                  <span className="w-[10px] h-[10px] rounded-full bg-[#FEBC2E]" />
                  <span className="w-[10px] h-[10px] rounded-full bg-[#28C840]" />
                  <div className="ml-3 flex-1 h-5 bg-white dark:bg-[#0F172A] rounded-md border border-[#E2E8F0] dark:border-[#334155] flex items-center px-2.5">
                    <span className="text-[9px] text-[#94A3B8]">himato.app</span>
                  </div>
                </div>
                {/* Screenshot */}
                <div className="relative aspect-[16/10] bg-[#F1F5F9] dark:bg-[#1E293B] group">
                  <Image
                    src="/images/4.png"
                    alt="Himato — AI travel platform"
                    fill
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    sizes="(max-width: 1024px) 100vw, 600px"
                  />
                </div>
              </div>

              {/* Floating analytics card — top */}
              <div className="hidden sm:block absolute -top-5 -left-5 animate-float-slow">
                <div className="rounded-2xl bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#334155] shadow-[0_16px_50px_-12px_rgba(0,0,0,0.18)] px-4 py-3">
                  <p className="text-[9px] font-semibold text-muted dark:text-[#64748B] mb-1">Itinerary time</p>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[18px] font-black text-emerald-500 leading-none">−70%</span>
                    <svg className="w-3.5 h-3.5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6L9 12.75l4.286-4.286a11.948 11.948 0 014.306 6.43l.776 2.898m0 0l3.182-5.511m-3.182 5.51l-5.511-3.181" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Floating mobile mockup — bottom right */}
              <div className="hidden sm:block absolute -bottom-6 -right-3 animate-float-delayed">
                <div className="w-[92px] rounded-[18px] border-[3px] border-[#111827] dark:border-[#334155] bg-[#0F172A] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.3)] overflow-hidden">
                  <div className="relative aspect-[9/17]">
                    <Image
                      src="/images/4.png"
                      alt="Himato mobile"
                      fill
                      className="object-cover object-top"
                      sizes="92px"
                    />
                  </div>
                </div>
              </div>

              {/* Floating AI pill — mid right */}
              <div className="hidden lg:flex absolute top-[42%] -right-6 animate-float items-center gap-2 rounded-full bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#334155] shadow-[0_16px_50px_-12px_rgba(0,0,0,0.18)] px-3.5 py-2">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-[10px] font-bold text-[#111827] dark:text-white">AI generating trip…</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   SECTION 3+4 — FILTER + GRID (API)
   ═══════════════════════════════════════════ */
function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { ref, visible } = useReveal();
  const tagColor = getTagColor(project.tag);

  return (
    <div
      ref={ref}
      className={`transition-all duration-[700ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      style={{ transitionDelay: `${(index % 3) * 90}ms` }}
    >
      <Link href={`/projects/${project.slug}`} className="group block h-full">
        <div className="relative h-full rounded-[24px] overflow-hidden bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#1E293B] hover:border-primary/20 dark:hover:border-primary/20 hover:-translate-y-[5px] transition-all duration-500 hover:shadow-[0_24px_70px_-18px_rgba(37,99,235,0.12)] dark:hover:shadow-[0_24px_70px_-18px_rgba(37,99,235,0.2)] flex flex-col">
          <div className="relative h-[220px] sm:h-[240px] overflow-hidden bg-[#F1F5F9] dark:bg-[#1E293B]">
            {project.image ? (
              <Image
                src={project.image}
                alt={project.imageAltText ?? project.imageAlt ?? project.title}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-primary/10 dark:from-primary/10 dark:to-primary/20" />
            )}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500" />

            <div className="absolute top-4 left-4">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.08em] backdrop-blur-md border border-white/20 ${tagColor.bg} ${tagColor.text}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${tagColor.dot}`} />
                {project.tag}
              </span>
            </div>

            {project.metric && (
              <div className="absolute bottom-4 right-4 bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm border border-[#E2E8F0]/60 dark:border-[#334155]/60">
                <span className="text-[15px] font-black text-primary">{project.metric}</span>
                <span className="text-[10px] font-semibold text-muted dark:text-[#64748B] ml-1.5">{project.metricLabel}</span>
              </div>
            )}

            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
              <span className="inline-flex items-center gap-2 px-5 py-2.5 text-[12px] font-bold text-white bg-white/15 backdrop-blur-md rounded-full border border-white/25 shadow-[0_8px_32px_rgba(0,0,0,0.2)] translate-y-3 group-hover:translate-y-0 transition-transform duration-500">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
                View Project
              </span>
            </div>
          </div>

          <div className="p-6 sm:p-7 flex flex-col flex-1">
            <h3 className="text-[18px] font-black text-[#111827] dark:text-white tracking-tight mb-2.5 group-hover:text-primary transition-colors duration-300">
              {project.title}
            </h3>
            <p className="text-[13px] leading-relaxed text-body dark:text-[#94A3B8] mb-5 line-clamp-2">
              {project.description}
            </p>

            {project.techStack && project.techStack.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-5">
                {project.techStack.slice(0, 4).map((tech) => (
                  <TechPill key={tech} tech={tech} />
                ))}
                {project.techStack.length > 4 && (
                  <span className="px-2 py-0.5 text-[10px] font-semibold text-muted dark:text-[#64748B]">
                    +{project.techStack.length - 4}
                  </span>
                )}
              </div>
            )}

            <span className="mt-auto inline-flex items-center gap-2 text-[12px] font-bold text-primary group-hover:gap-3 transition-all duration-300">
              View Project
              <Arrow className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
}

function ProjectGrid() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTag, setActiveTag] = useState("All");
  const headerReveal = useReveal();

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(
          `${API_BASE_URL}/api/v1/projects?limit=50&sort=-priority,-createdAt&fields=slug,tag,title,description,metric,metricLabel,image,color,techStack`
        );
        const data = await res.json();
        setProjects(data.data || []);
      } catch {
        // API not reachable
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const tags = useMemo(() => {
    const set = new Set(projects.map((p) => p.tag).filter(Boolean));
    return ["All", ...Array.from(set)];
  }, [projects]);

  const filtered = useMemo(
    () => (activeTag === "All" ? projects : projects.filter((p) => p.tag === activeTag)),
    [projects, activeTag]
  );

  return (
    <section id="all-projects" className="w-full bg-[#F8FAFC] dark:bg-[#0B1120] py-24 md:py-32 overflow-hidden scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div
          ref={headerReveal.ref}
          className={`text-center mb-12 md:mb-16 transition-all duration-[800ms] ease-out ${headerReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <Badge label="All Projects" />
          <h2 className="text-[30px] sm:text-[40px] md:text-[48px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.08]">
            Products we&apos;ve
            <span className="text-primary"> shipped.</span>
          </h2>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-28">
            <div className="w-7 h-7 border-[3px] border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-24 bg-white dark:bg-[#0F172A] rounded-[28px] border border-[#E2E8F0] dark:border-[#1E293B]">
            <div className="w-16 h-16 bg-primary/10 dark:bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 7.5h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
              </svg>
            </div>
            <h3 className="text-xl font-black text-[#111827] dark:text-white mb-3">More case studies coming soon</h3>
            <p className="text-[14px] text-muted dark:text-[#94A3B8] font-medium max-w-md mx-auto mb-8 leading-relaxed">
              We&apos;re documenting the results we&apos;ve driven for our clients. Check back soon.
            </p>
            <Link href="/start-project" className="inline-flex items-center gap-2 px-7 py-3.5 text-[13px] font-bold text-white bg-primary rounded-full hover:bg-primary-dark transition-colors shadow-[0_4px_20px_-4px_rgba(37,99,235,0.4)]">
              Start Your Project
              <Arrow className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <>
            {tags.length > 2 && (
              <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12 md:mb-14">
                {tags.map((tag) => {
                  const active = activeTag === tag;
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setActiveTag(tag)}
                      className={`px-4 py-2 rounded-full text-[12px] font-semibold border capitalize transition-all duration-300 ${
                        active
                          ? "bg-primary text-white border-primary shadow-[0_6px_18px_-6px_rgba(37,99,235,0.5)]"
                          : "bg-white dark:bg-[#0F172A] text-[#475569] dark:text-[#94A3B8] border-[#E2E8F0] dark:border-[#334155] hover:border-primary/50 hover:text-primary"
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
              {filtered.map((project, i) => (
                <ProjectCard key={project._id} project={project} index={i} />
              ))}
            </div>

            {filtered.length === 0 && (
              <p className="text-center py-16 text-[14px] text-muted dark:text-[#64748B]">
                No projects in this category yet.
              </p>
            )}
          </>
        )}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   SECTION 6 — INDUSTRIES
   ═══════════════════════════════════════════ */
const industries = [
  { title: "Education", count: "3 projects", description: "Learning platforms and digital tools for institutes.", iconPath: "M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" },
  { title: "Travel & Tourism", count: "2 projects", description: "AI travel platforms and booking experiences.", iconPath: "M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" },
  { title: "Healthcare", count: "1 project", description: "Digital tools that improve care and access.", iconPath: "M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" },
  { title: "Business", count: "5 projects", description: "Custom software that automates operations.", iconPath: "M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z" },
  { title: "Startups", count: "4 projects", description: "MVPs and products built to grow fast.", iconPath: "M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" },
  { title: "Organizations", count: "3 projects", description: "Websites and systems for teams and NGOs.", iconPath: "M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" },
];

function IndustryCard({ item, index }: { item: typeof industries[0]; index: number }) {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      className={`transition-all duration-[800ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      style={{ transitionDelay: `${index * 90}ms` }}
    >
      <div className="group h-full rounded-[24px] p-7 bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#1E293B] hover:border-primary/20 dark:hover:border-primary/20 hover:-translate-y-[5px] hover:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.08)] dark:hover:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.15)] transition-all duration-500">
        <div className="flex items-center justify-between mb-5">
          <div className="w-12 h-12 rounded-xl bg-primary/5 dark:bg-primary/10 flex items-center justify-center group-hover:scale-110 group-hover:rotate-[8deg] transition-all duration-500">
            <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d={item.iconPath} />
            </svg>
          </div>
          <span className="text-[11px] font-bold text-muted dark:text-[#64748B] uppercase tracking-wider">{item.count}</span>
        </div>
        <h3 className="text-[17px] font-black text-[#111827] dark:text-white tracking-tight mb-2 group-hover:text-primary transition-colors duration-300">
          {item.title}
        </h3>
        <p className="text-[13px] leading-relaxed text-body dark:text-[#94A3B8]">{item.description}</p>
      </div>
    </div>
  );
}

function Industries() {
  const headerReveal = useReveal();
  return (
    <section className="w-full bg-white dark:bg-navy py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div
          ref={headerReveal.ref}
          className={`text-center mb-16 md:mb-20 transition-all duration-[800ms] ease-out ${headerReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <Badge label="Industries" bg="bg-[#F8FAFC] dark:bg-[#1E293B]" />
          <h2 className="text-[34px] sm:text-[46px] md:text-[54px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.06]">
            Building across
            <span className="text-primary"> industries.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {industries.map((item, i) => (
            <IndustryCard key={item.title} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   SECTION 7 — TECHNOLOGIES
   ═══════════════════════════════════════════ */
const techGroups = [
  { group: "Frontend", items: ["React", "Next.js", "React Native"] },
  { group: "Backend", items: ["Node.js", "Express", "FastAPI"] },
  { group: "Database", items: ["PostgreSQL", "MongoDB", "Cloudflare"] },
  { group: "AI", items: ["OpenAI", "Claude", "LangChain"] },
];

function TechGroupCard({ group, index }: { group: typeof techGroups[0]; index: number }) {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      className={`transition-all duration-[800ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      style={{ transitionDelay: `${index * 90}ms` }}
    >
      <div className="h-full rounded-[24px] p-7 bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#1E293B] hover:border-primary/20 dark:hover:border-primary/20 transition-all duration-500">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary mb-5">{group.group}</p>
        <div className="space-y-3">
          {group.items.map((item) => {
            const icon = TECH_ICONS[item.toLowerCase()] ?? null;
            return (
              <div key={item} className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#F1F5F9] dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] flex items-center justify-center shrink-0">
                  {icon ? (
                    <img src={icon} alt={item} className="w-4 h-4 object-contain" />
                  ) : (
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  )}
                </span>
                <span className="text-[14px] font-semibold text-[#111827] dark:text-white">{item}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Technologies() {
  const headerReveal = useReveal();
  return (
    <section className="w-full bg-[#F8FAFC] dark:bg-[#0B1120] py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1100px] mx-auto px-5 md:px-8">
        <div
          ref={headerReveal.ref}
          className={`text-center mb-16 md:mb-20 transition-all duration-[800ms] ease-out ${headerReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <Badge label="Our Stack" />
          <h2 className="text-[34px] sm:text-[46px] md:text-[54px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.06]">
            Built with modern
            <span className="text-primary"> technology.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {techGroups.map((group, i) => (
            <TechGroupCard key={group.group} group={group} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   SECTION 8 — WORKING STYLE
   ═══════════════════════════════════════════ */
const principleCards = [
  { title: "Understand", description: "We learn the business, the users, and the real problem first.", iconPath: "M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" },
  { title: "Build", description: "We turn that understanding into clean, scalable software.", iconPath: "M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" },
  { title: "Improve", description: "We keep refining after launch — where real growth happens.", iconPath: "M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" },
];

function PrincipleCard({ item, index }: { item: typeof principleCards[0]; index: number }) {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      className={`transition-all duration-[800ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="group h-full rounded-[24px] p-8 bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#1E293B] hover:border-primary/20 dark:hover:border-primary/20 hover:-translate-y-[5px] hover:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.08)] dark:hover:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.15)] transition-all duration-500 text-center flex flex-col items-center">
        <div className="w-14 h-14 rounded-2xl bg-primary/5 dark:bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-[-4deg] transition-all duration-500">
          <svg className="w-7 h-7 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d={item.iconPath} />
          </svg>
        </div>
        <h3 className="text-[18px] font-black text-[#111827] dark:text-white tracking-tight mb-2.5 group-hover:text-primary transition-colors duration-300">
          {item.title}
        </h3>
        <p className="text-[13px] leading-relaxed text-body dark:text-[#94A3B8]">{item.description}</p>
      </div>
    </div>
  );
}

function WorkingStyle() {
  const quoteReveal = useReveal();
  return (
    <section className="w-full bg-white dark:bg-navy py-24 md:py-36 overflow-hidden">
      <div className="max-w-[1000px] mx-auto px-5 md:px-8">
        <div
          ref={quoteReveal.ref}
          className={`text-center mb-16 md:mb-20 transition-all duration-[800ms] ease-out ${quoteReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <Badge label="How We Work" bg="bg-[#F8FAFC] dark:bg-[#1E293B]" />
          <h2 className="text-[24px] sm:text-[30px] font-bold text-muted dark:text-[#64748B] tracking-tight mb-10">
            Every project follows a simple principle.
          </h2>

          <blockquote className="text-[26px] sm:text-[36px] md:text-[44px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.25] mb-8">
            &ldquo;We don&apos;t start with technology.
            <br />
            We start with{" "}
            <span className="text-primary">understanding the problem.</span>&rdquo;
          </blockquote>
          <p className="text-[13px] font-semibold text-muted dark:text-[#64748B] uppercase tracking-[0.15em]">
            — Waglogy Team
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {principleCards.map((item, i) => (
            <PrincipleCard key={item.title} item={item} index={i} />
          ))}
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
    <section className="w-full bg-[#F8FAFC] dark:bg-[#0B1120] py-24 md:py-32 overflow-hidden">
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
                  Your Story Next
                </span>
              </div>

              <h2 className="text-[32px] sm:text-[44px] md:text-[54px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.08] mb-5">
                Have an idea
                <br />
                <span className="text-primary">worth building?</span>
              </h2>

              <p className="text-[15px] md:text-[16px] text-muted dark:text-[#94A3B8] max-w-lg mx-auto leading-relaxed mb-10">
                Let&apos;s create the next case study together.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/start-project"
                  className="group inline-flex items-center justify-center gap-2.5 h-[52px] px-8 text-[14px] font-bold text-white bg-primary rounded-full hover:bg-primary-dark transition-all duration-300 shadow-[0_8px_28px_-6px_rgba(37,99,235,0.45)] hover:shadow-[0_12px_36px_-6px_rgba(37,99,235,0.5)]"
                >
                  Start Your Project
                  <Arrow className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                </Link>
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2 h-[52px] px-8 text-[14px] font-bold text-[#111827] dark:text-white border border-[#E2E8F0] dark:border-[#334155] rounded-full bg-white/60 dark:bg-[#1E293B]/60 backdrop-blur-sm hover:border-primary hover:text-primary transition-all duration-300"
                >
                  Contact Us
                  <Arrow className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                </Link>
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
export default function ProjectsPage() {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col pt-[72px]">
        <ProjectsHero />
        <FeaturedProject />
        <ProjectGrid />
        <Industries />
        <Technologies />
        <WorkingStyle />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
