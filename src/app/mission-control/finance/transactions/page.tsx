"use client";

import { useState, useEffect, useCallback } from "react";
import { useAuth } from "@/context/AuthProvider";
import { useRouter } from "next/navigation";
import { apiClient } from "@/lib/api/client";
import MissionControlShell from "../../_components/MissionControlShell";
import { JournalEntry, fmtINR } from "../_lib";

export default function TransactionsPage() {
  const { user, token, isLoading } = useAuth();
  const router = useRouter();

  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "in" | "out">("all");
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const authHeader = useCallback(() => ({ Authorization: `Bearer ${token}` }), [token]);

  const fetchEntries = useCallback(async () => {
    if (!token) return;
    const qs = new URLSearchParams({ limit: "100" });
    if (filter !== "all") qs.set("direction", filter);
    if (search) qs.set("search", search);
    try {
      const res = await apiClient<{ data: JournalEntry[] }>(`/api/v1/finance/entries?${qs.toString()}`, { headers: authHeader() });
      setEntries(res.data);
    } catch {
      setMessage({ type: "error", text: "Failed to load transactions" });
    } finally {
      setLoading(false);
    }
  }, [token, authHeader, filter, search]);

  useEffect(() => {
    if (!isLoading && !user) router.replace("/mission-control");
  }, [user, isLoading, router]);

  useEffect(() => {
    if (token) fetchEntries();
  }, [token, fetchEntries]);

  useEffect(() => {
    if (message) {
      const t = setTimeout(() => setMessage(null), 3000);
      return () => clearTimeout(t);
    }
  }, [message]);

  async function remove(e: JournalEntry) {
    if (!token) return;
    if (!confirm(`Delete ${e.entryNo}? This reverses its effect on the ledger.`)) return;
    try {
      await apiClient(`/api/v1/finance/entries/${e._id}`, { method: "DELETE", headers: authHeader() });
      setMessage({ type: "success", text: "Transaction deleted" });
      fetchEntries();
    } catch {
      setMessage({ type: "error", text: "Failed to delete transaction" });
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

      <div className="mb-6">
        <button onClick={() => router.push("/mission-control/finance")} className="text-sm font-bold text-primary-200 hover:text-primary-300 mb-1">← Finance</button>
        <h2 className="text-2xl font-black text-neutral-600 dark:text-white">Transactions</h2>
        <p className="text-sm text-neutral-300 dark:text-neutral-200 mt-1">Every posted journal entry. Click a row to see its debit/credit lines.</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="flex gap-2">
          {([["all", "All"], ["in", "Received"], ["out", "Paid"]] as ["all" | "in" | "out", string][]).map(([key, label]) => (
            <button key={key} onClick={() => setFilter(key)} className={`px-4 py-2 rounded-xl text-sm font-bold border transition-colors ${
              filter === key
                ? "bg-primary-200 text-white border-primary-200"
                : "bg-white dark:bg-neutral-500 text-neutral-400 dark:text-neutral-200 border-neutral-100 dark:border-neutral-500 hover:border-primary-200"
            }`}>
              {label}
            </button>
          ))}
        </div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search description, party, entry no…"
          className="flex-1 px-3 py-2 rounded-xl border border-neutral-100 dark:border-neutral-500 bg-white dark:bg-neutral-500 text-neutral-600 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-200"
        />
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-6 h-6 border-2 border-primary-200 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : entries.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500">
          <p className="text-neutral-300 dark:text-neutral-200 font-medium">No transactions found.</p>
        </div>
      ) : (
        <div className="mc-table-panel bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500 overflow-hidden">
          {entries.map((e) => {
            const isIn = e.direction === "in";
            const isPayment = e.source === "payment";
            const open = expanded === e._id;
            return (
              <div key={e._id} className="border-b border-neutral-50 dark:border-neutral-600 last:border-b-0">
                <div className="mc-list-row flex items-center justify-between gap-4 px-5 sm:px-6 py-4">
                  <button onClick={() => setExpanded(open ? null : e._id)} className="flex-1 min-w-0 text-left">
                    <p className="text-sm font-bold text-neutral-600 dark:text-white truncate">{e.description}</p>
                    <p className="text-xs text-neutral-300 dark:text-neutral-200 mt-0.5">
                      <span className="font-mono">{e.entryNo}</span>
                      {e.party?.name ? ` · ${e.party.name}` : ""} · {new Date(e.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                      {!isPayment ? " · journal" : ""}
                    </p>
                  </button>
                  <span className={`shrink-0 text-sm font-black ${!isPayment ? "text-neutral-500 dark:text-white" : isIn ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>
                    {isPayment ? (isIn ? "+ " : "− ") : ""}{fmtINR(e.totalDebit)}
                  </span>
                  <button onClick={() => remove(e)} title="Delete" className="shrink-0 w-8 h-8 rounded-lg border border-neutral-100 dark:border-neutral-500 flex items-center justify-center text-neutral-400 dark:text-neutral-200 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/20 dark:hover:text-red-400 transition-colors">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  </button>
                </div>

                {/* Debit/credit lines */}
                {open && (
                  <div className="px-5 sm:px-6 pb-4">
                    <div className="rounded-xl bg-neutral-50 dark:bg-neutral-600 overflow-hidden">
                      <div className="grid grid-cols-[1fr_100px_100px] gap-2 px-4 py-2 border-b border-neutral-100 dark:border-neutral-500">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200">Account</span>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200 text-right">Debit</span>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200 text-right">Credit</span>
                      </div>
                      {e.lines.map((l, i) => (
                        <div key={i} className="grid grid-cols-[1fr_100px_100px] gap-2 px-4 py-2 border-b border-neutral-100/60 dark:border-neutral-500/60 last:border-b-0">
                          <span className="text-sm text-neutral-600 dark:text-white"><span className="font-mono text-xs text-neutral-300 dark:text-neutral-200 mr-2">{l.code}</span>{l.name}</span>
                          <span className="text-sm text-neutral-600 dark:text-white text-right">{l.debit ? fmtINR(l.debit) : "—"}</span>
                          <span className="text-sm text-neutral-600 dark:text-white text-right">{l.credit ? fmtINR(l.credit) : "—"}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </MissionControlShell>
  );
}
