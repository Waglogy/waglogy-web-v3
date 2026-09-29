"use client";

import { useEffect } from "react";
import { getEnquiryAttribution, recordEvent } from "@/lib/analytics/enquiries";

export default function EnquiryTracking() {
  useEffect(() => {
    if (window.location.pathname.startsWith("/mission-control")) return;
    getEnquiryAttribution();
    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      const url = new URL(link.href);
      if (["wa.me", "api.whatsapp.com", "web.whatsapp.com"].includes(url.hostname)) {
        recordEvent("waglogy_whatsapp_click");
      } else if (url.protocol === "tel:") {
        recordEvent("waglogy_phone_click");
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
