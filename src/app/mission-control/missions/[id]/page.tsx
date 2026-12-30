"use client";

import { useEffect, useState, useCallback, use } from "react";
import { useAuth } from "@/context/AuthProvider";
import { useRouter } from "next/navigation";
import { apiClient } from "@/lib/api/client";
import MissionControlShell from "../../_components/MissionControlShell";
import MissionForm from "../MissionForm";
import { FilterPill } from "../../_components/ControlUI";
import {
  Mission,
  Task,
  MissionDetail,
  TaskStatus,
  Priority,
  TASK_STATUSES,
  PRIORITIES,
  MISSION_STATUS_STYLES,
  MISSION_BAR_COLORS,
  TASK_STATUS_STYLES,
  PRIORITY_STYLES,
  PRIORITY_LABELS,
  deadlineBadge,
  labelize,
} from "../_lib";

// "ongoing" = anything not done yet; the rest map 1:1 to a task status.
type TaskFilter = "all" | "ongoing" | TaskStatus;
const TASK_FILTERS: { key: TaskFilter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "ongoing", label: "Ongoing" },
  { key: "todo", label: "To do" },
  { key: "in-progress", label: "In progress" },
  { key: "blocked", label: "Blocked" },
  { key: "done", label: "Completed" },
];

function matchesFilter(task: Task, filter: TaskFilter): boolean {
  if (filter === "all") return true;
  if (filter === "ongoing") return task.status !== "done";
  return task.status === filter;
}

