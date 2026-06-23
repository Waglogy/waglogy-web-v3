"use client";

import { useInView } from "@/lib/hooks/useInView";

const steps = [
  {
    num: "01",
    title: "Discovery & Strategy",
    description: "We learn your business, audience, and goals. No generic templates — every project starts with understanding what success looks like for you.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Design & Prototype",
    description: "We architect interfaces built on psychology — guiding users naturally toward conversion. You see and approve everything before a single line of code.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.4 2.245 4.5 4.5 0 0 0 8.4-2.245c0-.399-.078-.78-.22-1.128Zm0 0a15.998 15.998 0 0 0 3.388-1.62m-5.043-.025a15.994 15.994 0 0 1 1.622-3.395m3.42 3.42a15.995 15.995 0 0 0 4.764-4.648l3.876-5.814a1.151 1.151 0 0 0-1.597-1.597L14.146 6.32a15.996 15.996 0 0 0-4.649 4.763m3.42 3.42a6.776 6.776 0 0 0-3.42-3.42" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Build & Launch",
    description: "Clean, production-ready code. We get your MVP live fast so you start capturing market share while competitors are still planning.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 0 1-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 0 0 6.16-12.12A14.98 14.98 0 0 0 9.631 8.41m5.96 5.96a14.926 14.926 0 0 1-5.841 2.58m-.119-8.54a6 6 0 0 0-7.381 5.84h4.8m2.58-5.84a14.927 14.927 0 0 0-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 0 1-2.448-2.448 14.9 14.9 0 0 1 .06-.312m-2.24 2.39a4.493 4.493 0 0 0-1.757 4.306 4.493 4.493 0 0 0 4.306-1.758M16.5 9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "Monitor & Grow",
    description: "We stay with you post-launch. Heatmaps, analytics, monthly reports — we find every leak in your funnel and fix it. No jargon, just results.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
      </svg>
    ),
  },
];

export default function Vision() {
  const { ref: headerRef, isInView: headerVisible } = useInView({ threshold: 0.3 });
  const { ref: stepsRef, isInView: stepsVisible } = useInView({ threshold: 0.1 });

  return (
    <section id="vision" className="w-full bg-white dark:bg-[#0a0a0a] py-20 md:py-28">
      <div className="max-w-[1400px] mx-auto px-5 md:px-8">
        {/* Header */}
        <div ref={headerRef} className={`mb-16 text-center reveal ${headerVisible ? "in-view" : ""}`}>
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-primary-200 mb-3">
            How We Work
          </p>
          <h2 className="text-3xl md:text-5xl font-black text-neutral-600 dark:text-white tracking-tight mb-4">
            Our Process
          </h2>
          <p className="text-neutral-300 dark:text-white/40 text-base md:text-lg max-w-md mx-auto">
            From first call to ongoing growth — here&apos;s how we work with you.
          </p>
        </div>

        {/* Timeline steps */}
        <div ref={stepsRef} className={`relative stagger-parent ${stepsVisible ? "in-view" : ""}`}>
          {/* Connecting line — desktop only */}
          <div className="hidden md:block absolute top-[38px] left-0 right-0 h-px bg-neutral-100 dark:bg-white/5 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-5 relative z-10">
            {steps.map((step, i) => (
              <div
                key={step.num}
                className="stagger-item flex flex-col items-center text-center md:items-start md:text-left"
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                {/* Circle with icon */}
                <div className="relative mb-6">
                  <div className="w-[76px] h-[76px] rounded-full bg-white dark:bg-[#141416] border-2 border-neutral-100 dark:border-white/5 flex items-center justify-center text-neutral-400 dark:text-white/40 group">
                    {step.icon}
                  </div>
                  {/* Step number badge */}
                  <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-primary-200 text-white text-[10px] font-black flex items-center justify-center shadow-md shadow-primary-200/30">
                    {step.num}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-neutral-600 dark:text-white tracking-tight mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-neutral-300 dark:text-white/35 leading-[1.7]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
