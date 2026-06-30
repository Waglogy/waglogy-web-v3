"use client";

import Image from "next/image";
import { useRef, useState, useEffect, useCallback } from "react";

/* ── Project carousel data ── */
const heroProjects = [
  { title: "Great Himalayan Escape", tag: "Travel", image: "/images/1.png" },
  { title: "SB Vidyalaya", tag: "Education", image: "/images/2.png" },
  { title: "Himato", tag: "AI · Technology", image: "/images/4.png" },
  { title: "DH Enterprise", tag: "Business", image: "/images/5.png" },
  { title: "AlphaBytes", tag: "Technology", image: "/images/6.png" },
  { title: "Turtles Morjim", tag: "Business · Goa", image: "/images/7.png" },
];

/* ── Industries we build for ── */
const industries = [
  { label: "Education", color: "#EF4444" },
  { label: "Travel & AI", color: "#8B5CF6" },
  { label: "Construction", color: "#F59E0B" },
  { label: "Hospitality", color: "#2563EB" },
  { label: "Organizations", color: "#0EA5E9" },
];

function ShowcaseRotator() {
  const [active, setActive] = useState(0);

  const next = useCallback(() => {
    setActive((prev) => (prev + 1) % industries.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 3000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <div className="relative z-10">
      {/* Dashboard card */}
      <div className="bg-white dark:bg-[#0F172A] rounded-2xl border border-[#E2E8F0] dark:border-[#334155] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.1)] dark:shadow-[0_30px_80px_-20px_rgba(0,0,0,0.4)] overflow-hidden">
        {/* Chrome */}
        <div className="flex items-center gap-2 px-4 py-2.5 bg-[#F8FAFC] dark:bg-[#1E293B] border-b border-[#E2E8F0] dark:border-[#334155]">
          <div className="flex gap-1.5">
            <span className="w-[10px] h-[10px] rounded-full bg-[#FF5F57]" />
            <span className="w-[10px] h-[10px] rounded-full bg-[#FEBC2E]" />
            <span className="w-[10px] h-[10px] rounded-full bg-[#28C840]" />
          </div>
          <div className="flex-1 h-6 bg-white dark:bg-[#0F172A] rounded-lg flex items-center px-3 border border-[#E2E8F0] dark:border-[#334155]">
            <svg className="w-2.5 h-2.5 text-[#94A3B8] mr-1.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>
            <span className="text-[10px] text-[#94A3B8]">app.waglogy.com/dashboard</span>
          </div>
        </div>

        {/* Dashboard content */}
        <div className="p-4 md:p-5">
          {/* Header */}
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="text-[10px] text-[#94A3B8] mb-0.5">Project Overview</p>
              <p className="text-[16px] font-bold text-[#111827] dark:text-white tracking-tight">Client Dashboard</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 text-[8px] font-bold text-[#22C55E] bg-[#22C55E]/10 rounded-full flex items-center gap-1">
                <span className="w-1 h-1 rounded-full bg-[#22C55E] animate-pulse" /> All Systems Live
              </span>
            </div>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-3 gap-3 mb-5">
            {[
              { label: "Projects Delivered", value: "24", icon: "M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z", color: "#2563EB" },
              { label: "Client Satisfaction", value: "98%", icon: "M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z", color: "#F59E0B" },
              { label: "Industries Served", value: "12+", icon: "M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 0h.008v.008h-.008V7.5z", color: "#8B5CF6" },
            ].map((m) => (
              <div key={m.label} className="bg-[#F8FAFC] dark:bg-[#1E293B] rounded-xl p-3 border border-[#E2E8F0]/60 dark:border-[#334155]/60">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-[8px] text-[#94A3B8] font-medium">{m.label}</p>
                  <svg className="w-3.5 h-3.5" style={{ color: m.color }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d={m.icon} /></svg>
                </div>
                <p className="text-[20px] font-bold text-[#111827] dark:text-white tracking-tight leading-none">{m.value}</p>
              </div>
            ))}
          </div>

          {/* Industries row — animated highlight */}
          <div className="bg-[#F8FAFC] dark:bg-[#1E293B] rounded-xl p-3 border border-[#E2E8F0]/60 dark:border-[#334155]/60 mb-4">
            <p className="text-[8px] font-semibold text-[#111827] dark:text-white mb-2.5">Industries We Build For</p>
            <div className="flex flex-wrap gap-1.5">
              {industries.map((ind, i) => (
                <span
                  key={ind.label}
                  className={`text-[8px] font-medium px-2.5 py-1 rounded-full border transition-all duration-500 ${
                    i === active
                      ? "text-white border-transparent shadow-sm"
                      : "text-[#64748B] dark:text-[#94A3B8] border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#0F172A]"
                  }`}
                  style={i === active ? { background: ind.color } : {}}
                >
                  {ind.label}
                </span>
              ))}
            </div>
          </div>

          {/* Activity + chart row */}
          <div className="grid grid-cols-2 gap-3">
            {/* Chart */}
            <div className="bg-[#F8FAFC] dark:bg-[#1E293B] rounded-xl p-3 border border-[#E2E8F0]/60 dark:border-[#334155]/60">
              <p className="text-[8px] font-semibold text-[#111827] dark:text-white mb-2">Growth</p>
              <div className="flex items-end gap-[3px] h-[50px]">
                {[25, 40, 35, 55, 45, 70, 50, 75, 60, 85, 90, 95].map((h, i) => (
                  <div key={i} className="flex-1 rounded-t-[2px] transition-all duration-700" style={{ height: `${h}%`, background: i >= 10 ? "#2563EB" : i >= 7 ? "rgba(37,99,235,0.35)" : "rgba(37,99,235,0.1)" }} />
                ))}
              </div>
            </div>

            {/* Founder */}
            <div className="bg-[#F8FAFC] dark:bg-[#1E293B] rounded-xl border border-[#E2E8F0]/60 dark:border-[#334155]/60 overflow-hidden flex items-stretch">
              <div className="flex-1 p-2.5 flex flex-col justify-center">
                <p className="text-[7px] text-[#475569] dark:text-[#94A3B8] leading-relaxed mb-1.5">Dedicated engineers, designers &amp; strategists building digital products that drive real business results.</p>
                <p className="text-[6px] font-semibold text-[#2563EB] uppercase tracking-wider">Team Waglogy</p>
              </div>
              <div className="w-[60px] shrink-0 flex items-end justify-center">
                <Image
                  src="/images/carosel.png"
                  alt="Bhupesh — Founder"
                  width={100}
                  height={125}
                  className="w-full h-auto object-contain"
                  sizes="60px"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Industry pills below */}
      <div className="flex items-center justify-center gap-2 mt-4">
        {industries.map((ind, i) => (
          <a
            key={ind.label}
            href="/projects"
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-medium transition-all duration-[250ms] ${
              i === active
                ? "bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] shadow-sm text-[#111827] dark:text-white"
                : "text-[#94A3B8] hover:text-[#475569]"
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full transition-all duration-[250ms]" style={{ background: i === active ? ind.color : "#CBD5E1" }} />
            <span className="hidden sm:inline">{ind.label}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={heroRef}
      className="relative w-full overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #FFFFFF 0%, #F8FBFF 50%, #EEF6FF 100%)",
      }}
    >
      {/* Dark mode overlay */}
      <div className="absolute inset-0 bg-navy dark:block hidden" />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#2563EB 1px, transparent 1px), linear-gradient(90deg, #2563EB 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* ── Main container ── */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-5 md:pl-12 md:pr-8 pt-16 md:pt-24 lg:pt-20 pb-8 md:pb-12">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* ════════════════════════════════════════════
              LEFT SIDE — Copy + CTAs
              ════════════════════════════════════════════ */}
          <div className="flex-1 flex flex-col justify-center items-start max-w-[560px]">
            {/* Small label */}
            <div className="hero-fade-up inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#E2E8F0] dark:border-[#334155] bg-white/60 dark:bg-[#1E293B]/60 backdrop-blur-sm mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-pulse" />
              <span
                className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#6B7280] dark:text-[#94A3B8]"
                style={{ fontFamily: "var(--font-jakarta), sans-serif" }}
              >
                Software &amp; AI Development Company
              </span>
            </div>

            {/* Main heading */}
            <h1
              className="hero-fade-up hero-delay-1 text-[36px] sm:text-[44px] md:text-[52px] lg:text-[56px] xl:text-[62px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#111827] dark:text-white mb-5 md:mb-6"
              style={{ fontFamily: "var(--font-jakarta), sans-serif" }}
            >
              Building Software That Helps{" "}
              <span className="text-[#2563EB]">Businesses Grow.</span>
            </h1>

            {/* Subheading */}
            <p className="hero-fade-up hero-delay-2 text-[15px] md:text-[16px] lg:text-[17px] leading-[1.7] text-[#6B7280] dark:text-[#94A3B8] max-w-[480px] mb-7 md:mb-8">
              We design, develop, and deploy websites, mobile applications,
              AI-powered solutions, cloud infrastructure, and custom software
              that help businesses automate, scale, and grow.
            </p>

            {/* Buttons */}
            <div className="hero-fade-up hero-delay-3 flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto mb-7 md:mb-8">
              <a
                href="#contact"
                className="inline-flex items-center justify-center h-[50px] px-7 text-[14px] font-semibold text-white bg-[#2563EB] rounded-full shadow-[0_8px_24px_rgba(37,99,235,0.18)] hover:bg-[#1D4ED8] hover:shadow-[0_8px_24px_rgba(37,99,235,0.28)] hover:-translate-y-[1px] active:translate-y-0 transition-all duration-[250ms] ease-in-out"
              >
                Start Your Project
                <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </a>
              <a
                href="#projects"
                className="inline-flex items-center justify-center h-[50px] px-7 text-[14px] font-semibold text-[#111827] dark:text-white border border-[#E2E8F0] dark:border-[#334155] rounded-full hover:border-[#2563EB] hover:text-[#2563EB] hover:-translate-y-[1px] active:translate-y-0 transition-all duration-[250ms] ease-in-out bg-white/50 dark:bg-[#1E293B]/50 backdrop-blur-sm"
              >
                Explore Our Work
              </a>
            </div>

            {/* Tech stack */}
            <div className="hero-fade-up hero-delay-4 flex flex-wrap items-center gap-5 md:gap-6 text-[#94A3B8]">
              <div className="flex items-center gap-1.5">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 10.11c1.03 0 1.87.84 1.87 1.89 0 1-.84 1.85-1.87 1.85S10.13 13 10.13 12c0-1.05.84-1.89 1.87-1.89M7.37 20c.63.38 2.01-.2 3.6-1.7-.52-.59-1.03-1.23-1.51-1.9a22.7 22.7 0 01-2.4-.36c-.51 2.14-.32 3.61.31 3.96m.71-5.74l-.29-.51c-.11.29-.22.58-.29.86.27.06.57.11.88.16l-.3-.51m6.54-.76l.81-1.5-.81-1.5c-.3-.53-.62-1-.91-1.47C13.17 9 12.6 9 12 9c-.6 0-1.17 0-1.71.03-.29.47-.61.94-.91 1.47L8.57 12l.81 1.5c.3.53.62 1 .91 1.47.54.03 1.11.03 1.71.03.6 0 1.17 0 1.71-.03.29-.47.61-.94.91-1.47M12 6.78c-.19.22-.39.45-.59.72h1.18c-.2-.27-.4-.5-.59-.72m0 10.44c.19-.22.39-.45.59-.72h-1.18c.2.27.4.5.59.72M16.62 4c-.62-.38-2 .2-3.59 1.7.52.59 1.03 1.23 1.51 1.9.82.08 1.63.2 2.4.36.51-2.14.32-3.61-.32-3.96m-.7 5.74l.29.51c.11-.29.22-.58.29-.86-.27-.06-.57-.11-.88-.16l.3.51m1.45-7.05c1.47.84 1.63 3.05 1.01 5.63 2.54.75 4.37 1.99 4.37 3.68 0 1.69-1.83 2.93-4.37 3.68.62 2.58.46 4.79-1.01 5.63-1.46.84-3.45-.12-5.37-1.95-1.92 1.83-3.91 2.79-5.38 1.95-1.46-.84-1.62-3.05-1-5.63-2.54-.75-4.37-1.99-4.37-3.68 0-1.69 1.83-2.93 4.37-3.68-.62-2.58-.46-4.79 1-5.63 1.47-.84 3.46.12 5.38 1.95 1.92-1.83 3.91-2.79 5.37-1.95M17.08 12c.34.75.64 1.5.89 2.26 2.1-.63 3.28-1.53 3.28-2.26 0-.73-1.18-1.63-3.28-2.26-.25.76-.55 1.51-.89 2.26M6.92 12c-.34-.75-.64-1.5-.89-2.26-2.1.63-3.28 1.53-3.28 2.26 0 .73 1.18 1.63 3.28 2.26.25-.76.55-1.51.89-2.26m9 2.26l-.3.51c.31-.05.61-.1.88-.16-.07-.28-.18-.57-.29-.86l-.29.51m-2.89 4.04c1.59 1.5 2.97 2.08 3.59 1.7.64-.35.83-1.82.32-3.96-.77.16-1.58.28-2.4.36-.48.67-.99 1.31-1.51 1.9M8.08 9.74l.3-.51c-.31.05-.61.1-.88.16.07.28.18.57.29.86l.29-.51m2.89-4.04C9.38 4.2 8 3.62 7.37 4c-.63.35-.82 1.82-.31 3.96a22.7 22.7 0 012.4-.36c.48-.67.99-1.31 1.51-1.9z"/></svg>
                <span className="text-[12px] font-medium text-[#475569] dark:text-[#94A3B8]">React</span>
              </div>
              <div className="flex items-center gap-1.5">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 1.85c-.27 0-.55.07-.78.2l-7.44 4.3c-.48.28-.78.8-.78 1.36v8.58c0 .56.3 1.08.78 1.36l1.95 1.12c.95.46 1.27.46 1.71.46 1.4 0 2.21-.85 2.21-2.33V8.44c0-.12-.09-.21-.21-.21H8.22c-.12 0-.21.09-.21.21v8.06c0 .66-.68 1.31-1.77.76L4.16 16.2c-.07-.04-.12-.12-.12-.21V7.41c0-.09.05-.17.12-.21l7.44-4.29c.07-.04.16-.04.22 0l7.44 4.29c.07.04.12.12.12.21v8.58c0 .09-.05.17-.12.21l-7.44 4.29c-.07.04-.15.04-.22 0l-1.88-1.12c-.06-.03-.12-.04-.18-.01-.52.3-.62.33-1.12.5-.12.04-.31.11.07.32l2.48 1.47c.24.14.5.21.78.21s.55-.07.78-.2l7.44-4.3c.48-.28.78-.8.78-1.36V7.71c0-.56-.3-1.08-.78-1.36l-7.44-4.3c-.23-.13-.5-.2-.78-.2z"/></svg>
                <span className="text-[12px] font-medium text-[#475569] dark:text-[#94A3B8]">Node.js</span>
              </div>
              <div className="flex items-center gap-1.5">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M11.572 0c-.176 0-.31.001-.358.007a19.76 19.76 0 01-.364.033C7.443.346 4.25 2.185 2.228 5.012a11.875 11.875 0 00-2.119 5.243c-.096.659-.108.854-.108 1.747s.012 1.089.108 1.748c.652 4.506 3.86 8.292 8.209 9.695.779.25 1.6.422 2.534.525.363.04 1.935.04 2.299 0 1.611-.178 2.977-.577 4.323-1.264.207-.106.247-.134.219-.158-.02-.013-.9-1.193-1.955-2.62l-1.919-2.592-2.404-3.558a338.739 338.739 0 00-2.422-3.556c-.009-.002-.018 1.579-.023 3.51-.007 3.38-.01 3.515-.052 3.595a.426.426 0 01-.206.214c-.075.037-.14.044-.495.044H7.81l-.108-.068a.438.438 0 01-.157-.171l-.05-.106.006-4.703.007-4.705.072-.092a.645.645 0 01.174-.143c.096-.047.134-.051.54-.051.478 0 .558.018.682.154.035.038 1.337 1.999 2.895 4.361a10760.433 10760.433 0 004.735 7.17l1.9 2.879.096-.063a12.317 12.317 0 002.466-2.163 11.944 11.944 0 002.824-6.134c.096-.66.108-.854.108-1.748 0-.893-.012-1.088-.108-1.747-.652-4.506-3.859-8.292-8.208-9.695a12.597 12.597 0 00-2.499-.523A33.119 33.119 0 0011.572 0zm4.069 7.217c.347 0 .408.005.486.047a.473.473 0 01.237.277c.018.06.023 1.365.018 4.304l-.006 4.218-.744-1.14-.746-1.14v-3.066c0-1.982.01-3.097.023-3.15a.478.478 0 01.233-.296c.096-.05.13-.054.5-.054z"/></svg>
                <span className="text-[12px] font-medium text-[#475569] dark:text-[#94A3B8]">Next.js</span>
              </div>
              <div className="flex items-center gap-1.5">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M17.128 0a10.134 10.134 0 00-2.755.403l-.063.02A10.922 10.922 0 0012.6.258C11.422.238 10.41.524 9.594 1 8.79.721 7.122.24 5.364.336 4.14.403 2.804.775 1.814 1.82.827 2.865.305 4.482.415 6.682c.03.607.203 1.597.49 2.879s.69 2.783 1.193 4.152c.503 1.37 1.054 2.6 1.915 3.436.43.419 1.022.771 1.72.742.49-.02.933-.235 1.315-.552.186.245.385.352.566.451.228.125.45.21.68.266.413.103.861.132 1.39.08a4.878 4.878 0 001.14-.303v.567c-.006.675.037 1.385.208 2.028.086.322.222.676.46.964.237.288.6.515 1.03.515.263 0 .524-.104.728-.247.204-.142.37-.322.504-.527.27-.41.44-.933.556-1.497.058-.28.091-.49.111-.664l.01-.08.337-.357c.333-.36.624-.752.87-1.164l.088-.156-.015.247c-.025.404-.062 1.227.043 1.835.052.303.148.637.382.862.117.113.29.212.498.212.117 0 .244-.037.357-.088.376-.172.652-.522.855-.933.406-.822.588-1.86.576-2.455a29.506 29.506 0 00-.065-1.112l-.009-.147c.014-.122.032-.266.045-.408.055-.607.073-1.274-.002-1.85a3.115 3.115 0 00-.107-.528c.233-.168.377-.335.505-.556.161-.278.273-.616.34-1.012.132-.79.07-1.806-.127-3.15a29.587 29.587 0 00-.088-.554c.013-.022.026-.04.04-.064.79-1.304 1.064-2.734.975-3.976-.091-1.263-.52-2.378-1.29-3.003-.769-.625-1.634-.737-2.39-.714z"/></svg>
                <span className="text-[12px] font-medium text-[#475569] dark:text-[#94A3B8]">PostgreSQL</span>
              </div>
              <div className="flex items-center gap-1.5">
                <svg className="w-5 h-4" viewBox="0 0 24 16" fill="currentColor"><path d="M6.763 10.036c0 .296.032.535.088.71.064.176.144.368.256.576.04.063.056.127.056.183 0 .08-.048.16-.152.24l-.503.335a.383.383 0 01-.208.072c-.08 0-.16-.04-.239-.112a2.47 2.47 0 01-.287-.374 6.18 6.18 0 01-.248-.47c-.622.734-1.405 1.101-2.347 1.101-.67 0-1.205-.191-1.596-.574-.391-.384-.59-.894-.59-1.533 0-.678.239-1.23.726-1.644.487-.415 1.133-.623 1.955-.623.272 0 .551.024.846.064.296.04.6.104.918.176v-.583c0-.607-.127-1.03-.375-1.277-.255-.248-.686-.367-1.3-.367-.28 0-.568.031-.863.103a6.395 6.395 0 00-.862.272 2.3 2.3 0 01-.28.104.488.488 0 01-.127.023c-.112 0-.168-.08-.168-.247v-.391c0-.128.016-.224.056-.28a.597.597 0 01.224-.167 4.59 4.59 0 01.958-.343A4.84 4.84 0 014.83 5.06c.727 0 1.261.167 1.605.494.336.328.503.823.503 1.492v1.966l-.176.024zm-3.244 1.205c.263 0 .534-.048.822-.144.287-.096.543-.271.758-.51.128-.152.224-.32.272-.512.047-.191.08-.423.08-.694v-.335a6.66 6.66 0 00-.735-.136 6.02 6.02 0 00-.75-.048c-.535 0-.926.104-1.19.32-.263.215-.39.518-.39.917 0 .375.095.655.295.846.191.2.47.296.838.296zm6.41.862c-.144 0-.24-.024-.304-.08-.064-.048-.12-.16-.168-.311L7.586 5.55a1.398 1.398 0 01-.072-.335c0-.128.064-.2.191-.2h.783c.152 0 .256.025.304.08.064.048.112.16.16.312l1.342 5.284 1.245-5.284c.04-.16.088-.264.152-.312a.53.53 0 01.32-.08h.638c.152 0 .256.025.32.08.063.048.12.16.151.312l1.261 5.348 1.381-5.348c.048-.16.104-.264.16-.312a.49.49 0 01.303-.08h.743c.128 0 .2.064.2.2 0 .04-.009.08-.017.128a1.137 1.137 0 01-.056.215l-1.918 6.17c-.048.16-.104.263-.168.311-.064.048-.176.08-.303.08h-.687c-.152 0-.256-.024-.32-.08-.063-.056-.119-.16-.15-.32L13.553 6.72l-1.23 5.14c-.04.16-.087.264-.15.32-.064.056-.176.08-.32.08h-.687zm10.256.215c-.415 0-.83-.048-1.229-.143-.399-.096-.71-.2-.918-.32-.128-.071-.216-.151-.248-.223a.563.563 0 01-.048-.224v-.407c0-.167.064-.247.183-.247.048 0 .096.008.144.024.048.016.12.048.2.08.271.12.566.215.878.279.32.064.63.096.95.096.502 0 .894-.088 1.165-.264a.86.86 0 00.415-.758.777.777 0 00-.215-.559c-.144-.151-.415-.287-.806-.415l-1.157-.36c-.583-.183-1.014-.454-1.277-.813a1.902 1.902 0 01-.4-1.158c0-.335.073-.63.216-.886.144-.255.335-.479.575-.654.24-.184.511-.32.83-.415a3.48 3.48 0 011.013-.144c.176 0 .36.008.543.032.191.024.367.056.543.096.168.04.327.08.479.128.152.048.272.096.36.144a.732.732 0 01.247.2.388.388 0 01.072.247v.375c0 .168-.064.256-.184.256a.83.83 0 01-.303-.096 3.652 3.652 0 00-1.532-.311c-.455 0-.815.071-1.062.223-.248.152-.375.383-.375.694 0 .223.08.415.24.567.16.152.455.303.878.44l1.133.358c.574.184.99.44 1.237.767.248.328.367.702.367 1.117 0 .343-.072.655-.207.926-.144.272-.336.511-.583.703-.248.2-.543.343-.886.447-.36.111-.742.167-1.142.167z"/></svg>
                <span className="text-[12px] font-medium text-[#475569] dark:text-[#94A3B8]">AWS</span>
              </div>
            </div>

          </div>

          {/* ════════════════════════════════════════════
              RIGHT SIDE — Rotating project showcase
              ════════════════════════════════════════════ */}
          <div className="flex-1 w-full lg:max-w-[620px] relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#2563EB]/[0.04] rounded-full blur-[120px] pointer-events-none" />
            <ShowcaseRotator />
          </div>
        </div>

        {/* ════════════════════════════════════════════
            RECENT PROJECTS CAROUSEL
            ════════════════════════════════════════════ */}
        <div className="mt-16 md:mt-24 pb-4">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="w-1 h-4 bg-[#2563EB] rounded-full" />
              <p
                className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#94A3B8]"
                style={{ fontFamily: "var(--font-jakarta), sans-serif" }}
              >
                Trusted By
              </p>
            </div>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById("hero-marquee");
                  if (el) el.style.animationDirection = "reverse";
                  setTimeout(() => {
                    if (el) el.style.animationDirection = "normal";
                  }, 1500);
                }}
                className="w-7 h-7 rounded-full border border-[#E2E8F0] dark:border-[#334155] flex items-center justify-center hover:border-[#2563EB] hover:text-[#2563EB] text-[#94A3B8] transition-all duration-[250ms]"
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
                    el.style.animationDuration = "5s";
                    setTimeout(() => {
                      if (el) el.style.animationDuration = "20s";
                    }, 1500);
                  }
                }}
                className="w-7 h-7 rounded-full border border-[#E2E8F0] dark:border-[#334155] flex items-center justify-center hover:border-[#2563EB] hover:text-[#2563EB] text-[#94A3B8] transition-all duration-[250ms]"
              >
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </button>
            </div>
          </div>

          {/* Carousel with fade edges */}
          <div className="relative overflow-hidden">
            <div className="absolute top-0 left-0 w-12 md:w-20 h-full bg-gradient-to-r from-white dark:from-navy to-transparent z-10 pointer-events-none" />
            <div className="absolute top-0 right-0 w-12 md:w-20 h-full bg-gradient-to-l from-white dark:from-navy to-transparent z-10 pointer-events-none" />

            <div
              id="hero-marquee"
              className="flex w-max animate-marquee hover:[animation-play-state:paused]"
              style={{ animationDuration: "20s" }}
            >
              {[...heroProjects, ...heroProjects].map((project, i) => (
                <div
                  key={`${project.title}-${i}`}
                  className="group relative shrink-0 w-[180px] md:w-[220px] h-[110px] md:h-[130px] rounded-xl overflow-hidden cursor-pointer mx-1.5 border border-[#E2E8F0]/50 dark:border-[#334155]/50 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-[250ms]"
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="220px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-2.5 md:p-3">
                    <p className="text-[8px] md:text-[9px] font-semibold text-white/60 uppercase tracking-wider mb-0.5">
                      {project.tag}
                    </p>
                    <p className="text-[11px] md:text-[12px] font-bold text-white leading-tight">
                      {project.title}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
