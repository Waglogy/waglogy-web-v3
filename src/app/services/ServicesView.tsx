"use client";

import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useEffect, useState, useRef } from "react";

const jakarta = { fontFamily: "var(--font-jakarta), sans-serif" };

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

/* ═══════════════════════════════════════════
   HERO
   ═══════════════════════════════════════════ */
function ServicesHero() {
  return (
    <section className="relative w-full overflow-hidden bg-bg dark:bg-navy">
      {/* Soft brand wash (light) */}
      <div
        className="absolute inset-0 dark:hidden pointer-events-none"
        style={{ background: "linear-gradient(180deg, #FFFFFF 0%, #F8FBFF 55%, #EEF6FF 100%)" }}
      />
      {/* Ambient glow */}
      <div className="absolute -top-40 -right-24 w-[520px] h-[520px] rounded-full bg-primary/[0.07] dark:bg-primary/[0.12] blur-[130px] pointer-events-none" />
      {/* Fine grid */}
      <div
        className="absolute inset-0 opacity-[0.035] dark:opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#2563EB 1px, transparent 1px), linear-gradient(90deg, #2563EB 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <div className="relative z-10 max-w-[1180px] mx-auto px-5 md:px-10 lg:px-12 pt-16 md:pt-24 pb-16 md:pb-20">
        {/* Eyebrow */}
        <div className="hero-fade-up flex items-center gap-3 mb-6">
          <div className="w-1 h-4 bg-primary rounded-full" />
          <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-muted dark:text-[#94A3B8]" style={jakarta}>
            What we build
          </span>
        </div>

        {/* Giant editorial headline */}
        <h1 className="hero-fade-up hero-delay-1 hero-headline font-extrabold text-navy dark:text-white max-w-[15ch]" style={jakarta}>
          Technology solutions built around{" "}
          <span className="relative inline-block text-primary">
            your business.
            <svg
              className="absolute -bottom-2 md:-bottom-3 left-0 w-full"
              height="16"
              viewBox="0 0 300 16"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path className="hero-underline-path" d="M3 11C61 5 143 3 297 8" stroke="#2563EB" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </span>
        </h1>

        {/* Lead */}
        <p className="hero-fade-up hero-delay-2 mt-8 text-[17px] md:text-[19px] leading-[1.7] text-body dark:text-[#CBD5E1] max-w-[600px]">
          From websites and applications to AI-powered systems, we design and
          develop software that helps businesses work smarter, move faster, and grow.
        </p>

        {/* CTAs */}
        <div className="hero-fade-up hero-delay-3 flex flex-col sm:flex-row gap-3 sm:gap-4 mt-9">
          <a
            href="#all-services"
            className="group inline-flex items-center justify-center gap-2 h-[54px] px-8 text-[15px] font-semibold text-white bg-primary rounded-full shadow-[0_10px_30px_rgba(37,99,235,0.22)] hover:bg-primary-dark hover:shadow-[0_12px_34px_rgba(37,99,235,0.32)] hover:-translate-y-[2px] active:translate-y-0 transition-all duration-[250ms]"
          >
            Explore services
            <Arrow className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center h-[54px] px-8 text-[15px] font-semibold text-navy dark:text-white border border-border dark:border-[#334155] rounded-full bg-white/60 dark:bg-[#1E293B]/50 backdrop-blur-sm hover:border-primary hover:text-primary dark:hover:text-primary-light hover:-translate-y-[2px] active:translate-y-0 transition-all duration-[250ms]"
          >
            Book a consultation
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   SERVICES DATA
   ═══════════════════════════════════════════ */
const services = [
  {
    num: "01",
    slug: "application-development",
    title: "Custom Software Development",
    headline: "Software designed around how your business works.",
    description: "Every business operates differently. We create custom platforms that match your workflows instead of forcing you into existing tools.",
    listLabel: "We build",
    list: ["CRM Systems", "ERP Platforms", "Admin Dashboards", "Booking Systems", "Internal Tools", "Management Software"],
    pillLabel: "Technologies",
    pills: ["React", "Node.js", "PostgreSQL", "Cloud"],
    iconPath: "M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3",
  },
  {
    num: "02",
    slug: "web-development",
    title: "High-Converting Websites",
    headline: "More than websites. Digital experiences.",
    description: "We create fast, modern websites designed to build trust, communicate your brand, and convert visitors into customers.",
    listLabel: "We build",
    list: ["Business Websites", "Landing Pages", "E-commerce", "SaaS Websites", "Portals"],
    pillLabel: "Features",
    pills: ["SEO", "Analytics", "Performance", "Responsive Design"],
    iconPath: "M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z",
  },
  {
    num: "03",
    slug: "application-development",
    title: "Mobile Applications",
    headline: "Your business in your customer's pocket.",
    description: "Beautiful mobile experiences built for performance and reliability.",
    listLabel: "We build",
    list: ["Customer Apps", "Business Apps", "Marketplace Apps", "Internal Apps"],
    pillLabel: "Platforms",
    pills: ["iOS", "Android", "Cross-platform"],
    iconPath: "M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3",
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
    pills: ["Managed hosting", "Daily backups", "Monitoring"],
    iconPath: "M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z",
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
  },
  {
    num: "07",
    slug: "desktop-applications",
    title: "Desktop Software",
    headline: "Power tools for heavy, offline work.",
    description: "Custom desktop applications for Windows, macOS, and Linux that handle large datasets and keep working without the internet.",
    listLabel: "We build",
    list: ["Offline-first Apps", "Hardware Integration", "Data Processing", "Auto Updates"],
    pillLabel: "Platforms",
    pills: ["Windows", "macOS", "Linux"],
    iconPath: "M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25",
  },
  {
    num: "08",
    slug: "personalized-mail-address",
    title: "Business Email",
    headline: "First impressions start in the inbox.",
    description: "Professional email on your own domain, set up end to end: domain verification, spam protection, and team inboxes.",
    listLabel: "Includes",
    list: ["Custom Domain", "Team Accounts", "Spam Protection", "Migration"],
    pillLabel: "Works with",
    pills: ["Google Workspace", "Outlook", "Any mail app"],
    iconPath: "M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75",
  },
];

/* ═══════════════════════════════════════════
   SERVICE CARD (clean, single accent)
   ═══════════════════════════════════════════ */
function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const { ref, visible } = useReveal();

  return (
    <div
      ref={ref}
      className={`h-full transition-all duration-[700ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      style={{ transitionDelay: `${(index % 2) * 90}ms` }}
    >
      <Link href={`/services/${service.slug}`} className="group flex flex-col h-full rounded-2xl p-8 sm:p-9 bg-white dark:bg-[#0F172A] border border-border dark:border-[#1E293B] hover:border-primary/40 hover:-translate-y-1 hover:shadow-[0_24px_60px_-24px_rgba(37,99,235,0.25)] transition-all duration-400">
        {/* Icon + number */}
        <div className="flex items-start justify-between mb-6">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 dark:bg-primary/15 flex items-center justify-center group-hover:scale-105 transition-transform duration-400">
            <svg className="w-7 h-7 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
              <path strokeLinecap="round" strokeLinejoin="round" d={service.iconPath} />
            </svg>
          </div>
          <span className="text-[13px] font-mono text-muted/50 dark:text-[#94A3B8]/40 group-hover:text-primary transition-colors duration-300">
            {service.num}
          </span>
        </div>

        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary mb-2.5">
          {service.title}
        </p>
        <h3 className="text-[21px] sm:text-[24px] font-extrabold text-navy dark:text-white tracking-[-0.02em] leading-snug mb-3.5 group-hover:text-primary transition-colors duration-300" style={jakarta}>
          {service.headline}
        </h3>
        <p className="text-[14px] leading-relaxed text-body dark:text-[#94A3B8] mb-7">
          {service.description}
        </p>

        {/* We build / Includes */}
        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted dark:text-[#94A3B8] mb-3">{service.listLabel}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 mb-7">
          {service.list.map((item) => (
            <div key={item} className="flex items-center gap-2.5">
              <Check className="w-3.5 h-3.5 shrink-0 text-primary" />
              <span className="text-[13px] font-medium text-body dark:text-[#94A3B8]">{item}</span>
            </div>
          ))}
        </div>

        {/* Pills */}
        <div className="flex flex-wrap gap-1.5 mb-7">
          {service.pills.map((p) => (
            <span key={p} className="px-2.5 py-1 text-[11px] font-semibold text-body dark:text-[#94A3B8] bg-bg-secondary dark:bg-[#1E293B] rounded-full border border-border dark:border-[#334155]">
              {p}
            </span>
          ))}
        </div>

        <span className="inline-flex items-center gap-2 text-[13px] font-bold text-primary group-hover:gap-3.5 transition-all duration-300 mt-auto">
          Learn more
          <Arrow className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
        </span>
      </Link>
    </div>
  );
}

/* ═══════════════════════════════════════════
   ALL SERVICES
   ═══════════════════════════════════════════ */
function AllServices() {
  const { ref: headerRef, visible: headerVisible } = useReveal();
  return (
    <section id="all-services" className="w-full bg-bg-secondary dark:bg-[#0B1120] py-24 md:py-32 overflow-hidden scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div
          ref={headerRef}
          className={`mb-14 md:mb-16 transition-all duration-[800ms] ease-out ${headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-4 bg-primary rounded-full" />
            <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-muted dark:text-[#94A3B8]" style={jakarta}>
              All services
            </span>
          </div>
          <h2 className="text-[34px] sm:text-[44px] md:text-[52px] font-extrabold text-navy dark:text-white tracking-[-0.03em] leading-[1.05] mb-5" style={jakarta}>
            Everything you need to
            <br />
            <span className="text-primary">build and grow.</span>
          </h2>
          <p className="text-[16px] text-body dark:text-[#94A3B8] max-w-lg leading-relaxed">
            One team, end to end — from the first idea to a product your customers love.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-7">
          {services.map((service, i) => (
            <ServiceCard key={service.num} service={service} index={i} />
          ))}
        </div>

        {/* Broad-scope closing banner */}
        <div className="mt-8 md:mt-10 relative overflow-hidden rounded-2xl border border-border dark:border-[#1E293B] bg-white dark:bg-[#0F172A] p-8 md:p-10">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.05] to-transparent dark:from-primary/[0.09] pointer-events-none" />
          <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h3 className="text-[20px] sm:text-[26px] font-extrabold text-navy dark:text-white tracking-[-0.02em] mb-2.5" style={jakarta}>
                Not on the list? We probably still build it.
              </h3>
              <p className="text-[14.5px] text-body dark:text-[#94A3B8] max-w-2xl leading-relaxed">
                These are our core offerings — but our work spans the whole technology
                landscape. If it involves software, AI, the web, data, automation, or
                the cloud, tell us what you need and we&apos;ll find the right way to build it.
              </p>
            </div>
            <Link
              href="/contact"
              className="group shrink-0 inline-flex items-center gap-2 h-[52px] px-7 text-[14px] font-semibold text-white bg-primary rounded-full hover:bg-primary-dark hover:-translate-y-[1px] transition-all duration-300 shadow-[0_10px_30px_-8px_rgba(37,99,235,0.45)]"
            >
              Tell us what you need
              <Arrow className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   PAGE
   ═══════════════════════════════════════════ */
export default function ServicesView() {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col pt-[72px]">
        <ServicesHero />
        <AllServices />
      </main>
      <Footer />
    </>
  );
}
