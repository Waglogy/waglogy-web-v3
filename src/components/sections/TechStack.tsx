"use client";

import { useEffect, useState, useRef } from "react";

/* ── Tech categories ── */
const categories = [
  {
    title: "Frontend",
    description: "Fast, responsive interfaces your users will love.",
    tools: [
      { name: "React", icon: "/icons/icons8-react-30.png" },
      { name: "Next.js", icon: "/icons/icons8-nextjs-48.png" },
      { name: "TypeScript", icon: null, abbr: "TS" },
      { name: "Tailwind CSS", icon: null, abbr: "TW" },
    ],
  },
  {
    title: "Backend",
    description: "Scalable APIs and business logic that just works.",
    tools: [
      { name: "Node.js", icon: "/icons/icons8-nodejs-48.png" },
      { name: "Express", icon: null, abbr: "Ex" },
      { name: "Python", icon: null, abbr: "Py" },
      { name: "REST & GraphQL", icon: null, abbr: "API" },
    ],
  },
  {
    title: "Database",
    description: "Reliable data storage built for growth.",
    tools: [
      { name: "PostgreSQL", icon: "/icons/icons8-postgres-48.png" },
      { name: "MongoDB", icon: null, abbr: "Mg" },
      { name: "Redis", icon: null, abbr: "Rd" },
      { name: "Prisma", icon: null, abbr: "Pr" },
    ],
  },
  {
    title: "AI & Automation",
    description: "Intelligent systems that eliminate repetitive work.",
    tools: [
      { name: "OpenAI", icon: "/icons/icons8-chatgpt-30.png" },
      { name: "LangChain", icon: null, abbr: "LC" },
      { name: "Custom LLMs", icon: null, abbr: "AI" },
      { name: "Agents", icon: null, abbr: "Ag" },
    ],
  },
  {
    title: "Cloud & DevOps",
    description: "Infrastructure that scales with zero downtime.",
    tools: [
      { name: "AWS", icon: "/icons/icons8-aws.svg" },
      { name: "Docker", icon: "/icons/icons8-docker-50.png" },
      { name: "CI/CD", icon: null, abbr: "CD" },
      { name: "Nginx", icon: null, abbr: "Nx" },
    ],
  },
  {
    title: "Design & Tools",
    description: "Pixel-perfect design and seamless collaboration.",
    tools: [
      { name: "Figma", icon: null, abbr: "Fg" },
      { name: "Git", icon: null, abbr: "Gt" },
      { name: "Vercel", icon: null, abbr: "Vc" },
      { name: "Notion", icon: null, abbr: "Nt" },
    ],
  },
];

/* ── Scroll reveal ── */
function useReveal(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); io.disconnect(); } },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return { ref, visible };
}

/* ── Category card ── */
function CategoryCard({ category, index }: { category: typeof categories[0]; index: number }) {
  const { ref, visible } = useReveal();

  return (
    <div
      ref={ref}
      className={`transition-all duration-[800ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="group h-full rounded-[20px] p-7 sm:p-8 bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#1E293B] hover:border-primary/20 dark:hover:border-primary/20 hover:-translate-y-[5px] hover:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.08)] dark:hover:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.15)] transition-all duration-500">

        {/* Title */}
        <h3 className="text-[17px] font-black text-[#111827] dark:text-white tracking-tight mb-2 group-hover:text-primary transition-colors duration-300">
          {category.title}
        </h3>

        {/* Description */}
        <p className="text-[12px] leading-relaxed text-muted dark:text-[#64748B] mb-6">
          {category.description}
        </p>

        {/* Tools grid */}
        <div className="grid grid-cols-2 gap-2.5">
          {category.tools.map((tool) => (
            <div
              key={tool.name}
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-[#F8FAFC] dark:bg-[#1E293B] border border-[#E2E8F0]/60 dark:border-[#334155]/60 group-hover:border-[#E2E8F0] dark:group-hover:border-[#334155] transition-colors duration-300"
            >
              {tool.icon ? (
                <img src={tool.icon} alt={tool.name} className="w-5 h-5 object-contain" />
              ) : (
                <div className="w-5 h-5 rounded bg-primary/10 dark:bg-primary/15 flex items-center justify-center">
                  <span className="text-[8px] font-black text-primary">{tool.abbr}</span>
                </div>
              )}
              <span className="text-[12px] font-semibold text-[#475569] dark:text-[#94A3B8]">
                {tool.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   Main Section
   ═══════════════════════════════════════════ */
export default function TechStack() {
  const headerReveal = useReveal();

  return (
    <section id="tech-stack" className="w-full bg-white dark:bg-navy py-24 md:py-36 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">

        {/* ── Header ── */}
        <div
          ref={headerReveal.ref}
          className={`text-center mb-16 md:mb-20 transition-all duration-[800ms] ease-out ${headerReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span className="text-[11px] font-semibold tracking-[0.1em] uppercase text-muted dark:text-[#94A3B8]">
              Technology Stack
            </span>
          </div>

          <h2 className="text-[34px] sm:text-[46px] md:text-[56px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.06] mb-5">
            Built with tools that
            <br />
            <span className="text-primary">scale.</span>
          </h2>

          <p className="text-[14px] text-muted dark:text-[#64748B] max-w-lg mx-auto leading-relaxed">
            We choose technology based on what your business needs — not what&apos;s trending. Every tool earns its place.
          </p>
        </div>

        {/* ── Category grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
          {categories.map((category, i) => (
            <CategoryCard key={category.title} category={category} index={i} />
          ))}
        </div>

        {/* ── Bottom note ── */}
        <div className="mt-14 md:mt-18 text-center">
          <p className="text-[13px] text-muted dark:text-[#64748B] max-w-md mx-auto leading-relaxed">
            Not sure which stack fits your project?{" "}
            <a href="#reach-out" className="text-primary font-semibold hover:text-primary-dark transition-colors">
              We&apos;ll recommend the right one.
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
