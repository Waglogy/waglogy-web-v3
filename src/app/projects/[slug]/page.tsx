"use client";

import Image from "next/image";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useEffect, useState, use } from "react";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "https://api.waglogy.com";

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
        <main className="pt-28 pb-20 min-h-screen flex items-center justify-center">
          <div className="w-6 h-6 border-2 border-primary-200 border-t-transparent rounded-full animate-spin" />
        </main>
        <Footer />
      </>
    );
  }

  if (notFound || !project) {
    return (
      <>
        <Header />
        <main className="pt-28 pb-20 min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-black text-neutral-600 dark:text-white mb-4">Project Not Found</h1>
            <p className="text-neutral-300 dark:text-neutral-200 mb-8">The project you&apos;re looking for doesn&apos;t exist.</p>
            <Link href="/#projects" className="text-primary-200 font-bold hover:text-primary-300 transition-colors">← Back to Projects</Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="pt-20">
        {/* Hero */}
        {project.heroImage ? (
          <section className="relative h-[50vh] md:h-[60vh] w-full">
            <Image src={project.heroImage} alt={project.heroImageAltText ?? project.heroImageAlt ?? project.title} fill className="object-cover" priority sizes="100vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 max-w-7xl mx-auto">
              <Link href="/#projects" className="text-sm font-bold text-white/60 hover:text-white transition-colors mb-4 inline-flex items-center gap-2">← Back to Projects</Link>
              <p className="text-xs font-bold uppercase tracking-widest text-primary-200 mb-3">{project.tag}</p>
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-white tracking-tight">{project.title}</h1>
            </div>
          </section>
        ) : (
          <section className="w-full bg-white dark:bg-neutral-600 pt-10 pb-14 md:pt-14 md:pb-20 border-b border-neutral-50 dark:border-neutral-500">
            <div className="max-w-7xl mx-auto px-6">
              <Link href="/#projects" className="text-sm font-bold text-neutral-200 dark:text-neutral-200 hover:text-primary-200 transition-colors mb-6 inline-flex items-center gap-2">← Back to Projects</Link>
              <p className="text-xs font-bold uppercase tracking-widest text-primary-200 mb-3">{project.tag}</p>
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-neutral-600 dark:text-white tracking-tight">{project.title}</h1>
            </div>
          </section>
        )}

        {/* Info Bar */}
        <section className="w-full bg-white dark:bg-neutral-600 border-b border-neutral-50 dark:border-neutral-500">
          <div className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <p className="text-xs font-bold text-neutral-200 dark:text-neutral-200 uppercase tracking-wider mb-1">Client</p>
              <p className="text-sm font-bold text-neutral-600 dark:text-white">{project.client}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-neutral-200 dark:text-neutral-200 uppercase tracking-wider mb-1">Timeline</p>
              <p className="text-sm font-bold text-neutral-600 dark:text-white">{project.timeline}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-neutral-200 dark:text-neutral-200 uppercase tracking-wider mb-1">Year</p>
              <p className="text-sm font-bold text-neutral-600 dark:text-white">{project.year}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-neutral-200 dark:text-neutral-200 uppercase tracking-wider mb-1">Services</p>
              <p className="text-sm font-bold text-neutral-600 dark:text-white">{project.services?.join(", ")}</p>
            </div>
          </div>
        </section>

        {/* Overview */}
        {project.overview && (
          <section className="w-full bg-white dark:bg-neutral-600 py-14 md:py-20">
            <div className="max-w-4xl mx-auto px-6">
              <h2 className="text-2xl md:text-3xl font-black text-neutral-600 dark:text-white mb-6">Overview</h2>
              <p className="text-base md:text-lg text-neutral-400 dark:text-neutral-100 leading-relaxed font-medium">{project.overview}</p>
            </div>
          </section>
        )}

        {/* Challenge & Solution */}
        {(project.challenge || project.solution) && (
          <section className="w-full bg-neutral-50 dark:bg-neutral-500 py-14 md:py-20">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10">
              {project.challenge && (
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="w-8 h-8 rounded-lg bg-accent-200/10 dark:bg-accent-200/20 flex items-center justify-center">
                      <svg className="w-4 h-4 text-accent-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </span>
                    <h3 className="text-xl font-black text-neutral-600 dark:text-white">The Challenge</h3>
                  </div>
                  <p className="text-neutral-400 dark:text-neutral-100 leading-relaxed font-medium">{project.challenge}</p>
                </div>
              )}
              {project.solution && (
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="w-8 h-8 rounded-lg bg-primary-200/10 dark:bg-primary-200/20 flex items-center justify-center">
                      <svg className="w-4 h-4 text-primary-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                      </svg>
                    </span>
                    <h3 className="text-xl font-black text-neutral-600 dark:text-white">Our Solution</h3>
                  </div>
                  <p className="text-neutral-400 dark:text-neutral-100 leading-relaxed font-medium">{project.solution}</p>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Results */}
        {project.results && project.results.length > 0 && (
          <section className="w-full bg-neutral-600 py-14 md:py-20">
            <div className="max-w-7xl mx-auto px-6">
              <h2 className="text-2xl md:text-3xl font-black text-white mb-10 text-center">Results</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {project.results.map((r) => (
                  <div key={r.label} className="text-center">
                    <p className="text-3xl md:text-4xl font-black text-primary-200 mb-2">{r.metric}</p>
                    <p className="text-sm font-medium text-neutral-200">{r.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Gallery */}
        {project.galleryImages && project.galleryImages.length > 0 && (
          <section className="w-full bg-white dark:bg-neutral-600 py-14 md:py-20">
            <div className="max-w-7xl mx-auto px-6">
              <h2 className="text-2xl md:text-3xl font-black text-neutral-600 dark:text-white mb-8">Project Gallery</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {project.galleryImages.map((img, i) => (
                  <div key={i} className="relative h-56 md:h-64 rounded-xl overflow-hidden">
                    <Image src={img} alt={`${project.title} screenshot ${i + 1}`} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Tech Stack */}
        {project.techStack && project.techStack.length > 0 && (
          <section className="w-full bg-neutral-50 dark:bg-neutral-500 py-14 md:py-20">
            <div className="max-w-4xl mx-auto px-6">
              <h2 className="text-2xl md:text-3xl font-black text-neutral-600 dark:text-white mb-6">Tech Stack</h2>
              <div className="flex flex-wrap gap-3">
                {project.techStack.map((tech) => (
                  <span key={tech} className="px-4 py-2 text-sm font-bold text-neutral-500 dark:text-white bg-white dark:bg-neutral-600 rounded-lg border border-neutral-100 dark:border-neutral-500">{tech}</span>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Testimonial */}
        {project.testimonial?.quote && (
          <section className="w-full bg-white dark:bg-neutral-600 py-14 md:py-20">
            <div className="max-w-4xl mx-auto px-6 text-center">
              <svg className="w-10 h-10 text-primary-200/30 mx-auto mb-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              <blockquote className="text-lg md:text-xl text-neutral-500 dark:text-neutral-100 font-medium leading-relaxed italic mb-6">
                &ldquo;{project.testimonial.quote}&rdquo;
              </blockquote>
              <p className="font-black text-neutral-600 dark:text-white">{project.testimonial.author}</p>
              <p className="text-sm text-neutral-300 dark:text-neutral-200 font-medium">{project.testimonial.role}</p>
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="w-full bg-primary-600 py-14 md:py-20">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-2xl md:text-3xl font-black text-white mb-4">Want results like these?</h2>
            <p className="text-primary-100 font-medium mb-8 max-w-xl mx-auto">
              Let&apos;s discuss how we can build something that drives real growth for your business.
            </p>
            <Link href="/start-project" className="inline-flex items-center px-8 py-4 text-base font-bold text-primary-600 bg-white rounded-full hover:bg-primary-200 hover:text-white transition-colors">
              Start Your Project →
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
