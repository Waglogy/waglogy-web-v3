import Image from "next/image";
import Link from "next/link";
import SelectedWork, { type WorkItem } from "@/components/sections/SelectedWork";
import { siteConfig } from "@/config/site";

/* ────────────────────────────────────────────────────────────
   HERO — what we do and where, with real projects as the proof.
   Projects come from the API; order them by `priority` in the backend.
   ──────────────────────────────────────────────────────────── */

const whatsappHref = `https://wa.me/${siteConfig.contact.phone.replace("+", "")}?text=${encodeURIComponent(
  "Hi Waglogy, I would like to discuss a project for my business."
)}`;

export default function HeroSection({ projects }: { projects: WorkItem[] }) {
  const recent = projects.filter((p) => p.image).slice(0, 3);

  return (
    <section className="relative w-full overflow-hidden bg-bg dark:bg-navy">
      {/* Soft brand wash (light) */}
      <div
        className="absolute inset-0 dark:hidden pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, #FFFFFF 0%, #F8FBFF 55%, #EEF6FF 100%)",
        }}
      />
      {/* Ambient glow */}
      <div className="absolute -top-40 -right-24 w-[520px] h-[520px] rounded-full bg-primary/[0.07] dark:bg-primary/[0.12] blur-[130px] pointer-events-none" />

      {/* Fine grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.035] dark:opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#2563EB 1px, transparent 1px), linear-gradient(90deg, #2563EB 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 md:px-10 lg:px-12 pt-3 md:pt-5 pb-8 md:pb-12">
        {/* ── Eyebrow row ── */}
        <div className="hero-fade-up flex flex-wrap items-center gap-3 mb-5 md:mb-6">
          <span
            className="inline-flex items-center gap-2 text-[11px] md:text-[12px] font-semibold tracking-[0.16em] uppercase text-muted dark:text-[#94A3B8]"
            style={{ fontFamily: "var(--font-jakarta), sans-serif" }}
          >
            Website design &amp; software company
          </span>
        </div>

        {/* ── Giant editorial headline ── */}
        <h1
          className="hero-fade-up hero-delay-1 hero-headline font-extrabold text-navy dark:text-white max-w-[16ch]"
          style={{ fontFamily: "var(--font-jakarta), sans-serif" }}
        >
          Websites, apps and AI for businesses in{" "}
          <span className="relative inline-block text-primary">
            Sikkim.
            {/* Hand-drawn underline */}
            <svg
              className="absolute -bottom-2 md:-bottom-3 left-0 w-full"
              height="16"
              viewBox="0 0 300 16"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                className="hero-underline-path"
                d="M3 11C61 5 143 3 297 8"
                stroke="#2563EB"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>

        {/* ── Lower grid: lead + CTAs + people  |  outcomes ── */}
        <div className="mt-10 md:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left */}
          <div className="lg:col-span-7">
            <p className="hero-fade-up hero-delay-2 text-[17px] md:text-[19px] leading-[1.7] text-body dark:text-[#CBD5E1] max-w-[560px]">
              We&apos;re a small team in Gangtok. You talk directly to the people who
              build your project.{" "}
              <span className="text-navy dark:text-white font-semibold">
                No account managers. No outsourcing.
              </span>
            </p>

            {/* CTAs */}
            <div className="hero-fade-up hero-delay-3 flex flex-col sm:flex-row gap-3 sm:gap-4 mt-8">
              <Link
                href="/start-project"
                className="group inline-flex items-center justify-center h-[54px] px-8 text-[15px] font-semibold text-white bg-primary rounded-full shadow-[0_10px_30px_rgba(37,99,235,0.22)] hover:bg-primary-dark hover:shadow-[0_12px_34px_rgba(37,99,235,0.32)] hover:-translate-y-[2px] active:translate-y-0 transition-all duration-[250ms]"
              >
                Get a free quote
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center h-[54px] px-8 text-[15px] font-semibold text-navy dark:text-white border border-border dark:border-[#334155] rounded-full bg-white/60 dark:bg-[#1E293B]/50 backdrop-blur-sm hover:border-primary hover:text-primary dark:hover:text-primary-light hover:-translate-y-[2px] active:translate-y-0 transition-all duration-[250ms]"
              >
                WhatsApp us
              </a>
            </div>
          </div>

          {/* Right — recent projects */}
          <div className="lg:col-span-5 lg:pl-8 lg:border-l border-border dark:border-[#334155]">
            <p
              className="hero-fade-up hero-delay-3 text-[11px] font-semibold tracking-[0.16em] uppercase text-muted dark:text-[#94A3B8] mb-5"
              style={{ fontFamily: "var(--font-jakarta), sans-serif" }}
            >
              Our projects
            </p>

            <p className="hero-fade-up hero-delay-4 text-[18px] md:text-[20px] leading-[1.6] font-medium text-navy dark:text-white">
              We build for startups, local businesses, hotels, travel companies,
              restaurants, training institutes, engineering firms and government
              bodies. Open any project to see what we made.
            </p>

            {recent.length > 0 && (
              <div className="hero-fade-up hero-delay-5 flex items-center gap-3.5 mt-7">
                <div className="flex shrink-0 -space-x-3">
                  {recent.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/projects/${p.slug}`}
                      aria-label={p.title}
                      className="relative w-11 h-11 rounded-full ring-2 ring-white dark:ring-navy overflow-hidden bg-neutral-100 dark:bg-[#1E293B]"
                    >
                      <Image src={p.image} alt="" fill className="object-cover" sizes="44px" />
                    </Link>
                  ))}
                </div>
                <div>
                  <p className="text-[14px] font-bold text-navy dark:text-white leading-tight">
                    {recent.map((p) => p.title).join(", ")}
                  </p>
                  <Link
                    href="/projects"
                    className="text-[12.5px] text-muted dark:text-[#94A3B8] hover:text-primary dark:hover:text-primary-light transition-colors"
                  >
                    See all our projects →
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Selected work — interactive split ── */}
      <div id="work" className="scroll-anchor">
        <SelectedWork initialProjects={projects} />
      </div>
    </section>
  );
}
