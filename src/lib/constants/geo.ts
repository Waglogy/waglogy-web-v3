// Geo-centric constants for location-based content delivery
// Used with Next.js middleware and geo headers

export const DEFAULT_LOCALE = "en";

export const SUPPORTED_REGIONS = [
  { code: "IN", name: "India", locale: "en-IN" },
  { code: "US", name: "United States", locale: "en-US" },
  { code: "NP", name: "Nepal", locale: "en-NP" },
  // Add more regions as needed
] as const;

export type RegionCode = (typeof SUPPORTED_REGIONS)[number]["code"];
