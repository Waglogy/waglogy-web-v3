"use client";

import { useInView } from "@/lib/hooks/useInView";

// Placeholder client names — replace with actual logos later
const clients = [
  "Great Himalayan Escape",
  "SB Vidyalaya",
  "Himato",
  "DH Enterprise",
  "AlphaBytes",
  "Turtles Morjim",
  "NorthEast Tours",
  "Sikkim Organics",
];

export default function ClientMarquee() {
  const { ref, isInView } = useInView({ threshold: 0.3 });

  return (
    <section
      ref={ref}
      className={`w-full py-10 md:py-14 overflow-hidden reveal ${isInView ? "in-view" : ""}`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 mb-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-200 dark:text-neutral-400 text-center">
          Trusted by businesses across India
        </p>
      </div>

      {/* Marquee track */}
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-r from-[#f8f9fb] dark:from-[#111213] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-l from-[#f8f9fb] dark:from-[#111213] to-transparent z-10 pointer-events-none" />

        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {[...clients, ...clients, ...clients, ...clients].map((name, i) => (
            <div
              key={`${name}-${i}`}
              className="flex items-center justify-center px-8 md:px-12"
            >
              {/* Text placeholder — replace with <Image> when logos are ready */}
              <span className="text-base md:text-lg font-bold text-neutral-200 dark:text-neutral-400 whitespace-nowrap select-none tracking-tight">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
