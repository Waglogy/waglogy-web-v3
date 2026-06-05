import Link from "next/link";

const services = [
  {
    num: "01",
    slug: "web-development",
    title: "Web Development",
    description: "High-performance, scalable web platforms.",
    color: "primary",
  },
  {
    num: "02",
    slug: "application-development",
    title: "Application Development",
    description: "Native and cross-platform mobile solutions.",
    color: "primary",
  },
  {
    num: "03",
    slug: "desktop-applications",
    title: "Desktop Applications / Softwares",
    description: "Custom desktop applications for complex workflows.",
    color: "primary",
  },
  {
    num: "04",
    slug: "ai-automation",
    title: "AI & Automation",
    description: "Streamlining operations with machine learning.",
    color: "accent",
  },
  {
    num: "05",
    slug: "hosting",
    title: "Hosting",
    description: "Secure, zero-downtime cloud infrastructure.",
    color: "primary",
  },
  {
    num: "06",
    slug: "personalized-mail-address",
    title: "Personalized Mail Address",
    description: "Enterprise-grade custom email solutions.",
    color: "primary",
  },
  {
    num: "07",
    slug: "consultancy",
    title: "Consultancy",
    description: "Strategic technical direction and auditing.",
    color: "accent",
  },
  {
    num: "08",
    slug: "ui-ux",
    title: "UI / UX",
    description: "Psychologically driven interface design.",
    color: "primary",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="w-full bg-white dark:bg-neutral-600 py-14 text-neutral-600 dark:text-white relative overflow-hidden"
    >
      {/* Ambient glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-200/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent-200/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-primary-200 mb-2">
              What we do
            </p>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-[1]">
              Our Services.
            </h2>
          </div>
          <p className="text-neutral-300 dark:text-neutral-200 text-lg font-medium whitespace-nowrap">
            End-to-end digital architecture designed to scale your operations.
          </p>
        </div>

        {/* Services list — editorial style */}
        <div className="space-y-0">
          {services.map((service, i) => (
            <Link
              key={service.num}
              href={`/services/${service.slug}`}
              className="group block border-t border-neutral-50 dark:border-white/10 last:border-b"
            >
              <div className="py-4 md:py-5 flex flex-col md:flex-row md:items-center gap-3 md:gap-0 cursor-pointer">
                {/* Number */}
                <span
                  className={`text-sm font-black w-16 shrink-0 ${
                    service.color === "accent"
                      ? "text-accent-200"
                      : "text-primary-200"
                  }`}
                >
                  {service.num}
                </span>

                {/* Title — takes up space, slides on hover */}
                <h4 className="text-xl md:text-2xl font-black tracking-tight flex-1 group-hover:translate-x-3 transition-transform duration-500 ease-out text-neutral-600 dark:text-white">
                  {service.title}
                </h4>

                {/* Description — fades in on hover (desktop) */}
                <p className="text-neutral-300 dark:text-neutral-200 text-base font-medium md:max-w-xs md:text-right md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500">
                  {service.description}
                </p>

                {/* Arrow */}
                <span className="hidden md:flex items-center justify-center w-12 h-12 ml-8 shrink-0 rounded-full border border-neutral-50 dark:border-white/10 group-hover:border-neutral-100 dark:group-hover:border-white/30 group-hover:bg-neutral-50 dark:group-hover:bg-white/5 transition-all duration-500">
                  <svg
                    className="w-5 h-5 -rotate-45 group-hover:rotate-0 transition-transform duration-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                    />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
