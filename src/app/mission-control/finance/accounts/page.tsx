"use client";

import { useState, useEffect, useCallback } from "react";
import { useAuth } from "@/context/AuthProvider";
import { useRouter } from "next/navigation";
import { apiClient } from "@/lib/api/client";
import MissionControlShell from "../../_components/MissionControlShell";
import { Account, AccountType, ACCOUNT_TYPES } from "../_lib";

const TYPE_LABELS: Record<AccountType, string> = {
  asset: "Assets",
  liability: "Liabilities",
  equity: "Equity",
  income: "Income",
  expense: "Expenses",
};

export default function AccountsPage() {
  const { user, token, isLoading } = useAuth();
  const router = useRouter();

  const [accounts, setAccounts] = useState<Account[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [type, setType] = useState<AccountType>("expense");
  const [category, setCategory] = useState("");
  const [isPaymentAccount, setIsPaymentAccount] = useState(false);

  const authHeader = useCallback(() => ({ Authorization: `Bearer ${token}` }), [token]);

  const fetchAccounts = useCallback(async () => {
    if (!token) return;
    try {
      const res = await apiClient<{ data: Account[] }>("/api/v1/finance/accounts", { headers: authHeader() });
      setAccounts(res.data);
    } catch {
      setMessage({ type: "error", text: "Failed to load accounts" });
    } finally {
      setLoading(false);
    }
  }, [token, authHeader]);

  useEffect(() => {
    if (!isLoading && !user) router.replace("/mission-control");
  }, [user, isLoading, router]);

  useEffect(() => {
    if (token) fetchAccounts();
  }, [token, fetchAccounts]);

  useEffect(() => {
    if (message) {
      const t = setTimeout(() => setMessage(null), 3000);
      return () => clearTimeout(t);
    }
  }, [message]);

  async function seedAccounts() {
    if (!token) return;
    try {
      await apiClient("/api/v1/finance/accounts/seed", { method: "POST", headers: authHeader() });
      setMessage({ type: "success", text: "Default accounts created" });
      fetchAccounts();
    } catch {
      setMessage({ type: "error", text: "Failed to seed accounts" });
    }
  }

  async function createAccount(e: React.FormEvent) {
    e.preventDefault();
    if (!token) return;
    setSaving(true);
    try {
      await apiClient("/api/v1/finance/accounts", {
        method: "POST",
        headers: authHeader(),
        body: JSON.stringify({ code, name, type, category: category || undefined, isPaymentAccount }),
      });
      setMessage({ type: "success", text: "Account created" });
      setShowForm(false);
      setCode(""); setName(""); setType("expense"); setCategory(""); setIsPaymentAccount(false);
      fetchAccounts();
    } catch {
      setMessage({ type: "error", text: "Failed to create account. Code may already exist." });
    } finally {
      setSaving(false);
    }
  }

  async function toggleActive(a: Account) {
    if (!token) return;
    try {
      await apiClient(`/api/v1/finance/accounts/${a._id}`, {
        method: "PUT",
        headers: authHeader(),
        body: JSON.stringify({ isActive: !a.isActive }),
      });
      fetchAccounts();
    } catch {
      setMessage({ type: "error", text: "Failed to update account" });
    }
  }

  async function remove(a: Account) {
    if (!token) return;
    if (!confirm(`Delete account ${a.code} · ${a.name}?`)) return;
    try {
      await apiClient(`/api/v1/finance/accounts/${a._id}`, { method: "DELETE", headers: authHeader() });
      setMessage({ type: "success", text: "Account deleted" });
      fetchAccounts();
    } catch {
      setMessage({ type: "error", text: "Cannot delete a system account or one that is in use." });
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

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <button onClick={() => router.push("/mission-control/finance")} className="text-sm font-bold text-primary-200 hover:text-primary-300 mb-1">← Finance</button>
          <h2 className="text-2xl font-black text-neutral-600 dark:text-white">Chart of Accounts</h2>
          <p className="text-sm text-neutral-300 dark:text-neutral-200 mt-1">The accounts every transaction posts against.</p>
        </div>
        <div className="flex items-center gap-3">
          {accounts.length === 0 && (
            <button onClick={seedAccounts} className="px-4 py-2.5 rounded-xl bg-white dark:bg-neutral-500 border border-neutral-100 dark:border-neutral-500 text-neutral-500 dark:text-neutral-200 text-sm font-bold hover:border-primary-200 transition-colors">
              Seed defaults
            </button>
          )}
          <button onClick={() => setShowForm(true)} className="px-5 py-2.5 rounded-xl bg-primary-200 hover:bg-primary-300 text-white text-sm font-bold transition-colors">
            + New Account
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-6 h-6 border-2 border-primary-200 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : accounts.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500">
          <p className="text-neutral-300 dark:text-neutral-200 font-medium">No accounts yet. Seed the defaults to get started.</p>
        </div>
      ) : (
        <div className="space-y-8">
          {ACCOUNT_TYPES.map((t) => {
            const rows = accounts.filter((a) => a.type === t);
            if (rows.length === 0) return null;
            return (
              <div key={t}>
                <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200 mb-2">{TYPE_LABELS[t]}</h3>
                <div className="mc-table-panel bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500 overflow-hidden">
                  {rows.map((a) => (
                    <div key={a._id} className="flex items-center justify-between gap-4 px-5 sm:px-6 py-3.5 border-b border-neutral-50 dark:border-neutral-600 last:border-b-0">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-xs font-mono font-bold text-neutral-300 dark:text-neutral-200 w-12 shrink-0">{a.code}</span>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-neutral-600 dark:text-white truncate">{a.name}</p>
                          <p className="text-[11px] text-neutral-300 dark:text-neutral-200">
                            {a.normalBalance} balance{a.isPaymentAccount ? " · cash/bank" : ""}{a.category ? ` · ${a.category}` : ""}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {!a.isActive && <span className="text-[11px] font-bold text-neutral-300 dark:text-neutral-200 px-2 py-0.5 rounded-full bg-neutral-50 dark:bg-neutral-600">Inactive</span>}
                        <button onClick={() => toggleActive(a)} title={a.isActive ? "Deactivate" : "Activate"} className={`relative w-9 h-5 rounded-full transition-colors ${a.isActive ? "bg-green-500" : "bg-neutral-200 dark:bg-neutral-400"}`}>
                          <span className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${a.isActive ? "translate-x-4" : "translate-x-0"}`} />
                        </button>
                        {!a.isSystem && (
                          <button onClick={() => remove(a)} title="Delete" className="w-8 h-8 rounded-lg border border-neutral-100 dark:border-neutral-500 flex items-center justify-center text-neutral-400 dark:text-neutral-200 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/20 dark:hover:text-red-400 transition-colors">
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* New account modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowForm(false)} />
          <form onSubmit={createAccount} className="relative w-full max-w-md bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500 shadow-xl">
            <div className="px-6 py-4 border-b border-neutral-100 dark:border-neutral-500 flex items-center justify-between">
              <h3 className="text-lg font-black text-neutral-600 dark:text-white">New Account</h3>
              <button type="button" onClick={() => setShowForm(false)} className="w-8 h-8 rounded-lg flex items-center justify-center text-neutral-400 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-600">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <label className="block col-span-1">
                  <span className="block text-xs font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200 mb-1.5">Code</span>
                  <input type="text" required value={code} onChange={(e) => setCode(e.target.value)} className={inputCls} placeholder="6000" />
                </label>
                <label className="block col-span-2">
                  <span className="block text-xs font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200 mb-1.5">Name</span>
                  <input type="text" required value={name} onChange={(e) => setName(e.target.value)} className={inputCls} placeholder="Account name" />
                </label>
              </div>
              <label className="block">
                <span className="block text-xs font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200 mb-1.5">Type</span>
                <select value={type} onChange={(e) => setType(e.target.value as AccountType)} className={inputCls}>
                  {ACCOUNT_TYPES.map((t) => <option key={t} value={t}>{TYPE_LABELS[t]}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="block text-xs font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200 mb-1.5">Category (optional)</span>
                <input type="text" value={category} onChange={(e) => setCategory(e.target.value)} className={inputCls} placeholder="cash, bank, receivable…" />
              </label>
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input type="checkbox" checked={isPaymentAccount} onChange={(e) => setIsPaymentAccount(e.target.checked)} className="w-4 h-4 rounded accent-primary-200" />
                <span className="text-sm font-medium text-neutral-500 dark:text-neutral-200">This is a cash/bank account money flows through</span>
              </label>
            </div>
            <div className="px-6 py-4 border-t border-neutral-100 dark:border-neutral-500 flex items-center justify-end gap-3">
              <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2.5 rounded-xl text-sm font-bold text-neutral-400 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-600 transition-colors">Cancel</button>
              <button type="submit" disabled={saving} className="px-5 py-2.5 rounded-xl bg-primary-200 hover:bg-primary-300 text-white text-sm font-bold transition-colors disabled:opacity-50">
                {saving ? "Saving…" : "Create Account"}
              </button>
            </div>
          </form>
        </div>
      )}
    </MissionControlShell>
  );
}

const inputCls = "w-full px-3 py-2.5 rounded-xl border border-neutral-100 dark:border-neutral-500 bg-neutral-50 dark:bg-neutral-600 text-neutral-600 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-200";
