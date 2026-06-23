"use client";

import { useInView } from "@/lib/hooks/useInView";
import { useRef, useState, useCallback, useEffect } from "react";

const testimonials = [
  {
    quote: "They didn't just build a website — they built a system that drives bookings. Our itinerary requests went up 70% in the first quarter.",
    name: "Himato",
    role: "AI Travel Platform",
    stars: 5,
    color: "bg-primary-200",
  },
  {
    quote: "We needed a site that could showcase projects and generate leads. Waglogy delivered exactly that — clean, fast, and professional.",
    name: "DH Enterprise",
    role: "Construction Company",
    stars: 5,
    color: "bg-accent-200",
  },
  {
    quote: "Our restaurant website now ranks on the first page for Goa dining searches. The ROI has been incredible.",
    name: "Turtles Morjim",
    role: "Restaurant · Goa",
    stars: 5,
    color: "bg-primary-300",
  },
  {
    quote: "The course discovery system they designed has made it significantly easier for students to find and enroll in the right programs.",
    name: "AlphaBytes",
    role: "Tech Training Institute",
    stars: 5,
    color: "bg-primary-200",
  },
  {
    quote: "Waglogy transformed our online presence completely. The website they built has directly increased our student enrollment by 65%.",
    name: "SB Vidyalaya",
    role: "Educational Institute",
    stars: 5,
    color: "bg-accent-200",
  },
  {
    quote: "Working with Waglogy felt like having an in-house tech team. They understood our vision from day one and delivered beyond expectations.",
    name: "Great Himalayan Escape",
    role: "Travel Agency",
    stars: 5,
    color: "bg-primary-300",
  },
];

function Star() {
  return (
    <svg className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

export default function Testimonials() {
  const { ref: headerRef, isInView: headerVisible } = useInView({ threshold: 0.3 });
  const { ref: carouselRef, isInView: carouselVisible } = useInView({ threshold: 0.05 });
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    checkScroll();
    el.addEventListener("scroll", checkScroll, { passive: true });
    return () => el.removeEventListener("scroll", checkScroll);
  }, [checkScroll]);

  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const w = card ? card.offsetWidth + 20 : 320;
    el.scrollBy({ left: dir === "left" ? -w : w, behavior: "smooth" });
  };

  return (
    <section className="w-full bg-white dark:bg-[#0a0a0a] py-20 md:py-28">
      <div className="max-w-[1400px] mx-auto px-5 md:px-8">
        <div ref={headerRef} className={`mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4 reveal ${headerVisible ? "in-view" : ""}`}>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-primary-200 mb-3">
              Testimonials
            </p>
            <h2 className="text-3xl md:text-5xl font-black text-neutral-600 dark:text-white tracking-tight">
              What our clients say
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2">
              <button
                type="button"
                onClick={() => scroll("left")}
                disabled={!canScrollLeft}
                className="btn-push w-10 h-10 rounded-xl flex items-center justify-center text-neutral-400 dark:text-white/40 bg-neutral-50 dark:bg-[#141416] [--btn-shadow:#d1d5db] dark:[--btn-shadow:#383b3d] disabled:opacity-20 disabled:cursor-not-allowed"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => scroll("right")}
                disabled={!canScrollRight}
                className="btn-push w-10 h-10 rounded-xl flex items-center justify-center text-neutral-400 dark:text-white/40 bg-neutral-50 dark:bg-[#141416] [--btn-shadow:#d1d5db] dark:[--btn-shadow:#383b3d] disabled:opacity-20 disabled:cursor-not-allowed"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </button>
            </div>
            <a
              href="#reach-out"
              className="text-sm font-semibold text-primary-200 hover:text-primary-300 transition-colors flex items-center gap-2"
            >
              See more <span>→</span>
            </a>
          </div>
        </div>
      </div>

      <div ref={carouselRef} className={`stagger-parent ${carouselVisible ? "in-view" : ""}`}>
        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto scrollbar-hide scroll-smooth snap-x snap-mandatory px-5 md:px-[max(1.25rem,calc((100vw-1400px)/2+2rem))] pb-4"
        >
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              data-card
              className="stagger-item flex-shrink-0 w-[80vw] sm:w-[55vw] md:w-[calc(25%-15px)] min-h-[260px] snap-start bg-neutral-50 dark:bg-[#141416] rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {/* Color accent bar at top */}
              <div className={`absolute top-0 left-0 right-0 h-1 ${t.color}`} />

              <div>
                {/* Stars */}
                <div className="flex gap-0.5 mb-4">
                  {[...Array(t.stars)].map((_, si) => (
                    <Star key={si} />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-[14px] text-neutral-500 dark:text-white/60 leading-[1.75]">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              {/* Author */}
              <div className="mt-6">
                <p className="text-sm font-bold text-neutral-600 dark:text-white">{t.name}</p>
                <p className="text-[11px] text-neutral-300 dark:text-white/30 mt-0.5">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
