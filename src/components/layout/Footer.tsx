"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { apiClient } from "@/lib/api/client";

/* ────────────────────────────────────────────────────────────
   Scroll reveal (same pattern used across sections)
──────────────────────────────────────────────────────────── */
function useReveal(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return { ref, visible };
}

/* ────────────────────────────────────────────────────────────
   Data
──────────────────────────────────────────────────────────── */
const nav = [
  {
    title: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Projects", href: "/projects" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "AI Solutions", href: "/services/ai-automation" },
      { label: "Custom Software", href: "/services/application-development" },
      { label: "Web Development", href: "/services/web-development" },
      { label: "Mobile Apps", href: "/services/application-development" },
      { label: "Cloud Solutions", href: "/services/hosting" },
      { label: "UI / UX Design", href: "/services/ui-ux" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Case Studies", href: "/projects" },
      { label: "Blog", href: "/insights" },
      { label: "Technologies", href: "/#tech-stack" },
      { label: "Process", href: "/#process" },
      { label: "FAQs", href: "/#faq" },
    ],
  },
];

const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/waglogy/",
    icon: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/waglogy/",
    icon: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z",
  },
  {
    label: "GitHub",
    href: "https://github.com/waglogy",
    icon: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  },
  {
    label: "X",
    href: "https://x.com/waglogy",
    icon: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
];

