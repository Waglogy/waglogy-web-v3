"use client";

import { useState, useEffect, useCallback } from "react";
import { useAuth } from "@/context/AuthProvider";
import { useRouter } from "next/navigation";
import { apiClient } from "@/lib/api/client";
import MissionControlShell from "../_components/MissionControlShell";
import LeadForm from "./LeadForm";
import {
  Lead,
  LEAD_STATUSES,
  STATUS_STYLES,
  PRIORITY_STYLES,
  fmtINR,
  followUpBadge,
} from "./_lib";

interface Stats {
  total: number;
  value: number;
  openValue: number;
  wonValue: number;
  statuses: Record<string, number>;
}

export default function LeadsDashboard() {
  const { user, token, isLoading } = useAuth();
  const router = useRouter();

  const [leads, setLeads] = useState<Lead[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [editing, setEditing] = useState<Lead | null>(null);
  const [showForm, setShowForm] = useState(false);

  const authHeader = useCallback(() => ({ Authorization: `Bearer ${token}` }), [token]);

  const fetchLeads = useCallback(async () => {
    if (!token) return;
    const qs = new URLSearchParams({ limit: "100" });
    if (filter !== "all") qs.set("status", filter);
    if (search) qs.set("search", search);
    try {
      const res = await apiClient<{ data: Lead[] }>(`/api/v1/leads?${qs.toString()}`, { headers: authHeader() });
      setLeads(res.data);
    } catch {
      setMessage({ type: "error", text: "Failed to load leads" });
    } finally {
      setLoading(false);
    }
  }, [token, authHeader, filter, search]);

  const fetchMeta = useCallback(async () => {
    if (!token) return;
    try {
      const s = await apiClient<{ data: Stats }>("/api/v1/leads/stats/summary", { headers: authHeader() });
      setStats(s.data);
    } catch {
      /* non-critical */
    }
  }, [token, authHeader]);

  useEffect(() => {
    if (!isLoading && !user) router.replace("/mission-control");
  }, [user, isLoading, router]);

  useEffect(() => {
    if (token) fetchLeads();
  }, [token, fetchLeads]);

  useEffect(() => {
    if (token) fetchMeta();
  }, [token, fetchMeta]);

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

  function openEdit(lead: Lead) {
    setEditing(lead);
    setShowForm(true);
  }

  function refresh() {
    fetchLeads();
    fetchMeta();
  }

  async function saved(text: string) {
    setShowForm(false);
    setEditing(null);
    setMessage({ type: "success", text });
    refresh();
  }

  async function changeStatus(lead: Lead, status: string) {
    if (!token || status === lead.status) return;
    // Optimistic update.
    setLeads((prev) => prev.map((l) => (l._id === lead._id ? { ...l, status: status as Lead["status"] } : l)));
    try {
      await apiClient(`/api/v1/leads/${lead._id}`, {
        method: "PUT",
        headers: { ...authHeader(), "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      fetchMeta();
    } catch {
      setMessage({ type: "error", text: "Failed to update status" });
      fetchLeads();
    }
  }

  async function convert(lead: Lead) {
    if (!token) return;
    if (!confirm(`Convert "${lead.company || lead.name}" into a client? This creates a client record and marks the lead as won.`)) return;
    try {
      await apiClient(`/api/v1/leads/${lead._id}/convert`, {
        method: "POST",
        headers: authHeader(),
      });
      setMessage({ type: "success", text: "Lead converted to client" });
      refresh();
    } catch {
      setMessage({ type: "error", text: "Failed to convert lead" });
    }
  }

  async function remove(lead: Lead) {
    if (!token) return;
    if (!confirm(`Delete lead "${lead.name}"? This cannot be undone.`)) return;
    try {
      await apiClient(`/api/v1/leads/${lead._id}`, { method: "DELETE", headers: authHeader() });
      setMessage({ type: "success", text: "Lead deleted" });
      refresh();
    } catch {
      setMessage({ type: "error", text: "Failed to delete lead" });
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
          <h2 className="text-2xl font-black text-neutral-600 dark:text-white">Leads</h2>
          <p className="text-sm text-neutral-300 dark:text-neutral-200 mt-1">Track and qualify leads through the pipeline — then convert winners to clients.</p>
        </div>
        <button onClick={openCreate} className="px-5 py-2.5 rounded-xl bg-primary-200 hover:bg-primary-300 text-white text-sm font-bold transition-colors">
          + Add Lead
        </button>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total Leads" value={String(stats?.total ?? 0)} />
        <StatCard label="Open Pipeline" value={fmtINR(stats?.openValue ?? 0)} accent="primary" />
        <StatCard label="Won Value" value={fmtINR(stats?.wonValue ?? 0)} accent="green" />
        <StatCard label="Won" value={String(stats?.statuses?.won ?? 0)} accent="green" />
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="flex flex-wrap gap-2">
          <FilterPill label="All" active={filter === "all"} onClick={() => setFilter("all")} count={stats?.total} />
          {LEAD_STATUSES.map((s) => (
            <FilterPill key={s} label={s.replace("-", " ")} active={filter === s} onClick={() => setFilter(s)} count={stats?.statuses?.[s]} />
          ))}
        </div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name, company, email, service…"
          className="flex-1 px-3 py-2 rounded-xl border border-neutral-100 dark:border-neutral-500 bg-white dark:bg-neutral-500 text-neutral-600 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-200"
        />
      </div>

      {/* List */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-6 h-6 border-2 border-primary-200 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : leads.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500">
          <p className="text-neutral-300 dark:text-neutral-200 font-medium mb-4">No leads found.</p>
          <button onClick={openCreate} className="px-5 py-2.5 rounded-xl bg-primary-200 hover:bg-primary-300 text-white text-sm font-bold transition-colors">
            Add your first lead
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {leads.map((l) => (
            <LeadCard
              key={l._id}
              lead={l}
              onEdit={() => openEdit(l)}
              onDelete={() => remove(l)}
              onConvert={() => convert(l)}
              onStatus={(s) => changeStatus(l, s)}
            />
          ))}
        </div>
      )}

      {showForm && (
        <LeadForm
          lead={editing}
          onClose={() => { setShowForm(false); setEditing(null); }}
          onSaved={saved}
          onError={(text) => setMessage({ type: "error", text })}
        />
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

function LeadCard({
  lead: l,
  onEdit,
  onDelete,
  onConvert,
  onStatus,
}: {
  lead: Lead;
  onEdit: () => void;
  onDelete: () => void;
  onConvert: () => void;
  onStatus: (status: string) => void;
}) {
  const follow = followUpBadge(l.nextFollowUpDate);
  const converted = !!l.convertedClientId;

  return (
    <div className="bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500 p-5 sm:p-6 flex flex-col">
      <div className="flex items-start justify-between gap-3">
        <button onClick={onEdit} className="min-w-0 text-left group">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-base font-black text-neutral-600 dark:text-white truncate group-hover:text-primary-200 transition-colors">
              {l.company || l.name}
            </h3>
            <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold capitalize ${PRIORITY_STYLES[l.priority]}`}>{l.priority}</span>
          </div>
          <p className="text-xs text-neutral-300 dark:text-neutral-200 mt-1 truncate">
            {l.company ? l.name : ""}{l.company && l.email ? " · " : ""}{l.email}
          </p>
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

      {l.service && (
        <p className="text-sm font-bold text-neutral-500 dark:text-neutral-100 mt-3">{l.service}</p>
      )}

      <div className="flex flex-wrap items-center gap-1.5 mt-3">
        <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-primary-50 dark:bg-primary-600/20 text-primary-200 capitalize">{l.source.replace("-", " ")}</span>
        {l.assignedTo && (
          <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-neutral-100 dark:bg-neutral-600 text-neutral-400 dark:text-neutral-200">@ {l.assignedTo}</span>
        )}
        {follow && (
          <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${follow.cls}`}>{follow.label}</span>
        )}
      </div>

      <div className="mt-4 pt-4 border-t border-neutral-50 dark:border-neutral-600 flex items-center justify-between gap-3">
        <select
          value={l.status}
          onChange={(e) => onStatus(e.target.value)}
          disabled={converted}
          className={`px-2.5 py-1 rounded-lg text-xs font-bold border capitalize focus:outline-none focus:ring-2 focus:ring-primary-200 disabled:opacity-60 disabled:cursor-not-allowed ${STATUS_STYLES[l.status]}`}
        >
          {LEAD_STATUSES.map((s) => (
            <option key={s} value={s}>{s.replace("-", " ")}</option>
          ))}
        </select>
        <span className="text-sm font-black text-neutral-600 dark:text-white">{fmtINR(l.value)}</span>
      </div>

      <div className="mt-3">
        {converted ? (
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
            Converted to client
          </span>
        ) : (
          <button
            onClick={onConvert}
            className="w-full px-4 py-2 rounded-xl border border-emerald-200 dark:border-emerald-500/25 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-sm font-bold hover:bg-emerald-100 dark:hover:bg-emerald-500/20 transition-colors"
          >
            Convert to Client →
          </button>
        )}
      </div>
    </div>
  );
}
