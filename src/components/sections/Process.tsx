"use client";

import { useEffect, useState, useRef, useCallback } from "react";

/* ── Process steps ── */
const steps = [
  {
    num: "01",
    phase: "Phase 01",
    title: "Understand",
    duration: "1–2 Days",
    description: "We learn how your business works before recommending any technology.",
    iconPath: "M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z",
    color: "blue" as const,
  },
  {
    num: "02",
    phase: "Phase 02",
    title: "Prototype",
    duration: "1 Week",
    description: "We design an experience your customers will actually enjoy using.",
    iconPath: "M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42",
    color: "violet" as const,
  },
  {
    num: "03",
    phase: "Phase 03",
    title: "Build",
    duration: "2–6 Weeks",
    description: "Weekly updates, transparent communication, and clean, scalable code.",
    iconPath: "M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5",
    color: "emerald" as const,
  },
  {
    num: "04",
    phase: "Phase 04",
    title: "Launch",
    duration: "1–2 Days",
    description: "We test, deploy, and make sure everything runs smoothly from day one.",
    iconPath: "M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z",
    color: "amber" as const,
  },
  {
    num: "05",
    phase: "Phase 05",
    title: "Grow",
    duration: "Ongoing",
    description: "We continue improving your product as your business grows.",
    iconPath: "M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941",
    color: "sky" as const,
  },
];

type StepColor = typeof steps[number]["color"];

const COLORS: Record<StepColor, { iconBg: string; icon: string; dot: string }> = {
  blue:    { iconBg: "bg-blue-50 dark:bg-blue-500/10",       icon: "text-blue-600 dark:text-blue-400",     dot: "bg-blue-500" },
  violet:  { iconBg: "bg-violet-50 dark:bg-violet-500/10",   icon: "text-violet-600 dark:text-violet-400", dot: "bg-violet-500" },
  emerald: { iconBg: "bg-emerald-50 dark:bg-emerald-500/10", icon: "text-emerald-600 dark:text-emerald-400",dot: "bg-emerald-500" },
  amber:   { iconBg: "bg-amber-50 dark:bg-amber-500/10",     icon: "text-amber-600 dark:text-amber-400",   dot: "bg-amber-500" },
  sky:     { iconBg: "bg-sky-50 dark:bg-sky-500/10",         icon: "text-sky-600 dark:text-sky-400",       dot: "bg-sky-500" },
};

/* ── Scroll reveal ── */
function useReveal(threshold = 0.15) {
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

/* ── Scroll progress for animated timeline ── */
function useScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  const handleScroll = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const start = rect.top - vh * 0.7;
    const end = rect.bottom - vh * 0.4;
    const total = end - start;
    if (total <= 0) return;
    setProgress(Math.min(1, Math.max(0, -start / total)));
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return { ref, progress };
}

