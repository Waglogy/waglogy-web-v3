"use client";

import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import StackBackdrop from "@/components/ui/StackBackdrop";

/* ── Services data ──
   Layout tiers:
   - "hero"     → full-width single card (AI-Powered Workflows)
   - "primary"  → 2-col large cards (Custom Software, High-Converting Websites)
   - "standard" → 3-col compact cards (the rest)
*/
const services = [
  {
    slug: "ai-automation",
    num: "01",
    title: "AI-Powered Workflows",
    description: "Intelligent automation that eliminates repetitive work and makes your team 10x faster.",
    bestFor: "Businesses looking to automate repetitive work and scale without hiring.",
    highlights: ["Chatbots & Assistants", "Document AI", "Smart Pipelines", "Predictive Analytics", "Custom LLM Integrations"],
    iconPath: "M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z",
    color: "emerald" as const,
    tier: "hero" as const,
  },
  {
    slug: "application-development",
    num: "02",
    title: "Custom Software",
    description: "Tailored applications that solve your unique business problems — mobile, web, or both.",
    bestFor: "Companies with unique operational workflows that off-the-shelf tools can't handle.",
    highlights: ["iOS & Android Apps", "Cross-Platform", "Admin Panels", "Internal Tools"],
    iconPath: "M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3",
    color: "violet" as const,
    tier: "primary" as const,
  },
  {
    slug: "web-development",
    num: "03",
    title: "High-Converting Websites",
    description: "Modern websites designed to convert visitors into customers and grow your business.",
    bestFor: "Businesses that need more leads and a stronger online presence.",
    highlights: ["Landing Pages", "Company Websites", "Dashboards", "SaaS Products", "E-Commerce"],
    iconPath: "M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z",
    color: "blue" as const,
    tier: "primary" as const,
  },
  {
    slug: "hosting",
    num: "04",
    title: "Infrastructure That Scales",
    description: "Secure, zero-downtime cloud hosting that grows with your business.",
    bestFor: "Growing products that need reliable, scalable infrastructure.",
    highlights: ["AWS & Cloud", "CI/CD", "SSL & Security", "99.9% Uptime"],
    iconPath: "M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z",
    color: "sky" as const,
    tier: "standard" as const,
  },
  {
    slug: "ui-ux",
    num: "05",
    title: "UI / UX Design",
    description: "Interfaces designed around human psychology — so users convert.",
    bestFor: "Products that need better engagement and lower bounce rates.",
    highlights: ["User Research", "Wireframes", "Prototypes", "Design Systems"],
    iconPath: "M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42",
    color: "fuchsia" as const,
    tier: "standard" as const,
  },
  {
    slug: "consultancy",
    num: "06",
    title: "Technical Strategy",
    description: "Expert guidance on architecture and scaling — before you write a line of code.",
    bestFor: "Founders and CTOs making critical tech decisions.",
    highlights: ["Architecture Audits", "Tech Stack", "Scaling Plans", "Code Reviews"],
    iconPath: "M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155",
    color: "rose" as const,
    tier: "standard" as const,
  },
  {
    slug: "personalized-mail-address",
    num: "07",
    title: "Business Email",
    description: "Professional email on your own domain — first impressions start in the inbox.",
    bestFor: "Businesses that want a professional, branded email presence.",
    highlights: ["Custom Domain", "Google Workspace", "Team Accounts"],
    iconPath: "M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75",
    color: "amber" as const,
    tier: "standard" as const,
  },
];

type ServiceColor = typeof services[number]["color"];

