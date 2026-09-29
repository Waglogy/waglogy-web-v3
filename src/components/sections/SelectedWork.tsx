"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

/* ────────────────────────────────────────────────────────────
   SELECTED WORK — interactive split (backend-driven)
   Projects come from the CRM and are ordered by `priority`
   (then newest). To reorder — e.g. Bespoke → Himato → Rhoodo —
   set the priority on each project in the backend. No code change.

   Left: editorial index of project names. Hover / focus a name and
   the right-hand preview panel swaps to that project.
   ──────────────────────────────────────────────────────────── */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "https://api.waglogy.com";
const LIMIT = 6;

interface WorkItem {
  _id: string;
  slug: string;
  tag: string;
  title: string;
  description: string;
  image: string;
  imageAlt?: string;
  imageAltText?: string;
}

export default function SelectedWork() {
  const [projects, setProjects] = useState<WorkItem[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(
          `${API_BASE_URL}/api/v1/projects?limit=${LIMIT}&sort=-priority,-createdAt&fields=slug,tag,title,description,image,imageAlt,imageAltText`
        );
        const data = await res.json();
        setProjects(data.data || []);
      } catch {
        // API not reachable — section stays hidden
      } finally {
        setLoaded(true);
      }
    }
    load();
  }, []);

  // Nothing to show → render nothing (keeps the hero clean)
  if (loaded && projects.length === 0) return null;

  const current = projects[active];

  return (
    <div className="relative z-10 max-w-[1280px] mx-auto px-5 md:px-10 lg:px-12 pb-16 md:pb-24">
      {/* Heading */}
      <div className="flex items-center justify-between gap-4 mb-8 md:mb-10">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-1 h-4 bg-primary rounded-full shrink-0" />
          <p
            className="text-[11px] font-semibold tracking-[0.16em] uppercase text-muted dark:text-[#94A3B8] truncate"
            style={{ fontFamily: "var(--font-jakarta), sans-serif" }}
          >
            Selected work — a few things we&apos;ve shipped
          </p>
        </div>

        <Link
          href="/projects"
          className="group shrink-0 inline-flex items-center gap-1.5 text-[13px] font-semibold text-navy dark:text-white hover:text-primary dark:hover:text-primary-light transition-colors"
        >
          <span className="hidden sm:inline">View all projects</span>
          <span className="sm:hidden">All</span>
          <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </Link>
      </div>

      {!loaded ? (
        /* Loading skeleton */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-10 rounded-lg skeleton-shimmer" />
            ))}
          </div>
          <div className="lg:col-span-7 aspect-[16/10] rounded-3xl skeleton-shimmer" />
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* ── Left: project index ── */}
          <div className="lg:col-span-5">
            <ul className="flex flex-col">
              {projects.map((p, i) => {
                const isActive = i === active;
                return (
                  <li key={p._id} className="border-b border-border/70 dark:border-[#334155]/70 last:border-0">
                    <Link
                      href={`/projects/${p.slug}`}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      className="group flex items-center gap-4 py-3 md:py-3.5"
                    >
                      <span
                        className={`text-[11px] font-mono tabular-nums transition-colors duration-300 ${
                          isActive ? "text-primary" : "text-muted/60 dark:text-[#94A3B8]/60"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>

                      <span className="flex-1 min-w-0">
                        <span
                          className={`block text-[16px] md:text-[19px] font-bold leading-snug tracking-[-0.01em] truncate transition-colors duration-300 ${
                            isActive
                              ? "text-navy dark:text-white"
                              : "text-muted/70 dark:text-[#94A3B8]/70 group-hover:text-navy dark:group-hover:text-white"
                          }`}
                          style={{ fontFamily: "var(--font-jakarta), sans-serif" }}
                        >
                          {p.title}
                        </span>
                        <span
                          className={`mt-1 block h-[2px] rounded-full bg-primary transition-all duration-[350ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                            isActive ? "w-10" : "w-0"
                          }`}
                        />
                      </span>

                      {p.tag && (
                        <span
                          className={`hidden sm:block shrink-0 text-[10px] font-semibold uppercase tracking-wider transition-colors duration-300 ${
                            isActive ? "text-primary" : "text-muted/60 dark:text-[#94A3B8]/50"
                          }`}
                        >
                          {p.tag}
                        </span>
                      )}

                      <svg
                        className={`shrink-0 w-3.5 h-3.5 text-primary transition-all duration-300 ${
                          isActive ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-1"
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </svg>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* ── Right: preview panel (browser window) ── */}
          {current && (
            <div className="lg:col-span-7">
              <div className="rounded-3xl overflow-hidden border border-border dark:border-[#334155] shadow-[0_30px_80px_-24px_rgba(15,23,42,0.28)] bg-white dark:bg-[#0F172A]">
                {/* Browser chrome */}
                <div className="flex items-center gap-2 px-4 py-2.5 bg-[#F8FAFC] dark:bg-[#1E293B] border-b border-border dark:border-[#334155]">
                  <div className="flex gap-1.5">
                    <span className="w-[11px] h-[11px] rounded-full bg-[#FF5F57]" />
                    <span className="w-[11px] h-[11px] rounded-full bg-[#FEBC2E]" />
                    <span className="w-[11px] h-[11px] rounded-full bg-[#28C840]" />
                  </div>
                  <div className="ml-2 flex-1 h-7 max-w-[320px] bg-white dark:bg-[#0F172A] rounded-md flex items-center px-3 border border-border dark:border-[#334155]">
                    <svg className="w-3 h-3 text-muted mr-1.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                    </svg>
                    <span className="text-[11px] text-muted dark:text-[#94A3B8] truncate">waglogy.com/work/{current.slug}</span>
                  </div>
                </div>

                {/* Screenshot with overlay */}
                <Link
                  href={`/projects/${current.slug}`}
                  className="group relative block w-full aspect-[16/10] overflow-hidden bg-neutral-100 dark:bg-[#1E293B]"
                >
                  {/* Keyed wrapper so the image + text fade in on every swap */}
                  <div key={active} className="absolute inset-0 showcase-slide-in">
                    {current.image ? (
                      <Image
                        src={current.image}
                        alt={current.imageAltText ?? current.imageAlt ?? `${current.title} — ${current.tag} project by Waglogy`}
                        fill
                        priority
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        sizes="(max-width: 1024px) 100vw, 700px"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary/25" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

                    <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                      {current.tag && (
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70 mb-2">
                          {current.tag}
                        </p>
                      )}
                      <p
                        className="text-[22px] md:text-[28px] font-extrabold text-white leading-tight tracking-[-0.02em]"
                        style={{ fontFamily: "var(--font-jakarta), sans-serif" }}
                      >
                        {current.title}
                      </p>
                      {current.description && (
                        <p className="mt-1.5 text-[14px] md:text-[15px] text-white/80 line-clamp-2 max-w-[520px]">
                          {current.description}
                        </p>
                      )}
                      <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-white">
                        View project
                        <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
