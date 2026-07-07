"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";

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
  challenge?: string;
  solution?: string;
  techStack?: string[];
  client?: string;
  timeline?: string;
  services?: string[];
}

/* ── Color map for category pills ── */
const TAG_COLORS: Record<string, { bg: string; text: string; dot: string }> = {
  education:    { bg: "bg-purple-50 dark:bg-purple-500/10", text: "text-purple-600 dark:text-purple-400", dot: "bg-purple-500" },
  technology:   { bg: "bg-blue-50 dark:bg-blue-500/10",   text: "text-blue-600 dark:text-blue-400",   dot: "bg-blue-500" },
  "ai":         { bg: "bg-emerald-50 dark:bg-emerald-500/10", text: "text-emerald-600 dark:text-emerald-400", dot: "bg-emerald-500" },
  travel:       { bg: "bg-amber-50 dark:bg-amber-500/10", text: "text-amber-600 dark:text-amber-400", dot: "bg-amber-500" },
  business:     { bg: "bg-slate-100 dark:bg-slate-500/10", text: "text-slate-600 dark:text-slate-400", dot: "bg-slate-500" },
  hospitality:  { bg: "bg-rose-50 dark:bg-rose-500/10",   text: "text-rose-600 dark:text-rose-400",   dot: "bg-rose-500" },
  construction: { bg: "bg-orange-50 dark:bg-orange-500/10", text: "text-orange-600 dark:text-orange-400", dot: "bg-orange-500" },
  ecommerce:    { bg: "bg-teal-50 dark:bg-teal-500/10",   text: "text-teal-600 dark:text-teal-400",   dot: "bg-teal-500" },
};

function getTagColor(tag: string) {
  const key = tag.toLowerCase().replace(/[^a-z]/g, "");
  for (const [k, v] of Object.entries(TAG_COLORS)) {
    if (key.includes(k)) return v;
  }
  return { bg: "bg-primary/5 dark:bg-primary/10", text: "text-primary dark:text-primary-light", dot: "bg-primary" };
}

/* ── Tech stack icon map ── */
const TECH_ICONS: Record<string, string> = {
  "react":       "/icons/icons8-react-30.png",
  "react.js":    "/icons/icons8-react-30.png",
  "reactjs":     "/icons/icons8-react-30.png",
  "react native":"/icons/icons8-react-30.png",
  "node":        "/icons/icons8-nodejs-48.png",
  "node.js":     "/icons/icons8-nodejs-48.png",
  "nodejs":      "/icons/icons8-nodejs-48.png",
  "next":        "/icons/icons8-nextjs-48.png",
  "next.js":     "/icons/icons8-nextjs-48.png",
  "nextjs":      "/icons/icons8-nextjs-48.png",
  "postgresql":  "/icons/icons8-postgres-48.png",
  "postgres":    "/icons/icons8-postgres-48.png",
  "aws":         "/icons/icons8-aws.svg",
  "docker":      "/icons/icons8-docker-50.png",
  "openai":      "/icons/icons8-chatgpt-30.png",
  "chatgpt":     "/icons/icons8-chatgpt-30.png",
};

function getTechIcon(tech: string): string | null {
  return TECH_ICONS[tech.toLowerCase()] ?? null;
}

/* ── Tech pill with icon ── */
function TechPill({ tech, size = "sm" }: { tech: string; size?: "sm" | "md" }) {
  const icon = getTechIcon(tech);
  const isSmall = size === "sm";

  return (
    <span className={`inline-flex items-center gap-1.5 ${isSmall ? "px-2.5 py-0.5" : "px-3 py-1"} ${isSmall ? "text-[10px]" : "text-[11px]"} font-semibold text-[#475569] dark:text-[#94A3B8] bg-[#F1F5F9] dark:bg-[#1E293B] rounded-full border border-[#E2E8F0] dark:border-[#334155]`}>
      {icon && (
        <img src={icon} alt={tech} className={`${isSmall ? "w-3 h-3" : "w-3.5 h-3.5"} object-contain`} />
      )}
      {tech}
    </span>
  );
}

/* ── Scroll-triggered reveal ── */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); io.disconnect(); } },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return { ref, visible };
}

/* ═══════════════════════════════════════════
   Featured Card — the premium showcase
   ═══════════════════════════════════════════ */
