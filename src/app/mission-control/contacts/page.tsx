"use client";

import { useState, useEffect, useCallback } from "react";
import { useAuth } from "@/context/AuthProvider";
import { useRouter } from "next/navigation";
import { apiClient } from "@/lib/api/client";

interface Contact {
  _id: string;
  fullName: string;
  email: string;
  phone: string;
  organizationName: string;
  budgetRange: string;
  projectDetails: string;
  status: "new" | "in-progress" | "contacted" | "qualified" | "closed";
  ipAddress?: string;
  createdAt: string;
}

interface Stats {
  total: number;
  statuses: Record<string, number>;
}

const STATUSES: Contact["status"][] = ["new", "in-progress", "contacted", "qualified", "closed"];

const STATUS_STYLES: Record<Contact["status"], string> = {
  new: "bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-500/25",
  "in-progress": "bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-500/25",
  contacted: "bg-violet-50 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-200 dark:border-violet-500/25",
  qualified: "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/25",
  closed: "bg-neutral-100 dark:bg-neutral-600 text-neutral-400 dark:text-neutral-200 border-neutral-200 dark:border-neutral-500",
};

export default function ContactsDashboard() {
  const { user, token, isLoading, logout } = useAuth();
  const router = useRouter();
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("all");
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const authHeader = useCallback(
    () => ({ Authorization: `Bearer ${token}` }),
    [token]
  );

  const fetchContacts = useCallback(async () => {
    if (!token) return;
    try {
      const res = await apiClient<{ data: Contact[] }>("/api/v1/contacts?limit=100", {
        headers: authHeader(),
      });
      setContacts(res.data);
    } catch {
      setMessage({ type: "error", text: "Failed to load submissions" });
    } finally {
      setLoading(false);
    }
  }, [token, authHeader]);

  const fetchStats = useCallback(async () => {
    if (!token) return;
    try {
      const res = await apiClient<{ data: Stats }>("/api/v1/contacts/stats", {
        headers: authHeader(),
      });
      setStats(res.data);
    } catch {
      /* stats are non-critical */
    }
  }, [token, authHeader]);

  useEffect(() => {
    if (!isLoading && !user) router.replace("/mission-control");
  }, [user, isLoading, router]);

  useEffect(() => {
    if (token) {
      fetchContacts();
      fetchStats();
    }
  }, [token, fetchContacts, fetchStats]);

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  async function updateStatus(id: string, status: Contact["status"]) {
    if (!token) return;
    // optimistic
    setContacts((prev) => prev.map((c) => (c._id === id ? { ...c, status } : c)));
    try {
      await apiClient(`/api/v1/contacts/${id}`, {
        method: "PUT",
        headers: authHeader(),
        body: JSON.stringify({ status }),
      });
      setMessage({ type: "success", text: "Status updated" });
      fetchStats();
    } catch {
      setMessage({ type: "error", text: "Failed to update status" });
      fetchContacts();
    }
  }

  async function deleteContact(id: string, name: string) {
    if (!confirm(`Delete submission from "${name}"? This cannot be undone.`)) return;
    if (!token) return;
    try {
      await apiClient(`/api/v1/contacts/${id}`, {
        method: "DELETE",
        headers: authHeader(),
      });
      setContacts((prev) => prev.filter((c) => c._id !== id));
      setMessage({ type: "success", text: "Submission deleted" });
      fetchStats();
    } catch {
      setMessage({ type: "error", text: "Failed to delete submission" });
    }
  }

  const visible = filter === "all" ? contacts : contacts.filter((c) => c.status === filter);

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
              Contacts
            </span>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => router.push("/mission-control/projects")} className="text-sm font-bold text-neutral-300 dark:text-neutral-200 hover:text-primary-200 transition-colors">
              Projects
            </button>
            <button onClick={() => router.push("/mission-control/insights")} className="text-sm font-bold text-neutral-300 dark:text-neutral-200 hover:text-primary-200 transition-colors">
              Insights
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

        {/* Header + stats */}
        <div className="mb-8">
          <h2 className="text-2xl font-black text-neutral-600 dark:text-white">Project Submissions</h2>
          <p className="text-sm text-neutral-300 dark:text-neutral-200 mt-1">
            Leads captured from the “Start Your Project” form.
          </p>
        </div>

        {/* Stat / filter pills */}
        <div className="flex flex-wrap gap-2.5 mb-8">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded-xl text-sm font-bold border transition-colors ${
              filter === "all"
                ? "bg-primary-200 text-white border-primary-200"
                : "bg-white dark:bg-neutral-500 text-neutral-400 dark:text-neutral-200 border-neutral-100 dark:border-neutral-500 hover:border-primary-200"
            }`}
          >
            All {stats ? `· ${stats.total}` : ""}
          </button>
          {STATUSES.map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-4 py-2 rounded-xl text-sm font-bold border capitalize transition-colors ${
                filter === s
                  ? "bg-primary-200 text-white border-primary-200"
                  : "bg-white dark:bg-neutral-500 text-neutral-400 dark:text-neutral-200 border-neutral-100 dark:border-neutral-500 hover:border-primary-200"
              }`}
            >
              {s.replace("-", " ")} {stats?.statuses?.[s] ? `· ${stats.statuses[s]}` : ""}
            </button>
          ))}
        </div>

        {/* List */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-6 h-6 border-2 border-primary-200 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : visible.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500">
            <p className="text-neutral-300 dark:text-neutral-200 font-medium">
              {filter === "all" ? "No submissions yet." : `No “${filter.replace("-", " ")}” submissions.`}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {visible.map((c) => (
              <div key={c._id} className="bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500 p-5 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  {/* Left — identity */}
                  <div className="min-w-0">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="text-[16px] font-black text-neutral-600 dark:text-white">{c.fullName}</h3>
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border capitalize ${STATUS_STYLES[c.status]}`}>
                        {c.status.replace("-", " ")}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-primary-50 dark:bg-primary-600/20 text-primary-200">
                        {c.budgetRange}
                      </span>
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-neutral-400 dark:text-neutral-200">
                      <a href={`mailto:${c.email}`} className="font-semibold text-primary-200 hover:underline">{c.email}</a>
                      <a href={`tel:${c.phone}`} className="hover:underline">{c.phone}</a>
                      <span>{c.organizationName}</span>
                    </div>
                  </div>

                  {/* Right — date */}
                  <div className="shrink-0 text-left sm:text-right">
                    <p className="text-[12px] font-medium text-neutral-300 dark:text-neutral-200">
                      {new Date(c.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                    </p>
                    <p className="text-[11px] text-neutral-300 dark:text-neutral-200">
                      {new Date(c.createdAt).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}
                    </p>
                  </div>
                </div>

                {/* Project details */}
                <p className="mt-4 text-[13px] leading-relaxed text-neutral-400 dark:text-neutral-200 whitespace-pre-wrap bg-neutral-50 dark:bg-neutral-600 rounded-xl p-4 border border-neutral-100 dark:border-neutral-500">
                  {c.projectDetails}
                </p>

                {/* Actions */}
                <div className="mt-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200">Status</label>
                    <select
                      value={c.status}
                      onChange={(e) => updateStatus(c._id, e.target.value as Contact["status"])}
                      className="text-[13px] font-semibold rounded-lg border border-neutral-100 dark:border-neutral-500 bg-neutral-50 dark:bg-neutral-600 text-neutral-600 dark:text-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-200 cursor-pointer capitalize"
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>{s.replace("-", " ")}</option>
                      ))}
                    </select>
                  </div>
                  <button
                    onClick={() => deleteContact(c._id, c.fullName)}
                    className="w-9 h-9 rounded-lg border border-neutral-100 dark:border-neutral-500 flex items-center justify-center text-neutral-400 dark:text-neutral-200 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/20 dark:hover:text-red-400 transition-colors"
                    title="Delete"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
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
