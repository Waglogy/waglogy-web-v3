// Mission lifecycle — filters and badges render in this order.
export const MISSION_STATUSES = [
  "planning",
  "active",
  "on-hold",
  "completed",
  "cancelled",
] as const;

export type MissionStatus = (typeof MISSION_STATUSES)[number];

export const TASK_STATUSES = ["todo", "in-progress", "blocked", "done"] as const;
export type TaskStatus = (typeof TASK_STATUSES)[number];

// Shared by both missions and tasks. P0 = drop everything … P3 = whenever.
export const PRIORITIES = ["P0", "P1", "P2", "P3"] as const;
export type Priority = (typeof PRIORITIES)[number];

export const MISSION_COLORS = ["primary", "accent", "neutral"] as const;
export type MissionColor = (typeof MISSION_COLORS)[number];

export interface Mission {
  _id: string;
  name: string;
  description?: string;
  client?: string;
  status: MissionStatus;
  priority: Priority;
  color: MissionColor;
  startDate?: string | null;
  deadline?: string | null;
  createdAt: string;
  // Enriched by the API (list + dashboard).
  progress?: number;
  taskCounts?: { total: number; done: number; todo?: number; "in-progress"?: number; blocked?: number };
  nextAction?: TaskLite | null;
  daysToDeadline?: number | null;
}

export interface TaskLite {
  _id: string;
  title: string;
  priority: Priority;
  status: TaskStatus;
  dueDate?: string | null;
}

export interface Task {
  _id: string;
  title: string;
  description?: string;
  mission: string;
  status: TaskStatus;
  priority: Priority;
  dueDate?: string | null;
  order: number;
  completedAt?: string | null;
  createdAt: string;
}

export interface AttentionTask extends TaskLite {
  missionId: string;
  missionName: string;
  daysToDue?: number | null;
}

export interface DashboardData {
  missions: Mission[];
  needsAttention: {
    overdue: AttentionTask[];
    dueSoon: AttentionTask[];
    highPriority: AttentionTask[];
  };
  summary: {
    totalMissions: number;
    activeMissions: number;
    openTasks: number;
    overdue: number;
  };
}

export interface MissionDetail {
  mission: Mission;
  tasks: Task[];
  progress: number;
  taskCounts: { total: number; done: number };
}

// ---- Styling maps (light + mandatory dark variants) ----

export const MISSION_STATUS_STYLES: Record<MissionStatus, string> = {
  planning: "bg-sky-50 dark:bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-200 dark:border-sky-500/25",
  active: "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/25",
  "on-hold": "bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-500/25",
  completed: "bg-neutral-100 dark:bg-neutral-600 text-neutral-500 dark:text-neutral-200 border-neutral-200 dark:border-neutral-500",
  cancelled: "bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 border-red-200 dark:border-red-500/25",
};

export const TASK_STATUS_STYLES: Record<TaskStatus, string> = {
  todo: "bg-neutral-100 dark:bg-neutral-600 text-neutral-500 dark:text-neutral-200 border-neutral-200 dark:border-neutral-500",
  "in-progress": "bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-500/25",
  blocked: "bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 border-red-200 dark:border-red-500/25",
  done: "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/25",
};

// P0 loudest → P3 quietest.
export const PRIORITY_STYLES: Record<Priority, string> = {
  P0: "bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400",
  P1: "bg-orange-50 dark:bg-orange-500/10 text-orange-600 dark:text-orange-400",
  P2: "bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400",
  P3: "bg-sky-50 dark:bg-sky-500/10 text-sky-600 dark:text-sky-400",
};

export const PRIORITY_LABELS: Record<Priority, string> = {
  P0: "P0 · Critical",
  P1: "P1 · High",
  P2: "P2 · Medium",
  P3: "P3 · Low",
};

// Progress-bar fill per mission color.
export const MISSION_BAR_COLORS: Record<MissionColor, string> = {
  primary: "bg-primary-200",
  accent: "bg-sky-400",
  neutral: "bg-neutral-400",
};

export function labelize(s: string): string {
  return s.replace("-", " ");
}

/** Whole days from now until `date` (negative = past). */
export function daysUntil(date?: string | null): number | null {
  if (!date) return null;
  const ms = new Date(date).getTime() - Date.now();
  return Math.ceil(ms / (1000 * 60 * 60 * 24));
}

/** A colour + short label describing how close/overdue a deadline is. */
export function deadlineBadge(date?: string | null): { label: string; cls: string } | null {
  const d = daysUntil(date);
  if (d === null) return null;
  const dateLabel = new Date(date as string).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  if (d < 0) return { label: `Overdue · ${dateLabel}`, cls: "bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400" };
  if (d === 0) return { label: `Due today · ${dateLabel}`, cls: "bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400" };
  if (d <= 3) return { label: `${d}d left · ${dateLabel}`, cls: "bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400" };
  if (d <= 7) return { label: `${d}d left · ${dateLabel}`, cls: "bg-sky-50 dark:bg-sky-500/10 text-sky-600 dark:text-sky-400" };
  return { label: `Due ${dateLabel}`, cls: "bg-neutral-100 dark:bg-neutral-600 text-neutral-400 dark:text-neutral-200" };
}

export function toDateInput(date?: string | null): string {
  if (!date) return "";
  return new Date(date).toISOString().slice(0, 10);
}
