"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { apiClient } from "@/lib/api/client";
import { getEnquiryAttribution, recordEnquiry } from "@/lib/analytics/enquiries";

const jakarta = { fontFamily: "var(--font-jakarta), sans-serif" };

const inputClass =
  "w-full bg-white dark:bg-[#1E293B] border border-border dark:border-[#334155] rounded-xl px-4 py-3 text-[14px] text-navy dark:text-white placeholder-muted/70 dark:placeholder-[#94A3B8] focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all";

export default function WorkWithUsModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  // Escape to close + lock body scroll while open
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  async function handleSubmit(e: React.SyntheticEvent) {
    e.preventDefault();
    if (sending) return;
    setError("");
    setSending(true);
    try {
      await apiClient("/api/v1/contacts", {
        method: "POST",
        body: JSON.stringify({
          attribution: getEnquiryAttribution(),
          fullName: form.name,
          email: form.email,
          projectDetails: form.message,
        }),
      });
      recordEnquiry();
      setSent(true);
      setForm({ name: "", email: "", message: "" });
    } catch {
      setError("Couldn't send. Please try again or email hello@waglogy.com.");
    } finally {
      setSending(false);
    }
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Work with us">
      {/* Overlay */}
      <div className="absolute inset-0 bg-navy/40 dark:bg-black/60 backdrop-blur-sm" onClick={onClose} />

      {/* Panel */}
      <div className="hero-fade-up relative w-full max-w-md rounded-3xl border border-border dark:border-[#334155] bg-white dark:bg-[#0F172A] p-6 sm:p-8 shadow-[0_40px_100px_-20px_rgba(15,23,42,0.5)]">
        {/* Close */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 w-9 h-9 flex items-center justify-center rounded-full text-muted dark:text-[#94A3B8] hover:bg-bg-secondary dark:hover:bg-[#1E293B] hover:text-navy dark:hover:text-white transition-colors"
        >
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="4" y1="4" x2="16" y2="16" />
            <line x1="16" y1="4" x2="4" y2="16" />
          </svg>
        </button>

        {sent ? (
          /* Success */
          <div className="flex flex-col items-center text-center py-6">
            <div className="w-14 h-14 rounded-full bg-emerald-500/10 flex items-center justify-center mb-5">
              <svg className="w-7 h-7 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </div>
            <h3 className="text-[20px] font-extrabold text-navy dark:text-white mb-2" style={jakarta}>Thanks — message sent!</h3>
            <p className="text-[14px] text-muted dark:text-[#94A3B8] max-w-xs mb-6">
              You&apos;ll hear back from the founders within 24 hours.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center h-11 px-6 text-[14px] font-semibold text-white bg-primary rounded-full hover:bg-primary-dark transition-colors"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            {/* Founder note — personal, from Bhupesh */}
            <div className="flex items-center gap-3.5 mb-5">
              <span className="relative w-14 h-14 shrink-0 rounded-full overflow-hidden ring-2 ring-white dark:ring-[#0F172A] bg-neutral-100 dark:bg-[#1E293B]">
                <Image src="/images/carosel.png" alt="Bhupesh Sharma" fill className="object-cover object-top" sizes="56px" />
              </span>
              <div>
                <p className="text-[15px] font-extrabold text-navy dark:text-white leading-tight" style={jakarta}>Bhupesh Sharma</p>
                <p className="text-[12px] font-medium text-primary">Founder, Waglogy</p>
              </div>
            </div>

            <blockquote className="text-[15px] sm:text-[16px] leading-[1.6] font-medium text-navy dark:text-white mb-6" style={jakarta}>
              <span className="text-primary">“</span>Hi 👋 Tell me what you&apos;re building. I&apos;ll personally read it and get back to you within 24 hours — no sales team, no pitch.<span className="text-primary">”</span>
            </blockquote>

            <form className="space-y-3.5" onSubmit={handleSubmit}>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className={inputClass}
                placeholder="Your name"
              />
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                className={inputClass}
                placeholder="you@company.com"
              />
              <textarea
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                className={`${inputClass} resize-none`}
                placeholder="What are you looking to build?"
              />

              {error && (
                <p className="rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 px-4 py-2.5 text-[13px] font-medium text-red-600 dark:text-red-400">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={sending}
                className="w-full group inline-flex items-center justify-center gap-2 bg-primary text-white font-semibold text-[14px] py-3.5 rounded-full hover:bg-primary-dark transition-all disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {sending ? "Sending…" : "Send message"}
                {!sending && (
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                )}
              </button>
            </form>

            {/* WhatsApp */}
            <div className="mt-5 pt-5 border-t border-border dark:border-[#334155] flex items-center justify-center gap-2">
              <span className="text-[13px] text-muted dark:text-[#94A3B8]">Prefer to chat?</span>
              <a
                href="https://wa.me/919733814168"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#25D366] hover:underline"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
