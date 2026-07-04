"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Fixed header is 72px (64px when scrolled) — leave a little breathing room. */
const HEADER_OFFSET = 80;

/**
 * Scrolls to the URL hash target after navigation, accurately.
 *
 * Next's App Router doesn't reliably scroll to an anchor when you land on a
 * page from another route (footer link `/#faq` from `/about`). Even when it
 * does, content above the target (images, fonts, reveal animations) finishes
 * loading *after* the scroll and pushes the target down — so a single jump
 * lands in the wrong place.
 *
 * This waits for the target to exist, scrolls to a header-adjusted position,
 * then re-corrects a few times as the layout settles. It bails the moment the
 * user takes over scrolling.
 */
export default function HashScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash || hash.length < 2) return;

    const id = decodeURIComponent(hash.slice(1));
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const targetTop = (el: HTMLElement) =>
      el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;

    const cancel = () => {
      cancelled = true;
    };
    // Stop correcting the instant the user scrolls themselves.
    window.addEventListener("wheel", cancel, { passive: true, once: true });
    window.addEventListener("touchstart", cancel, { passive: true, once: true });
    window.addEventListener("keydown", cancel, { once: true });

    let attempts = 0;
    const run = () => {
      if (cancelled) return;
      const el = document.getElementById(id);
      if (!el) {
        if (attempts++ < 20) timers.push(setTimeout(run, 100));
        return;
      }
      // Initial smooth scroll…
      window.scrollTo({ top: targetTop(el), behavior: "smooth" });
      // …then correct for late layout shifts (images/fonts/reveal animations).
      [250, 550, 900, 1300].forEach((delay) => {
        timers.push(
          setTimeout(() => {
            if (cancelled) return;
            const want = targetTop(el);
            if (Math.abs(window.scrollY - want) > 4) {
              window.scrollTo({ top: want, behavior: "auto" });
            }
          }, delay)
        );
      });
    };

    timers.push(setTimeout(run, 60));

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchstart", cancel);
      window.removeEventListener("keydown", cancel);
    };
  }, [pathname]);

  return null;
}
