"use client";

import { useInView } from "@/lib/hooks/useInView";
import { useState } from "react";

const openings = [
  { title: "Software Development Intern", type: "Internship", location: "Remote", duration: "3–6 months" },
  { title: "UI/UX Design Intern", type: "Internship", location: "Remote", duration: "3–6 months" },
  { title: "Full-Stack Web Development", type: "Bootcamp", location: "Online", duration: "8 weeks" },
  { title: "AI & Automation Essentials", type: "Bootcamp", location: "Online", duration: "4 weeks" },
];

export default function LaunchPad() {
  const { ref, isInView } = useInView({ threshold: 0.1 });
  const [popup, setPopup] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleApply = (title: string) => {
    setPopup(title);
    setCopied(false);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText("waglogy.in@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      {/* Popup */}
      {popup && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setPopup(null)} />
          <div className="relative z-10 w-full max-w-md bg-white dark:bg-[#18181b] rounded-2xl shadow-2xl border border-neutral-100 dark:border-white/10 overflow-hidden animate-[fadeInScale_0.2s_ease-out]">
            {/* Top accent */}
            <div className="h-1 bg-primary-200" />

            <div className="p-8 text-center">
              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl bg-primary-200/10 flex items-center justify-center mx-auto mb-5">
                <svg className="w-8 h-8 text-primary-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                </svg>
              </div>

              <h3 className="text-xl font-black text-neutral-600 dark:text-white tracking-tight mb-2">
                Apply for this role
              </h3>
              <p className="text-sm text-neutral-300 dark:text-white/40 mb-1">
                {popup}
              </p>
              <p className="text-sm text-neutral-300 dark:text-white/40 mb-6">
                Send your resume to
              </p>

              {/* Email box */}
              <div className="flex items-center gap-2 bg-neutral-50 dark:bg-white/5 rounded-xl p-3 mb-6">
                <span className="flex-1 text-[15px] font-semibold text-neutral-600 dark:text-white text-center">
                  waglogy.in@gmail.com
                </span>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="btn-push px-4 py-2 text-xs font-bold text-white bg-neutral-600 dark:bg-white dark:text-neutral-600 rounded-lg [--btn-shadow:#111114] dark:[--btn-shadow:#c2c9cc]"
                >
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <a
                  href={`mailto:waglogy.in@gmail.com?subject=Application: ${popup}`}
                  className="btn-push flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-white bg-primary-200 rounded-xl [--btn-shadow:#1093D3]"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
                  </svg>
                  Open Mail
                </a>
                <button
                  type="button"
                  onClick={() => setPopup(null)}
                  className="btn-push px-5 py-3 text-sm font-bold text-neutral-400 dark:text-white/50 bg-neutral-50 dark:bg-white/5 rounded-xl [--btn-shadow:#d1d5db] dark:[--btn-shadow:#383b3d]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <section id="launchpad" className="w-full bg-white dark:bg-[#0a0a0a] py-20 md:py-28">
        <div ref={ref} className="max-w-[1400px] mx-auto px-5 md:px-8">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
            {/* Left — text */}
            <div className={`lg:max-w-sm lg:sticky lg:top-10 lg:self-start reveal ${isInView ? "in-view" : ""}`}>
              <p className="text-sm font-semibold uppercase tracking-[0.15em] text-primary-200 mb-3">
                LaunchPad
              </p>
              <h2 className="text-3xl md:text-4xl font-black text-neutral-600 dark:text-white tracking-tight mb-4">
                Join us or <br className="hidden md:block" />learn with us.
              </h2>
              <p className="text-neutral-300 dark:text-white/40 text-[15px] leading-[1.7] mb-6">
                We offer internships where you ship real code on real projects, bootcamps that teach by building, and full-time roles for people who want to do meaningful work.
              </p>
              <button
                type="button"
                onClick={() => handleApply("General Application")}
                className="btn-push inline-flex items-center px-6 py-3 text-sm font-bold text-white bg-neutral-600 dark:bg-white dark:text-neutral-600 rounded-xl [--btn-shadow:#111114] dark:[--btn-shadow:#c2c9cc]"
              >
                Get in touch
              </button>
            </div>

            {/* Right — listings */}
            <div className={`flex-1 reveal ${isInView ? "in-view" : ""}`} style={{ transitionDelay: "100ms" }}>
              {openings.map((item) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => handleApply(item.title)}
                  className="group w-full text-left flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 py-5 border-b border-neutral-100 dark:border-white/5 first:border-t hover:bg-neutral-50 dark:hover:bg-white/[0.02] -mx-4 px-4 rounded-lg transition-colors"
                >
                  <div className="flex-1">
                    <h4 className="text-[15px] font-bold text-neutral-600 dark:text-white group-hover:text-primary-200 transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-neutral-300 dark:text-white/30 mt-0.5">
                      {item.location}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-[11px] font-semibold uppercase tracking-[0.1em] px-2.5 py-1 rounded-md ${
                      item.type === "Internship"
                        ? "bg-primary-200/10 text-primary-200"
                        : "bg-accent-200/10 text-accent-200"
                    }`}>
                      {item.type}
                    </span>
                    <span className="text-xs text-neutral-200 dark:text-white/20">{item.duration}</span>
                    <svg className="w-4 h-4 text-neutral-200 dark:text-white/15 group-hover:text-primary-200 group-hover:translate-x-0.5 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" />
                    </svg>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
