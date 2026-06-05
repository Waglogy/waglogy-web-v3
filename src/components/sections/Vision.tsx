const steps = [
  {
    num: "01",
    title: "Frictionless Launch.",
    description:
      "We work with minimal upfront contracts. Our goal is to get your MVP out there instantly so you can start capturing market share while others are still planning.",
    color: "neutral" as const,
  },
  {
    num: "02",
    title: "Behavioral Interfaces.",
    description:
      "Pretty designs don't sell; psychology does. We architect user experiences based on cognitive behavior, seamlessly guiding visitors to the conversion point.",
    color: "neutral" as const,
  },
  {
    num: "03",
    title: "Active Monitoring.",
    description:
      "Once live, we don't guess. We deploy advanced heatmaps and session tracking to watch exactly how users interact with your brand, identifying leaks in your funnel.",
    color: "primary" as const,
  },
  {
    num: "04",
    title: "Radical Transparency.",
    description:
      "No confusing jargon. You receive clear, monthly performance analyses showing exactly what changed, why it matters, and how it impacts your bottom line.",
    color: "accent" as const,
  },
];

export default function Vision() {
  return (
    <section id="vision" className="w-full py-14">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-accent-200 mb-2">
              How we work
            </p>
            <h2 className="text-3xl md:text-5xl font-black text-neutral-600 dark:text-white tracking-tight">
              Our Vision &amp; Process
            </h2>
          </div>
          <p className="text-neutral-300 dark:text-neutral-100 text-base font-medium max-w-sm">
            We don&apos;t believe in launch-and-abandon. We believe in
            continuous optimization.
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {steps.map((step) => {
            const bgClass =
              step.color === "primary"
                ? "bg-primary-50 dark:bg-primary-600 border-primary-100 dark:border-primary-500"
                : step.color === "accent"
                  ? "bg-accent-50 dark:bg-accent-600 border-accent-100 dark:border-accent-500"
                  : "bg-white dark:bg-neutral-500 border-neutral-50 dark:border-neutral-500";

            const numClass =
              step.color === "primary"
                ? "text-primary-200"
                : step.color === "accent"
                  ? "text-accent-200"
                  : "text-neutral-100 dark:text-neutral-400";

            const titleClass =
              step.color === "primary"
                ? "text-primary-500 dark:text-primary-100"
                : step.color === "accent"
                  ? "text-accent-400 dark:text-accent-100"
                  : "text-neutral-600 dark:text-white";

            return (
              <div
                key={step.num}
                className={`group relative rounded-2xl border p-8 overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-lg ${bgClass}`}
              >
                {/* Large faded number in background */}
                <span
                  className={`absolute -top-4 -right-2 text-[8rem] font-black leading-none opacity-[0.06] pointer-events-none select-none ${numClass}`}
                >
                  {step.num}
                </span>

                <div className="relative z-10">
                  <span className={`text-sm font-black ${numClass}`}>
                    {step.num}
                  </span>
                  <h3
                    className={`text-xl md:text-2xl font-black tracking-tight mt-2 mb-3 ${titleClass}`}
                  >
                    {step.title}
                  </h3>
                  <p className="text-neutral-300 dark:text-neutral-100 text-sm font-medium leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
