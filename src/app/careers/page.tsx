import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const jakarta = { fontFamily: "var(--font-jakarta), sans-serif" };

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  );
}

function CareersHero() {
  return (
    <section className="relative w-full overflow-hidden bg-bg dark:bg-navy">
      <div
        className="absolute inset-0 dark:hidden pointer-events-none"
        style={{ background: "linear-gradient(180deg, #FFFFFF 0%, #F8FBFF 55%, #EEF6FF 100%)" }}
      />
      <div className="absolute -top-40 -right-24 w-[520px] h-[520px] rounded-full bg-primary/[0.07] dark:bg-primary/[0.12] blur-[130px] pointer-events-none" />
      <div
        className="absolute inset-0 opacity-[0.035] dark:opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#2563EB 1px, transparent 1px), linear-gradient(90deg, #2563EB 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <div className="relative z-10 max-w-[1180px] mx-auto px-5 md:px-10 lg:px-12 pt-16 md:pt-24 pb-20 md:pb-28">
        <div className="hero-fade-up inline-flex items-center gap-3 mb-6">
          <div className="w-1 h-4 bg-primary rounded-full" />
          <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-muted dark:text-[#94A3B8]" style={jakarta}>
            Careers
          </span>
        </div>

        <h1 className="hero-fade-up hero-delay-1 hero-headline font-extrabold text-navy dark:text-white max-w-[16ch]" style={jakarta}>
          Build software that moves businesses{" "}
          <span className="relative inline-block text-primary">
            forward.
            <svg
              className="absolute -bottom-2 md:-bottom-3 left-0 w-full"
              height="16"
              viewBox="0 0 300 16"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path className="hero-underline-path" d="M3 11C61 5 143 3 297 8" stroke="#2563EB" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </span>
        </h1>

        <p className="hero-fade-up hero-delay-2 mt-8 text-[17px] md:text-[19px] leading-[1.7] text-body dark:text-[#CBD5E1] max-w-[620px]">
          We&apos;re a small, in-house team of engineers, designers, and
          problem-solvers building software used by real businesses. We care
          about ownership, curiosity, and building things that last.
        </p>

        {/* No current openings — but always open to great builders */}
        <div className="hero-fade-up hero-delay-3 mt-9 rounded-2xl border border-border dark:border-[#334155] bg-white/70 dark:bg-[#0F172A]/60 backdrop-blur-sm p-6 sm:p-7 max-w-[620px]">
          <p className="text-[15px] leading-relaxed text-body dark:text-[#CBD5E1]">
            <span className="font-bold text-navy dark:text-white">No open roles right now</span> — but we&apos;re
            always glad to meet talented people. Send us your work and what
            you&apos;re great at, and we&apos;ll reach out when the right role opens up.
          </p>
          <a
            href="mailto:hello@waglogy.com?subject=Introduction%20%E2%80%94%20Careers%20at%20Waglogy"
            className="group mt-5 inline-flex items-center justify-center gap-2 h-[52px] px-7 text-[15px] font-semibold text-white bg-primary rounded-full shadow-[0_10px_30px_rgba(37,99,235,0.22)] hover:bg-primary-dark hover:-translate-y-[2px] transition-all duration-[250ms]"
          >
            Introduce yourself
            <Arrow className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default function CareersPage() {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col pt-[72px]">
        <CareersHero />
      </main>
      <Footer />
    </>
  );
}
