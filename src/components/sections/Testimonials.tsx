"use client";

import { useEffect, useState, useRef } from "react";

/* ── Testimonials data ──
   NOTE: `name` is the client/business; `role` their industry.
   Swap in a real person's name + photo when you have them — a named
   human face is the most credible proof of all.
*/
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

/* ── Star rating ── */
function Stars({ count, className = "w-3.5 h-3.5" }: { count: number; className?: string }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className={`${className} text-amber-400`} viewBox="0 0 20 20" fill="currentColor">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

/* ── Avatar (initial) ── */
function Avatar({ name, size = "sm" }: { name: string; size?: "sm" | "lg" }) {
  const big = size === "lg";
  return (
    <div className={`${big ? "w-12 h-12 text-[16px]" : "w-10 h-10 text-[13px]"} shrink-0 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center`}>
      <span className="font-extrabold text-primary" style={jakarta}>{name.charAt(0)}</span>
    </div>
  );
}

/* ── Compact testimonial card ── */
function TestimonialCard({ testimonial, index }: { testimonial: typeof testimonials[0]; index: number }) {
  const { ref, visible } = useReveal();

  return (
    <div
      ref={ref}
      className={`transition-all duration-[700ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      style={{ transitionDelay: `${index * 90}ms` }}
    >
      <div className="group h-full rounded-2xl p-7 bg-white dark:bg-[#0F172A] border border-border dark:border-[#1E293B] hover:border-primary/30 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(37,99,235,0.2)] transition-all duration-400 flex flex-col">
        <Stars count={testimonial.rating} />

        <blockquote className="mt-4 text-[14.5px] leading-[1.7] text-body dark:text-[#CBD5E1] flex-1">
          &ldquo;{testimonial.quote}&rdquo;
        </blockquote>

        <div className="mt-6 pt-5 border-t border-border dark:border-[#1E293B] flex items-center gap-3">
          <Avatar name={testimonial.name} />
          <div className="min-w-0">
            <p className="text-[14px] font-bold text-navy dark:text-white tracking-[-0.01em] truncate" style={jakarta}>
              {testimonial.name}
            </p>
            <p className="text-[11.5px] font-medium text-muted dark:text-[#94A3B8] truncate">
              {testimonial.role} · {testimonial.project}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Featured testimonial (large, restrained) ── */
function FeaturedTestimonial({ testimonial }: { testimonial: typeof testimonials[0] }) {
  const { ref, visible } = useReveal();

  return (
    <div
      ref={ref}
      className={`transition-all duration-[800ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
    >
      <div className="relative rounded-3xl p-9 sm:p-11 md:p-14 border border-border dark:border-[#1E293B] bg-white dark:bg-[#0F172A] overflow-hidden">
        {/* subtle brand wash */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.05] to-transparent dark:from-primary/[0.09] pointer-events-none" />

        <div className="relative z-10">
          <Stars count={testimonial.rating} className="w-4 h-4" />

          <blockquote
            className="mt-6 mb-8 text-[20px] sm:text-[24px] md:text-[28px] font-bold text-navy dark:text-white tracking-[-0.02em] leading-[1.4] max-w-3xl"
            style={jakarta}
          >
            &ldquo;{testimonial.quote}&rdquo;
          </blockquote>

          <div className="flex items-center gap-4">
            <Avatar name={testimonial.name} size="lg" />
            <div>
              <p className="text-[15px] font-extrabold text-navy dark:text-white tracking-[-0.01em]" style={jakarta}>
                {testimonial.name}
              </p>
              <p className="text-[12.5px] font-medium text-muted dark:text-[#94A3B8]">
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
  const { ref: headerRef, visible: headerVisible } = useReveal();
  const featured = testimonials[0];
  const rest = testimonials.slice(1);

  return (
    <section id="testimonials" className="w-full bg-bg dark:bg-navy py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">

        {/* ── Header ── */}
        <div
          ref={headerRef}
          className={`mb-14 md:mb-16 transition-all duration-[800ms] ease-out ${headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-4 bg-primary rounded-full" />
            <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-muted dark:text-[#94A3B8]" style={jakarta}>
              In their words
            </span>
          </div>

          <h2 className="text-[34px] sm:text-[44px] md:text-[52px] font-extrabold text-navy dark:text-white tracking-[-0.03em] leading-[1.05] mb-5" style={jakarta}>
            Trusted by businesses
            <br />
            <span className="text-primary">across industries.</span>
          </h2>

          <p className="text-[16px] text-body dark:text-[#94A3B8] max-w-xl leading-relaxed">
            Don&apos;t take our word for it — hear from the businesses we&apos;ve helped
            launch, automate, and grow.
          </p>
        </div>

        {/* ── Featured ── */}
        <div className="mb-6 md:mb-8">
          <FeaturedTestimonial testimonial={featured} />
        </div>

        {/* ── Grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {rest.map((t, i) => (
            <TestimonialCard key={t.name} testimonial={t} index={i} />
          ))}
        </div>

        {/* ── Trust line — specific, not a vanity number ── */}
        <div className="mt-12 md:mt-14 flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-2 px-6 py-3 rounded-full bg-bg-secondary dark:bg-[#0F172A] border border-border dark:border-[#1E293B]">
            <div className="flex -space-x-2">
              {testimonials.map((t) => (
                <div
                  key={t.name}
                  className="w-7 h-7 rounded-full bg-primary/10 dark:bg-primary/20 border-2 border-bg-secondary dark:border-[#0F172A] flex items-center justify-center"
                >
                  <span className="text-[9px] font-bold text-primary">{t.name.charAt(0)}</span>
                </div>
              ))}
            </div>
            <span className="text-[12.5px] font-semibold text-navy dark:text-white">
              Travel · Education · Hospitality · Tech
            </span>
            <Stars count={5} className="w-3 h-3" />
          </div>
        </div>
      </div>
    </section>
  );
}
