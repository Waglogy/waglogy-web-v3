"use client";

import { getEnquiryAttribution, recordEnquiry } from "@/lib/analytics/enquiries";

import { useEffect, useState, useRef } from "react";
import { apiClient } from "@/lib/api/client";

/* ── Scroll reveal ── */
function useReveal(threshold = 0.1) {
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

export default function ReachOut() {
  const headerReveal = useReveal();
  const formReveal = useReveal();
  const infoReveal = useReveal();

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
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
      setError("Couldn't send your message. Please try again or email hello@waglogy.com.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section
      id="reach-out"
      className="w-full bg-white dark:bg-navy py-24 md:py-36 overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">

        {/* ── Header ── */}
        <div
          ref={headerReveal.ref}
          className={`text-center mb-16 md:mb-20 transition-all duration-[800ms] ease-out ${headerReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span className="text-[11px] font-semibold tracking-[0.1em] uppercase text-muted dark:text-[#94A3B8]">
              Get In Touch
            </span>
          </div>

          <h2 className="text-[34px] sm:text-[46px] md:text-[56px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.06] mb-5">
            Let&apos;s build something
            <br />
            <span className="text-primary">great together.</span>
          </h2>

          <p className="text-[14px] text-muted dark:text-[#64748B] max-w-lg mx-auto leading-relaxed">
            Tell us about your project and our team will get back to you within 24 hours — no sales pitch, just real advice.
          </p>
        </div>

        {/* ── Two columns ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">

          {/* LEFT — Form */}
          <div
            ref={formReveal.ref}
            className={`transition-all duration-[800ms] ease-out ${formReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <div className="rounded-[24px] p-8 sm:p-10 bg-[#F8FAFC] dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#1E293B]">
              <form className="space-y-5" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[11px] font-bold text-muted dark:text-[#64748B] mb-2 uppercase tracking-[0.1em]">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      className="w-full bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] rounded-xl px-4 py-3.5 text-[14px] text-[#111827] dark:text-white placeholder-[#94A3B8] focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-muted dark:text-[#64748B] mb-2 uppercase tracking-[0.1em]">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      className="w-full bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] rounded-xl px-4 py-3.5 text-[14px] text-[#111827] dark:text-white placeholder-[#94A3B8] focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all"
                      placeholder="you@company.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-muted dark:text-[#64748B] mb-2 uppercase tracking-[0.1em]">
                    What are you looking to build?
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    className="w-full bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] rounded-xl px-4 py-3.5 text-[14px] text-[#111827] dark:text-white placeholder-[#94A3B8] focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all resize-none"
                    placeholder="Tell us about your project, goals, and timeline..."
                  />
                </div>

                {error && (
                  <p className="rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 px-4 py-3 text-[13px] font-medium text-red-600 dark:text-red-400">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={sending || sent}
                  className="w-full group inline-flex items-center justify-center gap-2 bg-primary text-white font-bold text-[14px] py-4 rounded-xl hover:bg-primary-dark transition-all shadow-[0_4px_16px_-4px_rgba(37,99,235,0.35)] hover:shadow-[0_8px_24px_-4px_rgba(37,99,235,0.45)] disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {sent ? "Message sent — thank you!" : sending ? "Sending…" : "Send Message"}
                  {!sent && !sending && (
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  )}
                </button>
              </form>

              {/* WhatsApp */}
              <div className="mt-6 pt-6 border-t border-[#E2E8F0] dark:border-[#334155] flex items-center gap-3">
                <span className="text-[13px] text-muted dark:text-[#64748B]">
                  Prefer to chat?
                </span>
                <a
                  href="https://wa.me/919733814168"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[13px] font-bold text-[#25D366] hover:underline"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT — Map + Contact */}
          <div
            ref={infoReveal.ref}
            className={`flex flex-col gap-5 transition-all duration-[800ms] ease-out ${infoReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
            style={{ transitionDelay: "150ms" }}
          >
            {/* Map */}
            <div className="w-full h-[280px] md:h-[320px] rounded-[20px] overflow-hidden border border-[#E2E8F0] dark:border-[#1E293B]">
              <iframe
                title="Waglogy Office Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d9723.883543845237!2d88.58661149428748!3d27.319847043410004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e429bddf391c81%3A0xce3f453c207a3ebf!2sTech%20Waglogy%20LLP!5e0!3m2!1sen!2sin!4v1780586080598!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Contact cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-[16px] p-5 bg-[#F8FAFC] dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#1E293B]">
                <p className="text-[10px] font-bold text-muted dark:text-[#64748B] uppercase tracking-[0.12em] mb-2">Office</p>
                <p className="text-[13px] font-medium text-[#111827] dark:text-white leading-relaxed">
                  Tadong Metro Point,<br />
                  Gangtok, Sikkim – 737102
                </p>
              </div>
              <div className="rounded-[16px] p-5 bg-[#F8FAFC] dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#1E293B]">
                <p className="text-[10px] font-bold text-muted dark:text-[#64748B] uppercase tracking-[0.12em] mb-2">Contact</p>
                <p className="text-[13px] font-medium text-[#111827] dark:text-white">+91 97338 14168</p>
                <p className="text-[13px] font-medium text-primary mt-1">hello@waglogy.com</p>
              </div>
            </div>

            {/* Availability */}
            <div className="rounded-[16px] px-5 py-4 bg-[#F8FAFC] dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#1E293B] flex items-center gap-3">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <p className="text-[13px] font-medium text-[#111827] dark:text-white">
                Available Mon – Sun · 9 AM to 7 PM IST
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