function FeaturedCard({ project, index }: { project: Project; index: number }) {
  const { ref, visible } = useReveal();
  const isEven = index % 2 === 0;
  const tagColor = getTagColor(project.tag);

  return (
    <div
      ref={ref}
      className={`transition-all duration-[800ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Stacked cards behind — tilted with faux content */}
      <div className="relative pt-8">
        {/* Back card 2 — furthest back */}
        <div className="absolute inset-x-5 bottom-2 top-0 rounded-[20px] bg-white/60 dark:bg-[#0F172A]/50 border border-[#E2E8F0]/50 dark:border-[#334155]/30 -translate-y-6 rotate-[1.8deg] origin-bottom overflow-hidden">
          <div className="flex items-center gap-3 px-5 pt-3">
            <div className="w-10 h-2.5 rounded-full bg-[#E2E8F0]/80 dark:bg-[#334155]/60" />
            <div className="w-16 h-2.5 rounded-full bg-[#E2E8F0]/60 dark:bg-[#334155]/40" />
            <div className="ml-auto w-6 h-2.5 rounded-full bg-[#E2E8F0]/50 dark:bg-[#334155]/30" />
          </div>
        </div>
        {/* Back card 1 — middle */}
        <div className="absolute inset-x-2.5 bottom-1 top-0 rounded-[20px] bg-white/80 dark:bg-[#0F172A]/70 border border-[#E2E8F0]/70 dark:border-[#334155]/50 -translate-y-3 rotate-[0.7deg] origin-bottom overflow-hidden">
          <div className="flex items-center gap-3 px-5 pt-3">
            <div className="w-12 h-2.5 rounded-full bg-[#E2E8F0] dark:bg-[#334155]/80" />
            <div className="w-20 h-2.5 rounded-full bg-[#E2E8F0]/80 dark:bg-[#334155]/60" />
            <div className="ml-auto w-8 h-2.5 rounded-full bg-primary/15 dark:bg-primary/10" />
          </div>
        </div>

        <Link href={`/projects/${project.slug}`} className="group block relative z-10">
          <div className="rounded-[20px] overflow-hidden bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#1E293B] hover:border-primary/20 dark:hover:border-primary/20 transition-all duration-500 hover:shadow-[0_24px_80px_-16px_rgba(37,99,235,0.1)] dark:hover:shadow-[0_24px_80px_-16px_rgba(37,99,235,0.15)]">

          {/* ── Top row: Text + Screenshot ── */}
          <div className={`flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"}`}>

            {/* Text side (30%) */}
            <div className="w-full lg:w-[30%] flex flex-col justify-center p-7 sm:p-8 lg:p-10">

              {/* Category pill */}
              <div className="mb-6">
                <span className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-[0.08em] ${tagColor.bg} ${tagColor.text}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${tagColor.dot}`} />
                  {project.tag}
                </span>
              </div>

              {/* Metric — HUGE */}
              {project.metric && (
                <div className="mb-7">
                  <p className="text-[48px] sm:text-[56px] lg:text-[64px] font-black text-[#111827] dark:text-white tracking-tighter leading-none">
                    {project.metric}
                  </p>
                  <p className="text-[12px] font-semibold text-muted dark:text-[#64748B] uppercase tracking-wider mt-2">
                    {project.metricLabel}
                  </p>
                </div>
              )}

              {/* Title */}
              <h3 className="text-[20px] sm:text-[24px] font-black text-[#111827] dark:text-white tracking-tight leading-snug mb-4 group-hover:text-primary transition-colors duration-300">
                {project.title}
              </h3>

              {/* Short description */}
              {(project.challenge || project.solution) ? (
                <div className="space-y-3 mb-6">
                  {project.challenge && (
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted dark:text-[#64748B] mb-1">Challenge</p>
                      <p className="text-[12px] leading-relaxed text-body dark:text-[#94A3B8] line-clamp-2">{project.challenge}</p>
                    </div>
                  )}
                  {project.solution && (
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted dark:text-[#64748B] mb-1">Solution</p>
                      <p className="text-[12px] leading-relaxed text-body dark:text-[#94A3B8] line-clamp-2">{project.solution}</p>
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-[13px] leading-relaxed text-body dark:text-[#94A3B8] mb-6 line-clamp-3">
                  {project.description}
                </p>
              )}

              {/* Tech stack pills with icons */}
              {project.techStack && project.techStack.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.techStack.map((tech) => (
                    <TechPill key={tech} tech={tech} size="md" />
                  ))}
                </div>
              )}

              {/* CTA */}
              <span className="inline-flex items-center gap-2 text-[13px] font-bold text-primary group-hover:gap-3.5 transition-all duration-300">
                Read Case Study
                <svg className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </span>
            </div>

            {/* BIG SCREENSHOT (70%) — interactive */}
            <div className="relative w-full lg:w-[70%] h-[320px] sm:h-[400px] lg:h-[520px] overflow-hidden bg-[#F1F5F9] dark:bg-[#1E293B] cursor-pointer">
              {project.image ? (
                <Image
                  src={project.image}
                  alt={project.imageAltText ?? project.imageAlt ?? project.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  sizes="(max-width: 1024px) 100vw, 70vw"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-primary/10 dark:from-primary/10 dark:to-primary/20" />
              )}

              {/* Overlay — fades in on hover */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500" />

              {/* "View Live" button — slides up from center on hover */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                <span className="inline-flex items-center gap-2.5 px-6 py-3 text-[14px] font-bold text-white bg-white/15 backdrop-blur-md rounded-full border border-white/25 shadow-[0_8px_32px_rgba(0,0,0,0.2)] translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                  </svg>
                  View Live
                </span>
              </div>
            </div>
          </div>

          {/* ── Bottom meta — mini cards ── */}
          {(project.timeline || project.client || project.services) && (
            <div className="px-5 sm:px-6 lg:px-8 py-5 border-t border-[#E2E8F0] dark:border-[#1E293B]">
              <div className="flex flex-wrap gap-2.5">
                {project.timeline && (
                  <div className="px-4 py-3 rounded-xl bg-[#F8FAFC] dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155]/60">
                    <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-muted dark:text-[#64748B] mb-1">Timeline</p>
                    <p className="text-[13px] font-bold text-[#111827] dark:text-white">{project.timeline}</p>
                  </div>
                )}
                {project.client && (
                  <div className="px-4 py-3 rounded-xl bg-[#F8FAFC] dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155]/60">
                    <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-muted dark:text-[#64748B] mb-1">Client</p>
                    <p className="text-[13px] font-bold text-[#111827] dark:text-white">{project.client}</p>
                  </div>
                )}
                {project.services && project.services.length > 0 && (
                  <div className="px-4 py-3 rounded-xl bg-[#F8FAFC] dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155]/60">
                    <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-muted dark:text-[#64748B] mb-1">Services</p>
                    <p className="text-[13px] font-bold text-[#111827] dark:text-white">{project.services.join(" · ")}</p>
                  </div>
                )}
              </div>
            </div>
          )}
          </div>
        </Link>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   Compact Card — secondary projects
   ═══════════════════════════════════════════ */
function CompactCard({ project, index }: { project: Project; index: number }) {
  const { ref, visible } = useReveal();
  const tagColor = getTagColor(project.tag);

  return (
    <div
      ref={ref}
      className={`transition-all duration-[800ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      style={{ transitionDelay: `${(index + 2) * 120}ms` }}
    >
      <Link href={`/projects/${project.slug}`} className="group block h-full">
        <div className="relative h-full rounded-[20px] overflow-hidden bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#1E293B] hover:border-primary/20 dark:hover:border-primary/20 transition-all duration-500 hover:shadow-[0_16px_48px_-12px_rgba(37,99,235,0.1)] dark:hover:shadow-[0_16px_48px_-12px_rgba(37,99,235,0.15)]">

          {/* Image — interactive */}
          <div className="relative h-[220px] sm:h-[240px] overflow-hidden bg-[#F1F5F9] dark:bg-[#1E293B] cursor-pointer">
            {project.image ? (
              <Image
                src={project.image}
                alt={project.imageAltText ?? project.imageAlt ?? project.title}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-primary/10 dark:from-primary/10 dark:to-primary/20" />
            )}

            {/* Overlay — fades in on hover */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500" />

            {/* Category pill */}
            <div className="absolute top-4 left-4">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.08em] backdrop-blur-md border border-white/20 ${tagColor.bg} ${tagColor.text}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${tagColor.dot}`} />
                {project.tag}
              </span>
            </div>

            {/* Metric pill */}
            {project.metric && (
              <div className="absolute bottom-4 right-4 bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm border border-[#E2E8F0]/60 dark:border-[#334155]/60">
                <span className="text-[15px] font-black text-primary">{project.metric}</span>
                <span className="text-[10px] font-semibold text-muted dark:text-[#64748B] ml-1.5">{project.metricLabel}</span>
              </div>
            )}

            {/* "View Live" — appears centered on hover */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
              <span className="inline-flex items-center gap-2 px-5 py-2.5 text-[12px] font-bold text-white bg-white/15 backdrop-blur-md rounded-full border border-white/25 shadow-[0_8px_32px_rgba(0,0,0,0.2)] translate-y-3 group-hover:translate-y-0 transition-transform duration-500">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
                View Live
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 sm:p-7">
            <h4 className="text-lg font-black text-[#111827] dark:text-white tracking-tight mb-3 group-hover:text-primary transition-colors duration-300">
              {project.title}
            </h4>

            <p className="text-[13px] leading-relaxed text-body dark:text-[#94A3B8] mb-5 line-clamp-2">
              {project.description}
            </p>

            {/* Tech stack with icons */}
            {project.techStack && project.techStack.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-5">
                {project.techStack.slice(0, 4).map((tech) => (
                  <TechPill key={tech} tech={tech} size="sm" />
                ))}
                {project.techStack.length > 4 && (
                  <span className="px-2.5 py-0.5 text-[10px] font-semibold text-muted dark:text-[#64748B]">
                    +{project.techStack.length - 4}
                  </span>
                )}
              </div>
            )}

            <span className="inline-flex items-center gap-2 text-[12px] font-bold text-primary group-hover:gap-3 transition-all duration-300">
              Read Case Study
              <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
}

/* ═══════════════════════════════════════════
   Main Section
   ═══════════════════════════════════════════ */
export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loaded, setLoaded] = useState(false);
  const headerReveal = useReveal();

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(
          `${API_BASE_URL}/api/v1/projects?limit=4&sort=-priority,-createdAt&fields=slug,tag,title,description,metric,metricLabel,image,color,challenge,solution,techStack,client,timeline,services`
        );
        const data = await res.json();
        setProjects(data.data || []);
      } catch {
        // API not reachable
      } finally {
        setLoaded(true);
      }
    }
    load();
  }, []);

  const featured = projects.slice(0, 2);
  const secondary = projects.slice(2, 4);

  return (
    <section id="projects" className="w-full bg-white dark:bg-navy py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">

        {/* ── Section Header ── */}
        <div
          ref={headerReveal.ref}
          className={`mb-16 md:mb-24 transition-all duration-[800ms] ease-out ${headerReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                <span className="text-[11px] font-semibold tracking-[0.1em] uppercase text-muted dark:text-[#94A3B8]">
                  Selected Work
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-[48px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.08] mb-4">
                Software that delivered
                <br />
                <span className="text-primary">real business results.</span>
              </h2>

              <p className="text-[15px] text-muted dark:text-[#64748B] max-w-md leading-relaxed">
                Every project ships with a measurable outcome. Here&apos;s the proof.
              </p>
            </div>

            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 px-6 py-3 text-[13px] font-bold text-primary border-2 border-primary/20 dark:border-primary/30 rounded-full hover:bg-primary hover:text-white transition-all duration-300 shrink-0"
            >
              View all projects
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>
        </div>

        {/* ── Content ── */}
        {!loaded ? (
          <div className="flex items-center justify-center py-28">
            <div className="w-7 h-7 border-[3px] border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : projects.length === 0 ? (
          /* ── Empty state ── */
          <div className="text-center py-24 bg-[#F8FAFC] dark:bg-[#1E293B] rounded-3xl border border-[#E2E8F0] dark:border-[#334155]">
            <div className="w-16 h-16 bg-primary/10 dark:bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 7.5h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
              </svg>
            </div>
            <h3 className="text-xl font-black text-[#111827] dark:text-white mb-3">
              Projects coming soon
            </h3>
            <p className="text-[14px] text-muted dark:text-[#94A3B8] font-medium max-w-md mx-auto mb-8 leading-relaxed">
              We&apos;re putting the finishing touches on our case studies. Check back soon to see the results we&apos;ve driven.
            </p>
            <Link
              href="/start-project"
              className="inline-flex items-center px-7 py-3.5 text-[13px] font-bold text-white bg-primary rounded-full hover:bg-primary-dark transition-colors shadow-[0_4px_20px_-4px_rgba(37,99,235,0.4)]"
            >
              Start Your Project
              <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>
        ) : (
          <div className="space-y-10 md:space-y-14">
            {/* Featured projects — alternating layout */}
            {featured.map((project, i) => (
              <FeaturedCard key={project._id} project={project} index={i} />
            ))}

            {/* Secondary projects — compact 2-col grid */}
            {secondary.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-7 md:gap-8">
                {secondary.map((project, i) => (
                  <CompactCard key={project._id} project={project} index={i} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── Bottom CTA ── */}
        {loaded && projects.length > 0 && (
          <div className="mt-20 text-center">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-3 px-9 py-4 text-[13px] font-bold text-[#111827] dark:text-white border-2 border-[#E2E8F0] dark:border-[#334155] rounded-full hover:border-primary hover:text-primary dark:hover:border-primary dark:hover:text-primary transition-all duration-300"
            >
              Explore All Projects
              <svg className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
