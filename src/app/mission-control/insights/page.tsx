"use client";

import { useState, useEffect, useCallback } from "react";
import { useAuth } from "@/context/AuthProvider";
import { useRouter } from "next/navigation";
import { apiClient } from "@/lib/api/client";

interface Insight {
  _id: string;
  title: string;
  slug: string;
  category: string;
  date: string;
  readTime: string;
  featured: boolean;
  priority: number;
  isPublished: boolean;
}

export default function InsightsDashboard() {
  const { user, token, isLoading, logout } = useAuth();
  const router = useRouter();
  const [insights, setInsights] = useState<Insight[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const fetchInsights = useCallback(async () => {
    if (!token) return;
    try {
      const res = await apiClient<{ data: Insight[] }>("/api/v1/insights?limit=50&sort=-priority,-date", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setInsights(res.data);
    } catch {
      setMessage({ type: "error", text: "Failed to load insights" });
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (!isLoading && !user) router.replace("/mission-control");
  }, [user, isLoading, router]);

  useEffect(() => {
    if (token) fetchInsights();
  }, [token, fetchInsights]);

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  async function savePriorities() {
    if (!token) return;
    setSaving(true);
    try {
      await apiClient("/api/v1/insights/priority/reorder", {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          insights: insights.map((i) => ({ id: i._id, priority: i.priority })),
        }),
      });
      setMessage({ type: "success", text: "Priorities saved!" });
      fetchInsights();
    } catch {
      setMessage({ type: "error", text: "Failed to save priorities" });
    } finally {
      setSaving(false);
    }
  }

  function movePriority(index: number, direction: "up" | "down") {
    const arr = [...insights];
    const swapIndex = direction === "up" ? index - 1 : index + 1;
    if (swapIndex < 0 || swapIndex >= arr.length) return;
    const tempP = arr[index].priority;
    arr[index].priority = arr[swapIndex].priority;
    arr[swapIndex].priority = tempP;
    [arr[index], arr[swapIndex]] = [arr[swapIndex], arr[index]];
    setInsights(arr);
  }

  function setPriorityValue(index: number, value: number) {
    const arr = [...insights];
    arr[index].priority = value;
    setInsights(arr);
  }

  async function togglePublish(id: string) {
    if (!token) return;
    try {
      await apiClient(`/api/v1/insights/${id}/publish`, {
        method: "PATCH",
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchInsights();
      setMessage({ type: "success", text: "Publish status updated" });
    } catch {
      setMessage({ type: "error", text: "Failed to update status" });
    }
  }

  async function toggleFeatured(id: string) {
    if (!token) return;
    try {
      await apiClient(`/api/v1/insights/${id}/featured`, {
        method: "PATCH",
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchInsights();
      setMessage({ type: "success", text: "Featured status updated" });
    } catch {
      setMessage({ type: "error", text: "Failed to update featured" });
    }
  }

  async function deleteInsight(id: string, title: string) {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    if (!token) return;
    try {
      await apiClient(`/api/v1/insights/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchInsights();
      setMessage({ type: "success", text: "Insight deleted" });
    } catch {
      setMessage({ type: "error", text: "Failed to delete insight" });
    }
  }

  if (isLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-neutral-600">
        <div className="w-6 h-6 border-2 border-primary-200 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-600">
      {/* Top Bar */}
      <header className="bg-white dark:bg-neutral-500 border-b border-neutral-100 dark:border-neutral-500 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => router.push("/mission-control/projects")} className="text-sm font-bold text-neutral-400 dark:text-neutral-200 hover:text-primary-200 transition-colors">
              Mission Control
            </button>
            <span className="text-neutral-200">/</span>
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-200 dark:text-neutral-200 bg-neutral-50 dark:bg-neutral-600 px-3 py-1 rounded-full">
              Insights
            </span>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => router.push("/mission-control/projects")} className="text-sm font-bold text-neutral-300 dark:text-neutral-200 hover:text-primary-200 transition-colors">
              Projects
            </button>
            <button onClick={() => router.push("/mission-control/contacts")} className="text-sm font-bold text-neutral-300 dark:text-neutral-200 hover:text-primary-200 transition-colors">
              Contacts
            </button>
            <button onClick={() => router.push("/mission-control/subscribers")} className="text-sm font-bold text-neutral-300 dark:text-neutral-200 hover:text-primary-200 transition-colors">
              Subscribers
            </button>
            <span className="text-sm text-neutral-300 dark:text-neutral-200 font-medium">{user.name}</span>
            <button onClick={logout} className="text-sm font-bold text-neutral-400 dark:text-neutral-200 hover:text-red-500 dark:hover:text-red-400 transition-colors">
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Toast */}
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
            <h2 className="text-2xl font-black text-neutral-600 dark:text-white">Insights</h2>
            <p className="text-sm text-neutral-300 dark:text-neutral-200 mt-1">Manage blog posts and their display order</p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={savePriorities} disabled={saving} className="px-5 py-2.5 rounded-xl bg-primary-200 hover:bg-primary-300 text-white text-sm font-bold transition-colors disabled:opacity-50">
              {saving ? "Saving..." : "Save Priorities"}
            </button>
            <button onClick={() => router.push("/mission-control/insights/new")} className="px-5 py-2.5 rounded-xl bg-accent-200 hover:bg-accent-300 text-white text-sm font-bold transition-colors">
              + New Insight
            </button>
          </div>
        </div>

        {/* Table */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-6 h-6 border-2 border-primary-200 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : insights.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-neutral-300 dark:text-neutral-200 font-medium mb-4">No insights yet</p>
            <button onClick={() => router.push("/mission-control/insights/new")} className="px-5 py-2.5 rounded-xl bg-primary-200 hover:bg-primary-300 text-white text-sm font-bold transition-colors">
              Write your first insight
            </button>
          </div>
        ) : (
          <div className="bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500 overflow-hidden">
            {/* Header */}
            <div className="hidden md:grid grid-cols-[60px_60px_1fr_120px_80px_80px_80px_100px_80px] gap-4 px-6 py-3 bg-neutral-50 dark:bg-neutral-600 border-b border-neutral-100 dark:border-neutral-500">
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200">Order</span>
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200">Priority</span>
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200">Title</span>
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200">Category</span>
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200">Status</span>
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200">Featured</span>
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200">Publish</span>
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200">Date</span>
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200">Actions</span>
            </div>

            {/* Rows */}
            {insights.map((insight, index) => (
              <div key={insight._id} className="grid grid-cols-1 md:grid-cols-[60px_60px_1fr_120px_80px_80px_80px_100px_80px] gap-4 px-6 py-4 border-b border-neutral-50 dark:border-neutral-600 last:border-b-0 items-center hover:bg-neutral-50/50 dark:hover:bg-neutral-600/50 transition-colors">
                {/* Arrows */}
                <div className="flex flex-col gap-1">
                  <button onClick={() => movePriority(index, "up")} disabled={index === 0} className="w-7 h-7 rounded-lg border border-neutral-100 dark:border-neutral-500 flex items-center justify-center text-neutral-400 dark:text-neutral-200 hover:bg-primary-50 hover:text-primary-200 dark:hover:bg-primary-600/30 disabled:opacity-30 disabled:cursor-not-allowed transition-colors">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" /></svg>
                  </button>
                  <button onClick={() => movePriority(index, "down")} disabled={index === insights.length - 1} className="w-7 h-7 rounded-lg border border-neutral-100 dark:border-neutral-500 flex items-center justify-center text-neutral-400 dark:text-neutral-200 hover:bg-primary-50 hover:text-primary-200 dark:hover:bg-primary-600/30 disabled:opacity-30 disabled:cursor-not-allowed transition-colors">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                  </button>
                </div>

                {/* Priority */}
                <div>
                  <input type="number" min={0} value={insight.priority} onChange={(e) => setPriorityValue(index, parseInt(e.target.value) || 0)} className="w-14 px-2 py-1.5 rounded-lg border border-neutral-100 dark:border-neutral-500 bg-neutral-50 dark:bg-neutral-600 text-neutral-600 dark:text-white text-sm font-bold text-center focus:outline-none focus:ring-2 focus:ring-primary-200" />
                </div>

                {/* Title */}
                <div className="min-w-0">
                  <p className="text-sm font-bold text-neutral-600 dark:text-white truncate">{insight.title}</p>
                  <p className="text-xs text-neutral-300 dark:text-neutral-200 mt-0.5">{insight.readTime}</p>
                </div>

                {/* Category */}
                <div>
                  <span className="inline-block px-2.5 py-1 rounded-full text-xs font-bold bg-primary-50 dark:bg-primary-600/20 text-primary-200">
                    {insight.category}
                  </span>
                </div>

                {/* Status */}
                <div>
                  <span className={`inline-block w-2 h-2 rounded-full mr-1.5 ${insight.isPublished ? "bg-green-500" : "bg-neutral-200"}`} />
                  <span className="text-xs font-medium text-neutral-400 dark:text-neutral-200">{insight.isPublished ? "Live" : "Draft"}</span>
                </div>

                {/* Featured */}
                <div>
                  <button onClick={() => toggleFeatured(insight._id)} className={`px-2 py-1 rounded-full text-xs font-bold transition-colors ${insight.featured ? "bg-accent-200 text-white" : "bg-neutral-50 dark:bg-neutral-600 text-neutral-300 dark:text-neutral-200 hover:bg-accent-50 hover:text-accent-200"}`}>
                    {insight.featured ? "Featured" : "Set"}
                  </button>
                </div>

                {/* Publish Toggle */}
                <div>
                  <button onClick={() => togglePublish(insight._id)} className={`relative w-11 h-6 rounded-full transition-colors ${insight.isPublished ? "bg-green-500" : "bg-neutral-200 dark:bg-neutral-400"}`}>
                    <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${insight.isPublished ? "translate-x-5" : "translate-x-0"}`} />
                  </button>
                </div>

                {/* Date */}
                <div>
                  <span className="text-xs text-neutral-300 dark:text-neutral-200 font-medium">
                    {new Date(insight.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </span>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  <button onClick={() => router.push(`/mission-control/insights/${insight._id}`)} className="w-8 h-8 rounded-lg border border-neutral-100 dark:border-neutral-500 flex items-center justify-center text-neutral-400 dark:text-neutral-200 hover:bg-primary-50 hover:text-primary-200 dark:hover:bg-primary-600/30 transition-colors" title="Edit">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                  </button>
                  <button onClick={() => deleteInsight(insight._id, insight.title)} className="w-8 h-8 rounded-lg border border-neutral-100 dark:border-neutral-500 flex items-center justify-center text-neutral-400 dark:text-neutral-200 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/20 dark:hover:text-red-400 transition-colors" title="Delete">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
