export const CLIENT_STATUSES = [
  "active",
  "inactive",
  "pending",
  "completed",
  "on-hold",
  "cancelled",
] as const;

export type ClientStatus = (typeof CLIENT_STATUSES)[number];

// Our standard offerings (from the marketing site). Custom services can be
// added on top of these per client.
export const SERVICE_PRESETS = [
  "AI-Powered Workflows",
  "Custom Software",
  "Web Development",
  "Hosting & Infrastructure",
  "UI/UX Design",
  "Consultancy",
  "Business Email",
];

export interface DomainRecord {
  _id?: string;
  name?: string;
  registrar?: string;
  registeredOn?: string;
  expiresOn?: string;
  autoRenew?: boolean;
}

export interface HostingRecord {
  _id?: string;
  provider?: string;
  plan?: string;
  startedOn?: string;
  expiresOn?: string;
  autoRenew?: boolean;
}

export interface Client {
  _id: string;
  name: string;
  contactPerson?: string;
  email?: string;
  phone?: string;
  address?: string;
  services: string[];
  projectName?: string;
  projectDetails?: string;
  domains: DomainRecord[];
  hosting: HostingRecord[];
  revenue: number;
  startDate?: string;
  endDate?: string;
  status: ClientStatus;
  notes?: string;
  nextRenewal?: string | null;
  createdAt: string;
}

export interface RenewalItem {
  clientId: string;
  clientName: string;
  kind: "domain" | "hosting";
  label?: string;
  provider?: string;
  expiresOn: string;
  autoRenew?: boolean;
  overdue: boolean;
}

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function fmtINR(n: number): string {
  return inr.format(n || 0);
}

export const STATUS_STYLES: Record<ClientStatus, string> = {
  active: "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/25",
  pending: "bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-500/25",
  "on-hold": "bg-violet-50 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-200 dark:border-violet-500/25",
  completed: "bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-500/25",
  inactive: "bg-neutral-100 dark:bg-neutral-600 text-neutral-400 dark:text-neutral-200 border-neutral-200 dark:border-neutral-500",
  cancelled: "bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 border-red-200 dark:border-red-500/25",
};

/** Whole days from now until `date` (negative = past). */
export function daysUntil(date?: string | null): number | null {
  if (!date) return null;
  const ms = new Date(date).getTime() - Date.now();
  return Math.ceil(ms / (1000 * 60 * 60 * 24));
}

/** A colour + short label describing how urgent an expiry is. */
export function expiryBadge(date?: string | null): { label: string; cls: string } | null {
  const d = daysUntil(date);
  if (d === null) return null;
  const dateLabel = new Date(date as string).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  if (d < 0) return { label: `Expired · ${dateLabel}`, cls: "bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400" };
  if (d <= 30) return { label: `${d}d left · ${dateLabel}`, cls: "bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400" };
  return { label: dateLabel, cls: "bg-neutral-100 dark:bg-neutral-600 text-neutral-400 dark:text-neutral-200" };
}

export function toDateInput(date?: string | null): string {
  if (!date) return "";
  return new Date(date).toISOString().slice(0, 10);
}
