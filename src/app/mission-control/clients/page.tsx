"use client";

import { useState, useEffect, useCallback } from "react";
import { useAuth } from "@/context/AuthProvider";
import { useRouter } from "next/navigation";
import { apiClient } from "@/lib/api/client";
import MissionControlShell from "../_components/MissionControlShell";
import {
  Client,
  RenewalItem,
  CLIENT_STATUSES,
  STATUS_STYLES,
  fmtINR,
  expiryBadge,
} from "./_lib";

interface Stats {
  total: number;
  revenue: number;
  statuses: Record<string, number>;
}

export default function ClientsDashboard() {
  const { user, token, isLoading } = useAuth();
  const router = useRouter();

  const [clients, setClients] = useState<Client[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [renewals, setRenewals] = useState<RenewalItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const authHeader = useCallback(() => ({ Authorization: `Bearer ${token}` }), [token]);

  const fetchClients = useCallback(async () => {
    if (!token) return;
    const qs = new URLSearchParams({ limit: "100" });
    if (filter !== "all") qs.set("status", filter);
    if (search) qs.set("search", search);
    try {
      const res = await apiClient<{ data: Client[] }>(`/api/v1/clients?${qs.toString()}`, { headers: authHeader() });
      setClients(res.data);
    } catch {
      setMessage({ type: "error", text: "Failed to load clients" });
    } finally {
      setLoading(false);
    }
  }, [token, authHeader, filter, search]);

  const fetchMeta = useCallback(async () => {
    if (!token) return;
    try {
      const [s, r] = await Promise.all([
        apiClient<{ data: Stats }>("/api/v1/clients/stats/summary", { headers: authHeader() }),
        apiClient<{ data: RenewalItem[] }>("/api/v1/clients/renewals?days=30", { headers: authHeader() }),
      ]);
      setStats(s.data);
      setRenewals(r.data);
    } catch {
      /* non-critical */
    }
  }, [token, authHeader]);

  useEffect(() => {
    if (!isLoading && !user) router.replace("/mission-control");
  }, [user, isLoading, router]);

  useEffect(() => {
    if (token) fetchClients();
  }, [token, fetchClients]);

  useEffect(() => {
    if (token) fetchMeta();
  }, [token, fetchMeta]);

  useEffect(() => {
    if (message) {
      const t = setTimeout(() => setMessage(null), 3000);
      return () => clearTimeout(t);
    }
  }, [message]);

  async function remove(c: Client) {
    if (!token) return;
    if (!confirm(`Delete client "${c.name}"? This cannot be undone.`)) return;
    try {
      await apiClient(`/api/v1/clients/${c._id}`, { method: "DELETE", headers: authHeader() });
      setMessage({ type: "success", text: "Client deleted" });
      fetchClients();
      fetchMeta();
    } catch {
      setMessage({ type: "error", text: "Failed to delete client" });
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
          <h2 className="text-2xl font-black text-neutral-600 dark:text-white">Clients</h2>
          <p className="text-sm text-neutral-300 dark:text-neutral-200 mt-1">Projects, services, domains &amp; hosting — all in one place.</p>
        </div>
        <button onClick={() => router.push("/mission-control/clients/new")} className="px-5 py-2.5 rounded-xl bg-primary-200 hover:bg-primary-300 text-white text-sm font-bold transition-colors">
          + Add Client
        </button>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total Clients" value={String(stats?.total ?? 0)} />
        <StatCard label="Active" value={String(stats?.statuses?.active ?? 0)} accent="green" />
        <StatCard label="Total Revenue" value={fmtINR(stats?.revenue ?? 0)} accent="primary" />
        <StatCard label="Renewals (30d)" value={String(renewals.length)} accent={renewals.length ? "amber" : "neutral"} />
      </div>

      {/* Renewals alert */}
      {renewals.length > 0 && (
        <div className="mb-8 p-5 rounded-2xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/25">
          <p className="text-sm font-black text-amber-700 dark:text-amber-400 mb-3">
            ⚠ {renewals.length} renewal{renewals.length > 1 ? "s" : ""} due in the next 30 days
          </p>
          <div className="space-y-1.5">
            {renewals.slice(0, 5).map((r, i) => (
              <button key={i} onClick={() => router.push(`/mission-control/clients/${r.clientId}`)} className="w-full flex items-center justify-between gap-3 text-left group">
                <span className="text-sm text-amber-800 dark:text-amber-300 truncate">
                  <span className="font-bold">{r.clientName}</span>
                  <span className="text-amber-600 dark:text-amber-500"> · {r.kind === "domain" ? "🌐" : "☁"} {r.label}</span>
                </span>
                <span className={`shrink-0 text-xs font-bold ${r.overdue ? "text-red-600 dark:text-red-400" : "text-amber-700 dark:text-amber-400"}`}>
                  {new Date(r.expiresOn).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                  {r.overdue ? " · overdue" : ""}
                </span>
              </button>
            ))}
            {renewals.length > 5 && <p className="text-xs text-amber-600 dark:text-amber-500 pt-1">+ {renewals.length - 5} more…</p>}
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="flex flex-wrap gap-2">
          <FilterPill label="All" active={filter === "all"} onClick={() => setFilter("all")} count={stats?.total} />
          {CLIENT_STATUSES.map((s) => (
            <FilterPill key={s} label={s.replace("-", " ")} active={filter === s} onClick={() => setFilter(s)} count={stats?.statuses?.[s]} />
          ))}
        </div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name, contact, project, domain…"
          className="flex-1 px-3 py-2 rounded-xl border border-neutral-100 dark:border-neutral-500 bg-white dark:bg-neutral-500 text-neutral-600 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-200"
        />
      </div>

      {/* List */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-6 h-6 border-2 border-primary-200 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : clients.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500">
          <p className="text-neutral-300 dark:text-neutral-200 font-medium mb-4">No clients found.</p>
          <button onClick={() => router.push("/mission-control/clients/new")} className="px-5 py-2.5 rounded-xl bg-primary-200 hover:bg-primary-300 text-white text-sm font-bold transition-colors">
            Add your first client
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {clients.map((c) => (
            <ClientCard key={c._id} client={c} onEdit={() => router.push(`/mission-control/clients/${c._id}`)} onDelete={() => remove(c)} />
          ))}
        </div>
      )}
    </MissionControlShell>
  );
}

function StatCard({ label, value, accent = "neutral" }: { label: string; value: string; accent?: "neutral" | "green" | "primary" | "amber" }) {
  const cls = {
    neutral: "text-neutral-600 dark:text-white",
    green: "text-emerald-600 dark:text-emerald-400",
    primary: "text-primary-200",
    amber: "text-amber-600 dark:text-amber-400",
  }[accent];
  return (
    <div className="bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500 p-5">
      <p className="text-xs font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200">{label}</p>
      <p className={`text-xl font-black mt-2 ${cls}`}>{value}</p>
    </div>
  );
}

function FilterPill({ label, active, onClick, count }: { label: string; active: boolean; onClick: () => void; count?: number }) {
  return (
    <button onClick={onClick} className={`px-4 py-2 rounded-xl text-sm font-bold border capitalize transition-colors ${
      active
        ? "bg-primary-200 text-white border-primary-200"
        : "bg-white dark:bg-neutral-500 text-neutral-400 dark:text-neutral-200 border-neutral-100 dark:border-neutral-500 hover:border-primary-200"
    }`}>
      {label}{count ? ` · ${count}` : ""}
    </button>
  );
}

function ClientCard({ client: c, onEdit, onDelete }: { client: Client; onEdit: () => void; onDelete: () => void }) {
  const badges = [
    ...c.domains.map((d) => ({ icon: "🌐", name: d.name, badge: expiryBadge(d.expiresOn) })),
    ...c.hosting.map((h) => ({ icon: "☁", name: h.provider, badge: expiryBadge(h.expiresOn) })),
  ].filter((b) => b.badge);

  return (
    <div className="bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500 p-5 sm:p-6 flex flex-col">
      <div className="flex items-start justify-between gap-3">
        <button onClick={onEdit} className="min-w-0 text-left group">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-base font-black text-neutral-600 dark:text-white truncate group-hover:text-primary-200 transition-colors">{c.name}</h3>
            <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border capitalize ${STATUS_STYLES[c.status]}`}>{c.status.replace("-", " ")}</span>
          </div>
          {(c.contactPerson || c.email) && (
            <p className="text-xs text-neutral-300 dark:text-neutral-200 mt-1 truncate">
              {c.contactPerson}{c.contactPerson && c.email ? " · " : ""}{c.email}
            </p>
          )}
        </button>
        <div className="flex items-center gap-2 shrink-0">
          <button onClick={onEdit} title="Edit" className="w-8 h-8 rounded-lg border border-neutral-100 dark:border-neutral-500 flex items-center justify-center text-neutral-400 dark:text-neutral-200 hover:bg-primary-50 hover:text-primary-200 dark:hover:bg-primary-600/30 transition-colors">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
          </button>
          <button onClick={onDelete} title="Delete" className="w-8 h-8 rounded-lg border border-neutral-100 dark:border-neutral-500 flex items-center justify-center text-neutral-400 dark:text-neutral-200 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/20 dark:hover:text-red-400 transition-colors">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
          </button>
        </div>
      </div>

      {c.projectName && (
        <p className="text-sm font-bold text-neutral-500 dark:text-neutral-100 mt-3">{c.projectName}</p>
      )}

      {c.services.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-3">
          {c.services.slice(0, 5).map((s) => (
            <span key={s} className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-primary-50 dark:bg-primary-600/20 text-primary-200">{s}</span>
          ))}
          {c.services.length > 5 && <span className="text-[11px] font-bold text-neutral-300 dark:text-neutral-200">+{c.services.length - 5}</span>}
        </div>
      )}

      {badges.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-3">
          {badges.map((b, i) => (
            <span key={i} className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold ${b.badge!.cls}`}>
              <span>{b.icon}</span>{b.name ? `${b.name} · ` : ""}{b.badge!.label}
            </span>
          ))}
        </div>
      )}

      <div className="mt-4 pt-4 border-t border-neutral-50 dark:border-neutral-600 flex items-center justify-between">
        <span className="text-xs text-neutral-300 dark:text-neutral-200">
          {c.startDate ? `Since ${new Date(c.startDate).toLocaleDateString("en-IN", { month: "short", year: "numeric" })}` : ""}
        </span>
        <span className="text-sm font-black text-neutral-600 dark:text-white">{fmtINR(c.revenue)}</span>
      </div>
    </div>
  );
}
