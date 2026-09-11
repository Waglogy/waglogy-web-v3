"use client";

import { getEnquiryAttribution, recordEnquiry } from "@/lib/analytics/enquiries";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { apiClient } from "@/lib/api/client";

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

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  );
}

const initialForm = {
  name: "",
  email: "",
  company: "",
  phone: "",
  projectType: "",
  message: "",
};

export default function StartProjectPage() {
  const [form, setForm] = useState(initialForm);
  const [budget, setBudget] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const update = (key: keyof typeof initialForm, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!budget) {
      setError("Please select a budget range.");
      return;
    }
    if (!form.projectType) {
      setError("Please select a project type.");
      return;
    }

    const projectDetails = `Project type: ${form.projectType}\n\n${form.message}`.trim();

    setSending(true);
    try {
      await apiClient("/api/v1/contacts", {
        method: "POST",
        body: JSON.stringify({
          attribution: getEnquiryAttribution(),
          fullName: form.name,
          email: form.email,
          phone: form.phone,
          organizationName: form.company,
          budgetRange: budget,
          projectDetails,
        }),
      });
      recordEnquiry();
      setSent(true);
    } catch {
      setError("Something went wrong sending your message. Please try again or email hello@waglogy.com.");
    } finally {
      setSending(false);
    }
  }

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#F8FAFC] dark:bg-[#0B1120]">
      {/* Ambient background — grid + glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.6] dark:opacity-25 [mask-image:radial-gradient(ellipse_at_top,black,transparent_72%)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #E2E8F0 1px, transparent 1px), linear-gradient(to bottom, #E2E8F0 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div className="footer-aurora pointer-events-none absolute left-1/2 top-[-140px] h-[440px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.16),transparent_65%)] blur-2xl" />

      <div className="relative mx-auto flex min-h-screen max-w-[640px] flex-col px-5 py-6 sm:py-10">
        {/* Top bar — brand + close */}
        <div className="flex items-center justify-between">
          <Link href="/" className="group flex items-center gap-2.5" aria-label="Waglogy — Home">
            <span className="flex items-center justify-center rounded-full dark:bg-white dark:ring-1 dark:ring-white/80">
              <Image src="/images/icon.png" alt="" width={40} height={40} className="h-8 w-auto" priority />
            </span>
            <span className="text-[20px] font-extrabold tracking-[-0.02em] leading-none">
              <span className="text-navy dark:text-white">Wag</span>
              <span className="text-primary">logy</span>
            </span>
          </Link>

          <Link
            href="/"
            aria-label="Close"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#1E293B] text-muted dark:text-[#94A3B8] transition-all duration-300 hover:border-primary/40 hover:text-primary hover:-translate-y-0.5"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </Link>
        </div>

        {/* Form card — centered */}
        <div className="flex flex-1 flex-col justify-center py-10">
          <div className="mb-7 text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#1E293B] px-3.5 py-1.5">
              <span className="footer-node h-1.5 w-1.5 rounded-full bg-primary" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted dark:text-[#94A3B8]">
                Start your project
              </span>
            </div>
            <h1 className="text-[28px] sm:text-[34px] font-black tracking-tight text-[#0F172A] dark:text-white leading-[1.1]">
              Let&apos;s build something{" "}
              <span className="text-primary dark:text-primary-light">great.</span>
            </h1>
            <p className="mx-auto mt-3 max-w-md text-[14px] leading-relaxed text-body dark:text-[#94A3B8]">
              A few details help us come prepared for a real conversation — no
              pressure, no sales pitch.
            </p>
          </div>

          <div className="rounded-[24px] border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#0F172A] p-6 sm:p-8 shadow-[0_24px_70px_-24px_rgba(37,99,235,0.16)]">
            {sent ? (
              <div className="flex flex-col items-center py-10 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 dark:bg-emerald-500/10">
                  <svg className="h-7 w-7 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <h2 className="mt-5 text-[20px] font-black text-[#0F172A] dark:text-white">
                  Thanks — we&apos;ve got it!
                </h2>
                <p className="mt-2 max-w-xs text-[13.5px] text-muted dark:text-[#94A3B8]">
                  Your project details are in. We typically reply within 24 hours.
                </p>
                <div className="mt-7 flex flex-col sm:flex-row gap-3">
                  <Link
                    href="/projects"
                    className="inline-flex items-center justify-center rounded-full border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#1E293B] px-6 py-3 text-[13px] font-bold text-[#0F172A] dark:text-white transition-all hover:border-primary/40"
                  >
                    View Projects
                  </Link>
                  <Link
                    href="/"
                    className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-[13px] font-bold text-white transition-all hover:bg-primary-dark"
                  >
                    Back to Home
                  </Link>
                </div>
              </div>
            ) : (
              <form className="space-y-5" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className={labelClass}>Name *</label>
                    <input type="text" required value={form.name} onChange={(e) => update("name", e.target.value)} className={fieldClass} placeholder="Your name" />
                  </div>
                  <div>
                    <label className={labelClass}>Email *</label>
                    <input type="email" required value={form.email} onChange={(e) => update("email", e.target.value)} className={fieldClass} placeholder="you@company.com" />
                  </div>
                  <div>
                    <label className={labelClass}>Company / Organization *</label>
                    <input type="text" required value={form.company} onChange={(e) => update("company", e.target.value)} className={fieldClass} placeholder="Your company" />
                  </div>
                  <div>
                    <label className={labelClass}>Phone Number *</label>
                    <input type="tel" required value={form.phone} onChange={(e) => update("phone", e.target.value)} className={fieldClass} placeholder="+91 00000 00000" />
                  </div>
                </div>

                {/* Project type */}
                <div>
                  <label className={labelClass}>Project Type *</label>
                  <div className="relative">
                    <select
                      required
                      value={form.projectType}
                      onChange={(e) => update("projectType", e.target.value)}
                      className={`${fieldClass} appearance-none pr-11 cursor-pointer`}
                    >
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

                {/* Budget pills */}
                <div>
                  <label className={labelClass}>Budget Range *</label>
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
                  <label className={labelClass}>Message *</label>
                  <textarea rows={4} required value={form.message} onChange={(e) => update("message", e.target.value)} className={`${fieldClass} resize-none`} placeholder="Tell us what you want to build..." />
                </div>

                {error && (
                  <p className="rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 px-4 py-3 text-[13px] font-medium text-red-600 dark:text-red-400">
                    {error}
                  </p>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full group inline-flex items-center justify-center gap-2 bg-primary text-white font-bold text-[14px] h-[54px] rounded-xl hover:bg-primary-dark transition-all duration-300 shadow-[0_8px_24px_-6px_rgba(37,99,235,0.45)] hover:shadow-[0_12px_32px_-6px_rgba(37,99,235,0.5)] disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {sending ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      Start Conversation
                      <Arrow className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </>
                  )}
                </button>

                <p className="flex items-center justify-center gap-2 text-[12px] text-muted dark:text-[#64748B] pt-1">
                  <svg className="w-3.5 h-3.5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  We typically reply within 24 hours.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