const COLORS: Record<ServiceColor, { icon: string; iconBg: string; hoverBg: string; hoverBorder: string; check: string }> = {
  emerald: { icon: "text-emerald-600 dark:text-emerald-400", iconBg: "bg-emerald-100 dark:bg-emerald-500/15", hoverBg: "group-hover:bg-[#F5FFF9] dark:group-hover:bg-emerald-500/[0.04]", hoverBorder: "group-hover:border-emerald-200 dark:group-hover:border-emerald-500/25", check: "text-emerald-500" },
  violet:  { icon: "text-violet-600 dark:text-violet-400",   iconBg: "bg-violet-100 dark:bg-violet-500/15",   hoverBg: "group-hover:bg-[#F8F5FF] dark:group-hover:bg-violet-500/[0.04]",  hoverBorder: "group-hover:border-violet-200 dark:group-hover:border-violet-500/25", check: "text-violet-500" },
  blue:    { icon: "text-blue-600 dark:text-blue-400",       iconBg: "bg-blue-100 dark:bg-blue-500/15",       hoverBg: "group-hover:bg-[#F5F9FF] dark:group-hover:bg-blue-500/[0.04]",    hoverBorder: "group-hover:border-blue-200 dark:group-hover:border-blue-500/25",    check: "text-blue-500" },
  sky:     { icon: "text-sky-600 dark:text-sky-400",         iconBg: "bg-sky-100 dark:bg-sky-500/15",         hoverBg: "group-hover:bg-[#F0F9FF] dark:group-hover:bg-sky-500/[0.04]",     hoverBorder: "group-hover:border-sky-200 dark:group-hover:border-sky-500/25",      check: "text-sky-500" },
  fuchsia: { icon: "text-fuchsia-600 dark:text-fuchsia-400", iconBg: "bg-fuchsia-100 dark:bg-fuchsia-500/15", hoverBg: "group-hover:bg-[#FFF5FE] dark:group-hover:bg-fuchsia-500/[0.04]", hoverBorder: "group-hover:border-fuchsia-200 dark:group-hover:border-fuchsia-500/25", check: "text-fuchsia-500" },
  rose:    { icon: "text-rose-600 dark:text-rose-400",       iconBg: "bg-rose-100 dark:bg-rose-500/15",       hoverBg: "group-hover:bg-[#FFF5F5] dark:group-hover:bg-rose-500/[0.04]",   hoverBorder: "group-hover:border-rose-200 dark:group-hover:border-rose-500/25",    check: "text-rose-500" },
  amber:   { icon: "text-amber-600 dark:text-amber-400",     iconBg: "bg-amber-100 dark:bg-amber-500/15",     hoverBg: "group-hover:bg-[#FFFDF5] dark:group-hover:bg-amber-500/[0.04]",  hoverBorder: "group-hover:border-amber-200 dark:group-hover:border-amber-500/25",  check: "text-amber-500" },
};

/* ── Scroll reveal ── */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); io.disconnect(); } },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return { ref, visible };
}

/* ═══════════════════════════════════════════
   Hero Card — full-width, visually dominant
   ═══════════════════════════════════════════ */
