"use client";

import Image from "next/image";

const heroProjects = [
  {
    title: "Great Himalayan Escape",
    tag: "Travel",
    image: "/images/1.png",
  },
  {
    title: "SB Vidyalaya",
    tag: "School Website",
    image: "/images/2.png",
  },
  {
    title: "Himato",
    tag: "AI Travel Planner",
    image: "/images/4.png",
  },
  {
    title: "DH Enterprise",
    tag: "Construction",
    image: "/images/5.png",
  },
  {
    title: "AlphaBytes",
    tag: "Tech Institute",
    image: "/images/6.png",
  },
  {
    title: "Turtles Morjim",
    tag: "Restaurant · Goa",
    image: "/images/7.png",
  },
];

export default function HeroSection() {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-16 lg:min-h-[80vh] flex flex-col lg:flex-row items-center gap-6 lg:gap-16 relative overflow-x-clip overflow-y-visible">
      {/* Soft ambient blurs */}
      <div className="absolute top-10 left-10 w-80 h-80 bg-primary-200/10 dark:bg-primary-200/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 right-20 w-64 h-64 bg-accent-200/8 dark:bg-accent-200/5 rounded-full blur-[130px] pointer-events-none" />

      {/* Left — Text content */}
      <div className="flex-1 flex flex-col justify-center items-start relative z-10">
        <p className="text-xs md:text-sm font-medium text-neutral-200 dark:text-neutral-200 mb-4 md:mb-6 opacity-0 animate-fade-in-up">
          Trusted by startups &amp; growing businesses
        </p>

        <h1 className="text-[28px] sm:text-4xl lg:text-5xl xl:text-6xl font-black tracking-tighter leading-[0.95] text-neutral-600 dark:text-white mb-5 md:mb-8 opacity-0 animate-fade-in-up delay-100 lg:whitespace-nowrap">
          We don&apos;t just build.
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-200 via-primary-300 to-primary-400">
            We engineer growth.
          </span>
        </h1>

        <p className="text-sm md:text-base lg:text-xl text-neutral-300 dark:text-neutral-100 font-medium max-w-xl leading-relaxed border-l-4 border-accent-200 pl-4 md:pl-6 opacity-0 animate-fade-in-up delay-200">
          Most agencies launch your site and leave. We stay alongside
          you—using behavioral psychology and real-time data to guarantee a
          return on your investment.
        </p>

        <div className="flex flex-col sm:flex-row flex-wrap gap-3 md:gap-4 mt-5 md:mt-10 opacity-0 animate-fade-in-up delay-300">
          <a
            href="#reach-out"
            className="inline-flex items-center px-6 md:px-8 py-3 md:py-4 text-sm md:text-base font-bold text-white bg-neutral-600 dark:bg-white dark:text-neutral-600 rounded-full hover:bg-primary-200 dark:hover:bg-primary-200 dark:hover:text-white transition-all hover:shadow-lg hover:shadow-primary-200/25"
          >
            Start Your Project
          </a>
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-6 md:px-8 py-3 md:py-4 text-sm md:text-base font-bold text-neutral-400 dark:text-neutral-100 border border-neutral-100 dark:border-neutral-500 rounded-full hover:border-primary-200 hover:text-primary-300 dark:hover:text-primary-200 transition-all group"
          >
            View Our Work
            <span className="group-hover:translate-x-1 transition-transform">
              →
            </span>
          </a>
        </div>
      </div>

      {/* Right — Hero image + project carousel */}
      <div className="flex-1 w-full flex flex-col justify-center items-center opacity-0 animate-fade-in-up delay-300 relative z-10">
        <div className="relative w-[75%] md:w-full max-w-3xl mx-auto">
          {/* Coloured glows behind the image — bottom/right only */}
          <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-accent-200/20 dark:bg-accent-200/5 rounded-full blur-[90px] pointer-events-none z-0" />
          <div className="hidden md:block absolute top-1/2 -right-6 w-32 h-32 bg-primary-100/30 dark:bg-primary-100/5 rounded-full blur-[60px] pointer-events-none z-0" />
          <div className="hidden md:block absolute -bottom-6 left-1/4 w-36 h-36 bg-primary-300/15 dark:bg-primary-300/5 rounded-full blur-[70px] pointer-events-none z-0" />

          <Image
            src="/images/3.png"
            alt="Waglogy team collaborating on a project"
            width={1200}
            height={800}
            className="w-[85%] md:w-full mx-auto h-auto object-cover relative z-10"
            style={{ maskImage: "linear-gradient(to right, transparent 0%, black 15%, black 75%, transparent 100%)", WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 15%, black 75%, transparent 100%)" }}
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />

          {/* Tech tags — bottom of image */}
          <div className="hidden lg:flex absolute bottom-3 left-3 gap-2 z-20">
            {["Cloud", "AI", "SaaS", "Startup", "Enterprise", "Web Apps"].map((t) => (
              <span
                key={t}
                className="px-3 py-1.5 text-[10px] font-bold bg-white/50 dark:bg-neutral-500/50 backdrop-blur-sm text-neutral-400 dark:text-neutral-100 rounded-full border border-white/30 dark:border-neutral-400/30 shadow-sm"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Project carousel below image — infinite marquee */}
        <div className="w-full max-w-3xl mt-3 md:mt-4 overflow-hidden relative">
          <div className="flex items-center justify-between mb-2">
            <p className="text-[10px] font-bold text-neutral-300 dark:text-neutral-200 uppercase tracking-wider">
              Recent Work
            </p>
            <div className="flex gap-1 relative z-20">
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById("hero-marquee");
                  if (el) el.style.animationDirection = "reverse";
                  setTimeout(() => {
                    if (el) el.style.animationDirection = "normal";
                  }, 1500);
                }}
                className="w-6 h-6 rounded-full border border-neutral-100 dark:border-neutral-500 flex items-center justify-center hover:border-primary-200 hover:text-primary-200 text-neutral-300 dark:text-neutral-200 transition-colors"
              >
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById("hero-marquee");
                  if (el) {
                    el.style.animationPlayState = "running";
                    el.style.animationDuration = "5s";
                    setTimeout(() => {
                      if (el) el.style.animationDuration = "15s";
                    }, 1500);
                  }
                }}
                className="w-6 h-6 rounded-full border border-neutral-100 dark:border-neutral-500 flex items-center justify-center hover:border-primary-200 hover:text-primary-200 text-neutral-300 dark:text-neutral-200 transition-colors"
              >
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </button>
            </div>
          </div>

          {/* Fade edges */}
          <div className="absolute top-6 left-0 w-6 md:w-8 h-full bg-gradient-to-r from-[#f3f5f9] dark:from-[#191B1C] to-transparent z-10 pointer-events-none" />
          <div className="absolute top-6 right-0 w-6 md:w-8 h-full bg-gradient-to-l from-[#f3f5f9] dark:from-[#191B1C] to-transparent z-10 pointer-events-none" />

          <div id="hero-marquee" className="flex w-max animate-marquee hover:[animation-play-state:paused]">
            {[...heroProjects, ...heroProjects].map((project, i) => (
              <div
                key={`${project.title}-${i}`}
                className="group relative shrink-0 w-[120px] md:w-[140px] h-[72px] md:h-[85px] rounded-lg overflow-hidden cursor-pointer mx-1"
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  sizes="140px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-1.5 md:p-2">
                  <p className="text-[7px] md:text-[8px] font-bold text-white/60 uppercase tracking-wider">
                    {project.tag}
                  </p>
                  <p className="text-[9px] md:text-[10px] font-black text-white leading-tight">
                    {project.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
