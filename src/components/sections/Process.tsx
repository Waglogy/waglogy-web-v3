"use client";

import { useEffect, useState, useRef, useCallback } from "react";

/* ── Process steps — reframed for the AI era ──
   AI collapses the time from idea to working software. Our process
   uses that speed without skipping the thinking. `ai: true` marks the
   phases where we lean on AI to move faster.
*/
const steps = [
  {
    num: "01",
    phase: "Phase 01",
    title: "Discover",
    duration: "1–2 days",
    description: "We learn how your business actually works and pinpoint where AI creates real leverage — and where it's just hype.",
    iconPath: "M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z",
    ai: false,
  },
  {
    num: "02",
    phase: "Phase 02",
    title: "Prototype",
    duration: "Days, not months",
    description: "AI-accelerated prototypes you can click within days — so we validate the idea and the experience before building the real thing.",
    iconPath: "M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42",
    ai: true,
  },
  {
    num: "03",
    phase: "Phase 03",
    title: "Build",
    duration: "2–5 weeks",
    description: "Production-grade, scalable code — AI-assisted, human-reviewed. Weekly demos and transparent communication, no surprises.",
    iconPath: "M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5",
    ai: true,
  },
  {
    num: "04",
    phase: "Phase 04",
    title: "Launch",
    duration: "1–2 days",
    description: "We deploy, wire in the automation and AI that actually move your metrics, and make sure everything runs from day one.",
    iconPath: "M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z",
    ai: false,
  },
  {
    num: "05",
    phase: "Phase 05",
    title: "Evolve",
    duration: "Ongoing",
    description: "We keep improving with real usage data and fold in new AI capabilities as they emerge — your product gets better over time.",
    iconPath: "M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941",
    ai: true,
  },
];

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

const jakarta = { fontFamily: "var(--font-jakarta), sans-serif" };

/* ── AI pill ── */
function AiTag() {
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/10 dark:bg-primary/15 text-[9px] font-bold uppercase tracking-[0.12em] text-primary">
      <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
      </svg>
      AI-accelerated
    </span>
  );
}

