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

export function recordEvent(event: "waglogy_enquiry_success" | "waglogy_whatsapp_click") {
  try {
    const target = window as typeof window & { dataLayer?: Record<string, unknown>[] };
    target.dataLayer = target.dataLayer || [];
    target.dataLayer.push({ event, page_path: window.location.pathname });
  } catch { /* Analytics must not interfere with the customer action. */ }
}

export function recordEnquiry() { recordEvent("waglogy_enquiry_success"); }
