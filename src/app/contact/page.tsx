"use client";

import { getEnquiryAttribution, recordEnquiry } from "@/lib/analytics/enquiries";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useEffect, useState, useRef } from "react";
import { apiClient } from "@/lib/api/client";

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

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  );
}

const jakarta = { fontFamily: "var(--font-jakarta), sans-serif" };

function Badge({ label }: { label: string; bg?: string }) {
  return (
    <div className="inline-flex items-center gap-3 mb-6">
      <div className="w-1 h-4 bg-primary rounded-full" />
      <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-muted dark:text-[#94A3B8]" style={jakarta}>
        {label}
      </span>
    </div>
  );
}

/* ═══════════════════════════════════════════
   SECTION 1 — CONTACT HERO
   ═══════════════════════════════════════════ */
function ContactHero() {
  return (
    <section className="relative w-full overflow-hidden bg-bg dark:bg-navy">
      <div
        className="absolute inset-0 dark:hidden pointer-events-none"
        style={{ background: "linear-gradient(180deg, #FFFFFF 0%, #F8FBFF 55%, #EEF6FF 100%)" }}
      />
      <div className="absolute -top-40 -right-24 w-[520px] h-[520px] rounded-full bg-primary/[0.07] dark:bg-primary/[0.12] blur-[130px] pointer-events-none" />
      <div
        className="absolute inset-0 opacity-[0.035] dark:opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#2563EB 1px, transparent 1px), linear-gradient(90deg, #2563EB 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <div className="relative z-10 max-w-[1180px] mx-auto px-5 md:px-10 lg:px-12 pt-16 md:pt-24 pb-14 md:pb-16">
        <div className="hero-fade-up">
          <Badge label="Get in touch" />
        </div>

        <h1 className="hero-fade-up hero-delay-1 hero-headline font-extrabold text-navy dark:text-white max-w-[16ch]" style={jakarta}>
          Have an idea? Let&apos;s turn it into{" "}
          <span className="relative inline-block text-primary">
            something real.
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

        <p className="hero-fade-up hero-delay-2 mt-8 text-[17px] md:text-[19px] leading-[1.7] text-body dark:text-[#CBD5E1] max-w-[620px]">
          Launching a new product, improving an existing system, or exploring
          AI — tell us what you&apos;re thinking. You&apos;ll talk straight to the
          founders, and hear back within 24 hours. No sales pitch.
        </p>

        <div className="hero-fade-up hero-delay-3 flex flex-col sm:flex-row gap-3 sm:gap-4 mt-9">
          <a
            href="#contact-form"
            className="group inline-flex items-center justify-center gap-2 h-[54px] px-8 text-[15px] font-semibold text-white bg-primary rounded-full shadow-[0_10px_30px_rgba(37,99,235,0.22)] hover:bg-primary-dark hover:shadow-[0_12px_34px_rgba(37,99,235,0.32)] hover:-translate-y-[2px] active:translate-y-0 transition-all duration-[250ms]"
          >
            Start a conversation
            <Arrow className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </a>
          <a
            href="mailto:hello@waglogy.com"
            className="inline-flex items-center justify-center h-[54px] px-8 text-[15px] font-semibold text-navy dark:text-white border border-border dark:border-[#334155] rounded-full bg-white/60 dark:bg-[#1E293B]/50 backdrop-blur-sm hover:border-primary hover:text-primary dark:hover:text-primary-light hover:-translate-y-[2px] active:translate-y-0 transition-all duration-[250ms]"
          >
            Email us directly
          </a>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   SECTION 2 — CONTACT EXPERIENCE (form + info)
   ═══════════════════════════════════════════ */
const projectTypes = [
  "Website Development",
  "Mobile Application",
  "Custom Software",
  "AI Automation",
  "UI/UX Design",
  "Cloud Solution",
  "Not Sure Yet",
];

const budgets = ["Below ₹50k", "₹50k – ₹1L", "₹1L – ₹5L", "₹5L+"];

const fieldClass =
  "w-full bg-white dark:bg-[#1E293B] border border-border dark:border-[#334155] rounded-xl px-4 py-3.5 text-[14px] text-navy dark:text-white placeholder-[#94A3B8] focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all duration-200";
const labelClass =
  "block text-[11px] font-bold text-muted dark:text-[#64748B] mb-2 uppercase tracking-[0.1em]";

function ContactForm() {
  const [budget, setBudget] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    projectType: "",
    message: "",
  });

  const set = (key: keyof typeof form, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (sending) return;
    setError("");
    setSending(true);
    try {
      const projectDetails = [
        form.projectType ? `Project type: ${form.projectType}` : "",
        form.message,
      ]
        .filter(Boolean)
        .join("\n\n");

      await apiClient("/api/v1/contacts", {
        method: "POST",
        body: JSON.stringify({
          attribution: getEnquiryAttribution(),
          fullName: form.name,
          email: form.email,
          phone: form.phone || undefined,
          organizationName: form.company || undefined,
          budgetRange: budget || undefined,
          projectDetails,
        }),
      });
      recordEnquiry();
      setSent(true);
    } catch {
      setError("Couldn't send your message. Please try again or email hello@waglogy.com.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="rounded-[28px] p-7 sm:p-9 md:p-10 bg-white dark:bg-[#0F172A] border border-border dark:border-[#1E293B] shadow-[0_24px_70px_-24px_rgba(37,99,235,0.12)]">
      <div className="mb-8">
        <h2 className="text-[24px] sm:text-[28px] font-extrabold text-navy dark:text-white tracking-tight mb-2">
          Tell us about your project
        </h2>
        <p className="text-[13px] text-muted dark:text-[#64748B] leading-relaxed">
          A few details help us come prepared for a real conversation.
        </p>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className={labelClass}>Name</label>
            <input type="text" required value={form.name} onChange={(e) => set("name", e.target.value)} className={fieldClass} placeholder="Your name" />
          </div>
          <div>
            <label className={labelClass}>Email</label>
            <input type="email" required value={form.email} onChange={(e) => set("email", e.target.value)} className={fieldClass} placeholder="you@company.com" />
          </div>
          <div>
            <label className={labelClass}>Company / Organization</label>
            <input type="text" value={form.company} onChange={(e) => set("company", e.target.value)} className={fieldClass} placeholder="Your company" />
          </div>
          <div>
            <label className={labelClass}>Phone Number</label>
            <input type="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)} className={fieldClass} placeholder="+91 00000 00000" />
          </div>
        </div>

        {/* Project type dropdown */}
        <div>
          <label className={labelClass}>Project Type</label>
          <div className="relative">
            <select value={form.projectType} onChange={(e) => set("projectType", e.target.value)} className={`${fieldClass} appearance-none pr-11 cursor-pointer`}>
              <option value="" disabled>
                Select a project type
              </option>
              {projectTypes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <svg className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8] pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
            </svg>
          </div>
        </div>

        {/* Budget range — selectable pills */}
        <div>
          <label className={labelClass}>Budget Range</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {budgets.map((b) => {
              const active = budget === b;
              return (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBudget(active ? null : b)}
                  className={`h-[46px] px-2 rounded-xl text-[12px] font-semibold border transition-all duration-200 ${
                    active
                      ? "bg-primary text-white border-primary shadow-[0_6px_18px_-6px_rgba(37,99,235,0.5)]"
                      : "bg-white dark:bg-[#1E293B] text-[#475569] dark:text-[#94A3B8] border-border dark:border-[#334155] hover:border-primary/50 hover:text-primary"
                  }`}
                >
                  {b}
                </button>
              );
            })}
          </div>
        </div>

        {/* Message */}
        <div>
          <label className={labelClass}>Message</label>
          <textarea rows={5} required value={form.message} onChange={(e) => set("message", e.target.value)} className={`${fieldClass} resize-none`} placeholder="Tell us what you want to build..." />
        </div>

        {error && (
          <p className="rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 px-4 py-3 text-[13px] font-medium text-red-600 dark:text-red-400">
            {error}
          </p>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={sending || sent}
          className="w-full group inline-flex items-center justify-center gap-2 bg-primary text-white font-bold text-[14px] h-[54px] rounded-xl hover:bg-primary-dark transition-all duration-300 shadow-[0_8px_24px_-6px_rgba(37,99,235,0.45)] hover:shadow-[0_12px_32px_-6px_rgba(37,99,235,0.5)] disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {sent ? "Thanks — we'll be in touch!" : sending ? "Sending…" : "Start Conversation"}
          {!sent && !sending && <Arrow className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />}
        </button>

        {sent && (
          <p className="text-center text-[12px] font-medium text-emerald-600 dark:text-emerald-400">
            Message sent — we typically reply within 24 hours.
          </p>
        )}

        {/* Micro text */}
        <p className="flex items-center justify-center gap-2 text-[12px] text-muted dark:text-[#64748B] pt-1">
          <svg className="w-3.5 h-3.5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
          No pressure. No sales pitch. Just a conversation.
        </p>
      </form>
    </div>
  );
}

const infoCards = [
  {
    label: "Direct Contact",
    iconPath: "M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75",
    rows: [
      { k: "Email", v: "hello@waglogy.com", accent: true },
      { k: "Phone", v: "+91 97338 14168", accent: false },
    ],
  },
  {
    label: "Location",
    iconPath: "M15 10.5a3 3 0 11-6 0 3 3 0 016 0z M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z",
    rows: [
      { k: "Based in", v: "Sikkim, India", accent: false },
      { k: "", v: "Building software globally.", accent: false },
    ],
  },
  {
    label: "Response Time",
    iconPath: "M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z",
    rows: [
      { k: "", v: "Usually replies within 24 hours.", accent: false },
    ],
    live: true,
  },
];

function InfoCard({ card, index, visible }: { card: typeof infoCards[0]; index: number; visible: boolean }) {
  return (
    <div
      className={`group rounded-[24px] p-7 bg-white dark:bg-[#0F172A] border border-border dark:border-[#1E293B] hover:border-primary/20 dark:hover:border-primary/20 hover:-translate-y-[4px] hover:shadow-[0_20px_60px_-18px_rgba(37,99,235,0.1)] dark:hover:shadow-[0_20px_60px_-18px_rgba(37,99,235,0.18)] transition-all duration-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      style={{ transitionDelay: `${index * 120}ms`, transitionProperty: "opacity, transform, border-color, box-shadow" }}
    >
      <div className="flex items-center gap-3 mb-5">
        <div className="w-11 h-11 rounded-xl bg-primary/5 dark:bg-primary/10 flex items-center justify-center group-hover:scale-110 group-hover:rotate-[8deg] transition-all duration-500">
          <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d={card.iconPath} />
          </svg>
        </div>
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted dark:text-[#64748B]">
          {card.label}
        </p>
        {card.live && (
          <span className="ml-auto flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">Online</span>
          </span>
        )}
      </div>

      <div className="space-y-2.5">
        {card.rows.map((row, i) => (
          <div key={i}>
            {row.k && (
              <p className="text-[10px] font-semibold text-muted dark:text-[#64748B] uppercase tracking-wider mb-0.5">{row.k}</p>
            )}
            <p className={`text-[15px] font-bold tracking-tight ${row.accent ? "text-primary" : "text-navy dark:text-white"}`}>
              {row.v}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ContactExperience() {
  const { ref: formRef, visible: formVisible } = useReveal();
  const { ref: infoRef, visible: infoVisible } = useReveal();

  return (
    <section id="contact-form" className="w-full bg-bg-secondary dark:bg-[#0B1120] py-24 md:py-32 overflow-hidden scroll-mt-24">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-8 lg:gap-10">
          {/* LEFT — form */}
          <div
            ref={formRef}
            className={`transition-all duration-[800ms] ease-out ${formVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <ContactForm />
          </div>

          {/* RIGHT — info */}
          <div ref={infoRef} className="flex flex-col gap-5">
            {infoCards.map((card, i) => (
              <InfoCard key={card.label} card={card} index={i} visible={infoVisible} />
            ))}

            {/* Reassurance block */}
            <div
              className={`rounded-[24px] p-7 border border-blue-100/80 dark:border-[#334155] overflow-hidden relative transition-all duration-[800ms] ease-out ${infoVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: "360ms", background: "linear-gradient(145deg, #F8FBFF 0%, #EDF3FF 100%)" }}
            >
              <div className="absolute inset-0 bg-[#111827] dark:block hidden" />
              <div className="relative z-10">
                <p className="text-[15px] font-extrabold text-navy dark:text-white tracking-tight mb-1.5">
                  You&apos;ll talk to a builder — not a bot.
                </p>
                <p className="text-[12px] text-muted dark:text-[#94A3B8] leading-relaxed">
                  Every message reaches the people who actually design and build your product.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   PAGE
   ═══════════════════════════════════════════ */
export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col pt-[72px]">
        <ContactHero />
        <ContactExperience />
      </main>
      <Footer />
    </>
  );
}
