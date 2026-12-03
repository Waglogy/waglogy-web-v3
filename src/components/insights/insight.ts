// Shared types + helpers for the Insights / Blog experience

export interface InsightAuthor {
  name: string;
  role?: string;
}

export interface InsightContentBlock {
  type: "paragraph" | "heading";
  text: string;
}

export interface Insight {
  _id: string;
  title: string;
  slug: string;
  category: string;
  excerpt?: string;
  date: string;
  updatedAt?: string;
  image?: string;
  imageAlt?: string;
  imageAltText?: string;
  heroImage?: string;
  heroImageAlt?: string;
  heroImageAltText?: string;
  featured?: boolean;
  author?: InsightAuthor;
  readTime?: string;
  content?: InsightContentBlock[];
  isPublished?: boolean;
  priority?: number;
}

/* ── Category → color mapping (mirrors the Projects tag palette) ── */
const CATEGORY_COLORS: Record<string, { bg: string; text: string; dot: string }> = {
  ai:          { bg: "bg-emerald-50 dark:bg-emerald-500/10", text: "text-emerald-600 dark:text-emerald-400", dot: "bg-emerald-500" },
  automation:  { bg: "bg-emerald-50 dark:bg-emerald-500/10", text: "text-emerald-600 dark:text-emerald-400", dot: "bg-emerald-500" },
  engineering: { bg: "bg-blue-50 dark:bg-blue-500/10",       text: "text-blue-600 dark:text-blue-400",       dot: "bg-blue-500" },
  product:     { bg: "bg-purple-50 dark:bg-purple-500/10",   text: "text-purple-600 dark:text-purple-400",   dot: "bg-purple-500" },
  design:      { bg: "bg-purple-50 dark:bg-purple-500/10",   text: "text-purple-600 dark:text-purple-400",   dot: "bg-purple-500" },
  business:    { bg: "bg-amber-50 dark:bg-amber-500/10",     text: "text-amber-600 dark:text-amber-400",     dot: "bg-amber-500" },
  growth:      { bg: "bg-amber-50 dark:bg-amber-500/10",     text: "text-amber-600 dark:text-amber-400",     dot: "bg-amber-500" },
  case:        { bg: "bg-rose-50 dark:bg-rose-500/10",       text: "text-rose-600 dark:text-rose-400",       dot: "bg-rose-500" },
  technology:  { bg: "bg-teal-50 dark:bg-teal-500/10",       text: "text-teal-600 dark:text-teal-400",       dot: "bg-teal-500" },
  ux:          { bg: "bg-purple-50 dark:bg-purple-500/10",   text: "text-purple-600 dark:text-purple-400",   dot: "bg-purple-500" },
};

export function getCategoryColor(category: string) {
  const key = category.toLowerCase().replace(/[^a-z]/g, "");
  for (const [k, v] of Object.entries(CATEGORY_COLORS)) {
    if (key.includes(k)) return v;
  }
  return {
    bg: "bg-primary/5 dark:bg-primary/10",
    text: "text-primary dark:text-primary-light",
    dot: "bg-primary",
  };
}

export function formatDate(date: string): string {
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

/* Derive a readable excerpt if none is provided */
export function resolveExcerpt(insight: Insight): string {
  if (insight.excerpt?.trim()) return insight.excerpt.trim();
  const firstPara = insight.content?.find((b) => b.type === "paragraph" && b.text.trim());
  return firstPara?.text.trim() ?? "";
}

export function authorInitials(name?: string): string {
  if (!name) return "W";
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}
