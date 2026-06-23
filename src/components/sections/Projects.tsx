"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useCallback } from "react";
import { useInView } from "@/lib/hooks/useInView";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "https://api.waglogy.com";

interface Project {
  _id: string;
  slug: string;
  tag: string;
  title: string;
  description: string;
  metric: string;
  metricLabel: string;
  image: string;
  galleryImages: string[];
  color: "primary" | "accent";
}

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [current, setCurrent] = useState(0);
  const [activeImage, setActiveImage] = useState<string | null>(null);
  const [transitioning, setTransitioning] = useState(false);
  const { ref: sectionRef, isInView } = useInView({ threshold: 0.1 });

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(
          `${API_BASE_URL}/api/v1/projects?limit=8&sort=-priority,-createdAt&fields=slug,tag,title,description,metric,metricLabel,image,galleryImages,color`
        );
        const data = await res.json();
        setProjects(data.data || []);
      } catch {
        // API unavailable
      } finally {
        setLoaded(true);
      }
    }
    load();
  }, []);

  const goTo = useCallback(
    (index: number) => {
      if (transitioning || index === current) return;
      setTransitioning(true);
      setTimeout(() => {
        setCurrent(index);
        setActiveImage(null);
        setTimeout(() => setTransitioning(false), 50);
      }, 250);
    },
    [current, transitioning]
  );

  const prev = useCallback(() => {
    goTo(current === 0 ? projects.length - 1 : current - 1);
  }, [current, projects.length, goTo]);

  const next = useCallback(() => {
    goTo(current === projects.length - 1 ? 0 : current + 1);
  }, [current, projects.length, goTo]);

  const project = projects[current];

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="w-full bg-white dark:bg-[#0a0a0a] pt-20 md:pt-28 pb-10 md:pb-14 relative"
    >
      {/* Grid lines */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="max-w-[1400px] mx-auto h-full relative">
          <div className="absolute left-[33.33%] top-0 bottom-0 w-px bg-neutral-50 dark:bg-white/5" />
          <div className="absolute left-[66.66%] top-0 bottom-0 w-px bg-neutral-50 dark:bg-white/5" />
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-5 md:px-8 relative z-10">
        {/* Header */}
        <div
          className={`mb-16 md:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-4 reveal ${isInView ? "in-view" : ""}`}
        >
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-primary-200 mb-3">
              Case Studies
            </p>
            <h2 className="text-4xl md:text-5xl font-black text-neutral-600 dark:text-white tracking-tight">
              Our Work
            </h2>
          </div>
          <Link
            href="/projects"
            className="text-sm font-semibold text-neutral-300 dark:text-white/50 hover:text-neutral-600 dark:hover:text-white transition-colors flex items-center gap-2"
          >
            View all <span>→</span>
          </Link>
        </div>

        {/* Slide */}
        {!loaded ? (
          <div className="flex items-center justify-center py-24">
            <div className="w-5 h-5 border-2 border-primary-200 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-20 border border-neutral-100 dark:border-white/10 rounded-xl">
            <h3 className="text-xl font-bold text-neutral-600 dark:text-white mb-2">
              Projects coming soon
            </h3>
            <p className="text-sm text-neutral-300 dark:text-white/50 max-w-md mx-auto mb-6">
              We&apos;re putting the finishing touches on our case studies.
            </p>
            <a
              href="#reach-out"
              className="btn-push inline-flex items-center px-6 py-3 text-sm font-bold text-white bg-neutral-600 rounded-xl [--btn-shadow:#111114]"
            >
              Start Your Project
            </a>
          </div>
        ) : (
          <div
            className={`reveal ${isInView ? "in-view" : ""}`}
            style={{ transitionDelay: "150ms" }}
          >
            <div className="flex flex-col lg:flex-row items-start gap-14 lg:gap-20">
              {/* Browser window */}
              <div className="flex-[1.5] w-full lg:max-w-[780px]">
                <Link
                  href={`/projects/${project.slug}`}
                  className="group block"
                >
                  {/* Browser chrome */}
                  <div className="bg-[#1e1e22] rounded-t-2xl border border-b-0 border-[#2a2a2e] px-5 pt-4 pb-3 shadow-xl shadow-black/10">
                    <div className="flex items-center gap-4">
                      <div className="flex gap-[7px] shrink-0">
                        <span className="w-[11px] h-[11px] rounded-full bg-[#ff5f57]" />
                        <span className="w-[11px] h-[11px] rounded-full bg-[#febc2e]" />
                        <span className="w-[11px] h-[11px] rounded-full bg-[#28c840]" />
                      </div>
                      <div className="flex-1">
                        <div className="bg-black/30 rounded-lg px-4 py-[7px] text-[12px] text-white/25 font-medium text-center truncate select-none">
                          {project.slug}.waglogy.com
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Screenshot */}
                  <div
                    className={`relative aspect-[16/10] bg-white border border-t-0 border-[#2a2a2e] rounded-b-2xl overflow-hidden shadow-2xl shadow-black/15 transition-opacity duration-300 ${
                      transitioning ? "opacity-0" : "opacity-100"
                    }`}
                  >
                    {(activeImage || project.image) ? (
                      <Image
                        src={activeImage || project.image}
                        alt={project.title}
                        fill
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.01]"
                        sizes="(max-width: 768px) 100vw, 780px"
                        priority
                      />
                    ) : (
                      <div className="absolute inset-0 bg-neutral-50 flex items-center justify-center">
                        <span className="text-neutral-200 text-sm">Preview unavailable</span>
                      </div>
                    )}
                    {/* Per-project gallery thumbnails */}
                    {(() => {
                      const allImages = [project.image, ...(project.galleryImages || [])].filter(Boolean);
                      if (allImages.length <= 1) return null;
                      const displayImage = activeImage || project.image;
                      return (
                        <div className="absolute bottom-0 left-0 right-0 z-10 bg-gradient-to-t from-black/90 via-black/60 to-transparent pt-14 pb-4 px-4">
                          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
                            {allImages.map((src, i) => (
                              <button
                                key={`${src}-${i}`}
                                type="button"
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  setActiveImage(src);
                                }}
                                className={`relative flex-shrink-0 w-[72px] h-[48px] md:w-[100px] md:h-[64px] rounded-lg overflow-hidden border-2 transition-all duration-300 shadow-lg ${
                                  src === displayImage
                                    ? "border-primary-200 shadow-primary-200/30 scale-105"
                                    : "border-white/30 hover:border-white/60 brightness-75 hover:brightness-100"
                                }`}
                              >
                                <Image
                                  src={src}
                                  alt={`${project.title} view ${i + 1}`}
                                  fill
                                  className="object-cover object-top"
                                  sizes="100px"
                                />
                              </button>
                            ))}
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                </Link>
              </div>

              {/* Project info */}
              <div
                className={`flex-1 w-full lg:pt-4 transition-opacity duration-300 ${
                  transitioning ? "opacity-0" : "opacity-100"
                }`}
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-200 dark:text-white/20 mb-6">
                  {project.tag}
                </p>

                <h3 className="text-3xl md:text-[42px] font-black text-neutral-600 dark:text-white tracking-tight leading-[1.1] mb-6">
                  {project.title}
                </h3>

                <p className="text-neutral-300 dark:text-white/30 text-[15px] leading-[1.85] mb-10">
                  {project.description}
                </p>

                {project.metric && (
                  <div className="flex items-baseline gap-3 mb-10">
                    <span className="text-[42px] font-black text-primary-200 leading-none">
                      {project.metric}
                    </span>
                    <span className="text-sm text-neutral-300 dark:text-white/25">
                      {project.metricLabel}
                    </span>
                  </div>
                )}

                <div className="border-t border-neutral-100 dark:border-white/[0.06] pt-7">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-3 text-[15px] font-semibold text-neutral-400 dark:text-white/50 hover:text-neutral-600 dark:hover:text-white transition-colors group"
                  >
                    View Case Study
                    <svg
                      className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between mt-16">
              <div className="flex items-center gap-[6px]">
                {projects.map((_, i) => (
                  <button
                    key={projects[i]._id}
                    type="button"
                    onClick={() => goTo(i)}
                    className={`h-[3px] rounded-full transition-all duration-400 ${
                      i === current
                        ? "w-9 bg-primary-200"
                        : "w-[14px] bg-neutral-100 dark:bg-white/[0.08] hover:bg-neutral-200 dark:hover:bg-white/15"
                    }`}
                    aria-label={`Go to project ${i + 1}`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-5">
                <span className="text-sm text-neutral-200 dark:text-white/15 tabular-nums font-medium tracking-wider">
                  {String(current + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                </span>
                <div className="flex items-center gap-[6px]">
                  <button
                    type="button"
                    onClick={prev}
                    className="w-11 h-11 rounded-xl border border-neutral-100 dark:border-white/[0.06] flex items-center justify-center text-neutral-300 dark:text-white/25 hover:text-neutral-600 dark:hover:text-white/70 hover:border-neutral-200 dark:hover:border-white/15 transition-all duration-200"
                  >
                    <svg className="w-[14px] h-[14px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    className="w-11 h-11 rounded-xl border border-neutral-100 dark:border-white/[0.06] flex items-center justify-center text-neutral-300 dark:text-white/25 hover:text-neutral-600 dark:hover:text-white/70 hover:border-neutral-200 dark:hover:border-white/15 transition-all duration-200"
                  >
                    <svg className="w-[14px] h-[14px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
