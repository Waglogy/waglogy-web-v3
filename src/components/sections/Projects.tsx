"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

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
  color: "primary" | "accent";
}

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(
          `${API_BASE_URL}/api/v1/projects?limit=4&sort=-priority,-createdAt&fields=slug,tag,title,description,metric,metricLabel,image,color`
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

  return (
    <section
      id="projects"
      className="w-full bg-white dark:bg-neutral-600 py-14"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-primary-200 mb-2">
              Our Work
            </p>
            <h2 className="text-3xl md:text-5xl font-black text-neutral-600 dark:text-white tracking-tight">
              Recent Projects
            </h2>
          </div>
          <Link
            href="/projects"
            className="text-primary-200 font-bold hover:text-primary-300 transition-colors flex items-center gap-2 group"
          >
            View all projects
            <span className="group-hover:translate-x-1 transition-transform">
              →
            </span>
          </Link>
        </div>

        {/* Cards or empty state */}
        {!loaded ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-6 h-6 border-2 border-primary-200 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-16 bg-neutral-50 dark:bg-neutral-500 rounded-2xl">
            <div className="w-16 h-16 bg-primary-200/10 dark:bg-primary-200/20 rounded-2xl flex items-center justify-center mx-auto mb-5">
              <svg className="w-8 h-8 text-primary-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 7.5h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
              </svg>
            </div>
            <h3 className="text-xl font-black text-neutral-600 dark:text-white mb-2">
              Projects coming soon
            </h3>
            <p className="text-sm text-neutral-300 dark:text-neutral-200 font-medium max-w-md mx-auto mb-6">
              We&apos;re putting the finishing touches on our case studies. Check back soon to see the results we&apos;ve driven for our clients.
            </p>
            <a
              href="#reach-out"
              className="inline-flex items-center px-6 py-3 text-sm font-bold text-white bg-primary-200 rounded-full hover:bg-primary-300 transition-colors"
            >
              Start Your Project →
            </a>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects.map((project) => (
                <Link
                  key={project._id}
                  href={`/projects/${project.slug}`}
                  className="group relative rounded-2xl overflow-hidden cursor-pointer h-80 md:h-96 block"
                >
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-neutral-200 dark:bg-neutral-500" />
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent group-hover:from-black/90 transition-all duration-500" />

                  {project.metric && (
                    <div className="absolute top-5 right-5 bg-white/95 dark:bg-neutral-500/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg group-hover:-translate-y-1 transition-transform duration-500">
                      <span
                        className={`text-lg font-black ${
                          project.color === "accent"
                            ? "text-accent-200"
                            : "text-primary-200"
                        }`}
                      >
                        {project.metric}
                      </span>
                      <span className="text-xs font-medium text-neutral-300 dark:text-neutral-200 ml-1.5">
                        {project.metricLabel}
                      </span>
                    </div>
                  )}

                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                    <span className="text-xs font-bold uppercase tracking-widest text-white/60 mb-2 block">
                      {project.tag}
                    </span>
                    <h4 className="text-2xl font-black text-white mb-2">
                      {project.title}
                    </h4>
                    <p className="text-white/70 text-sm font-medium max-w-sm leading-relaxed mb-4 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                      {project.description}
                    </p>
                    <div className="flex items-center gap-2 text-sm font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      View Case Study
                      <span className="w-4 h-[2px] bg-white inline-block" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* View all button */}
            <div className="text-center mt-10">
              <Link
                href="/projects"
                className="inline-flex items-center px-8 py-4 text-sm font-bold text-neutral-600 dark:text-white border-2 border-neutral-100 dark:border-neutral-500 rounded-full hover:border-primary-200 hover:text-primary-200 transition-all group"
              >
                View All Projects
                <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
