"use client";

import Image from "next/image";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useEffect, useMemo, useState, useRef } from "react";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "https://api.waglogy.com";
const jakarta = { fontFamily: "var(--font-jakarta), sans-serif" };

export interface Project {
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
  liveUrl?: string;
}

/* ═══════════════════════════════════════════
   Shared helpers
   ═══════════════════════════════════════════ */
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
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold text-body dark:text-[#94A3B8] bg-bg-secondary dark:bg-[#1E293B] rounded-full border border-border dark:border-[#334155]">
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

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  );
}

/* ═══════════════════════════════════════════
   HERO
   ═══════════════════════════════════════════ */
function ProjectsHero() {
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
        <div className="hero-fade-up flex items-center gap-3 mb-6">
          <div className="w-1 h-4 bg-primary rounded-full" />
          <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-muted dark:text-[#94A3B8]" style={jakarta}>
            Our work
          </span>
        </div>

        <h1 className="hero-fade-up hero-delay-1 hero-headline font-extrabold text-navy dark:text-white max-w-[15ch]" style={jakarta}>
          Real products, built for{" "}
          <span className="relative inline-block text-primary">
            real businesses.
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
          Every project here is live and in the hands of real users. Take a look
          at what we&apos;ve designed, built, and shipped — then imagine yours next.
        </p>

        <div className="hero-fade-up hero-delay-3 flex flex-col sm:flex-row gap-3 sm:gap-4 mt-9">
          <a
            href="#all-projects"
            className="group inline-flex items-center justify-center gap-2 h-[54px] px-8 text-[15px] font-semibold text-white bg-primary rounded-full shadow-[0_10px_30px_rgba(37,99,235,0.22)] hover:bg-primary-dark hover:shadow-[0_12px_34px_rgba(37,99,235,0.32)] hover:-translate-y-[2px] active:translate-y-0 transition-all duration-[250ms]"
          >
            Explore the work
            <Arrow className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center h-[54px] px-8 text-[15px] font-semibold text-navy dark:text-white border border-border dark:border-[#334155] rounded-full bg-white/60 dark:bg-[#1E293B]/50 backdrop-blur-sm hover:border-primary hover:text-primary dark:hover:text-primary-light hover:-translate-y-[2px] active:translate-y-0 transition-all duration-[250ms]"
          >
            Start a project
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   FEATURED CARD (wide — the first/top project)
   ═══════════════════════════════════════════ */
function FeaturedCard({ project }: { project: Project }) {
  const { ref, visible } = useReveal(0.12);
  return (
    <div
      ref={ref}
      className={`mb-6 md:mb-7 transition-all duration-[800ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
    >
      <Link
        href={`/projects/${project.slug}`}
        className="group grid grid-cols-1 lg:grid-cols-2 rounded-3xl overflow-hidden bg-white dark:bg-[#0F172A] border border-border dark:border-[#1E293B] hover:border-primary/40 hover:shadow-[0_30px_80px_-30px_rgba(37,99,235,0.3)] transition-all duration-500"
      >
        {/* Image */}
        <div className="relative h-[260px] sm:h-[340px] lg:h-auto lg:min-h-[380px] overflow-hidden bg-neutral-100 dark:bg-[#1E293B]">
          {project.image ? (
            <Image
              src={project.image}
              alt={project.imageAltText ?? project.imageAlt ?? project.title}
              fill
              priority
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              sizes="(max-width: 1024px) 100vw, 600px"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary/25" />
          )}
        </div>

        {/* Content */}
        <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary mb-4">Featured project</span>
          <h3 className="text-[26px] sm:text-[32px] font-extrabold text-navy dark:text-white tracking-[-0.02em] leading-tight mb-4 group-hover:text-primary transition-colors duration-300" style={jakarta}>
            {project.title}
          </h3>
          <p className="text-[15px] leading-relaxed text-body dark:text-[#94A3B8] mb-6 max-w-lg">
            {project.description}
          </p>

          {project.metric && (
            <div className="flex items-baseline gap-2 mb-6">
              <span className="text-[32px] font-extrabold text-primary leading-none" style={jakarta}>{project.metric}</span>
              <span className="text-[13px] font-medium text-muted dark:text-[#94A3B8]">{project.metricLabel}</span>
            </div>
          )}

          {project.techStack && project.techStack.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-7">
              {project.techStack.slice(0, 6).map((tech) => (
                <TechPill key={tech} tech={tech} />
              ))}
            </div>
          )}

          <span className="inline-flex items-center gap-2 text-[14px] font-bold text-primary group-hover:gap-3.5 transition-all duration-300">
            View case study
            <Arrow className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
          </span>
        </div>
      </Link>
    </div>
  );
}

/* ═══════════════════════════════════════════
   PROJECT CARD (grid)
   ═══════════════════════════════════════════ */
function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { ref, visible } = useReveal();

  return (
    <div
      ref={ref}
      className={`transition-all duration-[700ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      style={{ transitionDelay: `${(index % 3) * 80}ms` }}
    >
      <Link href={`/projects/${project.slug}`} className="group flex flex-col h-full rounded-2xl overflow-hidden bg-white dark:bg-[#0F172A] border border-border dark:border-[#1E293B] hover:border-primary/40 hover:-translate-y-1 transition-all duration-400 hover:shadow-[0_24px_60px_-24px_rgba(37,99,235,0.25)]">
        <div className="relative h-[220px] sm:h-[230px] overflow-hidden bg-neutral-100 dark:bg-[#1E293B]">
          {project.image ? (
            <Image
              src={project.image}
              alt={project.imageAltText ?? project.imageAlt ?? project.title}
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary/20" />
          )}
        </div>

        <div className="p-6 sm:p-7 flex flex-col flex-1">
          <h3 className="text-[18px] font-extrabold text-navy dark:text-white tracking-[-0.01em] mb-2.5 group-hover:text-primary transition-colors duration-300" style={jakarta}>
            {project.title}
          </h3>
          <p className="text-[13.5px] leading-relaxed text-body dark:text-[#94A3B8] mb-5 line-clamp-2">
            {project.description}
          </p>

          {project.techStack && project.techStack.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-5">
              {project.techStack.slice(0, 4).map((tech) => (
                <TechPill key={tech} tech={tech} />
              ))}
              {project.techStack.length > 4 && (
                <span className="px-2 py-1 text-[11px] font-semibold text-muted dark:text-[#94A3B8]">
                  +{project.techStack.length - 4}
                </span>
              )}
            </div>
          )}

          <span className="mt-auto inline-flex items-center gap-2 text-[13px] font-bold text-primary group-hover:gap-3 transition-all duration-300">
            View project
            <Arrow className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
          </span>
        </div>
      </Link>
    </div>
  );
}

/* ═══════════════════════════════════════════
   PROJECT GRID (API)
   ═══════════════════════════════════════════ */
function ProjectGrid({ initialProjects }: { initialProjects: Project[] }) {
  // Server-rendered list; the browser only fetches if the server had none.
  const hasInitial = initialProjects.length > 0;
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [loading, setLoading] = useState(!hasInitial);
  const [activeTag, setActiveTag] = useState("All");
  const { ref: headerRef, visible: headerVisible } = useReveal();

  useEffect(() => {
    if (hasInitial) return;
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
  }, [hasInitial]);

  const tags = useMemo(() => {
    const set = new Set(projects.map((p) => p.tag).filter(Boolean));
    return ["All", ...Array.from(set)];
  }, [projects]);

  const filtered = useMemo(
    () => (activeTag === "All" ? projects : projects.filter((p) => p.tag === activeTag)),
    [projects, activeTag]
  );

  return (
    <section id="all-projects" className="w-full bg-bg-secondary dark:bg-[#0B1120] py-24 md:py-32 overflow-hidden scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div
          ref={headerRef}
          className={`mb-12 md:mb-14 transition-all duration-[800ms] ease-out ${headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-4 bg-primary rounded-full" />
            <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-muted dark:text-[#94A3B8]" style={jakarta}>
              The portfolio
            </span>
          </div>
          <h2 className="text-[34px] sm:text-[44px] md:text-[52px] font-extrabold text-navy dark:text-white tracking-[-0.03em] leading-[1.05]" style={jakarta}>
            Products we&apos;ve <span className="text-primary">shipped.</span>
          </h2>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-2xl overflow-hidden border border-border dark:border-[#1E293B]">
                <div className="h-[220px] skeleton-shimmer" />
                <div className="p-6 space-y-3">
                  <div className="h-4 w-2/3 rounded skeleton-shimmer" />
                  <div className="h-3 w-full rounded skeleton-shimmer" />
                  <div className="h-3 w-4/5 rounded skeleton-shimmer" />
                </div>
              </div>
            ))}
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-24 bg-white dark:bg-[#0F172A] rounded-3xl border border-border dark:border-[#1E293B]">
            <h3 className="text-xl font-extrabold text-navy dark:text-white mb-3" style={jakarta}>More case studies coming soon</h3>
            <p className="text-[14px] text-muted dark:text-[#94A3B8] max-w-md mx-auto mb-8 leading-relaxed">
              We&apos;re documenting the results we&apos;ve driven for our clients. Check back soon.
            </p>
            <Link href="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 text-[13px] font-bold text-white bg-primary rounded-full hover:bg-primary-dark transition-colors">
              Start a project
              <Arrow className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <>
            {tags.length > 2 && (
              <div className="flex flex-wrap items-center gap-2.5 mb-10 md:mb-12">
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
                          : "bg-white dark:bg-[#0F172A] text-body dark:text-[#94A3B8] border-border dark:border-[#334155] hover:border-primary/50 hover:text-primary"
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Featured first project */}
            {filtered.length > 0 && <FeaturedCard key={filtered[0]._id} project={filtered[0]} />}

            {/* Rest of the grid */}
            {filtered.length > 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
                {filtered.slice(1).map((project, i) => (
                  <ProjectCard key={project._id} project={project} index={i} />
                ))}
              </div>
            )}

            {filtered.length === 0 && (
              <p className="text-center py-16 text-[14px] text-muted dark:text-[#94A3B8]">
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
   CLOSING CTA
   ═══════════════════════════════════════════ */
function ClosingCTA() {
  const { ref, visible } = useReveal();
  return (
    <section className="w-full bg-bg dark:bg-navy py-24 md:py-28 overflow-hidden">
      <div className="max-w-[1100px] mx-auto px-5 md:px-8">
        <div
          ref={ref}
          className={`relative overflow-hidden rounded-3xl border border-border dark:border-[#1E293B] bg-white dark:bg-[#0F172A] p-10 md:p-14 text-center transition-all duration-[800ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.05] to-transparent dark:from-primary/[0.09] pointer-events-none" />
          <div className="relative">
            <h2 className="text-[28px] sm:text-[36px] md:text-[42px] font-extrabold text-navy dark:text-white tracking-[-0.02em] leading-[1.1] mb-4" style={jakarta}>
              Want your product on this page?
            </h2>
            <p className="text-[15px] md:text-[16px] text-body dark:text-[#94A3B8] max-w-xl mx-auto leading-relaxed mb-9">
              Tell us what you&apos;re building. You&apos;ll talk straight to the founders —
              no sales team, no pitch, just an honest conversation about how to make it real.
            </p>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 h-[54px] px-8 text-[15px] font-semibold text-white bg-primary rounded-full hover:bg-primary-dark hover:-translate-y-[2px] transition-all duration-300 shadow-[0_12px_34px_-8px_rgba(37,99,235,0.5)]"
            >
              Start a project
              <Arrow className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   PAGE
   ═══════════════════════════════════════════ */
export default function ProjectsView({ initialProjects }: { initialProjects: Project[] }) {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col pt-[72px]">
        <ProjectsHero />
        <ProjectGrid initialProjects={initialProjects} />
        <ClosingCTA />
      </main>
      <Footer />
    </>
  );
}