/* ── Step card ── */
function StepCard({ step, index, active, completed }: { step: typeof steps[0]; index: number; active: boolean; completed: boolean }) {
  const { ref, visible } = useReveal(0.1);
  const c = COLORS[step.color];

  return (
    <div
      ref={ref}
      className={`transition-all duration-[800ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
      style={{ transitionDelay: `${index * 130}ms` }}
    >
      <div className="group relative flex items-start gap-8 md:gap-14">

        {/* ── Timeline node: dot on the line ── */}
        <div className="shrink-0 w-[52px] flex flex-col items-center relative z-10">
          {/* Outer ring — pulses when active */}
          <div className={`w-[52px] h-[52px] rounded-xl ${c.iconBg} backdrop-blur-sm border border-white/60 dark:border-white/5 flex items-center justify-center transition-all duration-500 ${active ? "shadow-[0_6px_20px_-4px_rgba(37,99,235,0.15)] scale-105" : "shadow-[0_4px_16px_-4px_rgba(0,0,0,0.05)]"} group-hover:scale-110 group-hover:rotate-[8deg] group-hover:shadow-[0_8px_24px_-4px_rgba(37,99,235,0.12)]`}>
            <svg className={`w-6 h-6 ${c.icon} transition-transform duration-500`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d={step.iconPath} />
            </svg>
          </div>
        </div>

        {/* ── Content card with subtle stack ── */}
        <div className="flex-1 relative pt-4">
          {/* Back card 2 */}
          <div className="absolute inset-x-4 bottom-1 top-0 rounded-[20px] bg-white/50 dark:bg-[#0F172A]/40 border border-[#E2E8F0]/40 dark:border-[#334155]/25 -translate-y-3 rotate-[1deg] origin-bottom" />
          {/* Back card 1 */}
          <div className="absolute inset-x-2 bottom-0.5 top-0 rounded-[20px] bg-white/70 dark:bg-[#0F172A]/60 border border-[#E2E8F0]/60 dark:border-[#334155]/40 -translate-y-1.5 rotate-[0.4deg] origin-bottom" />

          <div className={`relative z-10 rounded-[20px] p-7 sm:p-8 md:p-9 transition-all duration-500 overflow-hidden border ${active ? "bg-[#FBFCFF] dark:bg-[#111b2e] border-primary/15 dark:border-primary/15 shadow-[0_20px_60px_-15px_rgba(37,99,235,0.08)] dark:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.12)] -translate-y-0.5" : "bg-white dark:bg-[#0F172A] border-[#E2E8F0] dark:border-[#1E293B]"} group-hover:border-primary/20 dark:group-hover:border-primary/20 group-hover:-translate-y-[5px] group-hover:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.1)] dark:group-hover:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.18)]`}>

          {/* Massive watermark — number or checkmark */}
          <span className="absolute -top-10 -right-6 text-[150px] md:text-[170px] font-black leading-none select-none pointer-events-none transition-all duration-500 group-hover:text-[#E4E9F0] dark:group-hover:text-[#1e2d48]">
            {completed ? (
              <svg className="w-[130px] h-[130px] md:w-[150px] md:h-[150px] text-emerald-200/40 dark:text-emerald-500/[0.06]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            ) : (
              <span className="text-[#F3F5F8] dark:text-[#151e30]">{step.num}</span>
            )}
          </span>

          <div className="relative z-10">
            {/* Phase + Duration row */}
            <div className="flex items-center gap-3 mb-4">
              {completed ? (
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-emerald-600 dark:text-emerald-400">
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  Completed
                </span>
              ) : (
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                  {step.phase}
                </span>
              )}
              <span className="w-1 h-1 rounded-full bg-[#CBD5E1] dark:bg-[#475569]" />
              <span className="text-[10px] font-semibold text-muted dark:text-[#64748B]">
                {step.duration}
              </span>
            </div>

            {/* Title */}
            <h3 className="text-[20px] sm:text-[22px] font-black text-[#111827] dark:text-white tracking-tight mb-2.5 group-hover:text-primary transition-colors duration-300">
              {step.title}
            </h3>

            {/* Description — client-facing */}
            <p className="text-[13px] leading-[1.7] text-body dark:text-[#94A3B8] max-w-lg">
              {step.description}
            </p>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   Main Section
   ═══════════════════════════════════════════ */
export default function Process() {
  const headerReveal = useReveal();
  const ctaReveal = useReveal();
  const { ref: timelineRef, progress } = useScrollProgress();

  // Which step is "active" based on scroll progress
  const activeIndex = Math.min(steps.length - 1, Math.floor(progress * steps.length));

  return (
    <section id="process" className="w-full bg-[#FAFBFD] dark:bg-[#080E1A] py-24 md:py-36 overflow-hidden">
      <div className="max-w-[1100px] mx-auto px-5 md:px-8">

        {/* ── Section Header ── */}
        <div
          ref={headerReveal.ref}
          className={`text-center mb-20 md:mb-28 transition-all duration-[800ms] ease-out ${headerReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#1E293B] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span className="text-[11px] font-semibold tracking-[0.1em] uppercase text-muted dark:text-[#94A3B8]">
              Our Process
            </span>
          </div>

          <h2 className="text-[34px] sm:text-[46px] md:text-[56px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.06] mb-5">
            From idea to{" "}
            <span className="text-primary">launch,</span>
            <br />
            we build with clarity.
          </h2>

          <p className="text-[14px] text-muted dark:text-[#64748B] max-w-lg mx-auto leading-relaxed">
            A transparent process that keeps every project organized, collaborative, and focused on measurable results.
          </p>
        </div>

        {/* ── Timeline ── */}
        <div ref={timelineRef} className="relative">

          {/* ── Animated vertical line ── */}
          <div className="hidden md:block absolute left-[25px] top-[26px] bottom-[26px] w-[2px] z-0">
            {/* Gray track */}
            <div className="absolute inset-0 bg-[#E5E7EB] dark:bg-[#1E293B] rounded-full" />
            {/* Blue fill — animates with scroll */}
            <div
              className="absolute top-0 left-0 w-full bg-primary rounded-full"
              style={{
                height: `${progress * 100}%`,
                transition: "height 80ms linear",
              }}
            />
            {/* Glowing dot at the tip of the line */}
            <div
              className="absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_2px_rgba(37,99,235,0.4)] transition-[top] duration-100 ease-out"
              style={{ top: `calc(${progress * 100}% - 4px)` }}
            />
          </div>

          {/* ── Step nodes on the line (dots) ── */}
          {steps.map((step, i) => {
            const stepPosition = i / (steps.length - 1);
            const isPast = progress >= stepPosition;
            const c = COLORS[step.color];
            return (
              <div
                key={`dot-${step.num}`}
                className="hidden md:block absolute left-[19px] w-[14px] h-[14px] z-20"
                style={{ top: `calc(${stepPosition * 100}% * ((100% - 52px) / 100%) + 26px - 7px)` }}
              >
                <div className={`w-full h-full rounded-full border-[2.5px] transition-all duration-500 ${isPast ? `${c.dot} border-white dark:border-[#080E1A] shadow-[0_0_0_3px] shadow-primary/20` : "bg-white dark:bg-[#0F172A] border-[#E5E7EB] dark:border-[#334155]"}`} />
              </div>
            );
          })}

          {/* Steps */}
          <div className="space-y-14 md:space-y-16">
            {steps.map((step, i) => (
              <StepCard key={step.num} step={step} index={i} active={i === activeIndex} completed={i < activeIndex} />
            ))}
          </div>
        </div>

        {/* ── Bottom CTA — 80px gap ── */}
        <div
          ref={ctaReveal.ref}
          className={`mt-28 md:mt-36 transition-all duration-[800ms] ease-out ${ctaReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div
            className="relative text-center rounded-[28px] px-8 py-16 sm:px-14 sm:py-20 border border-blue-100/80 dark:border-[#334155] overflow-hidden w-full"
            style={{ background: "linear-gradient(145deg, #F8FBFF 0%, #EDF3FF 40%, #F0F4FF 70%, #F8FBFF 100%)" }}
          >
            {/* Dark mode bg */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#111827] to-[#1E293B] dark:block hidden" />

            {/* Radial glow behind button */}
            <div className="absolute left-1/2 bottom-[30%] -translate-x-1/2 w-[400px] h-[200px] bg-primary/[0.06] dark:bg-primary/[0.08] rounded-full blur-[80px] pointer-events-none" />

            <div className="relative z-10">
              <h3 className="text-[26px] sm:text-[32px] md:text-[36px] font-black text-[#111827] dark:text-white tracking-tight mb-4">
                Ready to build something great?
              </h3>
              <p className="text-[14px] text-muted dark:text-[#94A3B8] max-w-lg mx-auto leading-relaxed mb-10">
                Whether you&apos;re launching your first idea or modernizing an existing business, we&apos;ll help you choose the right solution.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
                <a
                  href="#reach-out"
                  className="group inline-flex items-center gap-2.5 px-8 py-4 text-[14px] font-bold text-white bg-primary rounded-full hover:bg-primary-dark transition-all duration-300 shadow-[0_8px_28px_-6px_rgba(37,99,235,0.45)] hover:shadow-[0_12px_36px_-6px_rgba(37,99,235,0.5)]"
                >
                  Let&apos;s Build Together
                  <svg className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </a>
                <a
                  href="#reach-out"
                  className="inline-flex items-center gap-2 text-[13px] font-bold text-primary hover:text-primary-dark transition-colors"
                >
                  Book a Free Strategy Call
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
