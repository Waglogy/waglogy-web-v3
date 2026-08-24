"use client";

import Image from "next/image";
import { useEffect, useState, useRef } from "react";
import StackBackdrop from "@/components/ui/StackBackdrop";

/* ── Founders ── */
const founders = [
  {
    name: "Bhupesh Sharma",
    role: "Founder & Software Engineer",
    quote: "I enjoy turning complicated business problems into simple software.",
    image: "/images/carosel.png",
    skills: ["Full Stack Engineer", "React", "Node.js", "PostgreSQL", "AI"],
  },
  {
    name: "Avishek Adhikari",
    role: "Co-Founder & Cloud Infrastructure",
    quote: "We build systems that stay reliable as businesses grow.",
    image: "/images/avishek.png",
    skills: ["Full Stack Engineer", "AWS", "Cloud", "Security", "DevOps"],
  },
  {
    name: "Roshan Chhetri",
    role: "Co-Founder & AI Engineer",
    quote: "Automation should make people better — not replace them.",
    image: "/images/roshan.png",
    skills: ["Full Stack Engineer", "LLMs", "AI Agents", "Automation", "Workflows"],
  },
];

/* ── Stats ── */
const stats = [
  { value: 25, suffix: "+", label: "Projects" },
  { value: 20, suffix: "k+", label: "Users Reached" },
  { value: 5, suffix: "+", label: "Industries" },
  { value: 100, suffix: "%", label: "In-House" },
];

/* ── Philosophy cards ── */
const philosophy = [
  {
    num: "01",
    title: "Think Before We Build",
    description: "Every project starts with understanding your business — not choosing technology.",
    iconPath: "M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18",
  },
  {
    num: "02",
    title: "Direct Communication",
    description: "You'll always speak directly with the people building your software.",
    iconPath: "M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155",
  },
  {
    num: "03",
    title: "Long-Term Partnership",
    description: "We don't disappear after launch. We continue improving your product.",
    iconPath: "M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z",
  },
  {
    num: "04",
    title: "Modern Engineering",
    description: "Clean architecture. Scalable systems. AI-first thinking.",
    iconPath: "M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z",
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

/* ── Count-up ── */
function useCountUp(target: number, visible: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!visible) return;
    const duration = 1800;
    const startTime = performance.now();
    function tick(now: number) {
      const p = Math.min(1, (now - startTime) / duration);
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }, [visible, target]);

  return count;
}

/* ═══════════════════════════════════════════
   Main Section
   ═══════════════════════════════════════════ */
