"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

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

  if (!loaded || projects.length === 0) return null;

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
          <a
            href="#reach-out"
            className="text-primary-200 font-bold hover:text-primary-300 transition-colors flex items-center gap-2 group"
          >
            Start your project
            <span className="group-hover:translate-x-1 transition-transform">
              →
            </span>
          </a>
        </div>

        {/* Cards */}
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
      </div>
    </section>
  );
}