export default function MissionDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { user, token, isLoading } = useAuth();
  const router = useRouter();

  const [detail, setDetail] = useState<MissionDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [taskFilter, setTaskFilter] = useState<TaskFilter>("all");

  // New-task form.
  const [newTitle, setNewTitle] = useState("");
  const [newPriority, setNewPriority] = useState<Priority>("P2");
  const [newDue, setNewDue] = useState("");
  const [adding, setAdding] = useState(false);

  // Inline title editing.
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState("");

  const authHeader = useCallback(() => ({ Authorization: `Bearer ${token}` }), [token]);
  const jsonHeader = useCallback(() => ({ Authorization: `Bearer ${token}`, "Content-Type": "application/json" }), [token]);

  const fetchDetail = useCallback(async () => {
    if (!token) return;
    try {
      const res = await apiClient<{ data: MissionDetail }>(`/api/v1/missions/${id}`, { headers: authHeader() });
      setDetail(res.data);
    } catch {
      setMessage({ type: "error", text: "Mission not found" });
    } finally {
      setLoading(false);
    }
  }, [token, authHeader, id]);

  useEffect(() => {
    if (!isLoading && !user) router.replace("/mission-control");
  }, [user, isLoading, router]);

  useEffect(() => {
    if (token) fetchDetail();
  }, [token, fetchDetail]);

  useEffect(() => {
    if (message) {
      const t = setTimeout(() => setMessage(null), 3000);
      return () => clearTimeout(t);
    }
  }, [message]);

  async function addTask(e: React.FormEvent) {
    e.preventDefault();
    if (!token || !newTitle.trim()) return;
    setAdding(true);
    try {
      await apiClient(`/api/v1/missions/${id}/tasks`, {
        method: "POST",
        headers: jsonHeader(),
        body: JSON.stringify({ title: newTitle.trim(), priority: newPriority, dueDate: newDue || undefined }),
      });
      setNewTitle("");
      setNewPriority("P2");
      setNewDue("");
      fetchDetail();
    } catch {
      setMessage({ type: "error", text: "Failed to add task" });
    } finally {
      setAdding(false);
    }
  }

  async function patchTask(taskId: string, body: Record<string, unknown>) {
    if (!token) return;
    try {
      await apiClient(`/api/v1/tasks/${taskId}`, { method: "PUT", headers: jsonHeader(), body: JSON.stringify(body) });
      fetchDetail();
    } catch {
      setMessage({ type: "error", text: "Failed to update task" });
      fetchDetail();
    }
  }

  async function setStatus(taskId: string, status: TaskStatus) {
    if (!token) return;
    // Optimistic.
    setDetail((d) => d && { ...d, tasks: d.tasks.map((t) => (t._id === taskId ? { ...t, status } : t)) });
    try {
      await apiClient(`/api/v1/tasks/${taskId}/status`, { method: "PATCH", headers: jsonHeader(), body: JSON.stringify({ status }) });
      fetchDetail();
    } catch {
      setMessage({ type: "error", text: "Failed to update status" });
      fetchDetail();
    }
  }

  async function removeTask(task: Task) {
    if (!token) return;
    if (!confirm(`Delete task "${task.title}"?`)) return;
    try {
      await apiClient(`/api/v1/tasks/${task._id}`, { method: "DELETE", headers: authHeader() });
      fetchDetail();
    } catch {
      setMessage({ type: "error", text: "Failed to delete task" });
    }
  }

  async function removeMission() {
    if (!token || !detail) return;
    if (!confirm(`Delete mission "${detail.mission.name}" and all its tasks? This cannot be undone.`)) return;
    try {
      await apiClient(`/api/v1/missions/${id}`, { method: "DELETE", headers: authHeader() });
      router.push("/mission-control/missions");
    } catch {
      setMessage({ type: "error", text: "Failed to delete mission" });
    }
  }

  function startEdit(task: Task) {
    setEditingId(task._id);
    setEditingTitle(task.title);
  }

  async function commitEdit(task: Task) {
    const title = editingTitle.trim();
    setEditingId(null);
    if (title && title !== task.title) await patchTask(task._id, { title });
  }

  if (isLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-neutral-600">
        <div className="w-6 h-6 border-2 border-primary-200 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const m = detail?.mission;
  const dl = deadlineBadge(m?.deadline);
  const tasks = detail?.tasks ?? [];
  const visibleTasks = tasks.filter((t) => matchesFilter(t, taskFilter));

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

      <button onClick={() => router.push("/mission-control/missions")} className="inline-flex items-center gap-1.5 text-sm font-bold text-neutral-400 dark:text-neutral-200 hover:text-primary-200 mb-6 transition-colors">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
        All missions
      </button>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-6 h-6 border-2 border-primary-200 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : !detail || !m ? (
        <p className="text-neutral-300 dark:text-neutral-200 font-medium">Mission not found.</p>
      ) : (
        <>
          {/* Mission header */}
          <div className="bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500 p-6 mb-6">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="text-2xl font-black text-neutral-600 dark:text-white">{m.name}</h2>
                  <span className={`px-2 py-0.5 rounded-full text-[11px] font-black ${PRIORITY_STYLES[m.priority]}`}>{m.priority}</span>
                  <span className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border capitalize ${MISSION_STATUS_STYLES[m.status]}`}>{labelize(m.status)}</span>
                </div>
                {m.client && <p className="text-sm text-neutral-300 dark:text-neutral-200 mt-1">{m.client}</p>}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button onClick={() => setShowForm(true)} title="Edit mission" className="w-9 h-9 rounded-lg border border-neutral-100 dark:border-neutral-500 flex items-center justify-center text-neutral-400 dark:text-neutral-200 hover:bg-primary-50 hover:text-primary-200 dark:hover:bg-primary-600/30 transition-colors">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                </button>
                <button onClick={removeMission} title="Delete mission" className="w-9 h-9 rounded-lg border border-neutral-100 dark:border-neutral-500 flex items-center justify-center text-neutral-400 dark:text-neutral-200 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/20 dark:hover:text-red-400 transition-colors">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
              </div>
            </div>

            {m.description && <p className="text-sm text-neutral-500 dark:text-neutral-100 mt-4 whitespace-pre-wrap">{m.description}</p>}

            {/* Progress */}
            <div className="mt-5">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-bold text-neutral-400 dark:text-neutral-200">{detail.progress}% complete</span>
                <span className="text-neutral-300 dark:text-neutral-200">{detail.taskCounts.done}/{detail.taskCounts.total} tasks done</span>
              </div>
              <div className="h-2.5 rounded-full bg-neutral-100 dark:bg-neutral-600 overflow-hidden">
                <div className={`h-full rounded-full ${MISSION_BAR_COLORS[m.color]} transition-all`} style={{ width: `${detail.progress}%` }} />
              </div>
            </div>

            {dl && (
              <div className="mt-4">
                <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${dl.cls}`}>{dl.label}</span>
              </div>
            )}
          </div>

          {/* Add task */}
          <form onSubmit={addTask} className="bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500 p-4 mb-4 flex flex-col sm:flex-row gap-3">
            <input
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Add a task…"
              maxLength={300}
              className="flex-1 px-3 py-2 rounded-xl border border-neutral-100 dark:border-neutral-500 bg-white dark:bg-neutral-600 text-neutral-600 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-200"
            />
            <select value={newPriority} onChange={(e) => setNewPriority(e.target.value as Priority)} className="px-3 py-2 rounded-xl border border-neutral-100 dark:border-neutral-500 bg-white dark:bg-neutral-600 text-neutral-600 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-200">
              {PRIORITIES.map((p) => <option key={p} value={p}>{PRIORITY_LABELS[p]}</option>)}
            </select>
            <input type="date" value={newDue} onChange={(e) => setNewDue(e.target.value)} className="px-3 py-2 rounded-xl border border-neutral-100 dark:border-neutral-500 bg-white dark:bg-neutral-600 text-neutral-600 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-200" />
            <button type="submit" disabled={adding || !newTitle.trim()} className="px-5 py-2 rounded-xl bg-primary-200 hover:bg-primary-300 text-white text-sm font-bold transition-colors disabled:opacity-60 shrink-0">
              {adding ? "Adding…" : "Add"}
            </button>
          </form>

          {/* Task filters */}
          {tasks.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {TASK_FILTERS.map((f) => (
                <FilterPill
                  key={f.key}
                  label={f.label}
                  active={taskFilter === f.key}
                  onClick={() => setTaskFilter(f.key)}
                  count={tasks.filter((t) => matchesFilter(t, f.key)).length}
                />
              ))}
            </div>
          )}

          {/* Task list */}
          {tasks.length === 0 ? (
            <div className="text-center py-16 bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500">
              <p className="text-neutral-300 dark:text-neutral-200 font-medium">No tasks yet. Add the first one above.</p>
            </div>
          ) : visibleTasks.length === 0 ? (
            <div className="text-center py-16 bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500">
              <p className="text-neutral-300 dark:text-neutral-200 font-medium">
                No {TASK_FILTERS.find((f) => f.key === taskFilter)?.label.toLowerCase()} tasks in this mission.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {visibleTasks.map((t) => {
                const dbadge = deadlineBadge(t.dueDate);
                const done = t.status === "done";
                return (
                  <div key={t._id} className={`bg-white dark:bg-neutral-500 rounded-xl border border-neutral-100 dark:border-neutral-500 p-3 sm:p-4 flex items-center gap-3 ${done ? "opacity-60" : ""}`}>
                    {/* Done toggle */}
                    <button
                      onClick={() => setStatus(t._id, done ? "todo" : "done")}
                      title={done ? "Mark as to-do" : "Mark as done"}
                      className={`w-5 h-5 shrink-0 rounded-md border flex items-center justify-center transition-colors ${
                        done ? "bg-emerald-500 border-emerald-500 text-white" : "border-neutral-200 dark:border-neutral-400 hover:border-emerald-400"
                      }`}
                    >
                      {done && <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>}
                    </button>

                    {/* Title (inline editable) */}
                    <div className="min-w-0 flex-1">
                      {editingId === t._id ? (
                        <input
                          autoFocus
                          value={editingTitle}
                          onChange={(e) => setEditingTitle(e.target.value)}
                          onBlur={() => commitEdit(t)}
                          onKeyDown={(e) => { if (e.key === "Enter") commitEdit(t); if (e.key === "Escape") setEditingId(null); }}
                          maxLength={300}
                          className="w-full px-2 py-1 rounded-lg border border-primary-200 bg-white dark:bg-neutral-600 text-neutral-600 dark:text-white text-sm focus:outline-none"
                        />
                      ) : (
                        <button onClick={() => startEdit(t)} className="text-left w-full">
                          <span className={`text-sm font-bold text-neutral-600 dark:text-white ${done ? "line-through" : ""}`}>{t.title}</span>
                        </button>
                      )}
                      {dbadge && !done && (
                        <span className={`inline-block mt-1 px-1.5 py-0.5 rounded text-[10px] font-bold ${dbadge.cls}`}>{dbadge.label}</span>
                      )}
                    </div>

                    {/* Priority */}
                    <select
                      value={t.priority}
                      onChange={(e) => patchTask(t._id, { priority: e.target.value })}
                      className={`shrink-0 px-2 py-1 rounded-lg text-[11px] font-black border-0 focus:outline-none focus:ring-2 focus:ring-primary-200 cursor-pointer ${PRIORITY_STYLES[t.priority]}`}
                    >
                      {PRIORITIES.map((p) => <option key={p} value={p}>{p}</option>)}
                    </select>

                    {/* Status */}
                    <select
                      value={t.status}
                      onChange={(e) => setStatus(t._id, e.target.value as TaskStatus)}
                      className={`shrink-0 px-2 py-1 rounded-lg text-[11px] font-bold border capitalize focus:outline-none focus:ring-2 focus:ring-primary-200 cursor-pointer ${TASK_STATUS_STYLES[t.status]}`}
                    >
                      {TASK_STATUSES.map((s) => <option key={s} value={s}>{labelize(s)}</option>)}
                    </select>

                    {/* Delete */}
                    <button onClick={() => removeTask(t)} title="Delete task" className="w-8 h-8 shrink-0 rounded-lg border border-neutral-100 dark:border-neutral-500 flex items-center justify-center text-neutral-400 dark:text-neutral-200 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/20 dark:hover:text-red-400 transition-colors">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}

      {showForm && detail && (
        <MissionForm
          mission={detail.mission as Mission}
          onClose={() => setShowForm(false)}
          onSaved={(text) => { setShowForm(false); setMessage({ type: "success", text }); fetchDetail(); }}
          onError={(text) => setMessage({ type: "error", text })}
        />
      )}
    </MissionControlShell>
  );
}
