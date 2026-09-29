"use client";

import Image from "next/image";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useEffect, useState, use } from "react";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "https://api.waglogy.com";
const jakarta = { fontFamily: "var(--font-jakarta), sans-serif" };

interface Project {
  title: string;
  tag: string;
  heroImage: string;
  heroImageAlt?: string;
  heroImageAltText?: string;
  imageAltText?: string;
  client: string;
  timeline: string;
  year: string;
  services: string[];
  liveUrl: string;
  overview: string;
  challenge: string;
  solution: string;
  results: { metric: string; label: string }[];
  techStack: string[];
  testimonial: { quote: string; author: string; role: string };
  galleryImages: string[];
}

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  );
}

function ExternalIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
    </svg>
  );
}

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`${API_BASE_URL}/api/v1/projects/slug/${slug}`);
        if (!res.ok) {
          setNotFound(true);
          return;
        }
        const data = await res.json();
        setProject(data.data);
      } catch {
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [slug]);

  if (loading) {
    return (
      <>
        <Header />
        <main className="pt-28 pb-20 min-h-screen flex items-center justify-center bg-bg dark:bg-navy">
          <div className="w-7 h-7 border-[3px] border-primary border-t-transparent rounded-full animate-spin" />
        </main>
        <Footer />
      </>
    );
  }

  if (notFound || !project) {
    return (
      <>
        <Header />
        <main className="pt-28 pb-20 min-h-screen flex items-center justify-center bg-bg dark:bg-navy">
          <div className="text-center px-6">
            <h1 className="text-3xl font-extrabold text-navy dark:text-white mb-4" style={jakarta}>Project not found</h1>
            <p className="text-muted dark:text-[#94A3B8] mb-8">The project you&apos;re looking for doesn&apos;t exist.</p>
            <Link href="/projects" className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
              <span className="rotate-180"><Arrow className="w-4 h-4" /></span> Back to all projects
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const meta = [
    { label: "Client", value: project.client },
    { label: "Timeline", value: project.timeline },
    { label: "Year", value: project.year },
    { label: "Services", value: project.services?.join(", ") },
  ].filter((m) => m.value);

  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col pt-[72px] bg-bg dark:bg-navy">

        {/* ── Hero ── */}
        <section className="relative w-full overflow-hidden">
          <div
            className="absolute inset-0 dark:hidden pointer-events-none"
            style={{ background: "linear-gradient(180deg, #FFFFFF 0%, #F8FBFF 100%)" }}
          />
          <div className="relative z-10 max-w-[1180px] mx-auto px-5 md:px-10 lg:px-12 pt-10 md:pt-14 pb-10 md:pb-12">
            <Link href="/projects" className="group inline-flex items-center gap-2 text-[13px] font-semibold text-muted dark:text-[#94A3B8] hover:text-primary transition-colors mb-8">
              <span className="rotate-180 group-hover:-translate-x-0.5 transition-transform"><Arrow className="w-4 h-4" /></span>
              All projects
            </Link>

            <div className="flex items-center gap-2.5 mb-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.12em] bg-primary/10 text-primary">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                {project.tag}
              </span>
            </div>

            <h1 className="text-[36px] sm:text-[48px] md:text-[60px] font-extrabold text-navy dark:text-white tracking-[-0.03em] leading-[1.03] max-w-[18ch]" style={jakarta}>
              {project.title}
            </h1>

            {/* Meta + live link */}
            <div className="mt-8 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
              <div className="flex flex-wrap gap-x-10 gap-y-4">
                {meta.map((m) => (
                  <div key={m.label}>
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted dark:text-[#94A3B8] mb-1">{m.label}</p>
                    <p className="text-[14px] font-bold text-navy dark:text-white max-w-[240px]">{m.value}</p>
                  </div>
                ))}
              </div>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group shrink-0 inline-flex items-center gap-2 h-[50px] px-6 text-[14px] font-semibold text-white bg-primary rounded-full hover:bg-primary-dark hover:-translate-y-[1px] transition-all duration-300 shadow-[0_10px_30px_-8px_rgba(37,99,235,0.45)]"
                >
                  Visit live site
                  <ExternalIcon className="w-4 h-4" />
                </a>
              )}
            </div>

            {/* Hero image */}
            {project.heroImage && (
              <div className="mt-10 md:mt-12 relative rounded-3xl overflow-hidden border border-border dark:border-[#1E293B] aspect-[16/9] bg-bg-secondary dark:bg-[#1E293B]">
                <Image
                  src={project.heroImage}
                  alt={project.heroImageAltText ?? project.heroImageAlt ?? project.title}
                  fill
                  priority
                  className="object-contain"
                  sizes="(max-width: 1180px) 100vw, 1180px"
                />
              </div>
            )}
          </div>
        </section>

        {/* ── Overview ── */}
        {project.overview && (
          <section className="w-full bg-bg dark:bg-navy py-16 md:py-24">
            <div className="max-w-[820px] mx-auto px-5 md:px-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-4 bg-primary rounded-full" />
                <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-muted dark:text-[#94A3B8]" style={jakarta}>Overview</span>
              </div>
              <p className="text-[18px] md:text-[21px] leading-[1.7] text-navy dark:text-[#E2E8F0] font-medium" style={jakarta}>
                {project.overview}
              </p>
            </div>
          </section>
        )}

        {/* ── Challenge & Solution ── */}
        {(project.challenge || project.solution) && (
          <section className="w-full bg-bg-secondary dark:bg-[#0B1120] py-16 md:py-24">
            <div className="max-w-[1080px] mx-auto px-5 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {project.challenge && (
                <div className="rounded-2xl bg-white dark:bg-[#0F172A] border border-border dark:border-[#1E293B] p-8">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                    <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-[20px] font-extrabold text-navy dark:text-white mb-3" style={jakarta}>The challenge</h3>
                  <p className="text-[14.5px] text-body dark:text-[#94A3B8] leading-relaxed">{project.challenge}</p>
                </div>
              )}
              {project.solution && (
                <div className="rounded-2xl bg-white dark:bg-[#0F172A] border border-border dark:border-[#1E293B] p-8">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                    <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <h3 className="text-[20px] font-extrabold text-navy dark:text-white mb-3" style={jakarta}>Our solution</h3>
                  <p className="text-[14.5px] text-body dark:text-[#94A3B8] leading-relaxed">{project.solution}</p>
                </div>
              )}
            </div>
          </section>
        )}

        {/* ── Results ── */}
        {project.results && project.results.length > 0 && (
          <section className="w-full bg-navy dark:bg-[#0B1120] py-16 md:py-24">
            <div className="max-w-[1080px] mx-auto px-5 md:px-8">
              <div className="flex items-center gap-3 mb-10 justify-center">
                <div className="w-1 h-4 bg-primary-light rounded-full" />
                <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#94A3B8]" style={jakarta}>The results</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {project.results.map((r) => (
                  <div key={r.label} className="text-center">
                    <p className="text-[40px] md:text-[48px] font-extrabold text-primary-light leading-none mb-2" style={jakarta}>{r.metric}</p>
                    <p className="text-[13px] font-medium text-[#94A3B8]">{r.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── Gallery ── */}
        {project.galleryImages && project.galleryImages.length > 0 && (
          <section className="w-full bg-bg dark:bg-navy py-16 md:py-24">
            <div className="max-w-[1180px] mx-auto px-5 md:px-8">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-1 h-4 bg-primary rounded-full" />
                <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-muted dark:text-[#94A3B8]" style={jakarta}>Gallery</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                {project.galleryImages.map((img, i) => (
                  <div key={i} className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-border dark:border-[#1E293B] bg-bg-secondary dark:bg-[#1E293B]">
                    <Image src={img} alt={`${project.title} screenshot ${i + 1}`} fill className="object-contain" sizes="(max-width: 768px) 100vw, 50vw" />
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── Tech Stack ── */}
        {project.techStack && project.techStack.length > 0 && (
          <section className="w-full bg-bg-secondary dark:bg-[#0B1120] py-16 md:py-24">
            <div className="max-w-[820px] mx-auto px-5 md:px-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-4 bg-primary rounded-full" />
                <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-muted dark:text-[#94A3B8]" style={jakarta}>Built with</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {project.techStack.map((tech) => (
                  <span key={tech} className="px-4 py-2 text-[13px] font-semibold text-navy dark:text-white bg-white dark:bg-[#0F172A] rounded-full border border-border dark:border-[#334155]">{tech}</span>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── Testimonial ── */}
        {project.testimonial?.quote && (
          <section className="w-full bg-bg dark:bg-navy py-16 md:py-24">
            <div className="max-w-[820px] mx-auto px-5 md:px-8 text-center">
              <blockquote className="text-[22px] sm:text-[28px] md:text-[32px] font-bold text-navy dark:text-white tracking-[-0.02em] leading-[1.4] mb-8" style={jakarta}>
                <span className="text-primary">“</span>{project.testimonial.quote}<span className="text-primary">”</span>
              </blockquote>
              <p className="text-[15px] font-extrabold text-navy dark:text-white" style={jakarta}>{project.testimonial.author}</p>
              {project.testimonial.role && (
                <p className="text-[13px] text-muted dark:text-[#94A3B8] mt-1">{project.testimonial.role}</p>
              )}
            </div>
          </section>
        )}

        {/* ── CTA ── */}
        <section className="w-full bg-bg-secondary dark:bg-[#0B1120] py-20 md:py-24">
          <div className="max-w-[900px] mx-auto px-5 md:px-8">
            <div className="relative overflow-hidden rounded-3xl border border-border dark:border-[#1E293B] bg-white dark:bg-[#0F172A] p-10 md:p-14 text-center">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.05] to-transparent dark:from-primary/[0.09] pointer-events-none" />
              <div className="relative">
                <h2 className="text-[28px] sm:text-[34px] font-extrabold text-navy dark:text-white tracking-[-0.02em] mb-4" style={jakarta}>
                  Want something like this?
                </h2>
                <p className="text-[15px] text-body dark:text-[#94A3B8] max-w-lg mx-auto leading-relaxed mb-9">
                  Tell us what you&apos;re building — you&apos;ll talk straight to the founders. No sales team, no pitch.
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
      </main>
      <Footer />
    </>
  );
}
