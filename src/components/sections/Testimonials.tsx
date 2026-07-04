"use client";

import { useEffect, useState, useRef, useCallback } from "react";

/* ── Testimonials data ── */
const testimonials = [
  {
    quote: "Waglogy didn't just build our website — they understood our business first. The result was a platform that actually brought in customers.",
    name: "Great Himalayan Escape",
    role: "Travel & Tourism",
    project: "Booking Platform",
    rating: 5,
  },
  {
    quote: "Working directly with the founders made all the difference. No middlemen, no miscommunication — just fast, quality delivery.",
    name: "SB Vidyalaya",
    role: "Education",
    project: "School Management System",
    rating: 5,
  },
  {
    quote: "They built our entire system from scratch and it hasn't gone down once. The technical quality is exceptional for a team this size.",
    name: "DH Enterprise",
    role: "Business Solutions",
    project: "Enterprise Dashboard",
    rating: 5,
  },
  {
    quote: "The AI automation they implemented saved our team hours of manual work every week. It paid for itself in the first month.",
    name: "AlphaBytes",
    role: "Technology & Education",
    project: "AI-Powered LMS",
    rating: 5,
  },
  {
    quote: "Most agencies disappear after launch. Waglogy has been continuously improving our platform for months. They feel like part of our team.",
    name: "Turtles Morjim",
    role: "Hospitality · Goa",
    project: "Booking & Operations",
    rating: 5,
  },
];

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

/* ── Star rating ── */
function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-3.5 h-3.5 text-amber-400" viewBox="0 0 20 20" fill="currentColor">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

/* ── Testimonial card ── */
function TestimonialCard({ testimonial, index }: { testimonial: typeof testimonials[0]; index: number }) {
  const { ref, visible } = useReveal();

  return (
    <div
      ref={ref}
      className={`transition-all duration-[800ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      <div className="group h-full rounded-[20px] p-7 sm:p-8 bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#1E293B] hover:border-primary/20 dark:hover:border-primary/20 hover:-translate-y-[5px] hover:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.08)] dark:hover:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.15)] transition-all duration-500 flex flex-col">

        {/* Stars */}
        <div className="mb-5">
          <Stars count={testimonial.rating} />
        </div>

        {/* Quote */}
        <blockquote className="text-[14px] leading-[1.7] text-[#111827] dark:text-white font-medium mb-7 flex-1">
          &ldquo;{testimonial.quote}&rdquo;
        </blockquote>

        {/* Author */}
        <div className="pt-5 border-t border-[#E2E8F0] dark:border-[#1E293B]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[14px] font-black text-[#111827] dark:text-white tracking-tight">
                {testimonial.name}
              </p>
              <p className="text-[11px] font-medium text-muted dark:text-[#64748B] mt-0.5">
                {testimonial.role}
              </p>
            </div>
            <span className="px-3 py-1 text-[10px] font-semibold text-primary bg-primary/5 dark:bg-primary/10 rounded-full border border-primary/10 dark:border-primary/20">
              {testimonial.project}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Featured testimonial (large) ── */
function FeaturedTestimonial({ testimonial }: { testimonial: typeof testimonials[0] }) {
  const { ref, visible } = useReveal();

  return (
    <div
      ref={ref}
      className={`transition-all duration-[800ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
    >
      <div className="group relative rounded-[24px] p-10 sm:p-12 md:p-14 border border-[#E2E8F0] dark:border-[#1E293B] hover:border-primary/20 dark:hover:border-primary/20 transition-all duration-500 overflow-hidden"
        style={{ background: "linear-gradient(145deg, #F8FBFF 0%, #EDF3FF 40%, #F5F8FF 100%)" }}
      >
        {/* Dark mode bg */}
        <div className="absolute inset-0 bg-[#0F172A] dark:block hidden" />

        {/* Large quote mark */}
        <div className="absolute top-8 left-10 text-[120px] font-black leading-none text-primary/[0.06] dark:text-primary/[0.08] select-none pointer-events-none">
          &ldquo;
        </div>

        <div className="relative z-10">
          <Stars count={testimonial.rating} />

          <blockquote className="text-[18px] sm:text-[22px] md:text-[26px] font-bold text-[#111827] dark:text-white tracking-tight leading-[1.4] mt-6 mb-8 max-w-3xl">
            &ldquo;{testimonial.quote}&rdquo;
          </blockquote>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center">
              <span className="text-[16px] font-black text-primary">
                {testimonial.name.charAt(0)}
              </span>
            </div>
            <div>
              <p className="text-[15px] font-black text-[#111827] dark:text-white tracking-tight">
                {testimonial.name}
              </p>
              <p className="text-[12px] font-medium text-muted dark:text-[#64748B]">
                {testimonial.role} · {testimonial.project}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   Main Section
   ═══════════════════════════════════════════ */
export default function Testimonials() {
  const headerReveal = useReveal();
  const featured = testimonials[0];
  const rest = testimonials.slice(1);

  // Split into two rows of 2 for a balanced grid
  const row1 = rest.slice(0, 2);
  const row2 = rest.slice(2, 4);

  return (
    <section id="testimonials" className="w-full bg-[#FAFBFD] dark:bg-[#080E1A] py-24 md:py-36 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">

        {/* ── Header ── */}
        <div
          ref={headerReveal.ref}
          className={`text-center mb-16 md:mb-20 transition-all duration-[800ms] ease-out ${headerReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#1E293B] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span className="text-[11px] font-semibold tracking-[0.1em] uppercase text-muted dark:text-[#94A3B8]">
              Testimonials
            </span>
          </div>

          <h2 className="text-[34px] sm:text-[46px] md:text-[56px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.06] mb-5">
            Trusted by businesses
            <br />
            <span className="text-primary">across industries.</span>
          </h2>

          <p className="text-[14px] text-muted dark:text-[#64748B] max-w-lg mx-auto leading-relaxed">
            Don&apos;t take our word for it — hear from the businesses we&apos;ve helped launch, automate, and grow.
          </p>
        </div>

        {/* ── Featured testimonial ── */}
        <div className="mb-8 md:mb-10">
          <FeaturedTestimonial testimonial={featured} />
        </div>

        {/* ── Grid of remaining testimonials ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-8 md:mb-10">
          {row1.map((t, i) => (
            <TestimonialCard key={t.name} testimonial={t} index={i} />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {row2.map((t, i) => (
            <TestimonialCard key={t.name} testimonial={t} index={i + 2} />
          ))}
        </div>

        {/* ── Bottom trust line ── */}
        <div className="mt-16 md:mt-20 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#1E293B]">
            <div className="flex -space-x-2">
              {["G", "S", "D", "A", "T"].map((letter, i) => (
                <div
                  key={letter}
                  className="w-7 h-7 rounded-full bg-primary/10 dark:bg-primary/20 border-2 border-white dark:border-[#0F172A] flex items-center justify-center"
                >
                  <span className="text-[9px] font-bold text-primary">{letter}</span>
                </div>
              ))}
            </div>
            <span className="text-[12px] font-semibold text-[#111827] dark:text-white">
              Trusted by 25+ businesses
            </span>
            <div className="flex gap-0.5">
              {[1,2,3,4,5].map((s) => (
                <svg key={s} className="w-3 h-3 text-amber-400" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
