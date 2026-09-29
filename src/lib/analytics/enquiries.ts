import { GA_ID, isPublicAnalyticsLocation } from "./config";

type Attribution = { landingPage: string; submissionPage: string; referrerHost: string };
const key = "waglogy-enquiry-entry";

// Keep only public page paths and referrer host, never query strings or form data.
export function getEnquiryAttribution(): Attribution | undefined {
  if (typeof window === "undefined") return undefined;
  const submissionPage = window.location.pathname.slice(0, 500);
  let referrerHost = "";
  try { referrerHost = document.referrer ? new URL(document.referrer).hostname : ""; } catch {}
  let entry = { landingPage: submissionPage, referrerHost };
  try {
    const saved = sessionStorage.getItem(key);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (typeof parsed.landingPage === "string" && typeof parsed.referrerHost === "string") entry = parsed;
    } else sessionStorage.setItem(key, JSON.stringify(entry));
  } catch { /* Attribution must never prevent an enquiry. */ }
  return { ...entry, submissionPage };
}

export function recordEvent(event: "waglogy_enquiry_success" | "waglogy_whatsapp_click" | "waglogy_phone_click") {
  if (typeof window === "undefined" || !isPublicAnalyticsLocation(window.location.hostname, window.location.pathname)) return;
  try {
    const target = window as typeof window & { dataLayer?: unknown[] };
    target.dataLayer = target.dataLayer || [];
    // Queue a Google tag command directly, including before the tag has loaded.
    // Do not also push a GTM custom event: that can count the same action twice.
    function gtag(...args: unknown[]) {
      void args;
      // Google tag commands use an Arguments object, not a GTM event object.
      // eslint-disable-next-line prefer-rest-params
      target.dataLayer!.push(arguments);
    }
    gtag("event", event, {
      send_to: GA_ID,
      page_path: window.location.pathname,
    });
  } catch { /* Analytics must not interfere with the customer action. */ }
}

export function recordEnquiry() { recordEvent("waglogy_enquiry_success"); }
