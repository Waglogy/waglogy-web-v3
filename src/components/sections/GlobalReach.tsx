"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

// Lazy-load the dotted-map so its library isn't in the initial homepage bundle.
const WorldMap = dynamic(() => import("@/components/ui/world-map"), { ssr: false });

/* ── Scroll reveal ── */
function useReveal(threshold = 0.2) {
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

/* ── Gangtok → the world ── */
const GANGTOK = { lat: 27.3314, lng: 88.6138 };

const connections = [
  // ── Himalayan states (west → east belt) ──
  { start: GANGTOK, end: { lat: 34.1526, lng: 77.577 } },   // Leh, Ladakh
  { start: GANGTOK, end: { lat: 31.1048, lng: 77.1734 } },  // Shimla, Himachal Pradesh
  { start: GANGTOK, end: { lat: 30.3165, lng: 78.0322 } }, // Dehradun, Uttarakhand
  // ── Northeast Himalayan / NE states (Waglogy's home region) ──
  { start: GANGTOK, end: { lat: 27.0844, lng: 93.6053 } },  // Itanagar, Arunachal Pradesh
  { start: GANGTOK, end: { lat: 26.1445, lng: 91.7362 } },  // Guwahati, Assam
  { start: GANGTOK, end: { lat: 25.5788, lng: 91.8933 } },  // Shillong, Meghalaya
  { start: GANGTOK, end: { lat: 25.6751, lng: 94.1086 } },  // Kohima, Nagaland
  { start: GANGTOK, end: { lat: 24.817, lng: 93.9368 } },   // Imphal, Manipur
  { start: GANGTOK, end: { lat: 23.7271, lng: 92.7176 } },  // Aizawl, Mizoram
  { start: GANGTOK, end: { lat: 23.8315, lng: 91.2868 } },  // Agartala, Tripura
  // ── Goa ──
  { start: GANGTOK, end: { lat: 15.2993, lng: 74.124 } },   // Goa
  // ── South India ──
  { start: GANGTOK, end: { lat: 9.9312, lng: 76.2673 } },   // Kochi
  { start: GANGTOK, end: { lat: 8.0883, lng: 77.5385 } },   // Kanyakumari (southern tip)
];

/* ── Stats ── */
const stats = [
  {
    title: "Global Delivery",
    description: "Work with clients anywhere",
    iconPath: "M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418",
  },
  {
    title: "Remote Collaboration",
    description: "Communication without boundaries",
    iconPath: "M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155",
  },
  {
    title: "Cloud Powered",
    description: "Deploying solutions worldwide",
    iconPath: "M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z",
  },
];

export default function GlobalReach() {
  const headerReveal = useReveal(0.15);
  const mapReveal = useReveal(0.25);
  const statsReveal = useReveal(0.2);

  return (
    <section className="w-full bg-white dark:bg-navy py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        {/* Header */}
        <div
          ref={headerReveal.ref}
          className={`text-center mb-14 md:mb-16 transition-all duration-[800ms] ease-out ${headerReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span className="text-[11px] font-semibold tracking-[0.1em] uppercase text-muted dark:text-[#94A3B8]">
              Global Reach
            </span>
          </div>

          <h2 className="text-[32px] sm:text-[44px] md:text-[52px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.07] mb-5">
            Building from Gangtok.
            <br />
            <span className="text-primary">Creating for the world.</span>
          </h2>

          <p className="text-[14px] md:text-[15px] text-muted dark:text-[#94A3B8] max-w-2xl mx-auto leading-relaxed">
            From the hills of Northeast India, Waglogy builds websites,
            applications, AI solutions, and digital products for businesses
            without geographical boundaries.
          </p>
        </div>

        {/* Map card */}
        <div
          ref={mapReveal.ref}
          className={`relative rounded-[24px] border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FBFCFF] dark:bg-[#0B1120] shadow-[0_24px_80px_-32px_rgba(37,99,235,0.18)] overflow-hidden px-3 sm:px-6 md:px-10 py-6 md:py-10 transition-all duration-[900ms] ease-out ${mapReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
        >
          {/* Ambient glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/[0.04] dark:bg-primary/[0.07] rounded-full blur-[110px] pointer-events-none" />

          <div className="relative z-10 max-w-[520px] mx-auto">
            <WorldMap
              dots={connections}
              hub={GANGTOK}
              animate={mapReveal.visible}
            />
          </div>
        </div>

        {/* Small caption */}
        <p className="text-center text-[12px] font-medium text-muted dark:text-[#64748B] mt-6">
          You don&apos;t need to be in Silicon Valley to build world-class software.
        </p>

        {/* Stats */}
        <div
          ref={statsReveal.ref}
          className="grid grid-cols-1 sm:grid-cols-3 gap-5 md:gap-6 mt-14 md:mt-16"
        >
          {stats.map((stat, i) => (
            <div
              key={stat.title}
              className={`group rounded-[24px] p-7 bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#1E293B] hover:border-primary/20 dark:hover:border-primary/20 hover:-translate-y-[5px] hover:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.1)] dark:hover:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.18)] transition-all duration-500 ${statsReveal.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionProperty: "opacity, transform, border-color, box-shadow", transitionTimingFunction: "cubic-bezier(0.16,1,0.3,1)", transitionDuration: "800ms", transitionDelay: `${i * 120}ms` }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/5 dark:bg-primary/10 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-[8deg] transition-all duration-500">
                <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d={stat.iconPath} />
                </svg>
              </div>
              <h3 className="text-[17px] font-black text-[#111827] dark:text-white tracking-tight mb-2 group-hover:text-primary transition-colors duration-300">
                {stat.title}
              </h3>
              <p className="text-[13px] leading-relaxed text-body dark:text-[#94A3B8]">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
