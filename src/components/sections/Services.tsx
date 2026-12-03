"use client";

import Link from "next/link";
import { useEffect, useState, useRef } from "react";

/* ── Services data ──
   The first entry (websites) is the featured, full-width card.
   The rest render in a clean, uniform 3-column grid.
*/
const services = [
  {
    slug: "web-development",
    num: "01",
    title: "Website Design & Development",
    description: "Websites that explain what you do and make it easy for customers to call, message or book.",
    highlights: ["Business websites", "Booking and enquiry sites", "Online stores", "WhatsApp and Google Maps", "Basic technical SEO"],
    iconPath: "M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z",
    featured: true,
  },
  {
    slug: "ai-automation",
    num: "02",
    title: "AI Chatbots & Automation",
    description: "WhatsApp and website assistants that answer customers, and automation that handles repetitive work.",
    highlights: ["Chatbots", "WhatsApp Assistants", "Document AI", "Workflows"],
    iconPath: "M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z",
    featured: false,
  },
  {
    slug: "application-development",
    num: "03",
    title: "Software & App Development",
    description: "Tailored applications that solve your unique business problems — mobile, web, or both.",
    highlights: ["iOS & Android", "Cross-Platform", "Admin Panels", "Internal Tools"],
    iconPath: "M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3",
    featured: false,
  },
  {
    slug: "hosting",
    num: "04",
    title: "Infrastructure That Scales",
    description: "Secure, managed cloud hosting that grows with your business.",
    highlights: ["AWS & Cloud", "CI/CD", "SSL & Security", "Monitoring"],
    iconPath: "M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z",
    featured: false,
  },
  {
    slug: "ui-ux",
    num: "05",
    title: "UI / UX Design",
    description: "Interfaces designed around human psychology — so users engage and convert.",
    highlights: ["User Research", "Wireframes", "Prototypes", "Design Systems"],
    iconPath: "M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42",
    featured: false,
  },
  {
    slug: "consultancy",
    num: "06",
    title: "Technical Strategy",
    description: "Expert guidance on architecture and scaling — before you write a line of code.",
    highlights: ["Architecture Audits", "Tech Stack", "Scaling Plans", "Code Reviews"],
    iconPath: "M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155",
    featured: false,
  },
  {
    slug: "personalized-mail-address",
    num: "07",
    title: "Business Email",
    description: "Professional email on your own domain — first impressions start in the inbox.",
    highlights: ["Custom Domain", "Google Workspace", "Team Accounts"],
    iconPath: "M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75",
    featured: false,
  },
];

type Service = typeof services[number];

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

const jakarta = { fontFamily: "var(--font-jakarta), sans-serif" };

function ServiceIcon({ path, className }: { path: string; className: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
      <path strokeLinecap="round" strokeLinejoin="round" d={path} />
    </svg>
  );
}

/* ═══════════════════════════════════════════
   Featured card — full width
   ═══════════════════════════════════════════ */
