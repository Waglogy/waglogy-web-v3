/* ── Layered "stack" backdrop ──
   Renders two offset cards peeking behind the main card, giving the
   stacked-paper effect used across Process, Hero, Services and Team cards.
   Place inside a `group relative pt-3` wrapper, before a `relative z-10` card. */
export default function StackBackdrop({ radius = "rounded-[20px]" }: { radius?: string }) {
  return (
    <>
      {/* Back card 2 — furthest */}
      <div
        className={`pointer-events-none absolute inset-x-5 top-0 bottom-2 ${radius} bg-white/50 dark:bg-[#0F172A]/40 border border-[#E2E8F0]/40 dark:border-[#334155]/25 -translate-y-3 rotate-[1deg] origin-bottom transition-all duration-500 group-hover:-translate-y-[18px] group-hover:rotate-[1.5deg]`}
      />
      {/* Back card 1 — nearest */}
      <div
        className={`pointer-events-none absolute inset-x-3 top-0 bottom-1 ${radius} bg-white/70 dark:bg-[#0F172A]/60 border border-[#E2E8F0]/60 dark:border-[#334155]/40 -translate-y-1.5 rotate-[0.5deg] origin-bottom transition-all duration-500 group-hover:-translate-y-2.5`}
      />
    </>
  );
}
