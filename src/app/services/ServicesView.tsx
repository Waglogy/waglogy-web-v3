"use client";

import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useEffect, useState, useRef, useCallback } from "react";

/* ═══════════════════════════════════════════
   Shared helpers
   ═══════════════════════════════════════════ */
function useReveal(threshold = 0.12) {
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

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  );
}

function Check({ className = "" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
  );
}

function Badge({ label, bg = "bg-white dark:bg-[#1E293B]" }: { label: string; bg?: string }) {
  return (
    <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#E2E8F0] dark:border-[#334155] ${bg} mb-6`}>
      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
      <span className="text-[11px] font-semibold tracking-[0.1em] uppercase text-muted dark:text-[#94A3B8]">
        {label}
      </span>
    </div>
  );
}

/* ═══════════════════════════════════════════
   SECTION 1 — HERO
   ═══════════════════════════════════════════ */
function ServicesHero() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ background: "linear-gradient(180deg, #FFFFFF 0%, #F8FBFF 50%, #EEF6FF 100%)" }}
    >
      <div className="absolute inset-0 bg-navy dark:block hidden" />
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#2563EB 1px, transparent 1px), linear-gradient(90deg, #2563EB 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      <div className="absolute top-[-14%] left-1/2 -translate-x-1/2 w-[720px] h-[460px] bg-[#2563EB]/[0.05] dark:bg-[#2563EB]/[0.08] rounded-full blur-[130px] pointer-events-none" />

      {/* Floating dashboard — top left */}
      <div className="hidden lg:block absolute top-[16%] left-[5%] animate-float-slow pointer-events-none">
        <div className="rounded-xl bg-white/85 dark:bg-[#0F172A]/85 backdrop-blur-md border border-[#E2E8F0] dark:border-[#334155] shadow-[0_12px_40px_-12px_rgba(0,0,0,0.12)] p-3.5 w-[200px]">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[9px] font-bold text-[#111827] dark:text-white">Efficiency</span>
            <span className="text-[8px] font-bold text-emerald-500">+48%</span>
          </div>
          <div className="flex items-end gap-[3px] h-[38px]">
            {[30, 46, 40, 58, 52, 72, 64, 88].map((h, i) => (
              <div key={i} className="flex-1 rounded-t-[2px]" style={{ height: `${h}%`, background: i >= 6 ? "#2563EB" : "rgba(37,99,235,0.18)" }} />
            ))}
          </div>
        </div>
      </div>

      {/* AI node — top right */}
      <div className="hidden lg:block absolute top-[13%] right-[6%] animate-float pointer-events-none">
        <div className="flex items-center gap-2.5 rounded-full bg-white/85 dark:bg-[#0F172A]/85 backdrop-blur-md border border-[#E2E8F0] dark:border-[#334155] shadow-[0_12px_40px_-12px_rgba(0,0,0,0.12)] pl-3 pr-4 py-2.5">
          <span className="w-8 h-8 rounded-full bg-primary/10 dark:bg-primary/15 flex items-center justify-center">
            <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
            </svg>
          </span>
          <div>
            <p className="text-[10px] font-bold text-[#111827] dark:text-white leading-tight">AI Automation</p>
            <p className="text-[9px] text-[#94A3B8]">working for you</p>
          </div>
        </div>
      </div>

      {/* Code snippet — bottom right */}
      <div className="hidden lg:block absolute bottom-[16%] right-[9%] animate-float-delayed pointer-events-none">
        <div className="rounded-xl bg-white/85 dark:bg-[#0F172A]/85 backdrop-blur-md border border-[#E2E8F0] dark:border-[#334155] shadow-[0_12px_40px_-12px_rgba(0,0,0,0.12)] p-3.5 w-[176px] font-mono">
          <div className="flex gap-1.5 mb-2.5">
            <span className="text-[9px] text-violet-500 dark:text-violet-400">deploy</span>
            <span className="text-[9px] text-[#111827] dark:text-white">.scale()</span>
          </div>
          <div className="space-y-1.5">
            <div className="w-full h-1.5 rounded-full bg-[#E2E8F0]/70 dark:bg-[#334155]/70" />
            <div className="w-2/3 h-1.5 rounded-full bg-primary/20 ml-3" />
          </div>
        </div>
      </div>

      {/* Cloud chip — bottom left */}
      <div className="hidden lg:block absolute bottom-[18%] left-[8%] animate-float pointer-events-none">
        <div className="flex items-center gap-2 rounded-xl bg-white/85 dark:bg-[#0F172A]/85 backdrop-blur-md border border-[#E2E8F0] dark:border-[#334155] shadow-[0_12px_40px_-12px_rgba(0,0,0,0.12)] px-3.5 py-2.5">
          <svg className="w-5 h-5 text-sky-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z" />
          </svg>
          <span className="text-[10px] font-bold text-[#111827] dark:text-white">Cloud · scalable</span>
        </div>
      </div>

      <div className="relative z-10 max-w-[900px] mx-auto px-5 md:px-8 pt-16 md:pt-24 pb-20 md:pb-24 text-center flex flex-col items-center">
        <div className="hero-fade-up">
          <Badge label="What We Build" bg="bg-white/60 dark:bg-[#1E293B]/60 backdrop-blur-sm" />
        </div>

        <h1 className="hero-fade-up hero-delay-1 text-[38px] sm:text-[52px] md:text-[64px] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#111827] dark:text-white mb-6">
          Technology solutions
          <br />
          built around <span className="text-primary">your business.</span>
        </h1>

        <p className="hero-fade-up hero-delay-2 text-[15px] md:text-[17px] leading-[1.7] text-[#6B7280] dark:text-[#94A3B8] max-w-[620px] mb-9">
          From websites and applications to AI-powered systems, we design and
          develop software that helps businesses work smarter, move faster, and
          grow.
        </p>

        <div className="hero-fade-up hero-delay-3 flex flex-col sm:flex-row gap-3.5 sm:gap-4">
          <a
            href="#all-services"
            className="group inline-flex items-center justify-center gap-2 h-[52px] px-8 text-[14px] font-semibold text-white bg-[#2563EB] rounded-full shadow-[0_8px_24px_rgba(37,99,235,0.18)] hover:bg-[#1D4ED8] hover:shadow-[0_8px_24px_rgba(37,99,235,0.28)] hover:-translate-y-[1px] active:translate-y-0 transition-all duration-[250ms] ease-in-out"
          >
            Explore Solutions
            <Arrow className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </a>
          <Link
            href="/start-project"
            className="inline-flex items-center justify-center h-[52px] px-8 text-[14px] font-semibold text-[#111827] dark:text-white border border-[#E2E8F0] dark:border-[#334155] rounded-full hover:border-[#2563EB] hover:text-[#2563EB] hover:-translate-y-[1px] active:translate-y-0 transition-all duration-[250ms] ease-in-out bg-white/50 dark:bg-[#1E293B]/50 backdrop-blur-sm"
          >
            Start Your Project
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   SECTION 2 — FEATURED SERVICE (AI)
   ═══════════════════════════════════════════ */
const aiCapabilities = [
  "AI Chatbots",
  "AI Agents",
  "Document Processing",
  "Workflow Automation",
  "AI Assistants",
  "Smart Recommendations",
];

function AiIllustration() {
  return (
    <div className="relative w-full">
      {/* Chat interface card */}
      <div className="relative z-10 rounded-[20px] bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#334155] shadow-[0_30px_80px_-24px_rgba(37,99,235,0.28)] p-5 max-w-[380px] mx-auto">
        <div className="flex items-center gap-2.5 mb-4 pb-4 border-b border-[#E2E8F0] dark:border-[#1E293B]">
          <span className="w-9 h-9 rounded-full bg-primary/10 dark:bg-primary/15 flex items-center justify-center">
            <svg className="w-4.5 h-4.5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
            </svg>
          </span>
          <div>
            <p className="text-[12px] font-black text-[#111827] dark:text-white leading-tight">Waglogy Assistant</p>
            <p className="text-[10px] text-emerald-500 font-semibold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> online
            </p>
          </div>
        </div>

        {/* Incoming message */}
        <div className="flex gap-2 mb-3">
          <div className="max-w-[70%] rounded-2xl rounded-tl-md bg-[#F1F5F9] dark:bg-[#1E293B] px-3.5 py-2.5">
            <p className="text-[11px] text-[#475569] dark:text-[#94A3B8] leading-relaxed">Summarize today&apos;s invoices and flag overdue ones.</p>
          </div>
        </div>

        {/* AI response */}
        <div className="flex justify-end gap-2 mb-3">
          <div className="max-w-[78%] rounded-2xl rounded-tr-md bg-primary px-3.5 py-2.5">
            <p className="text-[11px] text-white leading-relaxed">Done — 42 processed, 3 overdue flagged &amp; reminders sent. ✅</p>
          </div>
        </div>

        {/* Typing */}
        <div className="flex items-center gap-1.5 px-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[#CBD5E1] dark:bg-[#475569] animate-bounce" style={{ animationDelay: "0ms" }} />
          <span className="w-1.5 h-1.5 rounded-full bg-[#CBD5E1] dark:bg-[#475569] animate-bounce" style={{ animationDelay: "150ms" }} />
          <span className="w-1.5 h-1.5 rounded-full bg-[#CBD5E1] dark:bg-[#475569] animate-bounce" style={{ animationDelay: "300ms" }} />
        </div>
      </div>

      {/* Floating node — automation */}
      <div className="hidden sm:flex absolute -top-4 -left-3 lg:-left-6 animate-float-slow items-center gap-2 rounded-2xl bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#334155] shadow-[0_16px_50px_-12px_rgba(0,0,0,0.18)] px-3.5 py-2.5 z-20">
        <span className="w-7 h-7 rounded-lg bg-violet-50 dark:bg-violet-500/10 flex items-center justify-center">
          <svg className="w-4 h-4 text-violet-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21a48.25 48.25 0 01-8.135-.687c-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
          </svg>
        </span>
        <div>
          <p className="text-[10px] font-black text-[#111827] dark:text-white leading-tight">Automation</p>
          <p className="text-[9px] text-[#94A3B8]">3 workflows live</p>
        </div>
      </div>

      {/* Floating node — data */}
      <div className="hidden sm:flex absolute -bottom-5 -right-2 lg:-right-6 animate-float-delayed items-center gap-2 rounded-2xl bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#334155] shadow-[0_16px_50px_-12px_rgba(0,0,0,0.18)] px-3.5 py-2.5 z-20">
        <span className="w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center">
          <svg className="w-4 h-4 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75" />
          </svg>
        </span>
        <div>
          <p className="text-[10px] font-black text-[#111827] dark:text-white leading-tight">Data synced</p>
          <p className="text-[9px] text-[#94A3B8]">real-time</p>
        </div>
      </div>
    </div>
  );
}

function FeaturedService() {
  const { ref, visible } = useReveal(0.15);
  return (
    <section className="w-full bg-white dark:bg-navy py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div
          ref={ref}
          className={`transition-all duration-[800ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="relative rounded-[28px] border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FBFCFF] dark:bg-[#0F172A] overflow-hidden">
            <div className="absolute -top-24 -right-24 w-[420px] h-[420px] bg-primary/[0.05] dark:bg-primary/[0.08] rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-[360px] h-[360px] bg-emerald-500/[0.05] rounded-full blur-[100px] pointer-events-none" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-10 p-7 sm:p-10 lg:p-14 items-center">
              {/* LEFT */}
              <div>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-[0.08em] bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 mb-6">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Featured · AI-Powered Workflows
                </span>

                <h2 className="text-[28px] sm:text-[34px] md:text-[40px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.1] mb-2">
                  AI Solutions
                </h2>
                <p className="text-[16px] font-bold text-primary mb-5">
                  Automate repetitive work and create smarter business processes.
                </p>
                <p className="text-[15px] leading-[1.75] text-body dark:text-[#94A3B8] max-w-lg mb-8">
                  We build intelligent systems using modern AI technology that
                  help businesses save time, improve decisions, and deliver
                  better customer experiences.
                </p>

                {/* Capabilities */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 mb-8">
                  {aiCapabilities.map((c) => (
                    <div key={c} className="flex items-center gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-emerald-500" />
                      </span>
                      <span className="text-[13px] font-semibold text-[#475569] dark:text-[#94A3B8]">{c}</span>
                    </div>
                  ))}
                </div>

                {/* Best for */}
                <div className="rounded-2xl bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] px-5 py-4 mb-8">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted dark:text-[#64748B] mb-1.5">Best For</p>
                  <p className="text-[13px] font-medium text-[#111827] dark:text-white leading-relaxed">
                    Businesses looking to reduce manual work and improve efficiency.
                  </p>
                </div>

                <Link
                  href="/services/ai-automation"
                  className="group inline-flex items-center gap-2.5 h-[50px] px-7 text-[13px] font-bold text-white bg-primary rounded-full hover:bg-primary-dark transition-all duration-300 shadow-[0_8px_24px_-6px_rgba(37,99,235,0.45)] hover:shadow-[0_12px_32px_-6px_rgba(37,99,235,0.5)]"
                >
                  Explore AI Solutions
                  <Arrow className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                </Link>
              </div>

              {/* RIGHT — illustration */}
              <div
                className={`transition-all duration-[1000ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
              >
                <AiIllustration />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   SECTION 3 — ALL SERVICES
   ═══════════════════════════════════════════ */
const services = [
  {
    num: "01",
    slug: "application-development",
    title: "Custom Software Development",
    headline: "Software designed around how your business works.",
    description: "Every business operates differently. We create custom platforms that match your workflows instead of forcing you into existing tools.",
    listLabel: "We Build",
    list: ["CRM Systems", "ERP Platforms", "Admin Dashboards", "Booking Systems", "Internal Tools", "Management Software"],
    pillLabel: "Technologies",
    pills: ["React", "Node.js", "PostgreSQL", "Cloud"],
    iconPath: "M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3",
    color: "violet" as const,
  },
  {
    num: "02",
    slug: "web-development",
    title: "High-Converting Websites",
    headline: "More than websites. Digital experiences.",
    description: "We create fast, modern websites designed to build trust, communicate your brand, and convert visitors into customers.",
    listLabel: "We Build",
    list: ["Business Websites", "Landing Pages", "E-commerce", "SaaS Websites", "Portals"],
    pillLabel: "Features",
    pills: ["SEO", "Analytics", "Performance", "Responsive Design"],
    iconPath: "M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z",
    color: "blue" as const,
  },
  {
    num: "03",
    slug: "application-development",
    title: "Mobile Applications",
    headline: "Your business in your customer's pocket.",
    description: "Beautiful mobile experiences built for performance and reliability.",
    listLabel: "We Build",
    list: ["Customer Apps", "Business Apps", "Marketplace Apps", "Internal Apps"],
    pillLabel: "Platforms",
    pills: ["iOS", "Android", "Cross-platform"],
    iconPath: "M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3",
    color: "fuchsia" as const,
  },
  {
    num: "04",
    slug: "hosting",
    title: "Cloud & Infrastructure",
    headline: "Systems ready for growth.",
    description: "Reliable deployment, hosting, monitoring, and scaling solutions.",
    listLabel: "Includes",
    list: ["AWS", "Docker", "CI/CD", "Security", "Database", "Monitoring"],
    pillLabel: "Focus",
    pills: ["Zero-downtime", "99.9% uptime", "Auto-scaling"],
    iconPath: "M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z",
    color: "sky" as const,
  },
  {
    num: "05",
    slug: "ui-ux",
    title: "Product Design",
    headline: "Design people actually enjoy using.",
    description: "We create interfaces focused on simplicity, usability, and business goals.",
    listLabel: "Includes",
    list: ["Research", "Wireframes", "UI Design", "Design Systems", "Prototypes"],
    pillLabel: "Focus",
    pills: ["Usability", "Accessibility", "Conversion"],
    iconPath: "M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42",
    color: "rose" as const,
  },
  {
    num: "06",
    slug: "consultancy",
    title: "Technical Strategy",
    headline: "Make better technology decisions.",
    description: "We help businesses choose the right approach before investing time and money.",
    listLabel: "Includes",
    list: ["Architecture", "Planning", "Technology Selection", "Scaling Strategy"],
    pillLabel: "Focus",
    pills: ["Audits", "Roadmaps", "Cost control"],
    iconPath: "M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155",
    color: "amber" as const,
  },
];

type SColor = typeof services[number]["color"];
const S_COLORS: Record<SColor, { icon: string; iconBg: string; hoverBg: string; hoverBorder: string; check: string }> = {
  violet:  { icon: "text-violet-600 dark:text-violet-400", iconBg: "bg-violet-100 dark:bg-violet-500/15", hoverBg: "group-hover:bg-[#F8F5FF] dark:group-hover:bg-violet-500/[0.04]", hoverBorder: "group-hover:border-violet-200 dark:group-hover:border-violet-500/25", check: "text-violet-500" },
  blue:    { icon: "text-blue-600 dark:text-blue-400",     iconBg: "bg-blue-100 dark:bg-blue-500/15",     hoverBg: "group-hover:bg-[#F5F9FF] dark:group-hover:bg-blue-500/[0.04]",   hoverBorder: "group-hover:border-blue-200 dark:group-hover:border-blue-500/25",   check: "text-blue-500" },
  fuchsia: { icon: "text-fuchsia-600 dark:text-fuchsia-400", iconBg: "bg-fuchsia-100 dark:bg-fuchsia-500/15", hoverBg: "group-hover:bg-[#FFF5FE] dark:group-hover:bg-fuchsia-500/[0.04]", hoverBorder: "group-hover:border-fuchsia-200 dark:group-hover:border-fuchsia-500/25", check: "text-fuchsia-500" },
  sky:     { icon: "text-sky-600 dark:text-sky-400",       iconBg: "bg-sky-100 dark:bg-sky-500/15",       hoverBg: "group-hover:bg-[#F0F9FF] dark:group-hover:bg-sky-500/[0.04]",    hoverBorder: "group-hover:border-sky-200 dark:group-hover:border-sky-500/25",    check: "text-sky-500" },
  rose:    { icon: "text-rose-600 dark:text-rose-400",     iconBg: "bg-rose-100 dark:bg-rose-500/15",     hoverBg: "group-hover:bg-[#FFF5F5] dark:group-hover:bg-rose-500/[0.04]",   hoverBorder: "group-hover:border-rose-200 dark:group-hover:border-rose-500/25",   check: "text-rose-500" },
  amber:   { icon: "text-amber-600 dark:text-amber-400",   iconBg: "bg-amber-100 dark:bg-amber-500/15",   hoverBg: "group-hover:bg-[#FFFDF5] dark:group-hover:bg-amber-500/[0.04]",  hoverBorder: "group-hover:border-amber-200 dark:group-hover:border-amber-500/25", check: "text-amber-500" },
};

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const { ref, visible } = useReveal();
  const c = S_COLORS[service.color];
  const isEven = index % 2 === 0;

  return (
    <div
      ref={ref}
      className={`transition-all duration-[800ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      style={{ transitionDelay: `${(index % 2) * 100}ms` }}
    >
      <Link href={`/services/${service.slug}`} className="group block h-full">
        <div className={`relative h-full rounded-[24px] p-8 sm:p-10 bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#1E293B] ${c.hoverBorder} ${c.hoverBg} transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_80px_-16px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_24px_80px_-16px_rgba(0,0,0,0.3)] overflow-hidden`}>
          {/* Watermark */}
          <span className="absolute -top-6 -right-3 text-[9rem] font-black leading-none text-[#F8FAFC] dark:text-[#151e30] select-none pointer-events-none">
            {service.num}
          </span>

          <div className={`relative z-10 flex flex-col ${isEven ? "" : ""}`}>
            <div className={`w-[72px] h-[72px] rounded-2xl ${c.iconBg} flex items-center justify-center mb-7 group-hover:scale-110 group-hover:rotate-[-4deg] transition-all duration-500`}>
              <svg className={`w-9 h-9 ${c.icon}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d={service.iconPath} />
              </svg>
            </div>

            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary mb-3">
              {service.title}
            </p>
            <h3 className="text-[22px] sm:text-[26px] font-black text-[#111827] dark:text-white tracking-tight leading-snug mb-4 group-hover:text-primary transition-colors duration-300">
              {service.headline}
            </h3>
            <p className="text-[14px] leading-relaxed text-body dark:text-[#94A3B8] mb-7 max-w-lg">
              {service.description}
            </p>

            {/* We Build / Includes */}
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted dark:text-[#64748B] mb-3">{service.listLabel}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 mb-7">
              {service.list.map((item) => (
                <div key={item} className="flex items-center gap-2.5">
                  <Check className={`w-3.5 h-3.5 shrink-0 ${c.check}`} />
                  <span className="text-[13px] font-medium text-[#475569] dark:text-[#94A3B8]">{item}</span>
                </div>
              ))}
            </div>

            {/* Pills */}
            <div className="flex flex-wrap gap-1.5 mb-7">
              {service.pills.map((p) => (
                <span key={p} className="px-2.5 py-0.5 text-[10px] font-semibold text-[#475569] dark:text-[#94A3B8] bg-[#F1F5F9] dark:bg-[#1E293B] rounded-full border border-[#E2E8F0] dark:border-[#334155]">
                  {p}
                </span>
              ))}
            </div>

            <span className="inline-flex items-center gap-2 text-[13px] font-bold text-primary group-hover:gap-3.5 transition-all duration-300 mt-auto">
              Learn More
              <Arrow className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
}

function AllServices() {
  const headerReveal = useReveal();
  return (
    <section id="all-services" className="w-full bg-[#F8FAFC] dark:bg-[#0B1120] py-24 md:py-32 overflow-hidden scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div
          ref={headerReveal.ref}
          className={`text-center mb-16 md:mb-20 transition-all duration-[800ms] ease-out ${headerReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <Badge label="All Services" />
          <h2 className="text-[34px] sm:text-[46px] md:text-[54px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.06] mb-5">
            Everything you need to
            <br />
            <span className="text-primary">build and grow.</span>
          </h2>
          <p className="text-[14px] text-muted dark:text-[#64748B] max-w-lg mx-auto leading-relaxed">
            One team, end to end — from the first idea to a product your customers love.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-7">
          {services.map((service, i) => (
            <ServiceCard key={service.num} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   SECTION 4 — INDUSTRIES
   ═══════════════════════════════════════════ */
const industries = [
  { title: "Education", lines: ["Learning platforms", "Student systems"], iconPath: "M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" },
  { title: "Travel", lines: ["Booking platforms", "AI trip planning"], iconPath: "M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" },
  { title: "Healthcare", lines: ["Management systems"], iconPath: "M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" },
  { title: "Businesses", lines: ["Automation", "Internal tools"], iconPath: "M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z" },
  { title: "Startups", lines: ["MVP development"], iconPath: "M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" },
];

function IndustryCard({ item, index }: { item: typeof industries[0]; index: number }) {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      className={`transition-all duration-[800ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      style={{ transitionDelay: `${index * 90}ms` }}
    >
      <div className="group h-full rounded-[24px] p-7 bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#1E293B] hover:border-primary/20 dark:hover:border-primary/20 hover:-translate-y-[5px] hover:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.08)] dark:hover:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.15)] transition-all duration-500">
        <div className="w-12 h-12 rounded-xl bg-primary/5 dark:bg-primary/10 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-[8deg] transition-all duration-500">
          <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d={item.iconPath} />
          </svg>
        </div>
        <h3 className="text-[17px] font-black text-[#111827] dark:text-white tracking-tight mb-2 group-hover:text-primary transition-colors duration-300">
          {item.title}
        </h3>
        <div className="space-y-0.5">
          {item.lines.map((l) => (
            <p key={l} className="text-[13px] leading-relaxed text-body dark:text-[#94A3B8]">{l}</p>
          ))}
        </div>
      </div>
    </div>
  );
}

function Industries() {
  const headerReveal = useReveal();
  return (
    <section className="w-full bg-white dark:bg-navy py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div
          ref={headerReveal.ref}
          className={`text-center mb-16 md:mb-20 transition-all duration-[800ms] ease-out ${headerReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <Badge label="Industries We Help" bg="bg-[#F8FAFC] dark:bg-[#1E293B]" />
          <h2 className="text-[34px] sm:text-[46px] md:text-[54px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.06]">
            Solutions across
            <span className="text-primary"> industries.</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 md:gap-6">
          {industries.map((item, i) => (
            <IndustryCard key={item.title} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   SECTION 5 — OUR APPROACH (timeline)
   ═══════════════════════════════════════════ */
const steps = [
  { num: "01", title: "Understand", description: "Business goals before technology.", iconPath: "M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z", color: "blue" as const },
  { num: "02", title: "Design", description: "Plan the right experience.", iconPath: "M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42", color: "violet" as const },
  { num: "03", title: "Develop", description: "Build reliable software.", iconPath: "M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5", color: "emerald" as const },
  { num: "04", title: "Improve", description: "Continue growing after launch.", iconPath: "M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99", color: "amber" as const },
];

type StepColor = typeof steps[number]["color"];
const STEP_COLORS: Record<StepColor, { iconBg: string; icon: string; dot: string }> = {
  blue: { iconBg: "bg-blue-50 dark:bg-blue-500/10", icon: "text-blue-600 dark:text-blue-400", dot: "bg-blue-500" },
  violet: { iconBg: "bg-violet-50 dark:bg-violet-500/10", icon: "text-violet-600 dark:text-violet-400", dot: "bg-violet-500" },
  emerald: { iconBg: "bg-emerald-50 dark:bg-emerald-500/10", icon: "text-emerald-600 dark:text-emerald-400", dot: "bg-emerald-500" },
  amber: { iconBg: "bg-amber-50 dark:bg-amber-500/10", icon: "text-amber-600 dark:text-amber-400", dot: "bg-amber-500" },
};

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

function StepCard({ step, index, active, completed }: { step: typeof steps[0]; index: number; active: boolean; completed: boolean }) {
  const { ref, visible } = useReveal(0.1);
  const c = STEP_COLORS[step.color];
  return (
    <div
      ref={ref}
      className={`transition-all duration-[800ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      <div className="group relative flex items-start gap-8 md:gap-14">
        <div className="shrink-0 w-[52px] flex flex-col items-center relative z-10">
          <div className={`w-[52px] h-[52px] rounded-xl ${c.iconBg} backdrop-blur-sm border border-white/60 dark:border-white/5 flex items-center justify-center transition-all duration-500 ${active ? "shadow-[0_6px_20px_-4px_rgba(37,99,235,0.15)] scale-105" : "shadow-[0_4px_16px_-4px_rgba(0,0,0,0.05)]"} group-hover:scale-110 group-hover:rotate-[8deg]`}>
            <svg className={`w-6 h-6 ${c.icon}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d={step.iconPath} />
            </svg>
          </div>
        </div>

        <div className="flex-1 relative pt-4">
          <div className="absolute inset-x-4 bottom-1 top-0 rounded-[20px] bg-white/50 dark:bg-[#0F172A]/40 border border-[#E2E8F0]/40 dark:border-[#334155]/25 -translate-y-3 rotate-[1deg] origin-bottom" />
          <div className="absolute inset-x-2 bottom-0.5 top-0 rounded-[20px] bg-white/70 dark:bg-[#0F172A]/60 border border-[#E2E8F0]/60 dark:border-[#334155]/40 -translate-y-1.5 rotate-[0.4deg] origin-bottom" />

          <div className={`relative z-10 rounded-[20px] p-7 sm:p-8 md:p-9 transition-all duration-500 overflow-hidden border ${active ? "bg-[#FBFCFF] dark:bg-[#111b2e] border-primary/15 dark:border-primary/15 shadow-[0_20px_60px_-15px_rgba(37,99,235,0.08)] dark:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.12)] -translate-y-0.5" : "bg-white dark:bg-[#0F172A] border-[#E2E8F0] dark:border-[#1E293B]"} group-hover:border-primary/20 dark:group-hover:border-primary/20 group-hover:-translate-y-[5px] group-hover:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.1)] dark:group-hover:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.18)]`}>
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
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary">Step {step.num}</span>
              <h3 className="text-[20px] sm:text-[22px] font-black text-[#111827] dark:text-white tracking-tight mt-3 mb-2.5 group-hover:text-primary transition-colors duration-300">
                {step.title}
              </h3>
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

function OurApproach() {
  const headerReveal = useReveal();
  const { ref: timelineRef, progress } = useScrollProgress();
  const activeIndex = Math.min(steps.length - 1, Math.floor(progress * steps.length));

  return (
    <section className="w-full bg-[#FAFBFD] dark:bg-[#080E1A] py-24 md:py-36 overflow-hidden">
      <div className="max-w-[1000px] mx-auto px-5 md:px-8">
        <div
          ref={headerReveal.ref}
          className={`text-center mb-20 md:mb-28 transition-all duration-[800ms] ease-out ${headerReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <Badge label="Our Approach" />
          <h2 className="text-[34px] sm:text-[46px] md:text-[54px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.06]">
            How we turn problems
            <br />
            <span className="text-primary">into products.</span>
          </h2>
        </div>

        <div ref={timelineRef} className="relative">
          <div className="hidden md:block absolute left-[25px] top-[26px] bottom-[26px] w-[2px] z-0">
            <div className="absolute inset-0 bg-[#E5E7EB] dark:bg-[#1E293B] rounded-full" />
            <div className="absolute top-0 left-0 w-full bg-primary rounded-full" style={{ height: `${progress * 100}%`, transition: "height 80ms linear" }} />
            <div className="absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_2px_rgba(37,99,235,0.4)] transition-[top] duration-100 ease-out" style={{ top: `calc(${progress * 100}% - 4px)` }} />
          </div>

          {steps.map((step, i) => {
            const stepPosition = i / (steps.length - 1);
            const isPast = progress >= stepPosition;
            const c = STEP_COLORS[step.color];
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

          <div className="space-y-14 md:space-y-16">
            {steps.map((step, i) => (
              <StepCard key={step.num} step={step} index={i} active={i === activeIndex} completed={i < activeIndex} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   SECTION 6 — WHY CHOOSE WAGLOGY
   ═══════════════════════════════════════════ */
const whyCards = [
  { num: "01", title: "Engineering First", description: "Clean, scalable, maintainable systems.", iconPath: "M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" },
  { num: "02", title: "AI Ready", description: "Modern solutions prepared for the future.", iconPath: "M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" },
  { num: "03", title: "Business Focused", description: "We solve problems, not just write code.", iconPath: "M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 7.5h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" },
  { num: "04", title: "Long Term Partner", description: "Support beyond delivery.", iconPath: "M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" },
];

function WhyCard({ item, index }: { item: typeof whyCards[0]; index: number }) {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      className={`transition-all duration-[800ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="group relative h-full rounded-[20px] p-7 sm:p-8 bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#1E293B] hover:border-primary/20 dark:hover:border-primary/20 hover:-translate-y-[5px] hover:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.08)] dark:hover:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.15)] transition-all duration-500 overflow-hidden">
        <span className="absolute -top-5 -right-3 text-[8rem] font-black leading-none text-[#F5F7FA] dark:text-[#151e30] select-none pointer-events-none transition-all duration-500 group-hover:text-[#E4E9F0] dark:group-hover:text-[#1e2d48]">
          {item.num}
        </span>
        <div className="relative z-10">
          <div className="w-12 h-12 rounded-xl bg-primary/5 dark:bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-[8deg] transition-all duration-500">
            <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d={item.iconPath} />
            </svg>
          </div>
          <h3 className="text-[16px] font-black text-[#111827] dark:text-white tracking-tight mb-2.5 group-hover:text-primary transition-colors duration-300">
            {item.title}
          </h3>
          <p className="text-[13px] leading-relaxed text-body dark:text-[#94A3B8]">{item.description}</p>
        </div>
      </div>
    </div>
  );
}

function WhyChoose() {
  const headerReveal = useReveal();
  return (
    <section className="w-full bg-white dark:bg-navy py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div
          ref={headerReveal.ref}
          className={`text-center mb-16 md:mb-20 transition-all duration-[800ms] ease-out ${headerReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <Badge label="Why Waglogy" bg="bg-[#F8FAFC] dark:bg-[#1E293B]" />
          <h2 className="text-[34px] sm:text-[46px] md:text-[54px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.06]">
            Built to be a partner
            <br />
            <span className="text-primary">you can trust.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {whyCards.map((item, i) => (
            <WhyCard key={item.num} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   SECTION 7 — TECHNOLOGY STACK
   ═══════════════════════════════════════════ */
const TECH_ICONS: Record<string, string> = {
  react: "/icons/icons8-react-30.png",
  "next.js": "/icons/icons8-nextjs-48.png",
  "react native": "/icons/icons8-react-30.png",
  "node.js": "/icons/icons8-nodejs-48.png",
  postgresql: "/icons/icons8-postgres-48.png",
  aws: "/icons/icons8-aws.svg",
  docker: "/icons/icons8-docker-50.png",
  openai: "/icons/icons8-chatgpt-30.png",
};

const techGroups = [
  { group: "Frontend", items: ["React", "Next.js", "React Native"] },
  { group: "Backend", items: ["Node.js", "Express", "Python"] },
  { group: "Database", items: ["PostgreSQL", "MongoDB", "Redis"] },
  { group: "Cloud", items: ["AWS", "Docker", "Cloudflare"] },
  { group: "AI", items: ["OpenAI", "Claude", "LangChain"] },
];

function TechGroupCard({ group, index }: { group: typeof techGroups[0]; index: number }) {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      className={`transition-all duration-[800ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div className="h-full rounded-[24px] p-7 bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#1E293B] hover:border-primary/20 dark:hover:border-primary/20 transition-all duration-500">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary mb-5">{group.group}</p>
        <div className="space-y-3">
          {group.items.map((item) => {
            const icon = TECH_ICONS[item.toLowerCase()] ?? null;
            return (
              <div key={item} className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#F1F5F9] dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] flex items-center justify-center shrink-0">
                  {icon ? (
                    <img src={icon} alt={item} className="w-4 h-4 object-contain" />
                  ) : (
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  )}
                </span>
                <span className="text-[14px] font-semibold text-[#111827] dark:text-white">{item}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function TechnologyStack() {
  const headerReveal = useReveal();
  return (
    <section className="w-full bg-[#F8FAFC] dark:bg-[#0B1120] py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div
          ref={headerReveal.ref}
          className={`text-center mb-16 md:mb-20 transition-all duration-[800ms] ease-out ${headerReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <Badge label="Technology Stack" />
          <h2 className="text-[34px] sm:text-[46px] md:text-[54px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.06]">
            Modern tools for
            <span className="text-primary"> modern products.</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 md:gap-6">
          {techGroups.map((group, i) => (
            <TechGroupCard key={group.group} group={group} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   SECTION 8 — FAQ
   ═══════════════════════════════════════════ */
const faqs = [
  { q: "Which service do I need?", a: "We help you decide after understanding your goals." },
  { q: "Do you work with existing software?", a: "Yes, we improve and modernize existing systems." },
  { q: "Can you build complete products?", a: "Yes, from idea to deployment." },
  { q: "Do you provide maintenance?", a: "Yes, we support long-term growth." },
  { q: "Can you integrate AI?", a: "Yes, where AI creates real value." },
];

function FaqItem({ item, index }: { item: typeof faqs[0]; index: number }) {
  const { ref, visible } = useReveal();
  const [open, setOpen] = useState(false);
  return (
    <div
      ref={ref}
      className={`transition-all duration-[700ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`w-full text-left rounded-[18px] border bg-white dark:bg-[#0F172A] transition-all duration-300 ${open ? "border-primary/25 dark:border-primary/25 shadow-[0_16px_50px_-18px_rgba(37,99,235,0.12)]" : "border-[#E2E8F0] dark:border-[#1E293B] hover:border-primary/20"}`}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-5">
          <span className="text-[15px] sm:text-[16px] font-bold text-[#111827] dark:text-white tracking-tight">
            {item.q}
          </span>
          <span className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-300 ${open ? "bg-primary border-primary rotate-45" : "border-[#E2E8F0] dark:border-[#334155] text-muted dark:text-[#94A3B8]"}`}>
            <svg className={`w-4 h-4 ${open ? "text-white" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
          </span>
        </div>
        <div className={`grid transition-all duration-300 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
          <div className="overflow-hidden">
            <p className="px-6 pb-5 -mt-1 text-[14px] leading-[1.7] text-body dark:text-[#94A3B8] max-w-2xl">
              {item.a}
            </p>
          </div>
        </div>
      </button>
    </div>
  );
}

function FAQ() {
  const headerReveal = useReveal();
  return (
    <section className="w-full bg-white dark:bg-navy py-24 md:py-32 overflow-hidden">
      <div className="max-w-[820px] mx-auto px-5 md:px-8">
        <div
          ref={headerReveal.ref}
          className={`text-center mb-14 md:mb-16 transition-all duration-[800ms] ease-out ${headerReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <Badge label="FAQ" bg="bg-[#F8FAFC] dark:bg-[#1E293B]" />
          <h2 className="text-[32px] sm:text-[44px] md:text-[52px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.06]">
            Questions,
            <span className="text-primary"> answered.</span>
          </h2>
        </div>

        <div className="space-y-3.5">
          {faqs.map((item, i) => (
            <FaqItem key={item.q} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   SECTION 9 — FINAL CTA
   ═══════════════════════════════════════════ */
function FinalCTA() {
  const reveal = useReveal();
  return (
    <section className="w-full bg-[#F8FAFC] dark:bg-[#0B1120] py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1100px] mx-auto px-5 md:px-8">
        <div
          ref={reveal.ref}
          className={`transition-all duration-[800ms] ease-out ${reveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div
            className="relative text-center rounded-[28px] px-8 py-16 sm:px-14 sm:py-24 border border-blue-100/80 dark:border-[#334155] overflow-hidden w-full"
            style={{ background: "linear-gradient(145deg, #F8FBFF 0%, #EDF3FF 40%, #F0F4FF 70%, #F8FBFF 100%)" }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#111827] to-[#1E293B] dark:block hidden" />
            <div
              className="absolute inset-0 opacity-[0.04] pointer-events-none"
              style={{
                backgroundImage:
                  "linear-gradient(#2563EB 1px, transparent 1px), linear-gradient(90deg, #2563EB 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            />
            <div className="absolute left-1/2 bottom-[25%] -translate-x-1/2 w-[420px] h-[220px] bg-primary/[0.07] dark:bg-primary/[0.1] rounded-full blur-[90px] pointer-events-none" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#E2E8F0] dark:border-[#334155] bg-white/70 dark:bg-[#1E293B]/70 backdrop-blur-sm mb-7">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                <span className="text-[11px] font-semibold tracking-[0.1em] uppercase text-muted dark:text-[#94A3B8]">
                  Let&apos;s Figure It Out
                </span>
              </div>

              <h2 className="text-[30px] sm:text-[42px] md:text-[50px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.1] mb-5">
                Not sure what your
                <br />
                <span className="text-primary">business needs?</span>
              </h2>

              <p className="text-[15px] md:text-[16px] text-muted dark:text-[#94A3B8] max-w-lg mx-auto leading-relaxed mb-10">
                Let&apos;s understand your challenges and find the right technology solution.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2.5 h-[52px] px-8 text-[14px] font-bold text-white bg-primary rounded-full hover:bg-primary-dark transition-all duration-300 shadow-[0_8px_28px_-6px_rgba(37,99,235,0.45)] hover:shadow-[0_12px_36px_-6px_rgba(37,99,235,0.5)]"
                >
                  Schedule Consultation
                  <Arrow className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                </Link>
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2 h-[52px] px-8 text-[14px] font-bold text-[#111827] dark:text-white border border-[#E2E8F0] dark:border-[#334155] rounded-full bg-white/60 dark:bg-[#1E293B]/60 backdrop-blur-sm hover:border-primary hover:text-primary transition-all duration-300"
                >
                  Contact Waglogy
                  <Arrow className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   VIEW
   ═══════════════════════════════════════════ */
export default function ServicesView() {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col pt-[72px]">
        <ServicesHero />
        <FeaturedService />
        <AllServices />
        <Industries />
        <OurApproach />
        <WhyChoose />
        <TechnologyStack />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