function FeaturedCard({ service }: { service: Service }) {
  const { ref, visible } = useReveal();

  return (
    <div
      ref={ref}
      className={`transition-all duration-[800ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
    >
      <Link
        href={`/services/${service.slug}`}
        className="group relative block rounded-3xl overflow-hidden border border-border dark:border-[#334155] bg-white dark:bg-[#0F172A] hover:border-primary/40 dark:hover:border-primary/40 hover:shadow-[0_24px_70px_-24px_rgba(37,99,235,0.28)] transition-all duration-500"
      >
        {/* subtle brand wash */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.04] to-transparent dark:from-primary/[0.08] pointer-events-none" />

        <div className="relative flex flex-col md:flex-row md:items-center gap-8 md:gap-14 p-8 sm:p-10 md:p-12">
          {/* Left — icon + copy */}
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 mb-6">
              <span className="text-[11px] font-mono text-primary">{service.num}</span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">Start here</span>
            </div>

            <div className="w-16 h-16 rounded-2xl bg-primary/10 dark:bg-primary/15 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-500">
              <ServiceIcon path={service.iconPath} className="w-8 h-8 text-primary" />
            </div>

            <h3 className="text-[26px] sm:text-[32px] md:text-[38px] font-extrabold text-navy dark:text-white tracking-[-0.02em] leading-[1.1] mb-4" style={jakarta}>
              {service.title}
            </h3>
            <p className="text-[15px] md:text-[16px] leading-relaxed text-body dark:text-[#94A3B8] max-w-lg mb-7">
              {service.description}
            </p>

            <span className="inline-flex items-center gap-2 text-[14px] font-semibold text-primary group-hover:gap-3 transition-all duration-300">
              Learn more
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </span>
          </div>

          {/* Right — highlights checklist */}
          <div className="md:w-[300px] shrink-0 md:border-l border-border dark:border-[#334155] md:pl-12">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted dark:text-[#94A3B8] mb-4">What&apos;s included</p>
            <ul className="space-y-3">
              {service.highlights.map((h) => (
                <li key={h} className="flex items-center gap-3">
                  <svg className="w-4 h-4 shrink-0 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  <span className="text-[13px] font-medium text-body dark:text-[#CBD5E1]">{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Link>
    </div>
  );
}

/* ═══════════════════════════════════════════
   Standard card — uniform grid
   ═══════════════════════════════════════════ */
function ServiceCard({ service, index }: { service: Service; index: number }) {
  const { ref, visible } = useReveal();

  return (
    <div
      ref={ref}
      className={`h-full transition-all duration-[700ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
      style={{ transitionDelay: `${index * 70}ms` }}
    >
      <Link
        href={`/services/${service.slug}`}
        className="group relative flex flex-col h-full rounded-2xl p-7 border border-border dark:border-[#334155] bg-white dark:bg-[#0F172A] hover:border-primary/40 dark:hover:border-primary/40 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(37,99,235,0.25)] transition-all duration-400"
      >
        {/* number */}
        <span className="absolute top-6 right-7 text-[12px] font-mono text-muted/50 dark:text-[#94A3B8]/40 group-hover:text-primary transition-colors duration-300">
          {service.num}
        </span>

        <div className="w-12 h-12 rounded-xl bg-primary/10 dark:bg-primary/15 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-400">
          <ServiceIcon path={service.iconPath} className="w-6 h-6 text-primary" />
        </div>

        <h4 className="text-[18px] font-bold text-navy dark:text-white tracking-[-0.01em] mb-2.5 group-hover:text-primary transition-colors duration-300" style={jakarta}>
          {service.title}
        </h4>

        <p className="text-[13.5px] leading-relaxed text-body dark:text-[#94A3B8] mb-5">
          {service.description}
        </p>

        {/* highlights — quiet, comma-separated */}
        <p className="mt-auto pt-4 border-t border-border/70 dark:border-[#334155]/70 text-[12px] text-muted dark:text-[#94A3B8]">
          {service.highlights.join(" · ")}
        </p>
      </Link>
    </div>
  );
}

/* ═══════════════════════════════════════════
   Main Section
   ═══════════════════════════════════════════ */
export default function Services() {
  const { ref: headerRef, visible: headerVisible } = useReveal();

  const featured = services.find((s) => s.featured);
  const rest = services.filter((s) => !s.featured);

  return (
    <section id="services" className="w-full bg-bg-secondary dark:bg-[#0B1120] py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">

        {/* ── Header ── */}
        <div
          ref={headerRef}
          className={`mb-14 md:mb-16 transition-all duration-[800ms] ease-out ${headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-4 bg-primary rounded-full" />
            <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-muted dark:text-[#94A3B8]" style={jakarta}>
              What we build
            </span>
          </div>

          <h2 className="text-[34px] sm:text-[44px] md:text-[52px] font-extrabold text-navy dark:text-white tracking-[-0.03em] leading-[1.05] mb-5" style={jakarta}>
            Technology that moves
            <br />
            <span className="text-primary">businesses forward.</span>
          </h2>

          <p className="text-[16px] text-body dark:text-[#94A3B8] max-w-lg leading-relaxed">
            We do{" "}
            <Link href="/services/web-development" className="font-semibold text-primary dark:text-primary-light hover:underline">
              website design in Gangtok
            </Link>{" "}
            and across Sikkim, and we&apos;re a{" "}
            <Link href="/services/application-development" className="font-semibold text-primary dark:text-primary-light hover:underline">
              software company
            </Link>{" "}
            that builds apps, AI tools and custom systems.
          </p>
        </div>

        {/* ── Featured ── */}
        {featured && (
          <div className="mb-6 md:mb-8">
            <FeaturedCard service={featured} />
          </div>
        )}

        {/* ── Uniform grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {rest.map((service, i) => (
            <ServiceCard key={service.slug} service={service} index={i} />
          ))}
        </div>

        {/* ── Bottom CTA ── */}
        <div className="mt-14 md:mt-16 flex flex-col sm:flex-row items-center justify-between gap-5 rounded-2xl border border-border dark:border-[#334155] bg-white dark:bg-[#0F172A] p-7 md:p-8">
          <div>
            <p className="text-[17px] font-bold text-navy dark:text-white" style={jakarta}>
              Not sure which fits your business?
            </p>
            <p className="text-[14px] text-muted dark:text-[#94A3B8] mt-1">
              Tell us the problem — we&apos;ll tell you the honest path.
            </p>
          </div>
          <a
            href="#reach-out"
            className="group shrink-0 inline-flex items-center gap-2 px-7 h-[52px] text-[14px] font-semibold text-white bg-primary rounded-full hover:bg-primary-dark hover:-translate-y-[1px] transition-all duration-300 shadow-[0_8px_24px_-6px_rgba(37,99,235,0.4)]"
          >
            Book a free consultation
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