export default function Team() {
  const headerReveal = useReveal();
  const heroReveal = useReveal();
  // const manifestoReveal = useReveal(); // manifesto section commented out
  const statsReveal = useReveal();
  const philHeaderReveal = useReveal();
  const quoteReveal = useReveal();

  return (
    <section id="team" className="w-full bg-white dark:bg-navy py-24 md:py-36 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">

        {/* ══════════════════════════════════
            Header
            ══════════════════════════════════ */}
        <div
          ref={headerReveal.ref}
          className={`text-center mb-16 md:mb-20 transition-all duration-[800ms] ease-out ${headerReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span className="text-[11px] font-semibold tracking-[0.1em] uppercase text-muted dark:text-[#94A3B8]">
              Who We Are
            </span>
          </div>

          <h2 className="text-[34px] sm:text-[46px] md:text-[56px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.06] mb-5">
            The people behind
            <br />
            <span className="text-primary">Waglogy.</span>
          </h2>

          <p className="text-[14px] text-muted dark:text-[#64748B] max-w-xl mx-auto leading-relaxed">
            A small team of engineers, designers, and AI builders who believe great software starts with understanding people before writing code.
          </p>
        </div>

        {/* ══════════════════════════════════
            Hero Portrait — the visual centerpiece
            ══════════════════════════════════ */}
        <div
          ref={heroReveal.ref}
          className={`mb-14 md:mb-20 transition-all duration-[1000ms] ease-out ${heroReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-14"}`}
        >
          <div className="relative w-full max-w-[1000px] mx-auto">
            {/* Ambient glow */}
            <div className="absolute -inset-10 bg-primary/[0.03] dark:bg-primary/[0.05] rounded-full blur-[80px] pointer-events-none" />

            <div className="relative rounded-[28px] overflow-hidden border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#1E293B]">
              <Image
                src="/images/team.png"
                alt="The Waglogy Team"
                width={1000}
                height={1333}
                className="w-full h-auto object-cover"
                sizes="(max-width: 1024px) 100vw, 1000px"
                priority
              />

              {/* Bottom overlay bar */}
              <div className="absolute bottom-0 left-0 right-0 px-6 py-5 sm:px-8 sm:py-6 bg-gradient-to-t from-black/60 via-black/30 to-transparent">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[14px] sm:text-[16px] font-black text-white mb-0.5">Team Waglogy</p>
                    <p className="text-[11px] sm:text-[12px] text-white/60 font-medium">Engineers · Designers · AI Builders</p>
                  </div>
                  <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/10">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[11px] font-semibold text-white/80">Available for projects</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════
            Manifesto — the promise
            ══════════════════════════════════ */}
        {/* Commented out per request
        <div
          ref={manifestoReveal.ref}
          className={`text-center mb-20 md:mb-28 max-w-2xl mx-auto transition-all duration-[800ms] ease-out ${manifestoReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <p className="text-[16px] sm:text-[18px] md:text-[20px] font-bold text-[#111827] dark:text-white leading-[1.6] tracking-tight">
            No outsourcing.
            <span className="text-muted dark:text-[#64748B]"> No account managers. </span>
            No layers of communication.
          </p>
          <p className="text-[14px] sm:text-[15px] text-muted dark:text-[#64748B] mt-4 leading-relaxed">
            You&apos;ll work directly with the people building your product.
          </p>
        </div>
        */}

        {/* ══════════════════════════════════
            Founder Cards — 3-col, large
            Commented out per request
            ══════════════════════════════════ */}
        {false && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 md:gap-8 mb-20 md:mb-28">
          {founders.map((founder, i) => {
            const reveal = useReveal();
            return (
              <div
                key={founder.name}
                ref={reveal.ref}
                className={`group relative pt-3 h-full transition-all duration-[800ms] ease-out ${reveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                <StackBackdrop radius="rounded-[24px]" />
                <div className="group relative z-10 h-full rounded-[24px] overflow-hidden bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#1E293B] hover:border-primary/20 dark:hover:border-primary/20 hover:-translate-y-[5px] hover:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.08)] dark:hover:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.15)] transition-all duration-500">
                  {/* Portrait */}
                  <div className="relative h-[320px] sm:h-[300px] md:h-[380px] bg-[#F1F5F9] dark:bg-[#1E293B] overflow-hidden">
                    {founder.image ? (
                      <Image
                        src={founder.image}
                        alt={founder.name}
                        fill
                        className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-700"
                        sizes="(max-width: 640px) 100vw, 33vw"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-20 h-20 rounded-full bg-[#E2E8F0] dark:bg-[#334155] flex items-center justify-center">
                          <svg className="w-10 h-10 text-[#94A3B8] dark:text-[#64748B]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                          </svg>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-7 sm:p-8">
                    <h4 className="text-[18px] font-black text-[#111827] dark:text-white tracking-tight mb-1">
                      {founder.name}
                    </h4>
                    <p className="text-[12px] font-semibold text-primary mb-4">
                      {founder.role}
                    </p>
                    <p className="text-[13px] leading-relaxed text-body dark:text-[#94A3B8] italic mb-5">
                      &ldquo;{founder.quote}&rdquo;
                    </p>

                    {/* Skills */}
                    <div className="flex flex-wrap gap-1.5">
                      {founder.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-0.5 text-[10px] font-semibold text-[#475569] dark:text-[#94A3B8] bg-[#F1F5F9] dark:bg-[#1E293B] rounded-full border border-[#E2E8F0] dark:border-[#334155]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        )}

        {/* ══════════════════════════════════
            Direct collaboration promise
            ══════════════════════════════════ */}
        <div className="text-center mb-16 md:mb-20 max-w-xl mx-auto">
          <p className="text-[17px] sm:text-[19px] font-bold text-[#111827] dark:text-white leading-[1.6] tracking-tight">
            You&apos;ll never be handed to an account manager.
          </p>
          <p className="text-[14px] text-muted dark:text-[#64748B] mt-3 leading-relaxed">
            You&apos;ll work directly with the engineers building your software.
          </p>
        </div>

        {/* ══════════════════════════════════
            Animated Stats
            ══════════════════════════════════ */}
        <div ref={statsReveal.ref} className="mb-20 md:mb-28">
          <div className="rounded-[24px] bg-[#F8FAFC] dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#1E293B] py-12 md:py-16 px-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 md:gap-12 mb-6">
              {stats.map((stat, i) => {
                const count = useCountUp(stat.value, statsReveal.visible);
                return (
                  <div
                    key={stat.label}
                    className={`text-center transition-all duration-[800ms] ease-out ${statsReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                    style={{ transitionDelay: `${i * 120}ms` }}
                  >
                    <p className="text-[40px] sm:text-[48px] md:text-[56px] font-black text-[#111827] dark:text-white tracking-tighter leading-none mb-2">
                      {count}{stat.suffix}
                    </p>
                    <p className="text-[12px] font-semibold text-muted dark:text-[#64748B] uppercase tracking-wider">
                      {stat.label}
                    </p>
                  </div>
                );
              })}
            </div>
            <p className="text-center text-[13px] text-muted dark:text-[#64748B]">
              Every project is developed by our own core team.
            </p>
          </div>
        </div>

        {/* ══════════════════════════════════
            Why companies choose Waglogy
            ══════════════════════════════════ */}
        <div
          ref={philHeaderReveal.ref}
          className={`text-center mb-12 md:mb-16 transition-all duration-[800ms] ease-out ${philHeaderReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h3 className="text-[24px] sm:text-[30px] md:text-[36px] font-black text-[#111827] dark:text-white tracking-tight">
            Why companies choose{" "}
            <span className="text-primary">Waglogy</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 mb-24 md:mb-32">
          {philosophy.map((item, i) => {
            const reveal = useReveal();
            return (
              <div
                key={item.num}
                ref={reveal.ref}
                className={`group relative pt-3 h-full transition-all duration-[800ms] ease-out ${reveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <StackBackdrop radius="rounded-[20px]" />
                <div className="group relative z-10 h-full rounded-[20px] p-7 sm:p-8 bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#1E293B] hover:border-primary/20 dark:hover:border-primary/20 hover:-translate-y-[5px] hover:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.08)] dark:hover:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.15)] transition-all duration-500 overflow-hidden">
                  {/* Watermark */}
                  <span className="absolute -top-5 -right-3 text-[8rem] font-black leading-none text-[#F5F7FA] dark:text-[#151e30] select-none pointer-events-none transition-all duration-500 group-hover:text-[#E4E9F0] dark:group-hover:text-[#1e2d48]">
                    {item.num}
                  </span>

                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-primary/5 dark:bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-[8deg] transition-all duration-500">
                      <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d={item.iconPath} />
                      </svg>
                    </div>

                    <h4 className="text-[16px] font-black text-[#111827] dark:text-white tracking-tight mb-2.5 group-hover:text-primary transition-colors duration-300">
                      {item.title}
                    </h4>

                    <p className="text-[13px] leading-relaxed text-body dark:text-[#94A3B8]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ══════════════════════════════════
            Bottom Quote
            ══════════════════════════════════ */}
        <div
          ref={quoteReveal.ref}
          className={`transition-all duration-[800ms] ease-out ${quoteReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="text-center max-w-3xl mx-auto py-10 md:py-16">
            <div className="w-12 h-[2px] bg-primary mx-auto mb-12 md:mb-16" />
            <blockquote className="text-[24px] sm:text-[32px] md:text-[40px] lg:text-[46px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.2] mb-10">
              &ldquo;We&apos;re not trying to become
              <br />
              the biggest software company.
              <br />
              <br className="hidden sm:block" />
              We&apos;re building one of the
              <br />
              most{" "}
              <span className="text-primary">trusted.</span>&rdquo;
            </blockquote>
            <div className="w-8 h-[1px] bg-[#E2E8F0] dark:bg-[#334155] mx-auto mb-6" />
            <p className="text-[14px] font-semibold text-muted dark:text-[#64748B] uppercase tracking-[0.15em]">
              — Team Waglogy
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
