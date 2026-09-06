"use client";

import { useState, useEffect, useCallback } from "react";
import { useAuth } from "@/context/AuthProvider";
import { useRouter } from "next/navigation";
import { apiClient } from "@/lib/api/client";
import MissionControlShell from "../_components/MissionControlShell";
import MissionForm from "./MissionForm";
import {
  Mission,
  DashboardData,
  AttentionTask,
  MISSION_STATUS_STYLES,
  MISSION_BAR_COLORS,
  PRIORITY_STYLES,
  TASK_STATUS_STYLES,
  deadlineBadge,
  labelize,
} from "./_lib";

export default function MissionsDashboard() {
  const { user, token, isLoading } = useAuth();
  const router = useRouter();

  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [editing, setEditing] = useState<Mission | null>(null);
  const [showForm, setShowForm] = useState(false);

  const authHeader = useCallback(() => ({ Authorization: `Bearer ${token}` }), [token]);

  const fetchDashboard = useCallback(async () => {
    if (!token) return;
    try {
      const res = await apiClient<{ data: DashboardData }>("/api/v1/missions/dashboard", { headers: authHeader() });
      setData(res.data);
    } catch {
      setMessage({ type: "error", text: "Failed to load missions" });
    } finally {
      setLoading(false);
    }
  }, [token, authHeader]);

  useEffect(() => {
    if (!isLoading && !user) router.replace("/mission-control");
  }, [user, isLoading, router]);

  useEffect(() => {
    if (token) fetchDashboard();
  }, [token, fetchDashboard]);

  useEffect(() => {
    if (message) {
      const t = setTimeout(() => setMessage(null), 3000);
      return () => clearTimeout(t);
    }
  }, [message]);

  function openCreate() {
    setEditing(null);
    setShowForm(true);
  }

  async function saved(text: string) {
    setShowForm(false);
    setEditing(null);
    setMessage({ type: "success", text });
    fetchDashboard();
  }

  if (isLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-neutral-600">
        <div className="w-6 h-6 border-2 border-primary-200 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const na = data?.needsAttention;
  const hasAttention = !!na && (na.overdue.length || na.dueSoon.length || na.highPriority.length);

  return (
    <MissionControlShell>
      {message && (
        <div className={`mb-6 p-4 rounded-xl font-medium text-sm ${
          message.type === "success"
            ? "bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800"
            : "bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-800"
        }`}>
          {message.text}
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-black text-neutral-600 dark:text-white">Missions</h2>
          <p className="text-sm text-neutral-300 dark:text-neutral-200 mt-1">Every project, its state and its next move — one glance.</p>
        </div>
        <button onClick={openCreate} className="px-5 py-2.5 rounded-xl bg-primary-200 hover:bg-primary-300 text-white text-sm font-bold transition-colors">
          + New Mission
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Active Missions" value={String(data?.summary.activeMissions ?? 0)} accent="primary" />
        <StatCard label="Open Tasks" value={String(data?.summary.openTasks ?? 0)} />
        <StatCard label="Overdue" value={String(data?.summary.overdue ?? 0)} accent={data?.summary.overdue ? "red" : "neutral"} />
        <StatCard label="Total Missions" value={String(data?.summary.totalMissions ?? 0)} />
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-6 h-6 border-2 border-primary-200 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <>
          {/* Needs attention */}
          {hasAttention ? (
            <div className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">
              <AttentionColumn
                title="Overdue"
                accent="red"
                tasks={na!.overdue}
                empty="Nothing overdue 🎉"
                onGo={(m) => router.push(`/mission-control/missions/${m}`)}
              />
              <AttentionColumn
                title="Due soon"
                accent="amber"
                tasks={na!.dueSoon}
                empty="Nothing due this week"
                onGo={(m) => router.push(`/mission-control/missions/${m}`)}
              />
              <AttentionColumn
                title="High priority"
                accent="orange"
                tasks={na!.highPriority}
                empty="No P0/P1 tasks open"
                onGo={(m) => router.push(`/mission-control/missions/${m}`)}
              />
            </div>
          ) : null}

          {/* Mission cards */}
          {!data || data.missions.length === 0 ? (
            <div className="text-center py-20 bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500">
              <p className="text-neutral-300 dark:text-neutral-200 font-medium mb-4">No active missions yet.</p>
              <button onClick={openCreate} className="px-5 py-2.5 rounded-xl bg-primary-200 hover:bg-primary-300 text-white text-sm font-bold transition-colors">
                Create your first mission
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
              {data.missions.map((m) => (
                <MissionCard key={m._id} mission={m} onOpen={() => router.push(`/mission-control/missions/${m._id}`)} />
              ))}
            </div>
          )}
        </>
      )}

      {showForm && (
        <MissionForm
          mission={editing}
          onClose={() => { setShowForm(false); setEditing(null); }}
          onSaved={saved}
          onError={(text) => setMessage({ type: "error", text })}
        />
      )}
    </MissionControlShell>
  );
}

function StatCard({ label, value, accent = "neutral" }: { label: string; value: string; accent?: "neutral" | "primary" | "red" }) {
  const cls = {
    neutral: "text-neutral-600 dark:text-white",
    primary: "text-primary-200",
    red: "text-red-600 dark:text-red-400",
  }[accent];
  return (
    <div className="bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500 p-5">
      <p className="text-xs font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200">{label}</p>
      <p className={`text-xl font-black mt-2 ${cls}`}>{value}</p>
    </div>
  );
}

function AttentionColumn({
  title,
  accent,
  tasks,
  empty,
  onGo,
}: {
  title: string;
  accent: "red" | "amber" | "orange";
  tasks: AttentionTask[];
  empty: string;
  onGo: (missionId: string) => void;
}) {
  const dot = { red: "bg-red-500", amber: "bg-amber-500", orange: "bg-orange-500" }[accent];
  return (
    <div className="bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500 p-5">
      <div className="flex items-center gap-2 mb-3">
        <span className={`w-2 h-2 rounded-full ${dot}`} />
        <h3 className="text-sm font-black text-neutral-600 dark:text-white">{title}</h3>
        <span className="ml-auto text-xs font-bold text-neutral-300 dark:text-neutral-200">{tasks.length}</span>
      </div>
      {tasks.length === 0 ? (
        <p className="text-xs text-neutral-300 dark:text-neutral-200 py-2">{empty}</p>
      ) : (
        <ul className="space-y-2 max-h-64 overflow-y-auto">
          {tasks.slice(0, 8).map((t) => (
            <li key={t._id}>
              <button onClick={() => onGo(t.missionId)} className="w-full text-left group">
                <div className="flex items-center gap-2">
                  <span className={`px-1.5 py-0.5 rounded text-[10px] font-black ${PRIORITY_STYLES[t.priority]}`}>{t.priority}</span>
                  <span className="text-sm font-bold text-neutral-600 dark:text-white truncate group-hover:text-primary-200 transition-colors">{t.title}</span>
                </div>
                <p className="text-[11px] text-neutral-300 dark:text-neutral-200 mt-0.5 truncate">
                  {t.missionName}
                  {t.dueDate ? ` · ${new Date(t.dueDate).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}` : ""}
                </p>
              </button>
            </li>
          ))}
          {tasks.length > 8 && (
            <li className="text-[11px] text-neutral-300 dark:text-neutral-200 pt-1">+ {tasks.length - 8} more</li>
          )}
        </ul>
      )}
    </div>
  );
}

function MissionCard({ mission: m, onOpen }: { mission: Mission; onOpen: () => void }) {
  const dl = deadlineBadge(m.deadline);
  const progress = m.progress ?? 0;
  const counts = m.taskCounts;

  return (
    <button onClick={onOpen} className="text-left bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500 p-5 sm:p-6 flex flex-col hover:border-primary-200 dark:hover:border-primary-200 transition-colors">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-base font-black text-neutral-600 dark:text-white truncate">{m.name}</h3>
            <span className={`px-2 py-0.5 rounded-full text-[11px] font-black ${PRIORITY_STYLES[m.priority]}`}>{m.priority}</span>
          </div>
          {m.client && <p className="text-xs text-neutral-300 dark:text-neutral-200 mt-1 truncate">{m.client}</p>}
        </div>
        <span className={`shrink-0 px-2.5 py-1 rounded-lg text-[11px] font-bold border capitalize ${MISSION_STATUS_STYLES[m.status]}`}>{labelize(m.status)}</span>
      </div>

      {/* Progress */}
      <div className="mt-4">
        <div className="flex items-center justify-between text-xs mb-1.5">
          <span className="font-bold text-neutral-400 dark:text-neutral-200">{progress}% done</span>
          <span className="text-neutral-300 dark:text-neutral-200">{counts ? `${counts.done}/${counts.total} tasks` : "0 tasks"}</span>
        </div>
        <div className="h-2 rounded-full bg-neutral-100 dark:bg-neutral-600 overflow-hidden">
          <div className={`h-full rounded-full ${MISSION_BAR_COLORS[m.color]} transition-all`} style={{ width: `${progress}%` }} />
        </div>
      </div>

      {/* Next action */}
      <div className="mt-4 pt-4 border-t border-neutral-50 dark:border-neutral-600 min-h-[3rem]">
        {m.nextAction ? (
          <>
            <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200 mb-1">Next up</p>
            <div className="flex items-center gap-2">
              <span className={`px-1.5 py-0.5 rounded text-[10px] font-black ${PRIORITY_STYLES[m.nextAction.priority]}`}>{m.nextAction.priority}</span>
              <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold border capitalize ${TASK_STATUS_STYLES[m.nextAction.status]}`}>{labelize(m.nextAction.status)}</span>
              <span className="text-sm font-bold text-neutral-600 dark:text-white truncate">{m.nextAction.title}</span>
            </div>
          </>
        ) : (
          <p className="text-sm text-neutral-300 dark:text-neutral-200">{counts && counts.total > 0 ? "All tasks done 🎉" : "No tasks yet"}</p>
        )}
      </div>

      {dl && (
        <div className="mt-3">
          <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${dl.cls}`}>{dl.label}</span>
        </div>
      )}
    </button>
  );
}
