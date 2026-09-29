"use client";

import Image from "next/image";
import { useEffect, useState, useRef } from "react";

/* ── Founders — real people, real names ── */
const founders = [
  {
    name: "Bhupesh Sharma",
    role: "Founder & Software Engineer",
    image: "/images/carosel.png",
  },
  {
    name: "Avishek Adhikari",
    role: "Co-Founder & Cloud Infrastructure",
    image: "/images/avishek.png",
  },
  {
    name: "Roshan Chhetri",
    role: "Co-Founder & AI Engineer",
    image: "/images/roshan.png",
  },
  {
    name: "Rahul Sharma",
    role: "Business Head & Automation Engineer",
    image: "/images/rahul.png",
  },
];

/* ── Why companies choose Waglogy ── */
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
    description: "We don't disappear after launch. We keep improving your product as you grow.",
    iconPath: "M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z",
  },
  {
    num: "04",
    title: "Modern Engineering",
    description: "Clean architecture, scalable systems, and AI-first thinking baked in.",
    iconPath: "M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z",
  },
];

const jakarta = { fontFamily: "var(--font-jakarta), sans-serif" };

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

/* ═══════════════════════════════════════════
   Main Section
   ═══════════════════════════════════════════ */
export default function Team() {
  const { ref: headerRef, visible: headerVisible } = useReveal();
  const { ref: photoRef, visible: photoVisible } = useReveal();
  const { ref: foundersRef, visible: foundersVisible } = useReveal();
  const { ref: philRef, visible: philVisible } = useReveal();

  return (
    <section id="team" className="w-full bg-bg-secondary dark:bg-[#0B1120] py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">

        {/* ── Header ── */}
        <div
          ref={headerRef}
          className={`mb-12 md:mb-14 transition-all duration-[800ms] ease-out ${headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-4 bg-primary rounded-full" />
            <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-muted dark:text-[#94A3B8]" style={jakarta}>
              Who we are
            </span>
          </div>

          <h2 className="text-[34px] sm:text-[44px] md:text-[52px] font-extrabold text-navy dark:text-white tracking-[-0.03em] leading-[1.05] mb-5" style={jakarta}>
            The people behind
            <br />
            <span className="text-primary">Waglogy.</span>
          </h2>

          <p className="text-[16px] text-body dark:text-[#94A3B8] max-w-xl leading-relaxed">
            A small, in-house team of engineers and AI builders in Gangtok. Real
            people you&apos;ll actually talk to — from the first call to launch and beyond.
          </p>
        </div>

        {/* ── Real team photo — the centerpiece ── */}
        <div
          ref={photoRef}
          className={`mb-8 transition-all duration-[1000ms] ease-out ${photoVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div
            className="relative rounded-3xl border border-border dark:border-[#1E293B] overflow-hidden"
            style={{ background: "linear-gradient(180deg, #FFFFFF 0%, #EEF4FF 100%)" }}
          >
            {/* dark-mode wash */}
            <div className="absolute inset-0 hidden dark:block bg-gradient-to-b from-[#0F172A] to-[#111b2e]" />
            {/* soft brand glow */}
            <div className="absolute left-1/2 top-1/4 -translate-x-1/2 w-[520px] h-[320px] bg-primary/[0.07] dark:bg-primary/[0.14] rounded-full blur-[100px] pointer-events-none" />
            {/* fine grid */}
            <div
              className="absolute inset-0 opacity-[0.04] pointer-events-none"
              style={{
                backgroundImage: "linear-gradient(#2563EB 1px, transparent 1px), linear-gradient(90deg, #2563EB 1px, transparent 1px)",
                backgroundSize: "56px 56px",
              }}
            />

            {/* Giant brand signature behind the team — they stand in front of it */}
            <p
              aria-hidden="true"
              className="pointer-events-none select-none absolute inset-x-0 bottom-0 text-center font-bold leading-[0.8] tracking-[-0.05em] text-transparent bg-clip-text bg-gradient-to-b from-[#CBDAF3] to-transparent dark:from-white/[0.07] dark:to-transparent"
              style={{ fontFamily: "var(--font-logo), sans-serif", fontSize: "clamp(4rem, 20vw, 18rem)" }}
            >
              Waglogy
            </p>

            <div className="relative flex flex-col items-center pt-10 md:pt-14">
              <Image
                src="/images/newteam.png"
                alt="The Waglogy team — engineers and AI builders in Gangtok"
                width={900}
                height={600}
                priority
                className="relative z-10 w-full max-w-[720px] h-auto object-contain"
                sizes="(max-width: 768px) 100vw, 720px"
              />

              {/* Caption strip */}
              <div className="relative z-10 w-full px-6 pb-6 -mt-4">
                <div className="mx-auto max-w-[720px] flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-border/70 dark:border-white/10 pt-5">
                  <p className="text-[15px] font-extrabold text-navy dark:text-white" style={jakarta}>Team Waglogy</p>
                  <p className="text-[12px] font-medium text-muted dark:text-[#94A3B8]">Engineers · Designers · AI Builders — Gangtok, Sikkim</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Founders credit ── */}
        <div
          ref={foundersRef}
          className={`grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-20 md:mb-24 transition-all duration-[800ms] ease-out ${foundersVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          {founders.map((f, i) => (
            <div
              key={f.name}
              className="flex flex-col items-center text-center gap-3 rounded-2xl p-4 sm:p-5 bg-white dark:bg-[#0F172A] border border-border dark:border-[#1E293B]"
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <span className="relative w-14 h-14 sm:w-16 sm:h-16 shrink-0 rounded-full overflow-hidden ring-2 ring-white dark:ring-[#0F172A] bg-primary/10 dark:bg-primary/20 flex items-center justify-center">
                {f.image ? (
                  <Image src={f.image} alt={f.name} fill className="object-cover object-top" sizes="64px" />
                ) : (
                  <span className="text-[20px] font-extrabold text-primary" style={jakarta}>{f.name.charAt(0)}</span>
                )}
              </span>
              <div className="min-w-0">
                <p className="text-[13px] sm:text-[15px] font-bold text-navy dark:text-white tracking-[-0.01em] leading-tight" style={jakarta}>{f.name}</p>
                <p className="text-[11px] sm:text-[12.5px] font-medium text-primary leading-snug mt-0.5">{f.role}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ── Why companies choose Waglogy ── */}
        <div
          ref={philRef}
          className={`mb-10 md:mb-12 transition-all duration-[800ms] ease-out ${philVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <h3 className="text-[24px] sm:text-[30px] md:text-[34px] font-extrabold text-navy dark:text-white tracking-[-0.02em]" style={jakarta}>
            Why companies choose <span className="text-primary">Waglogy</span>
          </h3>
          <p className="mt-3 text-[16px] text-body dark:text-[#94A3B8] max-w-xl leading-relaxed">
            Not the biggest studio — one of the most trusted. Here&apos;s what that looks like when you work with us.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {philosophy.map((item) => (
            <div
              key={item.num}
              className="group flex flex-col h-full rounded-2xl p-7 bg-white dark:bg-[#0F172A] border border-border dark:border-[#1E293B] hover:border-primary/30 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(37,99,235,0.2)] transition-all duration-400"
            >
              <span className="text-[12px] font-mono text-muted/50 dark:text-[#94A3B8]/40 mb-4">{item.num}</span>
              <div className="w-12 h-12 rounded-xl bg-primary/10 dark:bg-primary/15 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-400">
                <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                  <path strokeLinecap="round" strokeLinejoin="round" d={item.iconPath} />
                </svg>
              </div>
              <h4 className="text-[16px] font-bold text-navy dark:text-white tracking-[-0.01em] mb-2.5 group-hover:text-primary transition-colors duration-300" style={jakarta}>
                {item.title}
              </h4>
              <p className="text-[13.5px] leading-relaxed text-body dark:text-[#94A3B8]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
