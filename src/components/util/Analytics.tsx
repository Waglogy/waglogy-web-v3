"use client";

import { useSyncExternalStore } from "react";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import { GA_ID, GTM_ID } from "@/lib/analytics/config";

const subscribe = () => () => {};
const isProductionHost = () => ["waglogy.com", "www.waglogy.com"].includes(window.location.hostname);
const serverSnapshot = () => false;

export default function Analytics() {
  const enabled = useSyncExternalStore(subscribe, isProductionHost, serverSnapshot);
  if (!enabled) return null;
  return <><GoogleTagManager gtmId={GTM_ID} /><GoogleAnalytics gaId={GA_ID} /></>;
}
