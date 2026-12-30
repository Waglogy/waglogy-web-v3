"use client";

import { useState } from "react";
import { apiClient } from "@/lib/api/client";
import { getEnquiryAttribution, recordEnquiry } from "@/lib/analytics/enquiries";


const PACKAGE_OPTIONS = ["Not sure yet", "The Direct Guest Loop", "Catch", "Reply", "Secure", "Return", "Group / Agency"];

const fieldClass =
  "w-full rounded-xl border border-border dark:border-[#334155] bg-white dark:bg-[#0F172A] px-4 py-3 text-[14px] text-navy dark:text-white placeholder-[#94A3B8] focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition";
const labelClass = "mb-1.5 block text-[11px] font-bold uppercase tracking-[0.1em] text-muted dark:text-[#94A3B8]";

const initial = { name: "", property: "", location: "", phone: "", email: "", link: "", package: "Not sure yet", website_hp: "" };

export default function AuditForm() {
  const [form, setForm] = useState(initial);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const update = (key: keyof typeof initial, value: string) => setForm((f) => ({ ...f, [key]: value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSending(true);
    try {
      await apiClient("/api/v1/leads/public", {
        method: "POST",
        body: JSON.stringify({ ...form, attribution: getEnquiryAttribution() }),
      });
      recordEnquiry();
      setSent(true);
    } catch {
      setError("Something went wrong. Please try again, or message us on WhatsApp.");
    } finally {
      setSending(false);
    }
  }


  if (sent) {
    return (
      <div className="rounded-2xl border border-border dark:border-[#334155] bg-white dark:bg-[#1E293B] p-8 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-success/15 text-success">
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
        </div>
        <h3 className="text-xl font-extrabold text-navy dark:text-white">Thanks — we&apos;ve got it.</h3>
        <p className="mt-2 text-body dark:text-[#CBD5E1]">
          We&apos;ll look up {form.property || "your property"} the way a guest would and WhatsApp you what we find within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-xl border border-border dark:border-[#334155] bg-white dark:bg-[#1E293B] p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="h-name" className={labelClass}>Your name *</label>
          <input id="h-name" required maxLength={100} className={fieldClass} value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="Your name" />
        </div>
        <div>
          <label htmlFor="h-phone" className={labelClass}>WhatsApp number *</label>
          <input id="h-phone" required type="tel" inputMode="tel" pattern="[\d\s+\-()]{7,20}" className={fieldClass} value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="+91 98xxx xxxxx" />
        </div>
        <div>
          <label htmlFor="h-property" className={labelClass}>Hotel / homestay name *</label>
          <input id="h-property" required maxLength={150} className={fieldClass} value={form.property} onChange={(e) => update("property", e.target.value)} placeholder="e.g. Pine View Homestay" />
        </div>
        <div>
          <label htmlFor="h-location" className={labelClass}>Location *</label>
          <input id="h-location" required maxLength={100} className={fieldClass} value={form.location} onChange={(e) => update("location", e.target.value)} placeholder="e.g. Lachung, North Sikkim" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="h-link" className={labelClass}>Website, Instagram or Google Maps link</label>
          <input id="h-link" maxLength={300} className={fieldClass} value={form.link} onChange={(e) => update("link", e.target.value)} placeholder="Optional — helps us check faster" />
        </div>
        <div>
          <label htmlFor="h-email" className={labelClass}>Email</label>
          <input id="h-email" type="email" className={fieldClass} value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="Optional" />
        </div>
        <div>
          <label htmlFor="h-package" className={labelClass}>Interested in</label>
          <select id="h-package" className={fieldClass} value={form.package} onChange={(e) => update("package", e.target.value)}>
            {PACKAGE_OPTIONS.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
        {/* Honeypot: hidden from people, filled by bots. */}
        <div aria-hidden="true" className="hidden">
          <label htmlFor="h-website">Leave empty</label>
          <input id="h-website" tabIndex={-1} autoComplete="off" value={form.website_hp} onChange={(e) => update("website_hp", e.target.value)} />
        </div>
      </div>

      {error && <p role="alert" className="mt-4 text-sm font-semibold text-red-600 dark:text-red-400">{error}</p>}

      <button type="submit" disabled={sending} className="mt-6 w-full rounded-full bg-primary px-6 py-3.5 text-[15px] font-bold text-white transition hover:bg-primary-dark disabled:opacity-60">
        {sending ? "Sending…" : "Check my property — free"}
      </button>
    </form>
  );
}
