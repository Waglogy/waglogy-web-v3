"use client";

import { useState, useEffect, useRef } from "react";
import { homepageFaqs as faqs } from "@/lib/seo/faqs";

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
function FAQItem({ faq, index, isOpen, onToggle }: {
  faq: typeof faqs[0];
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const { ref, visible } = useReveal();
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (contentRef.current) {
      setHeight(isOpen ? contentRef.current.scrollHeight : 0);
    }
  }, [isOpen]);

  return (
    <div
      ref={ref}
      className={`transition-all duration-[800ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      style={{ transitionDelay: `${index * 60}ms` }}
    >
      <div className={`rounded-[16px] border transition-all duration-300 ${isOpen ? "bg-[#FBFCFF] dark:bg-[#111b2e] border-primary/15 dark:border-primary/15 shadow-[0_8px_32px_-8px_rgba(37,99,235,0.06)]" : "bg-white dark:bg-[#0F172A] border-[#E2E8F0] dark:border-[#1E293B] hover:border-[#CBD5E1] dark:hover:border-[#475569]"}`}>
        <button
          type="button"
          onClick={onToggle}
          className="w-full flex items-center justify-between gap-4 px-6 py-5 sm:px-7 sm:py-6 text-left cursor-pointer"
        >
          <h3 className={`text-[14px] sm:text-[15px] font-bold tracking-tight transition-colors duration-300 ${isOpen ? "text-primary" : "text-[#111827] dark:text-white"}`}>
            {faq.question}
          </h3>
          <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${isOpen ? "bg-primary/10 dark:bg-primary/20 rotate-45" : "bg-[#F1F5F9] dark:bg-[#1E293B]"}`}>
            <svg className={`w-4 h-4 transition-colors duration-300 ${isOpen ? "text-primary" : "text-[#94A3B8]"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
          </div>
        </button>

        <div
          ref={contentRef}
          className="overflow-hidden transition-[height] duration-300 ease-out"
          style={{ height }}
        >
          <div className="px-6 pb-5 sm:px-7 sm:pb-6 pt-0">
            <p className="text-[13px] leading-[1.8] text-body dark:text-[#94A3B8] max-w-2xl">
              {faq.answer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   Main Section
   ═══════════════════════════════════════════ */
export default function FAQ() {
  const headerReveal = useReveal();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="w-full bg-[#FAFBFD] dark:bg-[#080E1A] py-24 md:py-36 overflow-hidden">
      <div className="max-w-[820px] mx-auto px-5 md:px-8">

        {/* ── Header ── */}
        <div
          ref={headerReveal.ref}
          className={`text-center mb-14 md:mb-18 transition-all duration-[800ms] ease-out ${headerReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#1E293B] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span className="text-[11px] font-semibold tracking-[0.1em] uppercase text-muted dark:text-[#94A3B8]">
              FAQ
            </span>
          </div>

          <h2 className="text-[34px] sm:text-[46px] md:text-[56px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.06] mb-5">
            Questions?
            <br />
            <span className="text-primary">Answers.</span>
          </h2>

          <p className="text-[14px] text-muted dark:text-[#64748B] max-w-md mx-auto leading-relaxed">
            Everything you need to know before working with us.
          </p>
        </div>

        {/* ── Accordion ── */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              faq={faq}
              index={i}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>

        {/* ── Bottom CTA ── */}
        <div className="mt-14 md:mt-18 text-center">
          <p className="text-[14px] text-muted dark:text-[#64748B] mb-4">
            Still have questions?
          </p>
          <a
            href="#reach-out"
            className="group inline-flex items-center gap-2 px-7 py-3.5 text-[13px] font-bold text-white bg-primary rounded-full hover:bg-primary-dark transition-colors shadow-[0_4px_16px_-4px_rgba(37,99,235,0.35)]"
          >
            Let&apos;s Talk
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
