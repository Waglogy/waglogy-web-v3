import type { Metadata } from "next";
import { sharedOpenGraph } from "@/lib/seo/og";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import RelatedGuides from "@/components/insights/RelatedGuides";
import AuditForm from "@/components/hospitality/AuditForm";
import JsonLdScript from "@/components/seo/JsonLdScript";
import { breadcrumbSchema, faqPageSchema, serviceSchema } from "@/lib/seo/schema";
import {
  WHATSAPP_NUMBER, WHATSAPP_TEXT, PROOF, ADMIN_SCREENSHOT, FINDINGS, pillars,
  packages, guarantees, foundingOffer, hospitalityFaqs,
} from "@/components/hospitality/content";

export const metadata: Metadata = {
  title: "Hotel & Homestay Websites in Sikkim",
  description:
    "Waglogy is a Gangtok team helping hotels and homestays across Sikkim get direct bookings: your own website, a fixed Google Maps listing, weekly reviews, a WhatsApp assistant and visibility in AI search.",
  keywords: [
    "hotel website Sikkim", "homestay website Gangtok", "hotel marketing Gangtok",
    "homestay marketing Sikkim", "Google Business Profile hotel Sikkim",
    "AI search visibility hotel", "direct booking website homestay", "hotel website North Sikkim",
  ],
  alternates: { canonical: "https://waglogy.com/hospitality" },
  openGraph: {
    ...sharedOpenGraph,
    title: "Hotel & homestay websites in Sikkim — Waglogy",
    description: "We checked 20 hotels and homestays across Sikkim. 18 had no working website. Here’s what we do about it.",
    url: "https://waglogy.com/hospitality",
  },
};

type Project = { slug: string; title: string; heroImage?: string; image?: string; liveUrl?: string; isPublished?: boolean };

async function getProjects(): Promise<Record<string, Project>> {
  const base = process.env.NEXT_PUBLIC_API_URL ?? "https://api.waglogy.com";
  try {
    const res = await fetch(`${base}/api/v1/projects?limit=100`, { next: { revalidate: 300 }, signal: AbortSignal.timeout(5000) });
    if (!res.ok) return {};
    const json = await res.json();
    const all: Project[] = Array.isArray(json.data) ? json.data : [];
    return Object.fromEntries(all.filter((p) => p.isPublished !== false).map((p) => [p.slug, p]));
  } catch {
    return {};
  }
}

