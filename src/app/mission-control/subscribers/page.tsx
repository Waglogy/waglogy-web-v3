"use client";

import { useState, useEffect, useCallback } from "react";
import { useAuth } from "@/context/AuthProvider";
import { useRouter } from "next/navigation";
import { apiClient } from "@/lib/api/client";

interface Subscriber {
  _id: string;
  email: string;
  source: string;
  status: string;
  createdAt: string;
}

interface Stats {
  total: number;
  sources: Record<string, number>;
}

export default function SubscribersDashboard() {
  const { user, token, isLoading, logout } = useAuth();
  const router = useRouter();
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const authHeader = useCallback(() => ({ Authorization: `Bearer ${token}` }), [token]);

  const fetchSubscribers = useCallback(async () => {
    if (!token) return;
    try {
      const res = await apiClient<{ data: Subscriber[] }>("/api/v1/subscribers?limit=500", {
        headers: authHeader(),
      });
      setSubscribers(res.data);
    } catch {
      setMessage({ type: "error", text: "Failed to load subscribers" });
    } finally {
      setLoading(false);
    }
  }, [token, authHeader]);

  const fetchStats = useCallback(async () => {
    if (!token) return;
    try {
      const res = await apiClient<{ data: Stats }>("/api/v1/subscribers/stats", {
        headers: authHeader(),
      });
      setStats(res.data);
    } catch {
      /* non-critical */
    }
  }, [token, authHeader]);

  useEffect(() => {
    if (!isLoading && !user) router.replace("/mission-control");
  }, [user, isLoading, router]);

  useEffect(() => {
    if (token) {
      fetchSubscribers();
      fetchStats();
    }
  }, [token, fetchSubscribers, fetchStats]);

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  async function remove(id: string, email: string) {
    if (!confirm(`Remove ${email}?`)) return;
    if (!token) return;
    try {
      await apiClient(`/api/v1/subscribers/${id}`, { method: "DELETE", headers: authHeader() });
      setSubscribers((prev) => prev.filter((s) => s._id !== id));
      setMessage({ type: "success", text: "Subscriber removed" });
      fetchStats();
    } catch {
      setMessage({ type: "error", text: "Failed to remove subscriber" });
    }
  }

  function copyAll() {
    const emails = subscribers.map((s) => s.email).join(", ");
    navigator.clipboard?.writeText(emails);
    setMessage({ type: "success", text: `Copied ${subscribers.length} emails` });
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
            <h1 className="text-lg font-black text-neutral-600 dark:text-white">Mission Control</h1>
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-200 dark:text-neutral-200 bg-neutral-50 dark:bg-neutral-600 px-3 py-1 rounded-full">
              Subscribers
            </span>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => router.push("/mission-control/projects")} className="text-sm font-bold text-neutral-300 dark:text-neutral-200 hover:text-primary-200 transition-colors">Projects</button>
            <button onClick={() => router.push("/mission-control/insights")} className="text-sm font-bold text-neutral-300 dark:text-neutral-200 hover:text-primary-200 transition-colors">Insights</button>
            <button onClick={() => router.push("/mission-control/contacts")} className="text-sm font-bold text-neutral-300 dark:text-neutral-200 hover:text-primary-200 transition-colors">Contacts</button>
            <span className="text-sm text-neutral-300 dark:text-neutral-200 font-medium">{user.name}</span>
            <button onClick={logout} className="text-sm font-bold text-neutral-400 dark:text-neutral-200 hover:text-red-500 dark:hover:text-red-400 transition-colors">Sign Out</button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {message && (
          <div className={`mb-6 p-4 rounded-xl font-medium text-sm ${
            message.type === "success"
              ? "bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800"
              : "bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-800"
          }`}>
            {message.text}
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-black text-neutral-600 dark:text-white">Newsletter Subscribers</h2>
            <p className="text-sm text-neutral-300 dark:text-neutral-200 mt-1">
              {stats ? `${stats.total} total` : "Loading…"}
              {stats && Object.keys(stats.sources).length > 0 && (
                <span> · {Object.entries(stats.sources).map(([k, v]) => `${v} from ${k}`).join(" · ")}</span>
              )}
            </p>
          </div>
          {subscribers.length > 0 && (
            <button onClick={copyAll} className="px-5 py-2.5 rounded-xl bg-primary-200 hover:bg-primary-300 text-white text-sm font-bold transition-colors">
              Copy all emails
            </button>
          )}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-6 h-6 border-2 border-primary-200 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : subscribers.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500">
            <p className="text-neutral-300 dark:text-neutral-200 font-medium">No subscribers yet.</p>
          </div>
        ) : (
          <div className="bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500 overflow-hidden">
            {subscribers.map((s) => (
              <div key={s._id} className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-neutral-50 dark:border-neutral-600 last:border-b-0 hover:bg-neutral-50/50 dark:hover:bg-neutral-600/50 transition-colors">
                <div className="min-w-0">
                  <a href={`mailto:${s.email}`} className="text-[14px] font-semibold text-primary-200 hover:underline break-all">{s.email}</a>
                  <p className="text-[12px] text-neutral-300 dark:text-neutral-200 mt-0.5">
                    <span className="capitalize">{s.source}</span> · {new Date(s.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </p>
                </div>
                <button
                  onClick={() => remove(s._id, s.email)}
                  className="shrink-0 w-9 h-9 rounded-lg border border-neutral-100 dark:border-neutral-500 flex items-center justify-center text-neutral-400 dark:text-neutral-200 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/20 dark:hover:text-red-400 transition-colors"
                  title="Remove"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
