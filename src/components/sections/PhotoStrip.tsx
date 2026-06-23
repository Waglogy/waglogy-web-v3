"use client";

import Image from "next/image";

const banners: Record<string, { bg: string }> = {
  a: { bg: "from-neutral-600 via-neutral-600 to-neutral-600" },
  b: { bg: "from-neutral-600 via-neutral-600 to-neutral-600" },
};

export default function PhotoStrip({ variant = "a" }: { variant?: "a" | "b" }) {
  if (variant === "a") {
    return (
      <section className="w-full bg-neutral-600 overflow-hidden relative min-h-[200px] md:min-h-[240px] rounded-2xl max-w-[1400px] mx-auto shadow-[0_8px_40px_-12px_rgba(0,0,0,0.3)]">
        {/* Right — team photo flush to screen edge */}
        <div className="absolute right-0 top-0 bottom-0 hidden md:block w-[35%]">
          <Image
            src="/images/3.png"
            alt="Waglogy Team"
            fill
            className="object-cover object-center -scale-x-100"
            sizes="500px"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-600 via-neutral-600/80 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary-200" />
        </div>

        <div className="max-w-[1400px] mx-auto px-5 md:px-8 py-10 md:py-0 relative z-10 min-h-[200px] md:min-h-[240px] flex items-center">
          <div className="flex-1 max-w-xl">
            <p className="text-xs font-semibold text-primary-200 uppercase tracking-[0.15em] mb-3">
              Why Waglogy
            </p>
            <h3 className="text-xl md:text-2xl font-black text-white tracking-tight mb-3">
              We don&apos;t just deliver projects — we deliver outcomes.
            </h3>
            <p className="text-white/40 text-sm leading-relaxed">
              We build it, we launch it, and we stay with you — monitoring performance, optimizing conversions, and making sure your investment actually pays off. No fluff, no jargon, just measurable growth.
            </p>
          </div>

        </div>
      </section>
    );
  }

  return (
    <section className="w-full bg-neutral-600 overflow-hidden rounded-2xl max-w-[1400px] mx-auto shadow-[0_8px_40px_-12px_rgba(0,0,0,0.3)]">
      <div className="px-5 md:px-8 py-10 md:py-12 flex flex-col md:flex-row items-center gap-8 md:gap-12 relative">

        {/* Left — project screenshots */}
        <div className="flex gap-3 flex-shrink-0">
          {["/images/1.png", "/images/4.png", "/images/6.png"].map((src) => (
            <div key={src} className="relative w-[140px] md:w-[180px] h-[90px] md:h-[110px] rounded-lg overflow-hidden border border-white/5">
              <Image src={src} alt="Project" fill className="object-cover" sizes="180px" />
            </div>
          ))}
        </div>

        {/* Right — text */}
        <div className="flex-1">
          <h3 className="text-xl md:text-2xl font-black text-white tracking-tight mb-2">
            30+ projects shipped.
            <span className="text-primary-200"> Real results.</span>
          </h3>
          <p className="text-white/35 text-sm leading-relaxed max-w-md">
            From startups to established businesses — we&apos;ve helped companies across India build products that their customers love.
          </p>
          <a
            href="#projects"
            className="inline-flex items-center gap-2 mt-4 text-sm font-semibold text-white/50 hover:text-white transition-colors group"
          >
            View our work
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