function HeroCard({ service }: { service: typeof services[0] }) {
  const { ref, visible } = useReveal();
  const c = COLORS[service.color];

  return (
    <div
      ref={ref}
      className={`group relative pt-3 transition-all duration-[800ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
    >
      <StackBackdrop radius="rounded-[24px]" />
      <Link href={`/services/${service.slug}`} className="block">
        <div className={`relative z-10 rounded-[24px] p-8 sm:p-10 md:p-14 bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#1E293B] ${c.hoverBorder} ${c.hoverBg} transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_80px_-16px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_24px_80px_-16px_rgba(0,0,0,0.3)] overflow-hidden`}>

          {/* Giant watermark */}
          <span className="absolute -top-8 -right-6 text-[14rem] md:text-[18rem] font-black leading-none text-[#F8FAFC] dark:text-[#1E293B]/50 select-none pointer-events-none">
            {service.num}
          </span>

          <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-8 md:gap-16">
            {/* Left — icon + text */}
            <div className="flex-1">
              <div className={`w-20 h-20 md:w-[88px] md:h-[88px] rounded-2xl ${c.iconBg} flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-[-3deg] transition-all duration-500`}>
                <svg className={`w-10 h-10 md:w-11 md:h-11 ${c.icon}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d={service.iconPath} />
                </svg>
              </div>

              <h3 className="text-[26px] sm:text-[32px] md:text-[36px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.1] mb-4 group-hover:text-primary transition-colors duration-300">
                {service.title}
              </h3>

              <p className="text-[15px] md:text-[16px] leading-relaxed text-body dark:text-[#94A3B8] mb-5 max-w-lg">
                {service.description}
              </p>

              <p className="text-[12px] font-medium text-muted dark:text-[#64748B] italic mb-7">
                Best for: {service.bestFor}
              </p>

              <span className="inline-flex items-center gap-2 text-[14px] font-bold text-primary group-hover:gap-4 transition-all duration-300">
                Learn More
                <svg className="w-4.5 h-4.5 group-hover:translate-x-2 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </span>
            </div>

            {/* Right — highlights (always visible on hero) */}
            <div className="md:w-[280px] shrink-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted dark:text-[#64748B] mb-4">What&apos;s included</p>
              <div className="space-y-3">
                {service.highlights.map((h) => (
                  <div key={h} className="flex items-center gap-3">
                    <svg className={`w-4 h-4 shrink-0 ${c.check}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    <span className="text-[13px] font-medium text-[#475569] dark:text-[#94A3B8]">{h}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}

/* ═══════════════════════════════════════════
   Primary Card — large, 2-col
   ═══════════════════════════════════════════ */
function PrimaryCard({ service, index }: { service: typeof services[0]; index: number }) {
  const { ref, visible } = useReveal();
  const c = COLORS[service.color];

  return (
    <div
      ref={ref}
      className={`group relative pt-3 h-full transition-all duration-[800ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <StackBackdrop radius="rounded-[20px]" />
      <Link href={`/services/${service.slug}`} className="block h-full">
        <div className={`relative z-10 h-full rounded-[20px] p-8 sm:p-10 bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#1E293B] ${c.hoverBorder} ${c.hoverBg} transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] overflow-hidden`}>

          {/* Watermark — reduced opacity */}
          <span className="absolute -top-6 -right-4 text-[10rem] font-black leading-none text-[#F8FAFC] dark:text-[#1E293B]/50 select-none pointer-events-none">
            {service.num}
          </span>

          <div className="relative z-10">
            {/* Icon — 20% larger */}
            <div className={`w-[84px] h-[84px] rounded-2xl ${c.iconBg} flex items-center justify-center mb-7 group-hover:scale-110 group-hover:rotate-[-3deg] transition-all duration-500`}>
              <svg className={`w-10 h-10 ${c.icon}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d={service.iconPath} />
              </svg>
            </div>

            <h3 className="text-[22px] sm:text-[26px] font-black text-[#111827] dark:text-white tracking-tight leading-snug mb-3 group-hover:text-primary transition-colors duration-300">
              {service.title}
            </h3>

            <p className="text-[14px] leading-relaxed text-body dark:text-[#94A3B8] mb-4 max-w-sm">
              {service.description}
            </p>

            <p className="text-[11px] font-medium text-muted dark:text-[#64748B] italic mb-6">
              Best for: {service.bestFor}
            </p>

            {/* Highlights — expand on hover */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 mb-7 max-h-0 opacity-0 group-hover:max-h-[200px] group-hover:opacity-100 transition-all duration-500 overflow-hidden">
              {service.highlights.map((h) => (
                <div key={h} className="flex items-center gap-2">
                  <svg className={`w-3.5 h-3.5 shrink-0 ${c.check}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  <span className="text-[12px] font-medium text-[#475569] dark:text-[#94A3B8]">{h}</span>
                </div>
              ))}
            </div>

            <span className="inline-flex items-center gap-2 text-[13px] font-bold text-primary group-hover:gap-3.5 transition-all duration-300">
              Learn More
              <svg className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
}

/* ═══════════════════════════════════════════
   Standard Card — compact, 3-col
   ═══════════════════════════════════════════ */
function StandardCard({ service, index }: { service: typeof services[0]; index: number }) {
  const { ref, visible } = useReveal();
  const c = COLORS[service.color];

  return (
    <div
      ref={ref}
      className={`group relative pt-3 h-full transition-all duration-[800ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      style={{ transitionDelay: `${(index + 3) * 80}ms` }}
    >
      <StackBackdrop radius="rounded-[20px]" />
      <Link href={`/services/${service.slug}`} className="block h-full">
        <div className={`relative z-10 h-full rounded-[20px] p-6 sm:p-7 bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#1E293B] ${c.hoverBorder} ${c.hoverBg} transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_16px_48px_-12px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_16px_48px_-12px_rgba(0,0,0,0.25)] overflow-hidden`}>

          {/* Watermark — very subtle */}
          <span className="absolute -top-3 -right-2 text-[7rem] font-black leading-none text-[#F8FAFC] dark:text-[#1E293B]/50 select-none pointer-events-none">
            {service.num}
          </span>

          <div className="relative z-10">
            {/* Icon — 20% larger */}
            <div className={`w-16 h-16 rounded-xl ${c.iconBg} flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-[-3deg] transition-all duration-500`}>
              <svg className={`w-8 h-8 ${c.icon}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d={service.iconPath} />
              </svg>
            </div>

            <h4 className="text-[17px] font-black text-[#111827] dark:text-white tracking-tight mb-2.5 group-hover:text-primary transition-colors duration-300">
              {service.title}
            </h4>

            <p className="text-[13px] leading-relaxed text-body dark:text-[#94A3B8] mb-3">
              {service.description}
            </p>

            <p className="text-[11px] font-medium text-muted dark:text-[#64748B] italic mb-4">
              Best for: {service.bestFor}
            </p>

            {/* Highlights — expand on hover */}
            <div className="space-y-1.5 mb-5 max-h-0 opacity-0 group-hover:max-h-[200px] group-hover:opacity-100 transition-all duration-500 overflow-hidden">
              {service.highlights.map((h) => (
                <div key={h} className="flex items-center gap-2">
                  <svg className={`w-3 h-3 shrink-0 ${c.check}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  <span className="text-[11px] font-medium text-[#475569] dark:text-[#94A3B8]">{h}</span>
                </div>
              ))}
            </div>

            {/* CTA — slides in */}
            <span className="inline-flex items-center gap-2 text-[12px] font-bold text-primary opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
              Learn More
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
}

/* ═══════════════════════════════════════════
   Main Section
   ═══════════════════════════════════════════ */
export default function Services() {
  const headerReveal = useReveal();

  const hero = services.filter((s) => s.tier === "hero");
  const primary = services.filter((s) => s.tier === "primary");
  const standard = services.filter((s) => s.tier === "standard");

  return (
    <section id="services" className="w-full bg-[#F8FAFC] dark:bg-[#0B1120] py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">

        {/* ── Section Header ── */}
        <div
          ref={headerReveal.ref}
          className={`mb-16 md:mb-20 transition-all duration-[800ms] ease-out ${headerReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#1E293B] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span className="text-[11px] font-semibold tracking-[0.1em] uppercase text-muted dark:text-[#94A3B8]">
              What We Build
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-[48px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.08] mb-4">
            Technology that moves
            <br />
            <span className="text-primary">businesses forward.</span>
          </h2>

          <p className="text-[15px] text-muted dark:text-[#64748B] max-w-lg leading-relaxed">
            Everything you need to launch, automate, and grow — designed and built by one team.
          </p>
        </div>

        {/* ── Hero tier — AI (full width) ── */}
        <div className="mb-6 md:mb-8">
          {hero.map((service) => (
            <HeroCard key={service.slug} service={service} />
          ))}
        </div>

        {/* ── Primary tier — Custom Software + Websites (2-col) ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-6 md:mb-8">
          {primary.map((service, i) => (
            <PrimaryCard key={service.slug} service={service} index={i} />
          ))}
        </div>

        {/* ── Standard tier — the rest (compact grid) ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {standard.map((service, i) => (
            <StandardCard key={service.slug} service={service} index={i} />
          ))}
        </div>

        {/* ── Bottom CTA ── */}
        <div className="mt-16 md:mt-20 text-center">
          <div className="inline-flex flex-col items-center gap-3 px-10 py-8 rounded-2xl bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#1E293B]">
            <p className="text-[16px] font-bold text-[#111827] dark:text-white">
              Not sure which solution fits your business?
            </p>
            <p className="text-[13px] text-muted dark:text-[#64748B] mb-2">
              Let&apos;s figure it out together.
            </p>
            <a
              href="#reach-out"
              className="group inline-flex items-center gap-2 px-7 py-3.5 text-[13px] font-bold text-white bg-primary rounded-full hover:bg-primary-dark transition-colors shadow-[0_4px_16px_-4px_rgba(37,99,235,0.35)]"
            >
              Schedule a Free Consultation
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
