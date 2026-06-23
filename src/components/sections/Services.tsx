"use client";

import Link from "next/link";
import { useInView } from "@/lib/hooks/useInView";

const services = [
  {
    num: "01", slug: "web-development", title: "Web Development",
    description: "High-performance, scalable web platforms built for growth.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" />
      </svg>
    ),
  },
  {
    num: "02", slug: "application-development", title: "App Development",
    description: "Native and cross-platform mobile solutions.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
      </svg>
    ),
  },
  {
    num: "03", slug: "desktop-applications", title: "Desktop Apps",
    description: "Custom desktop software for complex workflows.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25A2.25 2.25 0 0 1 5.25 3h13.5A2.25 2.25 0 0 1 21 5.25Z" />
      </svg>
    ),
  },
  {
    num: "04", slug: "ai-automation", title: "AI & Automation",
    description: "Intelligent systems that streamline operations.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
      </svg>
    ),
  },
  {
    num: "05", slug: "hosting", title: "Cloud Hosting",
    description: "Secure, zero-downtime infrastructure.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 0 0 4.5 4.5H18a3.75 3.75 0 0 0 1.332-7.257 3 3 0 0 0-3.758-3.848 5.25 5.25 0 0 0-10.233 2.33A4.502 4.502 0 0 0 2.25 15Z" />
      </svg>
    ),
  },
  {
    num: "06", slug: "personalized-mail-address", title: "Business Email",
    description: "Enterprise-grade custom email solutions.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
      </svg>
    ),
  },
  {
    num: "07", slug: "consultancy", title: "Tech Consultancy",
    description: "Strategic technical direction and audits.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 0 1-.825-.242m9.345-8.334a2.126 2.126 0 0 0-.476-.095 48.64 48.64 0 0 0-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0 0 11.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
      </svg>
    ),
  },
  {
    num: "08", slug: "ui-ux", title: "UI / UX Design",
    description: "Interfaces designed around human behavior.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.4 2.245 4.5 4.5 0 0 0 8.4-2.245c0-.399-.078-.78-.22-1.128Zm0 0a15.998 15.998 0 0 0 3.388-1.62m-5.043-.025a15.994 15.994 0 0 1 1.622-3.395m3.42 3.42a15.995 15.995 0 0 0 4.764-4.648l3.876-5.814a1.151 1.151 0 0 0-1.597-1.597L14.146 6.32a15.996 15.996 0 0 0-4.649 4.763m3.42 3.42a6.776 6.776 0 0 0-3.42-3.42" />
      </svg>
    ),
  },
];

export default function Services() {
  const { ref: headerRef, isInView: headerVisible } = useInView({ threshold: 0.3 });
  const { ref: gridRef, isInView: gridVisible } = useInView({ threshold: 0.05 });

  return (
    <section id="services" className="w-full bg-white dark:bg-[#0a0a0a] pt-10 md:pt-14 pb-20 md:pb-28">
      <div className="max-w-[1400px] mx-auto px-5 md:px-8">
        {/* Header */}
        <div ref={headerRef} className={`mb-14 text-center reveal ${headerVisible ? "in-view" : ""}`}>
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-primary-200 mb-3">
            What We Do
          </p>
          <h2 className="text-3xl md:text-5xl font-black text-neutral-600 dark:text-white tracking-tight mb-4">
            Services
          </h2>
          <p className="text-neutral-300 dark:text-white/40 text-base md:text-lg max-w-lg mx-auto">
            Full-stack capabilities, from concept to deployment and beyond.
          </p>
        </div>

        {/* Cards grid */}
        <div
          ref={gridRef}
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 stagger-parent ${gridVisible ? "in-view" : ""}`}
        >
          {services.map((service, i) => (
            <Link
              key={service.num}
              href={`/services/${service.slug}`}
              className="stagger-item group relative bg-neutral-50 dark:bg-[#141416] border border-neutral-100 dark:border-white/5 rounded-2xl p-6 md:p-7 hover:border-primary-200/50 dark:hover:border-primary-200/30 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary-200/5 transition-all duration-300"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              {/* Number */}
              <span className="absolute top-5 right-5 text-xs font-semibold text-neutral-200 dark:text-white/10 tabular-nums">
                {service.num}
              </span>

              {/* Icon */}
              <div className="w-11 h-11 rounded-xl bg-white dark:bg-white/5 border border-neutral-100 dark:border-white/5 flex items-center justify-center text-neutral-400 dark:text-white/40 group-hover:text-primary-200 group-hover:border-primary-200/30 group-hover:bg-primary-50 dark:group-hover:bg-primary-200/10 transition-all duration-300 mb-5">
                {service.icon}
              </div>

              {/* Title */}
              <h4 className="text-[17px] font-bold text-neutral-600 dark:text-white tracking-tight mb-2 group-hover:text-primary-200 transition-colors duration-300">
                {service.title}
              </h4>

              {/* Description */}
              <p className="text-sm text-neutral-300 dark:text-white/30 leading-relaxed">
                {service.description}
              </p>

              {/* Arrow */}
              <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-neutral-200 dark:text-white/15 group-hover:text-primary-200 transition-colors duration-300">
                Learn more
                <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
