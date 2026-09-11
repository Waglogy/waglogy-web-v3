"use client";

import { getEnquiryAttribution, recordEnquiry } from "@/lib/analytics/enquiries";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useEffect, useState, useRef, useCallback } from "react";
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
   SECTION 1 — CONTACT HERO
   ═══════════════════════════════════════════ */
function ContactHero() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ background: "linear-gradient(180deg, #FFFFFF 0%, #F8FBFF 50%, #EEF6FF 100%)" }}
    >
      <div className="absolute inset-0 bg-navy dark:block hidden" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#2563EB 1px, transparent 1px), linear-gradient(90deg, #2563EB 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="absolute top-[-12%] left-1/2 -translate-x-1/2 w-[720px] h-[500px] bg-[#2563EB]/[0.05] dark:bg-[#2563EB]/[0.08] rounded-full blur-[130px] pointer-events-none" />

      {/* ── Floating decorative elements ── */}
      {/* Message bubble — top left */}
      <div className="hidden lg:block absolute top-[16%] left-[6%] animate-float-slow pointer-events-none">
        <div className="flex items-center gap-2.5 rounded-2xl rounded-bl-md bg-white/85 dark:bg-[#0F172A]/85 backdrop-blur-md border border-[#E2E8F0] dark:border-[#334155] shadow-[0_12px_40px_-12px_rgba(0,0,0,0.12)] px-4 py-3">
          <span className="w-7 h-7 rounded-full bg-primary/10 dark:bg-primary/15 flex items-center justify-center shrink-0">
            <svg className="w-3.5 h-3.5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 10.5h8M8 14h5m-9 5.5l3-2a9 9 0 108-8 9 9 0 00-11 8 9 9 0 003 2z" />
            </svg>
          </span>
          <span className="text-[11px] font-semibold text-[#111827] dark:text-white">Hi, I have an idea 👋</span>
        </div>
      </div>

      {/* AI node — top right */}
      <div className="hidden lg:block absolute top-[13%] right-[7%] animate-float pointer-events-none">
        <div className="flex items-center gap-2.5 rounded-full bg-white/85 dark:bg-[#0F172A]/85 backdrop-blur-md border border-[#E2E8F0] dark:border-[#334155] shadow-[0_12px_40px_-12px_rgba(0,0,0,0.12)] pl-3 pr-4 py-2.5">
          <span className="w-8 h-8 rounded-full bg-primary/10 dark:bg-primary/15 flex items-center justify-center">
            <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
            </svg>
          </span>
          <div>
            <p className="text-[10px] font-bold text-[#111827] dark:text-white leading-tight">AI Solutions</p>
            <p className="text-[9px] text-[#94A3B8]">ready to explore</p>
          </div>
        </div>
      </div>

      {/* Code snippet — bottom right */}
      <div className="hidden lg:block absolute bottom-[18%] right-[9%] animate-float-delayed pointer-events-none">
        <div className="rounded-xl bg-white/85 dark:bg-[#0F172A]/85 backdrop-blur-md border border-[#E2E8F0] dark:border-[#334155] shadow-[0_12px_40px_-12px_rgba(0,0,0,0.12)] p-3.5 w-[176px] font-mono">
          <div className="flex gap-1.5 mb-2.5">
            <span className="text-[9px] text-violet-500 dark:text-violet-400">await</span>
            <span className="text-[9px] text-[#111827] dark:text-white">build(idea)</span>
          </div>
          <div className="space-y-1.5">
            <div className="w-full h-1.5 rounded-full bg-[#E2E8F0]/70 dark:bg-[#334155]/70" />
            <div className="w-2/3 h-1.5 rounded-full bg-primary/20 ml-3" />
          </div>
        </div>
      </div>

      {/* Cloud icon — bottom left */}
      <div className="hidden lg:block absolute bottom-[20%] left-[8%] animate-float pointer-events-none">
        <div className="flex items-center gap-2 rounded-xl bg-white/85 dark:bg-[#0F172A]/85 backdrop-blur-md border border-[#E2E8F0] dark:border-[#334155] shadow-[0_12px_40px_-12px_rgba(0,0,0,0.12)] px-3.5 py-2.5">
          <svg className="w-5 h-5 text-sky-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z" />
          </svg>
          <span className="text-[10px] font-bold text-[#111827] dark:text-white">Cloud ready</span>
        </div>
      </div>

      {/* ── Content ── */}
      <div className="relative z-10 max-w-[880px] mx-auto px-5 md:px-8 pt-20 md:pt-28 pb-24 md:pb-32 text-center flex flex-col items-center">
        <div className="hero-fade-up">
          <Badge label="Let's Build Together" bg="bg-white/60 dark:bg-[#1E293B]/60 backdrop-blur-sm" />
        </div>

        <h1 className="hero-fade-up hero-delay-1 text-[38px] sm:text-[52px] md:text-[64px] lg:text-[70px] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#111827] dark:text-white mb-6">
          Have an idea? Let&apos;s turn it into{" "}
          <span className="text-primary">something real.</span>
        </h1>

        <p className="hero-fade-up hero-delay-2 text-[15px] md:text-[17px] leading-[1.7] text-[#6B7280] dark:text-[#94A3B8] max-w-[620px] mb-9">
          Whether you&apos;re launching a new product, improving an existing
          system, or exploring AI solutions — we&apos;re here to help you build
          with clarity.
        </p>

        <div className="hero-fade-up hero-delay-3 flex flex-col sm:flex-row gap-3.5 sm:gap-4">
          <a
            href="#contact-form"
            className="group inline-flex items-center justify-center gap-2 h-[52px] px-8 text-[14px] font-semibold text-white bg-[#2563EB] rounded-full shadow-[0_8px_24px_rgba(37,99,235,0.18)] hover:bg-[#1D4ED8] hover:shadow-[0_8px_24px_rgba(37,99,235,0.28)] hover:-translate-y-[1px] active:translate-y-0 transition-all duration-[250ms] ease-in-out"
          >
            Start a Conversation
            <Arrow className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </a>
          <a
            href="#faq"
            className="inline-flex items-center justify-center h-[52px] px-8 text-[14px] font-semibold text-[#111827] dark:text-white border border-[#E2E8F0] dark:border-[#334155] rounded-full hover:border-[#2563EB] hover:text-[#2563EB] hover:-translate-y-[1px] active:translate-y-0 transition-all duration-[250ms] ease-in-out bg-white/50 dark:bg-[#1E293B]/50 backdrop-blur-sm"
          >
            Read FAQ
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
  "w-full bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] rounded-xl px-4 py-3.5 text-[14px] text-[#111827] dark:text-white placeholder-[#94A3B8] focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all duration-200";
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
    <div className="rounded-[28px] p-7 sm:p-9 md:p-10 bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#1E293B] shadow-[0_24px_70px_-24px_rgba(37,99,235,0.12)]">
      <div className="mb-8">
        <h2 className="text-[24px] sm:text-[28px] font-black text-[#111827] dark:text-white tracking-tight mb-2">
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
                      : "bg-white dark:bg-[#1E293B] text-[#475569] dark:text-[#94A3B8] border-[#E2E8F0] dark:border-[#334155] hover:border-primary/50 hover:text-primary"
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
      className={`group rounded-[24px] p-7 bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#1E293B] hover:border-primary/20 dark:hover:border-primary/20 hover:-translate-y-[4px] hover:shadow-[0_20px_60px_-18px_rgba(37,99,235,0.1)] dark:hover:shadow-[0_20px_60px_-18px_rgba(37,99,235,0.18)] transition-all duration-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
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
            <p className={`text-[15px] font-bold tracking-tight ${row.accent ? "text-primary" : "text-[#111827] dark:text-white"}`}>
              {row.v}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ContactExperience() {
  const formReveal = useReveal();
  const infoReveal = useReveal();

  return (
    <section id="contact-form" className="w-full bg-[#F8FAFC] dark:bg-[#0B1120] py-24 md:py-32 overflow-hidden scroll-mt-24">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-8 lg:gap-10">
          {/* LEFT — form */}
          <div
            ref={formReveal.ref}
            className={`transition-all duration-[800ms] ease-out ${formReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <ContactForm />
          </div>

          {/* RIGHT — info */}
          <div ref={infoReveal.ref} className="flex flex-col gap-5">
            {infoCards.map((card, i) => (
              <InfoCard key={card.label} card={card} index={i} visible={infoReveal.visible} />
            ))}

            {/* Reassurance block */}
            <div
              className={`rounded-[24px] p-7 border border-blue-100/80 dark:border-[#334155] overflow-hidden relative transition-all duration-[800ms] ease-out ${infoReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: "360ms", background: "linear-gradient(145deg, #F8FBFF 0%, #EDF3FF 100%)" }}
            >
              <div className="absolute inset-0 bg-[#111827] dark:block hidden" />
              <div className="relative z-10">
                <p className="text-[15px] font-black text-[#111827] dark:text-white tracking-tight mb-1.5">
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
   SECTION 3 — WHAT HAPPENS NEXT (timeline)
   ═══════════════════════════════════════════ */
const steps = [
  {
    num: "01",
    title: "We Understand",
    description: "We discuss your idea, goals, and challenges.",
    iconPath: "M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z",
    color: "blue" as const,
  },
  {
    num: "02",
    title: "We Suggest",
    description: "We recommend the best technical approach.",
    iconPath: "M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18",
    color: "violet" as const,
  },
  {
    num: "03",
    title: "We Plan",
    description: "You receive a clear roadmap and estimation.",
    iconPath: "M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z",
    color: "emerald" as const,
  },
  {
    num: "04",
    title: "We Build",
    description: "Our team starts turning your idea into reality.",
    iconPath: "M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5",
    color: "amber" as const,
  },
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
              <div className="flex items-center gap-3 mb-4">
                {completed ? (
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-emerald-600 dark:text-emerald-400">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    Done
                  </span>
                ) : (
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary">Step {step.num}</span>
                )}
              </div>
              <h3 className="text-[20px] sm:text-[22px] font-black text-[#111827] dark:text-white tracking-tight mb-2.5 group-hover:text-primary transition-colors duration-300">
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

function WhatHappensNext() {
  const headerReveal = useReveal();
  const { ref: timelineRef, progress } = useScrollProgress();
  const activeIndex = Math.min(steps.length - 1, Math.floor(progress * steps.length));

  return (
    <section className="w-full bg-white dark:bg-navy py-24 md:py-36 overflow-hidden">
      <div className="max-w-[1000px] mx-auto px-5 md:px-8">
        <div
          ref={headerReveal.ref}
          className={`text-center mb-20 md:mb-28 transition-all duration-[800ms] ease-out ${headerReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <Badge label="What Happens Next" bg="bg-[#F8FAFC] dark:bg-[#1E293B]" />
          <h2 className="text-[34px] sm:text-[46px] md:text-[56px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.06] mb-5">
            What happens after
            <br />
            <span className="text-primary">you reach out?</span>
          </h2>
          <p className="text-[14px] text-muted dark:text-[#64748B] max-w-lg mx-auto leading-relaxed">
            A clear, no-surprises path from your first message to a working product.
          </p>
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
   SECTION 4 — PROJECT TYPES
   ═══════════════════════════════════════════ */
const buildTypes = [
  {
    title: "Website",
    description: "Modern websites designed to convert visitors into customers.",
    iconPath: "M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z",
    color: "blue" as const,
  },
  {
    title: "Mobile App",
    description: "Beautiful applications for Android and iOS.",
    iconPath: "M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3",
    color: "violet" as const,
  },
  {
    title: "Business Software",
    description: "Custom tools that automate your operations.",
    iconPath: "M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z",
    color: "emerald" as const,
  },
  {
    title: "AI Solutions",
    description: "Smart workflows powered by modern AI.",
    iconPath: "M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z",
    color: "amber" as const,
  },
  {
    title: "Cloud & Scaling",
    description: "Reliable infrastructure for growing products.",
    iconPath: "M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z",
    color: "sky" as const,
  },
];

const BUILD_TONE = {
  blue: { icon: "text-blue-600 dark:text-blue-400", iconBg: "bg-blue-50 dark:bg-blue-500/10" },
  violet: { icon: "text-violet-600 dark:text-violet-400", iconBg: "bg-violet-50 dark:bg-violet-500/10" },
  emerald: { icon: "text-emerald-600 dark:text-emerald-400", iconBg: "bg-emerald-50 dark:bg-emerald-500/10" },
  amber: { icon: "text-amber-600 dark:text-amber-400", iconBg: "bg-amber-50 dark:bg-amber-500/10" },
  sky: { icon: "text-sky-600 dark:text-sky-400", iconBg: "bg-sky-50 dark:bg-sky-500/10" },
};

function BuildCard({ item, index }: { item: typeof buildTypes[0]; index: number }) {
  const { ref, visible } = useReveal();
  const t = BUILD_TONE[item.color];
  return (
    <div
      ref={ref}
      className={`transition-all duration-[800ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      style={{ transitionDelay: `${index * 90}ms` }}
    >
      <div className="group h-full rounded-[20px] p-7 bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#1E293B] hover:border-primary/20 dark:hover:border-primary/20 hover:-translate-y-[5px] hover:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.08)] dark:hover:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.15)] transition-all duration-500">
        <div className={`w-14 h-14 rounded-2xl ${t.iconBg} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-[-4deg] transition-all duration-500`}>
          <svg className={`w-7 h-7 ${t.icon}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d={item.iconPath} />
          </svg>
        </div>
        <h3 className="text-[17px] font-black text-[#111827] dark:text-white tracking-tight mb-2.5 group-hover:text-primary transition-colors duration-300">
          {item.title}
        </h3>
        <p className="text-[13px] leading-relaxed text-body dark:text-[#94A3B8]">
          {item.description}
        </p>
      </div>
    </div>
  );
}

function ProjectTypes() {
  const headerReveal = useReveal();
  return (
    <section className="w-full bg-[#F8FAFC] dark:bg-[#0B1120] py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div
          ref={headerReveal.ref}
          className={`text-center mb-16 md:mb-20 transition-all duration-[800ms] ease-out ${headerReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <Badge label="Project Types" />
          <h2 className="text-[34px] sm:text-[46px] md:text-[56px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.06]">
            What can we help
            <span className="text-primary"> you build?</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {buildTypes.map((item, i) => (
            <BuildCard key={item.title} item={item} index={i} />
          ))}
          {/* Trailing CTA tile */}
          <div className="rounded-[20px] p-7 border border-dashed border-[#CBD5E1] dark:border-[#334155] bg-white/50 dark:bg-[#0F172A]/50 flex flex-col justify-center items-start">
            <p className="text-[17px] font-black text-[#111827] dark:text-white tracking-tight mb-1.5">Something else?</p>
            <p className="text-[13px] text-muted dark:text-[#64748B] leading-relaxed mb-4">
              Tell us the problem — we&apos;ll figure out the right build.
            </p>
            <a href="#contact-form" className="inline-flex items-center gap-2 text-[13px] font-bold text-primary hover:gap-3 transition-all duration-300">
              Let&apos;s talk
              <Arrow className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   SECTION 5 — TRUST / STATS
   ═══════════════════════════════════════════ */
const trustStats = [
  { value: 25, suffix: "+", label: "Projects Delivered" },
  { value: 5, suffix: "+", label: "Industries Served" },
  { value: 100, suffix: "%", label: "Built In-House" },
  { display: "24h", label: "Response Time" },
];

function useCountUp(target: number, visible: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!visible) return;
    const duration = 1800;
    const startTime = performance.now();
    function tick(now: number) {
      const p = Math.min(1, (now - startTime) / duration);
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }, [visible, target]);
  return count;
}

function TrustStat({ stat, index, visible }: { stat: typeof trustStats[0]; index: number; visible: boolean }) {
  const count = useCountUp(stat.value ?? 0, visible);
  return (
    <div
      className={`text-center transition-all duration-[800ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      <p className="text-[40px] sm:text-[48px] md:text-[56px] font-black text-[#111827] dark:text-white tracking-tighter leading-none mb-2.5">
        {stat.display ?? `${count}${stat.suffix ?? ""}`}
      </p>
      <p className="text-[12px] font-semibold text-muted dark:text-[#64748B] uppercase tracking-wider">
        {stat.label}
      </p>
    </div>
  );
}

function TrustSection() {
  const reveal = useReveal();
  return (
    <section className="w-full bg-white dark:bg-navy py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1100px] mx-auto px-5 md:px-8">
        <div ref={reveal.ref}>
          <div className="rounded-[28px] bg-[#F8FAFC] dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#1E293B] py-14 md:py-16 px-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 mb-8">
              {trustStats.map((stat, i) => (
                <TrustStat key={stat.label} stat={stat} index={i} visible={reveal.visible} />
              ))}
            </div>
            <p className="text-center text-[13px] text-muted dark:text-[#64748B] max-w-xl mx-auto leading-relaxed">
              From startups to established businesses, we help teams turn ideas into working software.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   SECTION 6 — FAQ
   ═══════════════════════════════════════════ */
const faqs = [
  {
    q: "How much does a project cost?",
    a: "Every project is different. After understanding your requirements, we provide a clear estimate.",
  },
  {
    q: "How long does development take?",
    a: "Simple websites may take weeks. Larger software products depend on complexity.",
  },
  {
    q: "Do you provide support after launch?",
    a: "Yes. We believe software needs continuous improvement.",
  },
  {
    q: "Can you improve my existing website/app?",
    a: "Yes. We work with both new and existing products.",
  },
  {
    q: "Do you build AI solutions?",
    a: "Yes. We create AI workflows, assistants, and automation systems.",
  },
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
    <section id="faq" className="w-full bg-[#FAFBFD] dark:bg-[#080E1A] py-24 md:py-32 overflow-hidden scroll-mt-24">
      <div className="max-w-[820px] mx-auto px-5 md:px-8">
        <div
          ref={headerReveal.ref}
          className={`text-center mb-14 md:mb-16 transition-all duration-[800ms] ease-out ${headerReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <Badge label="FAQ" />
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
   SECTION 7 — FINAL CTA
   ═══════════════════════════════════════════ */
function FinalCTA() {
  const reveal = useReveal();
  return (
    <section className="w-full bg-white dark:bg-navy py-24 md:py-36 overflow-hidden">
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
                  Let&apos;s Get Started
                </span>
              </div>

              <h2 className="text-[32px] sm:text-[44px] md:text-[54px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.08] mb-5">
                Your next idea
                <br />
                <span className="text-primary">could start here.</span>
              </h2>

              <p className="text-[15px] md:text-[16px] text-muted dark:text-[#94A3B8] max-w-lg mx-auto leading-relaxed mb-10">
                One conversation can turn a thought into a product used by thousands.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="https://wa.me/919733814168"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2.5 h-[52px] px-8 text-[14px] font-bold text-white bg-primary rounded-full hover:bg-primary-dark transition-all duration-300 shadow-[0_8px_28px_-6px_rgba(37,99,235,0.45)] hover:shadow-[0_12px_36px_-6px_rgba(37,99,235,0.5)]"
                >
                  Schedule Consultation
                  <Arrow className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                </a>
                <a
                  href="#contact-form"
                  className="group inline-flex items-center justify-center gap-2 h-[52px] px-8 text-[14px] font-bold text-[#111827] dark:text-white border border-[#E2E8F0] dark:border-[#334155] rounded-full bg-white/60 dark:bg-[#1E293B]/60 backdrop-blur-sm hover:border-primary hover:text-primary transition-all duration-300"
                >
                  Send Message
                  <Arrow className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                </a>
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
        <WhatHappensNext />
        <ProjectTypes />
        <TrustSection />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
