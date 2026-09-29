"use client";

import { useState, useEffect, useRef } from "react";
import { homepageFaqs as faqs } from "@/lib/seo/faqs";

const jakarta = { fontFamily: "var(--font-jakarta), sans-serif" };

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

/* ── Accordion item ── */
function FAQItem({ faq, isOpen, onToggle }: {
  faq: typeof faqs[0];
  isOpen: boolean;
  onToggle: () => void;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (contentRef.current) {
      setHeight(isOpen ? contentRef.current.scrollHeight : 0);
    }
  }, [isOpen]);

  return (
    <div className={`rounded-2xl border transition-all duration-300 ${
      isOpen
        ? "bg-white dark:bg-[#0F172A] border-primary/25 shadow-[0_12px_36px_-16px_rgba(37,99,235,0.2)]"
        : "bg-white dark:bg-[#0F172A] border-border dark:border-[#1E293B] hover:border-primary/30"
    }`}>
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
      >
        <h3 className={`text-[15px] sm:text-[16px] font-bold tracking-[-0.01em] transition-colors duration-300 ${isOpen ? "text-primary" : "text-navy dark:text-white"}`} style={jakarta}>
          {faq.question}
        </h3>
        <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${isOpen ? "bg-primary/10 dark:bg-primary/20 rotate-45" : "bg-bg-secondary dark:bg-[#1E293B]"}`}>
          <svg className={`w-4 h-4 transition-colors duration-300 ${isOpen ? "text-primary" : "text-muted dark:text-[#94A3B8]"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
        </div>
      </button>

      <div
        ref={contentRef}
        className="overflow-hidden transition-[height] duration-300 ease-out"
        style={{ height }}
      >
        <div className="px-6 pb-5 pt-0">
          <p className="text-[13.5px] leading-[1.8] text-body dark:text-[#94A3B8]">
            {faq.answer}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   Main Section
   ═══════════════════════════════════════════ */
export default function FAQ() {
  const { ref: headerRef, visible: headerVisible } = useReveal();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="w-full bg-bg-secondary dark:bg-[#0B1120] py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1100px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">

          {/* ── Left: heading (sticky) ── */}
          <div
            ref={headerRef}
            className={`lg:col-span-5 transition-all duration-[800ms] ease-out ${headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <div className="lg:sticky lg:top-28">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-4 bg-primary rounded-full" />
                <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-muted dark:text-[#94A3B8]" style={jakarta}>
                  FAQ
                </span>
              </div>

              <h2 className="text-[36px] sm:text-[44px] md:text-[52px] font-extrabold text-navy dark:text-white tracking-[-0.03em] leading-[1.02] mb-5" style={jakarta}>
                Questions?
                <br />
                <span className="text-primary">Answers.</span>
              </h2>

              <p className="text-[16px] text-body dark:text-[#94A3B8] leading-relaxed max-w-sm mb-8">
                Everything you need to know before working with us. Can&apos;t find
                your question? Just ask — you&apos;ll get a real answer, fast.
              </p>

              <a
                href="#reach-out"
                className="group inline-flex items-center gap-2 px-7 h-[52px] text-[14px] font-semibold text-white bg-primary rounded-full hover:bg-primary-dark hover:-translate-y-[1px] transition-all duration-300 shadow-[0_10px_30px_-8px_rgba(37,99,235,0.45)]"
              >
                Still have questions? Let&apos;s talk
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </a>
            </div>
          </div>

          {/* ── Right: accordion ── */}
          <div className="lg:col-span-7 space-y-3">
            {faqs.map((faq, i) => (
              <FAQItem
                key={i}
                faq={faq}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
