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

export interface WorkItem {
  _id: string;
  slug: string;
  tag: string;
  title: string;
  description: string;
  image: string;
  imageAlt?: string;
  imageAltText?: string;
  liveUrl?: string;
}

const jakarta = { fontFamily: "var(--font-jakarta), sans-serif" };

/** The client's own domain, e.g. "bespokesikkim.com". */
function siteHost(p: WorkItem) {
  return p.liveUrl
    ? p.liveUrl.replace(/^https?:\/\/(www\.)?/, "").replace(/\/.*$/, "")
    : `waglogy.com/projects/${p.slug}`;
}

const altFor = (p: WorkItem) =>
  p.imageAltText ?? p.imageAlt ?? `${p.title}, a project by Waglogy`;

export default function SelectedWork({ initialProjects }: { initialProjects: WorkItem[] }) {
  // Server-rendered list; the browser only fetches if the server had none.
  const hasInitial = initialProjects.length > 0;
  const [projects, setProjects] = useState<WorkItem[]>(initialProjects.slice(0, LIMIT));
  const [loaded, setLoaded] = useState(hasInitial);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (hasInitial) return;
    async function load() {
      try {
        const res = await fetch(
          `${API_BASE_URL}/api/v1/projects?limit=${LIMIT}&sort=-priority,-createdAt&fields=slug,tag,title,description,image,imageAlt,imageAltText,liveUrl`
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
  }, [hasInitial]);

  // Nothing to show → render nothing (keeps the hero clean)
  if (loaded && projects.length === 0) return null;

  const current = projects[active];

  return (
    <div className="relative z-10 max-w-[1280px] mx-auto px-5 md:px-10 lg:px-12 pb-16 md:pb-24">
      {/* Heading */}
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3 mb-7 md:mb-9">
        <h2
          className="text-[28px] sm:text-[34px] md:text-[40px] font-extrabold tracking-[-0.03em] leading-[1.08] text-navy dark:text-white"
          style={jakarta}
        >
          Work you can open and use
        </h2>
        <Link
          href="/projects"
          className="text-[15px] font-semibold text-primary dark:text-primary-light hover:underline"
        >
          View all projects
        </Link>
      </div>

      {!loaded ? (
        /* Loading skeleton */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-5 space-y-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-14 rounded-lg skeleton-shimmer" />
            ))}
          </div>
          <div className="hidden lg:block lg:col-span-7 aspect-[16/10] rounded-3xl skeleton-shimmer" />
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* ── Left: project index. Hover or focus swaps the preview on desktop;
                 on phones and tablets each row carries its own picture. ── */}
          <ul className="lg:col-span-5 border-t border-border dark:border-[#334155]">
            {projects.map((p, i) => {
              const isActive = i === active;
              return (
                <li key={p._id} className="border-b border-border dark:border-[#334155]">
                  <Link
                    href={`/projects/${p.slug}`}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="group flex items-center gap-4 py-4"
                  >
                    {p.image && (
                      <span className="relative h-[68px] w-[104px] shrink-0 overflow-hidden rounded-lg border border-border dark:border-[#334155] bg-bg-secondary dark:bg-[#1E293B] lg:hidden">
                        <Image src={p.image} alt="" fill sizes="104px" className="object-cover object-top" />
                      </span>
                    )}
                    <span className="min-w-0 flex-1">
                      <span
                        className={`block text-[17px] md:text-[19px] font-bold leading-snug tracking-[-0.01em] text-navy dark:text-white transition-colors duration-200 group-hover:text-primary dark:group-hover:text-primary-light ${
                          isActive ? "lg:text-primary dark:lg:text-primary-light" : ""
                        }`}
                        style={jakarta}
                      >
                        {p.title}
                      </span>
                      {p.tag && p.tag !== p.title && (
                        <span className="mt-0.5 block text-[14px] text-muted dark:text-[#94A3B8]">{p.tag}</span>
                      )}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* ── Right: preview panel (browser window), desktop only ── */}
          {current && (
            <div className="hidden lg:block lg:col-span-7">
              <Link
                href={`/projects/${current.slug}`}
                tabIndex={-1}
                className="group block overflow-hidden rounded-3xl border border-border dark:border-[#334155] bg-white dark:bg-[#0F172A] shadow-[0_30px_80px_-24px_rgba(15,23,42,0.28)]"
              >
                <span className="flex items-center gap-2 px-4 py-2.5 bg-bg-secondary dark:bg-[#1E293B] border-b border-border dark:border-[#334155]">
                  <span className="flex gap-1.5" aria-hidden="true">
                    <span className="w-[11px] h-[11px] rounded-full bg-[#FF5F57]" />
                    <span className="w-[11px] h-[11px] rounded-full bg-[#FEBC2E]" />
                    <span className="w-[11px] h-[11px] rounded-full bg-[#28C840]" />
                  </span>
                  <span className="ml-2 flex h-7 max-w-[340px] flex-1 items-center rounded-md border border-border dark:border-[#334155] bg-white dark:bg-[#0F172A] px-3 text-[12px] text-muted dark:text-[#94A3B8]">
                    <span className="truncate">{siteHost(current)}</span>
                  </span>
                </span>

                {/* Keyed so the picture and text fade in on every swap */}
                <span key={current._id} className="block showcase-slide-in">
                  <span className="relative block aspect-[16/10] overflow-hidden bg-bg-secondary dark:bg-[#1E293B]">
                    {current.image && (
                      <Image
                        src={current.image}
                        alt={altFor(current)}
                        fill
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                        sizes="(max-width: 1024px) 1px, 700px"
                      />
                    )}
                  </span>
                  <span className="flex items-end justify-between gap-8 border-t border-border dark:border-[#334155] px-6 py-5">
                    <span className="line-clamp-2 text-[15px] leading-[1.6] text-body dark:text-[#CBD5E1]">
                      {current.description}
                    </span>
                    <span className="shrink-0 text-[14px] font-semibold text-primary dark:text-primary-light group-hover:underline">
                      View project
                    </span>
                  </span>
                </span>
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
