"use client";

import { useInView } from "@/lib/hooks/useInView";

export default function ReachOut() {
  const { ref, isInView } = useInView({ threshold: 0.2 });

  return (
    <section id="reach-out" className="w-full bg-white dark:bg-[#0a0a0a] py-20 md:py-28">
      <div ref={ref} className={`max-w-3xl mx-auto px-5 md:px-8 text-center reveal ${isInView ? "in-view" : ""}`}>
        <p className="text-sm font-semibold uppercase tracking-[0.15em] text-primary-200 mb-3">
          Get in Touch
        </p>
        <h2 className="text-3xl md:text-5xl font-black text-neutral-600 dark:text-white tracking-tight mb-4">
          Have a project in mind?
        </h2>
        <p className="text-neutral-300 dark:text-white/40 text-base md:text-lg mb-10 max-w-md mx-auto">
          We&apos;d love to hear about it. Reach out and let&apos;s build something great together.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <a
            href="mailto:contact@waglogy.in"
            className="btn-push inline-flex items-center gap-2 px-8 py-4 text-[15px] font-bold text-white bg-neutral-600 dark:bg-white dark:text-neutral-600 rounded-xl [--btn-shadow:#111114] dark:[--btn-shadow:#c2c9cc]"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
            </svg>
            contact@waglogy.in
          </a>
          <a
            href="https://wa.me/9733814168"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-push inline-flex items-center gap-2 px-8 py-4 text-[15px] font-bold text-neutral-400 dark:text-white/50 border border-neutral-100 dark:border-white/10 rounded-xl [--btn-shadow:#c2c9cc] dark:[--btn-shadow:#383b3d]"
          >
            <svg className="w-4 h-4 text-[#25D366]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            WhatsApp
          </a>
        </div>

        {/* Quick info */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-neutral-300 dark:text-white/30">
          <span className="flex items-center gap-2">
            <svg className="w-4 h-4 text-primary-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
            </svg>
            Gangtok, Sikkim
          </span>
          <span className="hidden sm:block w-1 h-1 rounded-full bg-neutral-200 dark:bg-white/15" />
          <span>+91 97338 14168</span>
          <span className="hidden sm:block w-1 h-1 rounded-full bg-neutral-200 dark:bg-white/15" />
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
            Mon – Sun · 9AM – 7PM IST
          </span>
        </div>
      </div>
    </section>
  );
}
