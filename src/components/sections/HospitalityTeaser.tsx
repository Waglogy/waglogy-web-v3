import Link from "next/link";
import { FINDINGS } from "@/components/hospitality/content";

const jakarta = { fontFamily: "var(--font-jakarta), sans-serif" };

// Error/expired links (first finding) + no website at all (second finding).
const withoutWebsite = Number(FINDINGS.items[0].n) + Number(FINDINGS.items[1].n);

/** Homepage route to /hospitality, led by our own survey of Sikkim properties. */
export default function HospitalityTeaser() {
  return (
    <section id="hotels" className="w-full bg-bg dark:bg-navy py-20 md:py-28">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 lg:items-center">
        <p className="lg:col-span-5 text-navy dark:text-white" style={jakarta}>
          <span className="block text-[88px] md:text-[128px] font-extrabold leading-none tracking-[-0.05em] text-primary dark:text-primary-light">
            {withoutWebsite}
            <span className="text-[40px] md:text-[56px] tracking-[-0.03em] text-navy dark:text-white"> of {FINDINGS.checked}</span>
          </span>
          <span className="mt-4 block max-w-[24ch] text-[18px] md:text-[20px] font-semibold leading-[1.45]">
            Sikkim hotels and homestays we checked had no working website.
          </span>
        </p>
        <div className="lg:col-span-7">
          <h2 className="text-[32px] sm:text-[42px] md:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.06] text-navy dark:text-white" style={jakarta}>
            Run a hotel or homestay? Get booked directly.
          </h2>
          <p className="mt-5 max-w-[560px] text-[16px] md:text-[17px] leading-[1.75] text-body dark:text-[#CBD5E1]">
            We build hotel websites, fix Google Maps listings and set up WhatsApp enquiries, so
            guests can find you and book without a commission. We work with properties across
            Sikkim.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-7">
            <Link
              href="/hospitality#free-check"
              className="inline-flex h-[54px] items-center justify-center rounded-full bg-primary px-8 text-[15px] font-semibold text-white transition-colors hover:bg-primary-dark"
            >
              Check my property for free
            </Link>
            <Link
              href="/hospitality"
              className="text-center text-[15px] font-semibold text-primary dark:text-primary-light hover:underline"
            >
              See how it works
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
