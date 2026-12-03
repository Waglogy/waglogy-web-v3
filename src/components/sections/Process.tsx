const steps = [
  { title: "Discover", duration: "1–2 days", description: "We learn how your business works and agree on what to build first." },
  { title: "Prototype", duration: "Within days", description: "You get something to click through before we build the real thing." },
  { title: "Build", duration: "2–5 weeks", description: "We write and review the code, and show you progress every week." },
  { title: "Launch", duration: "1–2 days", description: "We put it live, test it and make sure enquiries reach you." },
  { title: "Evolve", duration: "Ongoing", description: "We keep it updated and improve it based on how people use it." },
];

const jakarta = { fontFamily: "var(--font-jakarta), sans-serif" };

export default function Process() {
  return (
    <section id="process" className="w-full bg-bg dark:bg-navy py-20 md:py-28">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <h2 className="text-[32px] sm:text-[42px] md:text-[48px] font-extrabold text-navy dark:text-white tracking-[-0.03em] leading-[1.06]" style={jakarta}>
          How a project <span className="text-primary dark:text-primary-light">moves.</span>
        </h2>
        <ol className="mt-10 md:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-x-8">
          {steps.map((step) => (
            <li key={step.title} className="border-t border-border dark:border-[#334155] py-6">
              <h3 className="text-[19px] font-extrabold text-navy dark:text-white" style={jakarta}>{step.title}</h3>
              <p className="mt-1 text-[13px] font-semibold text-primary dark:text-primary-light">{step.duration}</p>
              <p className="mt-3 text-[14.5px] leading-[1.65] text-body dark:text-[#CBD5E1]">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