/* ── Step card ── */
function StepCard({ step, index, active, completed }: { step: typeof steps[0]; index: number; active: boolean; completed: boolean }) {
  const { ref, visible } = useReveal(0.1);

  return (
    <div
      ref={ref}
      className={`transition-all duration-[800ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      style={{ transitionDelay: `${index * 110}ms` }}
    >
      <div className="group relative flex items-start gap-6 md:gap-12">

        {/* ── Timeline node ── */}
        <div className="shrink-0 w-[52px] flex flex-col items-center relative z-10">
          <div className={`w-[52px] h-[52px] rounded-2xl flex items-center justify-center transition-all duration-500 border ${
            active || completed
              ? "bg-primary/10 dark:bg-primary/15 border-primary/20"
              : "bg-white dark:bg-[#0F172A] border-border dark:border-[#334155]"
          } group-hover:scale-105`}>
            {completed ? (
              <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            ) : (
              <svg className={`w-6 h-6 transition-colors duration-500 ${active ? "text-primary" : "text-muted dark:text-[#94A3B8]"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                <path strokeLinecap="round" strokeLinejoin="round" d={step.iconPath} />
              </svg>
            )}
          </div>
        </div>

        {/* ── Content card ── */}
        <div className="flex-1">
          <div className={`rounded-2xl p-6 sm:p-7 md:p-8 border transition-all duration-500 ${
            active
              ? "bg-white dark:bg-[#0F172A] border-primary/25 shadow-[0_20px_50px_-20px_rgba(37,99,235,0.22)]"
              : "bg-white dark:bg-[#0F172A] border-border dark:border-[#1E293B]"
          } group-hover:border-primary/30 group-hover:-translate-y-1 group-hover:shadow-[0_20px_50px_-20px_rgba(37,99,235,0.2)]`}>

            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-4">
              {completed ? (
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  Done
                </span>
              ) : (
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary">{step.phase}</span>
              )}
              <span className="w-1 h-1 rounded-full bg-border dark:bg-[#475569]" />
              <span className="text-[10px] font-semibold text-muted dark:text-[#94A3B8]">{step.duration}</span>
              {step.ai && (
                <>
                  <span className="w-1 h-1 rounded-full bg-border dark:bg-[#475569]" />
                  <AiTag />
                </>
              )}
            </div>

            {/* Title */}
            <h3 className="text-[21px] sm:text-[24px] font-extrabold text-navy dark:text-white tracking-[-0.02em] mb-2.5 group-hover:text-primary transition-colors duration-300" style={jakarta}>
              {step.title}
            </h3>

            {/* Description */}
            <p className="text-[14px] leading-[1.7] text-body dark:text-[#94A3B8] max-w-xl">
              {step.description}
            </p>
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
  const { ref: headerRef, visible: headerVisible } = useReveal();
  const { ref: ctaRef, visible: ctaVisible } = useReveal();
  const { ref: timelineRef, progress } = useScrollProgress();

  const activeIndex = Math.min(steps.length - 1, Math.floor(progress * steps.length));

  return (
    <section id="process" className="w-full bg-bg dark:bg-navy py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1080px] mx-auto px-5 md:px-8">

        {/* ── Header ── */}
        <div
          ref={headerRef}
          className={`mb-16 md:mb-20 transition-all duration-[800ms] ease-out ${headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-4 bg-primary rounded-full" />
            <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-muted dark:text-[#94A3B8]" style={jakarta}>
              How we work
            </span>
          </div>

          <h2 className="text-[34px] sm:text-[46px] md:text-[54px] font-extrabold text-navy dark:text-white tracking-[-0.03em] leading-[1.05] mb-5" style={jakarta}>
            From idea to <span className="text-primary">launch,</span>
            <br />
            we build with clarity.
          </h2>

          <p className="text-[16px] text-body dark:text-[#94A3B8] max-w-xl leading-relaxed">
            AI has collapsed the time from idea to working software. We use that
            speed — without skipping the thinking. Here&apos;s how a project moves.
          </p>
        </div>

        {/* ── Timeline ── */}
        <div ref={timelineRef} className="relative">
          {/* Animated vertical line */}
          <div className="hidden md:block absolute left-[25px] top-[26px] bottom-[26px] w-[2px] z-0">
            <div className="absolute inset-0 bg-border dark:bg-[#1E293B] rounded-full" />
            <div
              className="absolute top-0 left-0 w-full bg-primary rounded-full"
              style={{ height: `${progress * 100}%`, transition: "height 80ms linear" }}
            />
            <div
              className="absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_2px_rgba(37,99,235,0.4)] transition-[top] duration-100 ease-out"
              style={{ top: `calc(${progress * 100}% - 4px)` }}
            />
          </div>

          {/* Steps */}
          <div className="space-y-8 md:space-y-10">
            {steps.map((step, i) => (
              <StepCard key={step.num} step={step} index={i} active={i === activeIndex} completed={i < activeIndex} />
            ))}
          </div>
        </div>

        {/* ── Bottom CTA ── */}
        <div
          ref={ctaRef}
          className={`mt-16 md:mt-20 transition-all duration-[800ms] ease-out ${ctaVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 rounded-2xl border border-border dark:border-[#334155] bg-bg-secondary dark:bg-[#0F172A] p-8 md:p-10">
            <div className="text-center sm:text-left">
              <h3 className="text-[22px] sm:text-[26px] font-extrabold text-navy dark:text-white tracking-[-0.02em] mb-2" style={jakarta}>
                Ready to build something great?
              </h3>
              <p className="text-[14px] text-muted dark:text-[#94A3B8] max-w-md leading-relaxed">
                Launching a first idea or modernizing an existing business — we&apos;ll help you choose the honest path.
              </p>
            </div>
            <a
              href="#reach-out"
              className="group shrink-0 inline-flex items-center gap-2 px-8 h-[54px] text-[14px] font-semibold text-white bg-primary rounded-full hover:bg-primary-dark hover:-translate-y-[1px] transition-all duration-300 shadow-[0_10px_30px_-8px_rgba(37,99,235,0.45)]"
            >
              Let&apos;s build together
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
