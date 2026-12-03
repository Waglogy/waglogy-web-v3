import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export type LegalSection = { heading: string; paragraphs?: string[]; list?: string[] };

const jakarta = { fontFamily: "var(--font-jakarta), sans-serif" };

/** Plain reading layout shared by the privacy policy and the terms. */
export default function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <Header />
      <main className="flex-1 bg-bg dark:bg-navy pt-[72px]">
        <article className="mx-auto max-w-[760px] px-5 md:px-8 py-16 md:py-24">
          <h1 className="text-[38px] md:text-[54px] font-extrabold leading-[1.05] tracking-[-0.03em] text-navy dark:text-white" style={jakarta}>
            {title}
          </h1>
          <p className="mt-4 text-[14px] text-muted dark:text-[#94A3B8]">Last updated: {updated}</p>
          <p className="mt-8 text-[18px] leading-[1.75] text-navy dark:text-white">{intro}</p>
          {sections.map((s) => (
            <section key={s.heading} className="mt-11">
              <h2 className="text-[22px] md:text-[26px] font-extrabold tracking-[-0.02em] text-navy dark:text-white" style={jakarta}>
                {s.heading}
              </h2>
              {s.paragraphs?.map((p) => (
                <p key={p} className="mt-4 text-[16px] leading-[1.8] text-body dark:text-[#CBD5E1]">{p}</p>
              ))}
              {s.list && (
                <ul className="mt-4 list-disc space-y-2 pl-5 text-[16px] leading-[1.75] text-body dark:text-[#CBD5E1] marker:text-muted dark:marker:text-[#94A3B8]">
                  {s.list.map((item) => <li key={item}>{item}</li>)}
                </ul>
              )}
            </section>
          ))}
        </article>
      </main>
      <Footer />
    </>
  );
}
