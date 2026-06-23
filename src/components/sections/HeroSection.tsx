"use client";

import { useEffect, useState } from "react";
import Keyboard3D from "@/components/ui/Keyboard3D";

export default function HeroSection() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className={`relative w-full bg-white dark:bg-[#0a0a0a] ${loaded ? "hero-loaded" : ""}`}>

      {/* Content */}
      <div className="relative z-10 text-center px-5 pt-28 md:pt-36 pb-10 max-w-4xl mx-auto">
        <h1 className="mb-6">
          <span className="overflow-hidden block">
            <span
              className="hero-word block text-[clamp(36px,7vw,80px)] font-black leading-[1.05] tracking-[-0.03em] text-primary-200"
              style={{ transitionDelay: "100ms" }}
            >
              Innovative IT Solutions
            </span>
          </span>
          <span className="overflow-hidden block">
            <span
              className="hero-word block text-[clamp(36px,7vw,80px)] font-black leading-[1.05] tracking-[-0.03em] text-neutral-600 dark:text-white"
              style={{ transitionDelay: "220ms" }}
            >
              Built to Scale
            </span>
          </span>
        </h1>

        <p
          className="hero-word text-lg md:text-xl text-neutral-300 dark:text-neutral-200 font-medium max-w-lg mx-auto leading-relaxed mb-10"
          style={{ transitionDelay: "360ms" }}
        >
          Secure, scalable, and efficient technology solutions
          tailored to your business needs.
        </p>

        <div className="hero-word" style={{ transitionDelay: "480ms" }}>
          <a
            href="#services"
            className="btn-push inline-flex items-center justify-center px-8 py-4 text-[15px] font-bold text-white bg-neutral-600 dark:bg-white dark:text-neutral-600 rounded-xl [--btn-shadow:#111114] dark:[--btn-shadow:#c2c9cc]"
          >
            Explore our Services
          </a>
        </div>
      </div>

      {/* 3D Keyboard */}
      <div className="relative z-10 mt-4 md:mt-8 pb-16 md:pb-24">
        <Keyboard3D />
      </div>
    </section>
  );
}