const jakarta = { fontFamily: "var(--font-jakarta), sans-serif" } as const;
const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_TEXT)}`;
const founders = [
  { name: "Bhupesh Sharma", image: "/images/carosel.png" },
  { name: "Avishek Adhikari", image: "/images/avishek.png" },
  { name: "Roshan Chhetri", image: "/images/roshan.png" },
];
const wrap = "max-w-[1280px] mx-auto px-5 md:px-10 lg:px-12";
const label = "text-[11px] md:text-[12px] font-semibold tracking-[0.16em] uppercase text-muted dark:text-[#94A3B8]";
const h2 = "text-[30px] sm:text-[42px] md:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.05] text-navy dark:text-white";

/** Browser-window frame so a screenshot reads as "a real website". */
function BrowserFrame({ url, children }: { url: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border border-border dark:border-[#334155] bg-white dark:bg-[#1E293B] shadow-[0_20px_60px_-20px_rgba(15,23,42,0.25)]">
      <div className="flex items-center gap-2 border-b border-border dark:border-[#334155] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#E2E8F0] dark:bg-[#334155]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#E2E8F0] dark:bg-[#334155]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#E2E8F0] dark:bg-[#334155]" />
        <span className="ml-3 truncate text-[12px] text-muted dark:text-[#94A3B8]">{url}</span>
      </div>
      {children}
    </div>
  );
}

export default async function HospitalityPage() {
  const projects = await getProjects();
  const proof = PROOF.map((p) => ({ ...p, project: projects[p.slug] })).filter((p) => p.project);

  return (
    <>
      <JsonLdScript
        schema={[
          serviceSchema({
            name: "Hotel & Homestay Websites in Sikkim",
            description: String(metadata.description),
            slug: "hospitality",
            path: "/hospitality",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Hotels & Homestays", path: "/hospitality" },
          ]),
          faqPageSchema(hospitalityFaqs),
        ]}
      />
      <Header />
      <main className="flex flex-1 flex-col pt-[72px] bg-bg dark:bg-navy">
        {/* ── Hero: editorial headline + founders' note ── */}
        <section className="border-b border-border dark:border-[#1E293B]">
          <div className={`${wrap} pt-10 md:pt-16 pb-14 md:pb-20`}>
            <p className={`${label} mb-6`} style={jakarta}>For hotels &amp; homestays in Sikkim</p>
            <h1 className="max-w-[17ch] text-[40px] sm:text-[60px] lg:text-[76px] font-extrabold tracking-[-0.035em] leading-[1.0] text-navy dark:text-white" style={jakarta}>
              Your guests are searching. <span className="text-primary">Most can&apos;t find you.</span>
            </h1>

            <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <p className="max-w-[560px] text-[17px] md:text-[19px] leading-[1.7] text-body dark:text-[#CBD5E1]">
                  Travellers now plan on Google Maps and ask ChatGPT where to stay. We make sure your property shows up — and that the booking comes to your WhatsApp, not a booking site.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
                  <a href="#free-check" className="inline-flex h-[54px] items-center justify-center rounded-full bg-primary px-8 text-[15px] font-semibold text-white shadow-[0_10px_30px_rgba(37,99,235,0.22)] transition hover:bg-primary-dark">
                    Check my property — free
                  </a>
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex h-[54px] items-center justify-center rounded-full border border-border dark:border-[#334155] px-8 text-[15px] font-semibold text-navy dark:text-white transition hover:border-primary/50">
                    Talk to us on WhatsApp
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-border lg:pl-8 dark:lg:border-[#334155]">
                <p className={`${label} mb-5`} style={jakarta}>What we found this week</p>
                <blockquote className="text-[18px] md:text-[20px] font-medium leading-[1.6] text-navy dark:text-white">
                  <span className="text-primary">“</span>We looked up {FINDINGS.checked} hotels and homestays across Sikkim. Lovely places, great reviews — and almost none of them could be booked directly online.<span className="text-primary">”</span>
                </blockquote>
                <div className="mt-7 flex items-center gap-3.5">
                  <div className="flex -space-x-3">
                    {founders.map((f) => (
                      <span key={f.name} className="relative h-11 w-11 overflow-hidden rounded-full bg-neutral-100 ring-2 ring-white dark:bg-[#1E293B] dark:ring-navy">
                        <Image src={f.image} alt={f.name} fill sizes="44px" className="object-cover" />
                      </span>
                    ))}
                  </div>
                  <div>
                    <p className="text-[14px] font-bold leading-tight text-navy dark:text-white">Bhupesh, Avishek &amp; Roshan</p>
                    <p className="text-[12.5px] text-muted dark:text-[#94A3B8]">Waglogy, Gangtok</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Findings: big numbers, no cards ── */}
        <section className="bg-bg-secondary dark:bg-[#0B1120]">
          <div className={`${wrap} py-16 md:py-24`}>
            <h2 className={`${h2} max-w-[20ch]`} style={jakarta}>
              Of {FINDINGS.checked} properties we checked:
            </h2>
            <dl className="mt-12 grid grid-cols-1 border-t border-border dark:border-[#334155] md:grid-cols-2">
              {FINDINGS.items.map((f, i) => (
                <div key={f.n + f.text} className={`flex gap-6 border-b border-border py-8 dark:border-[#334155] ${i % 2 === 0 ? "md:border-r md:pr-10" : "md:pl-10"}`}>
                  <dt className="w-[2.2ch] shrink-0 text-[64px] md:text-[80px] font-extrabold leading-none tracking-[-0.04em] text-primary" style={jakarta}>{f.n}</dt>
                  <dd className="pt-2 text-[17px] md:text-[19px] leading-[1.5] text-navy dark:text-white">{f.text}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 max-w-[640px] text-[14px] text-muted dark:text-[#94A3B8]">{FINDINGS.footnote}</p>
          </div>
        </section>

        {/* ── Real work: two hotel sites, big ── */}
        {proof.length > 0 && (
          <section>
            <div className={`${wrap} py-16 md:py-24`}>
              <p className={`${label} mb-4`} style={jakarta}>Hotels we&apos;ve built for</p>
              <h2 className={`${h2} max-w-[18ch]`} style={jakarta}>Two hotels. Gangtok and Lachung.</h2>
              <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-2">
                {proof.map(({ slug, place, project }) => {
                  const shot = project!.heroImage || project!.image;
                  const host = project!.liveUrl ? project!.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "") : project!.title;
                  return (
                    <figure key={slug}>
                      <a href={project!.liveUrl || `/projects/${slug}`} target={project!.liveUrl ? "_blank" : undefined} rel="noopener noreferrer" className="block transition hover:-translate-y-1">
                        <BrowserFrame url={host}>
                          {shot && (
                            <div className="relative aspect-[16/10]">
                              <Image src={shot} alt={`${project!.title} website, built by Waglogy`} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover object-top" />
                            </div>
                          )}
                        </BrowserFrame>
                      </a>
                      <figcaption className="mt-4 flex items-baseline justify-between gap-4">
                        <span className="text-[18px] font-bold text-navy dark:text-white" style={jakarta}>{project!.title}</span>
                        <span className="text-[14px] text-muted dark:text-[#94A3B8]">{place}</span>
                      </figcaption>
                    </figure>
                  );
                })}
              </div>

              {/* Admin panel — owners edit their own site */}
              <div className="mt-20 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <h3 className="text-[26px] md:text-[32px] font-extrabold leading-[1.15] tracking-[-0.02em] text-navy dark:text-white" style={jakarta}>
                    Change a price or a photo yourself. No calling us.
                  </h3>
                  <p className="mt-4 text-[16px] leading-[1.7] text-body dark:text-[#CBD5E1]">Every site comes with a simple admin panel — rooms, prices, photos, offers, contact details.</p>
                </div>
                <div className="lg:col-span-8">
                  <BrowserFrame url="jewelhimalayanheights.com/admin">
                    <div className="relative aspect-[16/10]">
                      <Image src={ADMIN_SCREENSHOT} alt="Jewel Himalayan Heights website admin panel, built by Waglogy" fill sizes="(max-width: 1024px) 100vw, 66vw" className="object-cover object-top" />
                    </div>
                  </BrowserFrame>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ── Commission: one honest bar ── */}
        <section className="bg-bg-secondary dark:bg-[#0B1120]">
          <div className={`${wrap} py-16 md:py-24 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center`}>
            <div className="lg:col-span-5">
              <h2 className={h2} style={jakarta}>Same guest. ₹600 less.</h2>
              <p className="mt-5 text-[17px] leading-[1.7] text-body dark:text-[#CBD5E1]">A ₹3,000 night booked through a booking site at 20% commission. Booked on your WhatsApp, you keep all of it.</p>
            </div>
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="mb-2 text-[14px] font-semibold text-muted dark:text-[#94A3B8]">Through a booking site</p>
                <div className="flex h-14 overflow-hidden rounded-lg text-[15px] font-semibold">
                  <div className="flex w-4/5 items-center bg-navy px-4 text-white dark:bg-white dark:text-navy">₹2,400 to you</div>
                  <div className="flex w-1/5 items-center justify-center bg-[#E2E8F0] text-navy dark:bg-[#334155] dark:text-white">₹600</div>
                </div>
              </div>
              <div>
                <p className="mb-2 text-[14px] font-semibold text-muted dark:text-[#94A3B8]">Direct, on your WhatsApp</p>
                <div className="flex h-14 items-center rounded-lg bg-primary px-4 text-[15px] font-semibold text-white">₹3,000 to you</div>
              </div>
            </div>
          </div>
        </section>

        {/* ── What we do: numbered list ── */}
        <section>
          <div className={`${wrap} py-16 md:py-24`}>
            <h2 className={`${h2} max-w-[16ch]`} style={jakarta}>What we actually do</h2>
            <ol className="mt-12 grid grid-cols-1 border-t border-border dark:border-[#334155] md:grid-cols-2">
              {pillars.map((p, i) => (
                <li key={p.title} className={`flex gap-6 border-b border-border py-7 dark:border-[#334155] ${i % 2 === 0 ? "md:border-r md:pr-10" : "md:pl-10"}`}>
                  <span className="pt-1 font-mono text-[13px] text-muted dark:text-[#94A3B8]">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-[19px] font-bold text-navy dark:text-white" style={jakarta}>{p.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-[1.6] text-body dark:text-[#CBD5E1]">{p.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── Pricing: a plain table ── */}
        <section id="packages" className="scroll-mt-24 bg-bg-secondary dark:bg-[#0B1120]">
          <div className={`${wrap} py-16 md:py-24`}>
            <h2 className={h2} style={jakarta}>Prices</h2>
            <p className="mt-4 max-w-[560px] text-[16px] text-body dark:text-[#CBD5E1]">A one-time setup, then a monthly plan. The domain and Google listing are always in your name.</p>

            <div className="mt-10 overflow-x-auto">
              <table className="w-full min-w-[720px] border-collapse text-left">
                <thead>
                  <tr className="border-b-2 border-navy dark:border-white">
                    <th className="py-3 pr-4 text-[13px] font-semibold text-muted dark:text-[#94A3B8]">Plan</th>
                    <th className="py-3 pr-4 text-[13px] font-semibold text-muted dark:text-[#94A3B8]">For</th>
                    <th className="py-3 pr-4 text-[13px] font-semibold text-muted dark:text-[#94A3B8]">Setup</th>
                    <th className="py-3 pr-4 text-[13px] font-semibold text-muted dark:text-[#94A3B8]">Monthly</th>
                    <th className="py-3 text-[13px] font-semibold text-muted dark:text-[#94A3B8]">Includes</th>
                  </tr>
                </thead>
                <tbody>
                  {packages.map((p) => (
                    <tr key={p.name} className="border-b border-border align-top dark:border-[#334155]">
                      <td className="py-6 pr-4 text-[18px] font-extrabold text-navy dark:text-white" style={jakarta}>{p.name}</td>
                      <td className="py-6 pr-4 text-[14px] text-body dark:text-[#CBD5E1]">{p.forWho}</td>
                      <td className="py-6 pr-4 text-[16px] font-semibold text-navy dark:text-white whitespace-nowrap">{p.setup}</td>
                      <td className="py-6 pr-4 text-[16px] font-semibold text-navy dark:text-white whitespace-nowrap">{p.monthly}<span className="block text-[12px] font-normal text-muted dark:text-[#94A3B8]">{p.term}</span></td>
                      <td className="py-6 text-[14px] leading-[1.6] text-body dark:text-[#CBD5E1]">{p.features.join(" · ")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
              <p className="text-[15px] leading-[1.7] text-body dark:text-[#CBD5E1]">
                <span className="font-bold text-navy dark:text-white">{foundingOffer.title}.</span> {foundingOffer.body}
              </p>
              <p className="text-[15px] leading-[1.7] text-body dark:text-[#CBD5E1]">
                <span className="font-bold text-navy dark:text-white">Off-season.</span> Pay yearly in peak season and get two months free — nothing to pay during the monsoon.
              </p>
            </div>
          </div>
        </section>

        {/* ── Commitments ── */}
        <section>
          <div className={`${wrap} py-16 md:py-24`}>
            <h2 className={`${h2} max-w-[18ch]`} style={jakarta}>What we commit to</h2>
            <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
              {guarantees.map((g) => (
                <div key={g.title} className="border-t-2 border-navy pt-5 dark:border-white">
                  <h3 className="text-[20px] font-bold text-navy dark:text-white" style={jakarta}>{g.title}</h3>
                  <p className="mt-2 text-[15px] leading-[1.6] text-body dark:text-[#CBD5E1]">{g.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Free check ── */}
        <section id="free-check" className="scroll-mt-24 bg-bg-secondary dark:bg-[#0B1120]">
          <div className={`${wrap} py-16 md:py-24 grid grid-cols-1 gap-10 lg:grid-cols-12`}>
            <div className="lg:col-span-5">
              <h2 className={h2} style={jakarta}>Send us your property.</h2>
              <p className="mt-5 text-[17px] leading-[1.7] text-body dark:text-[#CBD5E1]">
                One of us will look it up the way a guest would — Google, Maps, ChatGPT — and WhatsApp you what we find within 24 hours. Free, and no obligation.
              </p>
              <p className="mt-6 text-[15px] text-muted dark:text-[#94A3B8]">
                Rather talk?{" "}
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary hover:underline">Message us on WhatsApp</a>
                {" "}or see our{" "}
                <Link href="/projects" className="font-semibold text-primary hover:underline">other work</Link>.
              </p>
            </div>
            <div className="lg:col-span-7">
              <AuditForm />
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section>
          <div className={`${wrap} py-16 md:py-24`}>
            <h2 className={h2} style={jakarta}>Questions owners ask us</h2>
            <div className="mt-10 max-w-[860px] border-t border-border dark:border-[#334155]">
              {hospitalityFaqs.map((f) => (
                <details key={f.question} className="group border-b border-border py-6 dark:border-[#334155]">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-[18px] font-semibold text-navy dark:text-white">
                    {f.question}
                    <span className="text-[22px] leading-none text-muted transition group-open:rotate-45 dark:text-[#94A3B8]">+</span>
                  </summary>
                  <p className="mt-3 max-w-[720px] text-[15px] leading-[1.7] text-body dark:text-[#CBD5E1]">{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <RelatedGuides categories={["Hotels & Homestays"]} heading="Free guides for hotel and homestay owners" limit={6} />
      </main>
      <Footer />
    </>
  );
}
