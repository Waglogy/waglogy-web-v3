import type { ReactNode } from "react";

const paths = {
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  arrow: "M5 12h14m-6-6 6 6-6 6",
  external: "M14 3h7v7m0-7L10 14M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5",
  logout: "M9 5H5v14h4m5-14 7 7-7 7m7-7H9",
  menu: "M4 6h16M4 12h16M4 18h16",
  close: "m6 6 12 12M6 18 18 6",
  globe: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M3 12h18M12 3c4 5 4 13 0 18-4-5-4-13 0-18",
  cloud: "M6 18h12a4 4 0 0 0 0-8 6 6 0 0 0-12-1 4.5 4.5 0 0 0 0 9Z",
  clock: "M12 8v4l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0",
  check: "m5 12 4 4L19 6",
  folder: "M3 7V5h6l3 3h9v12H3V7Z",
  user: "M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21v-2a8 8 0 0 1 16 0v2",
  trend: "m3 17 6-6 4 4 8-10m-7 0h7v7",
  wallet: "M3 6h17v14H3V6Zm0 0V4h14v2m-1 6h5v4h-5v-4",
  mail: "M3 5h18v14H3V5Zm0 1 9 7 9-7",
};
export type ControlIconName = keyof typeof paths;
export function ControlIcon({ name, className = "" }: { name: ControlIconName; className?: string }) {
  return <svg className={`mc-icon ${className}`} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}
export function StatCard({ label, value, accent = "neutral", sub, hint }: {
  label: string; value: string; accent?: "neutral" | "primary" | "green" | "amber" | "red"; sub?: string; hint?: string;
}) {
  const icon: ControlIconName = /revenue|value|received|paid|balance/i.test(label) ? "wallet" : /client|lead/i.test(label) ? "user" : /overdue|renewal/i.test(label) ? "clock" : /click|impression|position|ctr/i.test(label) ? "trend" : "grid";
  return <div className={`mc-stat mc-tone-${accent}`}>
    <div className="mc-stat-heading"><p>{label}</p><span className="mc-stat-icon"><ControlIcon name={icon} /></span></div>
    <p className="mc-stat-value">{value}</p>
    {(sub || hint) && <p className="mc-stat-hint">{sub || hint}</p>}
  </div>;
}
export function FilterPill({ label, active, onClick, count }: { label: string; active: boolean; onClick: () => void; count?: number }) {
  return <button onClick={onClick} aria-pressed={active} className={`mc-filter ${active ? "is-active" : ""}`}><span>{label}</span>{count !== undefined && <span className="mc-filter-count">{count}</span>}</button>;
}
export function EmptyState({ title, description, icon = "folder", children }: { title: string; description: string; icon?: ControlIconName; children?: ReactNode }) {
  return <div className="mc-empty"><span className="mc-empty-icon"><ControlIcon name={icon} /></span><h3>{title}</h3><p>{description}</p>{children && <div className="mc-empty-action">{children}</div>}</div>;
}
