// Pipeline order matters — the board / filters render in this sequence.
export const LEAD_STATUSES = [
  "new",
  "contacted",
  "qualified",
  "proposal",
  "negotiation",
  "won",
  "lost",
  "on-hold",
] as const;

export type LeadStatus = (typeof LEAD_STATUSES)[number];

export const LEAD_SOURCES = [
  "website",
  "referral",
  "social",
  "cold-outreach",
  "ad",
  "event",
  "other",
] as const;

export type LeadSource = (typeof LEAD_SOURCES)[number];

export const LEAD_PRIORITIES = ["hot", "warm", "cold"] as const;

export type LeadPriority = (typeof LEAD_PRIORITIES)[number];

// Standard offerings a lead can be interested in (mirrors the Clients module).
export const SERVICE_PRESETS = [
  "AI-Powered Workflows",
  "Custom Software",
  "Web Development",
  "Hosting & Infrastructure",
  "UI/UX Design",
  "Consultancy",
  "Business Email",
];

export interface Lead {
  _id: string;
  name: string;
  company?: string;
  email?: string;
  phone?: string;
  source: LeadSource;
  service?: string;
  value: number;
  priority: LeadPriority;
  status: LeadStatus;
  assignedTo?: string;
  nextFollowUpDate?: string | null;
  notes?: string;
  convertedClientId?: string | null;
  convertedAt?: string | null;
  isConverted?: boolean;
  createdAt: string;
}

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function fmtINR(n: number): string {
  return inr.format(n || 0);
}

export const STATUS_STYLES: Record<LeadStatus, string> = {
  new: "bg-sky-50 dark:bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-200 dark:border-sky-500/25",
  contacted: "bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-500/25",
  qualified: "bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-500/25",
  proposal: "bg-violet-50 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-200 dark:border-violet-500/25",
  negotiation: "bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-500/25",
  won: "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/25",
  lost: "bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 border-red-200 dark:border-red-500/25",
  "on-hold": "bg-neutral-100 dark:bg-neutral-600 text-neutral-400 dark:text-neutral-200 border-neutral-200 dark:border-neutral-500",
};

export const PRIORITY_STYLES: Record<LeadPriority, string> = {
  hot: "bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400",
  warm: "bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400",
  cold: "bg-sky-50 dark:bg-sky-500/10 text-sky-600 dark:text-sky-400",
};

/** Whole days from now until `date` (negative = past). */
export function daysUntil(date?: string | null): number | null {
  if (!date) return null;
  const ms = new Date(date).getTime() - Date.now();
  return Math.ceil(ms / (1000 * 60 * 60 * 24));
}

/** A colour + short label describing how urgent a follow-up is. */
export function followUpBadge(date?: string | null): { label: string; cls: string } | null {
  const d = daysUntil(date);
  if (d === null) return null;
  const dateLabel = new Date(date as string).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  if (d < 0) return { label: `Overdue · ${dateLabel}`, cls: "bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400" };
  if (d === 0) return { label: `Today · ${dateLabel}`, cls: "bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400" };
  if (d <= 3) return { label: `${d}d · ${dateLabel}`, cls: "bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400" };
  return { label: `Follow-up ${dateLabel}`, cls: "bg-neutral-100 dark:bg-neutral-600 text-neutral-400 dark:text-neutral-200" };
}

export function toDateInput(date?: string | null): string {
  if (!date) return "";
  return new Date(date).toISOString().slice(0, 10);
}