/* ────────────────────────────────────────────────────────────
   Mobile-collapsible / desktop-expanded link column
──────────────────────────────────────────────────────────── */
function LinkColumn({ group }: { group: (typeof nav)[number] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-[#E2E8F0] dark:border-[#1E293B] md:border-none pb-3 md:pb-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between py-3 md:py-0 md:pointer-events-none md:cursor-default"
        aria-expanded={open}
      >
        <h4 className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#0F172A] dark:text-white">
          {group.title}
        </h4>
        <svg
          className={`w-4 h-4 text-muted transition-transform duration-300 md:hidden ${open ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </button>

      <ul
        className={`grid transition-all duration-300 ease-out overflow-hidden md:!grid-rows-[1fr] md:!opacity-100 md:mt-5 ${
          open ? "grid-rows-[1fr] opacity-100 mt-1" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <li className="min-h-0 overflow-hidden">
          <ul className="space-y-3.5 pb-2 md:pb-0">
            {group.links.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  className="group inline-flex items-center text-[13.5px] text-body dark:text-[#94A3B8] hover:text-primary dark:hover:text-primary-light transition-colors duration-300"
                >
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    {l.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </li>
      </ul>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────
   Footer
──────────────────────────────────────────────────────────── */
export default function Footer() {
  const { ref: ctaRef, visible: ctaVisible } = useReveal();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [subscribing, setSubscribing] = useState(false);

  const handleSubscribe = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    if (!email.trim() || subscribing) return;
    setSubscribing(true);
    try {
      await apiClient("/api/v1/subscribers", {
        method: "POST",
        body: JSON.stringify({ email: email.trim(), source: "footer" }),
      });
      setSubscribed(true);
      setEmail("");
    } catch {
      // Non-blocking: still acknowledge so the footer never feels broken.
      setSubscribed(true);
      setEmail("");
    } finally {
      setSubscribing(false);
    }
  };

  return (
    <footer className="relative w-full overflow-hidden bg-[#F8FAFC] dark:bg-[#0B1120]">
      {/* ══════════════════════════════════════════════════════
          SECTION 1 — FINAL CTA
      ══════════════════════════════════════════════════════ */}
      <section className="relative w-full px-5 md:px-8 pt-24 md:pt-32 pb-20 md:pb-28">
        {/* Soft blue gradient backdrop + drifting aurora */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="footer-aurora absolute left-1/2 top-0 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.16),transparent_65%)] blur-2xl" />
          <div className="footer-aurora absolute right-[8%] top-[30%] h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(96,165,250,0.14),transparent_60%)] blur-2xl [animation-delay:-6s]" />
        </div>

        <div
          ref={ctaRef}
          className={`relative mx-auto max-w-[1080px] transition-all duration-[900ms] ease-out ${
            ctaVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          {/* White card with glow */}
          <div className="relative rounded-[32px] border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#0F172A] px-6 sm:px-12 md:px-16 py-16 md:py-20 text-center shadow-[0_30px_80px_-30px_rgba(37,99,235,0.28)] dark:shadow-[0_30px_90px_-30px_rgba(0,0,0,0.7)]">
            {/* inner glow */}
            <div className="pointer-events-none absolute inset-0 rounded-[32px] bg-[radial-gradient(120%_120%_at_50%_0%,rgba(37,99,235,0.06),transparent_55%)]" />

            {/* Floating decorative elements — hidden on small screens */}
            <div className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden="true">
              {/* code snippet chip */}
              <div className="footer-drift absolute left-8 top-14 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white/80 dark:bg-[#1E293B]/80 px-3 py-2 font-mono text-[11px] text-primary shadow-sm backdrop-blur">
                &lt;/&gt; build()
              </div>
              {/* cloud chip */}
              <div className="footer-drift-slow absolute right-10 top-20 flex items-center gap-1.5 rounded-full border border-[#E2E8F0] dark:border-[#334155] bg-white/80 dark:bg-[#1E293B]/80 px-3 py-1.5 text-[11px] font-medium text-muted dark:text-[#94A3B8] shadow-sm backdrop-blur [animation-delay:-3s]">
                <svg className="w-3.5 h-3.5 text-accent" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.35 10.04A7.49 7.49 0 0012 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 000 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
                </svg>
                Cloud
              </div>
              {/* AI nodes cluster */}
              <svg className="absolute bottom-10 left-16 h-16 w-24 text-primary/40" viewBox="0 0 96 64" fill="none">
                <line x1="12" y1="40" x2="48" y2="16" stroke="currentColor" strokeWidth="1" />
                <line x1="48" y1="16" x2="84" y2="44" stroke="currentColor" strokeWidth="1" />
                <line x1="12" y1="40" x2="84" y2="44" stroke="currentColor" strokeWidth="1" />
                <circle className="footer-node" cx="12" cy="40" r="4" fill="currentColor" />
                <circle className="footer-node" cx="48" cy="16" r="4" fill="currentColor" style={{ animationDelay: "-1s" }} />
                <circle className="footer-node" cx="84" cy="44" r="4" fill="currentColor" style={{ animationDelay: "-2s" }} />
              </svg>
              {/* single glowing node */}
              <span className="footer-node absolute right-20 bottom-16 h-2.5 w-2.5 rounded-full bg-accent" />
            </div>

            {/* Content */}
            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] px-3.5 py-1.5 mb-7">
                <span className="footer-node h-1.5 w-1.5 rounded-full bg-primary" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted dark:text-[#94A3B8]">
                  Let&apos;s build together
                </span>
              </div>

              <h2 className="text-[34px] sm:text-[46px] md:text-[58px] font-black leading-[1.05] tracking-tight text-[#0F172A] dark:text-white">
                Have an idea worth{" "}
                <span className="relative text-primary dark:text-primary-light">
                  building
                  <span className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full bg-gradient-to-r from-primary to-accent opacity-70" />
                </span>
                ?
              </h2>

              <p className="mx-auto mt-6 max-w-xl text-[15px] md:text-[16px] leading-relaxed text-body dark:text-[#94A3B8]">
                From websites and applications to AI-powered systems, let&apos;s create
                software that moves your business forward.
              </p>

              {/* Buttons */}
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <Link
                  href="/start-project"
                  className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-[14px] font-bold text-white shadow-[0_8px_24px_-6px_rgba(37,99,235,0.5)] transition-all duration-300 hover:bg-primary-dark hover:shadow-[0_12px_32px_-6px_rgba(37,99,235,0.6)] hover:-translate-y-0.5"
                >
                  Start Your Project
                  <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </Link>
                <a
                  href="https://api.whatsapp.com/send/?phone=919733814168"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#1E293B] px-7 py-4 text-[14px] font-bold text-[#0F172A] dark:text-white transition-all duration-300 hover:border-primary/40 hover:bg-[#F8FAFC] dark:hover:bg-[#243244] hover:-translate-y-0.5"
                >
                  Schedule a Call
                </a>
              </div>

              {/* Trust indicators */}
              <div className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
                {["Direct communication", "Built in-house", "Long-term support"].map((t) => (
                  <span key={t} className="inline-flex items-center gap-2 text-[13px] font-medium text-muted dark:text-[#94A3B8]">
                    <svg className="h-4 w-4 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          MAIN FOOTER
      ══════════════════════════════════════════════════════ */}
      <div className="relative border-t border-[#E2E8F0] dark:border-[#1E293B]">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8 pt-16 md:pt-20 pb-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
            {/* LEFT — brand */}
            <div className="lg:col-span-4">
              <Image
                src="/images/loo.png"
                alt="Waglogy"
                width={140}
                height={44}
                className="h-9 w-auto dark:[filter:invert(1)_hue-rotate(180deg)]"
              />
              <p className="mt-6 max-w-sm text-[15px] font-semibold leading-relaxed text-[#0F172A] dark:text-white">
                Building software that helps businesses grow.
              </p>
              <p className="mt-3 max-w-sm text-[13.5px] leading-relaxed text-body dark:text-[#94A3B8]">
                Software &amp; AI development studio based in Gangtok, Sikkim — creating
                digital solutions for businesses everywhere.
              </p>

              {/* Socials */}
              <div className="mt-7 flex gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="group flex h-10 w-10 items-center justify-center rounded-full border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#1E293B] text-muted transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-white hover:shadow-[0_8px_18px_-6px_rgba(37,99,235,0.6)]"
                  >
                    <svg className="h-[18px] w-[18px]" fill="currentColor" viewBox="0 0 24 24">
                      <path d={s.icon} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {/* MIDDLE — nav columns */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-8 lg:col-span-5">
              {nav.map((group) => (
                <LinkColumn key={group.title} group={group} />
              ))}
            </div>

            {/* RIGHT — contact + location card */}
            <div className="lg:col-span-3">
              <h4 className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#0F172A] dark:text-white">
                Contact
              </h4>
              <ul className="mt-5 space-y-3">
                <li>
                  <a
                    href="mailto:contact@waglogy.in"
                    className="text-[13.5px] font-medium text-primary dark:text-primary-light hover:underline"
                  >
                    contact@waglogy.in
                  </a>
                </li>
                <li className="text-[13.5px] text-body dark:text-[#94A3B8]">Gangtok, Sikkim</li>
                <li className="text-[13.5px] text-body dark:text-[#94A3B8]">India</li>
              </ul>

              {/* Location card — FROM → TO (compact) */}
              <div className="mt-6 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#0F172A] px-3.5 py-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="text-left">
                    <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-muted dark:text-[#64748B]">
                      From
                    </p>
                    <p className="mt-0.5 text-[12px] font-bold text-[#0F172A] dark:text-white whitespace-nowrap">
                      Gangtok, Sikkim <span aria-hidden>🇮🇳</span>
                    </p>
                  </div>

                  {/* animated connection line */}
                  <svg className="h-4 min-w-8 flex-1" viewBox="0 0 100 16" fill="none" preserveAspectRatio="none">
                    <path d="M2 8 H98" stroke="currentColor" className="text-[#E2E8F0] dark:text-[#334155]" strokeWidth="1" />
                    <path
                      d="M2 8 H98"
                      stroke="currentColor"
                      className="worldmap-flow text-primary"
                      strokeWidth="1.5"
                      strokeDasharray="4 6"
                      strokeLinecap="round"
                    />
                    <circle r="2" fill="currentColor" className="text-primary">
                      <animateMotion dur="3s" repeatCount="indefinite" path="M2 8 H98" />
                    </circle>
                  </svg>

                  <div className="text-right">
                    <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-muted dark:text-[#64748B]">
                      To
                    </p>
                    <p className="mt-0.5 text-[12px] font-bold text-[#0F172A] dark:text-white whitespace-nowrap">
                      The World <span aria-hidden>🌎</span>
                    </p>
                  </div>
                </div>
                <p className="mt-2.5 border-t border-[#E2E8F0] dark:border-[#1E293B] pt-2 text-center text-[11px] font-medium text-muted dark:text-[#94A3B8]">
                  Building globally from Northeast India.
                </p>
              </div>
            </div>
          </div>

          {/* Newsletter card */}
          <div className="mt-14 rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#0F172A] p-6 md:p-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <h4 className="text-[16px] font-bold text-[#0F172A] dark:text-white">
                  Follow our journey.
                </h4>
                <p className="mt-1.5 text-[13.5px] text-body dark:text-[#94A3B8]">
                  Stories about software, AI, and building Waglogy.
                </p>
              </div>

              {subscribed ? (
                <p className="inline-flex items-center gap-2 text-[14px] font-semibold text-success md:min-w-[360px] md:justify-end">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  Thanks — you&apos;re on the list.
                </p>
              ) : (
                <form onSubmit={handleSubscribe} className="flex w-full flex-col gap-3 sm:flex-row md:w-auto">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    className="w-full rounded-full border border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] px-5 py-3.5 text-[14px] text-[#0F172A] dark:text-white placeholder-[#94A3B8] transition-all focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/20 sm:w-64"
                  />
                  <button
                    type="submit"
                    disabled={subscribing}
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-[14px] font-bold text-white transition-all duration-300 hover:bg-primary-dark hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {subscribing ? "Subscribing…" : "Subscribe"}
                    {!subscribing && (
                      <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </svg>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════════════════════
            BOTTOM BAR
        ══════════════════════════════════════════════════════ */}
        <div className="border-t border-[#E2E8F0] dark:border-[#1E293B]">
          <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-4 px-5 md:px-8 py-6 md:flex-row md:justify-between">
            <p className="text-[12.5px] text-muted dark:text-[#64748B]">
              &copy; {new Date().getFullYear()} Waglogy. All rights reserved.
            </p>
            <p className="text-[12.5px] font-medium text-muted dark:text-[#94A3B8]">
              Crafted with care by Team Waglogy.
            </p>
            <div className="flex gap-6 text-[12.5px] text-muted dark:text-[#64748B]">
              <Link href="/privacy" className="transition-colors duration-300 hover:text-primary dark:hover:text-primary-light">
                Privacy Policy
              </Link>
              <Link href="/terms" className="transition-colors duration-300 hover:text-primary dark:hover:text-primary-light">
                Terms
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
