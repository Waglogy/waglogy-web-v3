"use client";

import { useState, useEffect, useCallback } from "react";
import { useAuth } from "@/context/AuthProvider";
import { useRouter } from "next/navigation";
import { apiClient } from "@/lib/api/client";
import MissionControlShell from "../../_components/MissionControlShell";
import { Account, fmtINR } from "../_lib";

type Tab = "trial" | "pnl" | "ledger";

interface TrialBalance {
  rows: { account: { code: string; name: string; type: string }; debit: number; credit: number }[];
  totalDebit: number;
  totalCredit: number;
  balanced: boolean;
}

interface PnL {
  income: { account: { code: string; name: string }; amount: number }[];
  expense: { account: { code: string; name: string }; amount: number }[];
  totalIncome: number;
  totalExpense: number;
  netProfit: number;
}

interface Ledger {
  account: { code: string; name: string; type: string; normalBalance: string };
  rows: { entryNo: string; date: string; description: string; party?: string; debit: number; credit: number; balance: number }[];
  balance: number;
}

export default function ReportsPage() {
  const { user, token, isLoading } = useAuth();
  const router = useRouter();

  const [tab, setTab] = useState<Tab>("trial");
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [trial, setTrial] = useState<TrialBalance | null>(null);
  const [pnl, setPnl] = useState<PnL | null>(null);
  const [ledger, setLedger] = useState<Ledger | null>(null);
  const [ledgerAccount, setLedgerAccount] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [loading, setLoading] = useState(false);

  const authHeader = useCallback(() => ({ Authorization: `Bearer ${token}` }), [token]);

  useEffect(() => {
    if (!isLoading && !user) router.replace("/mission-control");
  }, [user, isLoading, router]);

  useEffect(() => {
    if (!token) return;
    apiClient<{ data: Account[] }>("/api/v1/finance/accounts", { headers: authHeader() })
      .then((r) => setAccounts(r.data))
      .catch(() => {});
  }, [token, authHeader]);

  const loadTrial = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    try {
      const r = await apiClient<{ data: TrialBalance }>("/api/v1/finance/reports/trial-balance", { headers: authHeader() });
      setTrial(r.data);
    } finally {
      setLoading(false);
    }
  }, [token, authHeader]);

  const loadPnl = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    const qs = new URLSearchParams();
    if (startDate) qs.set("startDate", startDate);
    if (endDate) qs.set("endDate", endDate);
    try {
      const r = await apiClient<{ data: PnL }>(`/api/v1/finance/reports/pnl?${qs.toString()}`, { headers: authHeader() });
      setPnl(r.data);
    } finally {
      setLoading(false);
    }
  }, [token, authHeader, startDate, endDate]);

  const loadLedger = useCallback(async () => {
    if (!token || !ledgerAccount) return;
    setLoading(true);
    const qs = new URLSearchParams();
    if (startDate) qs.set("startDate", startDate);
    if (endDate) qs.set("endDate", endDate);
    try {
      const r = await apiClient<{ data: Ledger }>(`/api/v1/finance/reports/ledger/${ledgerAccount}?${qs.toString()}`, { headers: authHeader() });
      setLedger(r.data);
    } finally {
      setLoading(false);
    }
  }, [token, authHeader, ledgerAccount, startDate, endDate]);

  useEffect(() => {
    if (tab === "trial") loadTrial();
    if (tab === "pnl") loadPnl();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  if (isLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-neutral-600">
        <div className="w-6 h-6 border-2 border-primary-200 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <MissionControlShell>
      <div className="mb-6">
        <button onClick={() => router.push("/mission-control/finance")} className="text-sm font-bold text-primary-200 hover:text-primary-300 mb-1">← Finance</button>
        <h2 className="text-2xl font-black text-neutral-600 dark:text-white">Reports</h2>
        <p className="text-sm text-neutral-300 dark:text-neutral-200 mt-1">Trial balance, profit &amp; loss and account ledgers.</p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {([["trial", "Trial Balance"], ["pnl", "Profit & Loss"], ["ledger", "Ledger"]] as [Tab, string][]).map(([key, label]) => (
          <button key={key} onClick={() => setTab(key)} className={`px-4 py-2 rounded-xl text-sm font-bold border transition-colors ${
            tab === key
              ? "bg-primary-200 text-white border-primary-200"
              : "bg-white dark:bg-neutral-500 text-neutral-400 dark:text-neutral-200 border-neutral-100 dark:border-neutral-500 hover:border-primary-200"
          }`}>
            {label}
          </button>
        ))}
      </div>

      {/* Date filter for pnl + ledger */}
      {(tab === "pnl" || tab === "ledger") && (
        <div className="flex flex-wrap items-end gap-3 mb-6">
          {tab === "ledger" && (
            <label className="block">
              <span className="block text-xs font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200 mb-1.5">Account</span>
              <select value={ledgerAccount} onChange={(e) => setLedgerAccount(e.target.value)} className={inputCls}>
                <option value="">Select account…</option>
                {accounts.map((a) => <option key={a._id} value={a._id}>{a.code} · {a.name}</option>)}
              </select>
            </label>
          )}
          <label className="block">
            <span className="block text-xs font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200 mb-1.5">From</span>
            <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className={inputCls} />
          </label>
          <label className="block">
            <span className="block text-xs font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200 mb-1.5">To</span>
            <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className={inputCls} />
          </label>
          <button onClick={tab === "pnl" ? loadPnl : loadLedger} className="px-5 py-2.5 rounded-xl bg-primary-200 hover:bg-primary-300 text-white text-sm font-bold transition-colors">
            Run
          </button>
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-6 h-6 border-2 border-primary-200 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <>
          {tab === "trial" && trial && (
            <div className="mc-table-panel bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500 overflow-hidden">
              <div className="grid grid-cols-[1fr_120px_120px] gap-4 px-6 py-3 bg-neutral-50 dark:bg-neutral-600 border-b border-neutral-100 dark:border-neutral-500">
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200">Account</span>
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200 text-right">Debit</span>
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200 text-right">Credit</span>
              </div>
              {trial.rows.length === 0 ? (
                <p className="text-center py-12 text-neutral-300 dark:text-neutral-200 font-medium">No posted transactions yet.</p>
              ) : trial.rows.map((r) => (
                <div key={r.account.code} className="grid grid-cols-[1fr_120px_120px] gap-4 px-6 py-3 border-b border-neutral-50 dark:border-neutral-600 last:border-b-0">
                  <span className="text-sm font-medium text-neutral-600 dark:text-white"><span className="font-mono text-xs text-neutral-300 dark:text-neutral-200 mr-2">{r.account.code}</span>{r.account.name}</span>
                  <span className="text-sm font-bold text-neutral-600 dark:text-white text-right">{r.debit ? fmtINR(r.debit) : "—"}</span>
                  <span className="text-sm font-bold text-neutral-600 dark:text-white text-right">{r.credit ? fmtINR(r.credit) : "—"}</span>
                </div>
              ))}
              <div className="grid grid-cols-[1fr_120px_120px] gap-4 px-6 py-3.5 bg-neutral-50 dark:bg-neutral-600 border-t border-neutral-100 dark:border-neutral-500">
                <span className="text-sm font-black text-neutral-600 dark:text-white">Total {trial.balanced ? "balanced" : "unbalanced"}</span>
                <span className="text-sm font-black text-neutral-600 dark:text-white text-right">{fmtINR(trial.totalDebit)}</span>
                <span className="text-sm font-black text-neutral-600 dark:text-white text-right">{fmtINR(trial.totalCredit)}</span>
              </div>
            </div>
          )}

          {tab === "pnl" && pnl && (
            <div className="space-y-6">
              <PnlSection title="Income" rows={pnl.income} total={pnl.totalIncome} />
              <PnlSection title="Expenses" rows={pnl.expense} total={pnl.totalExpense} />
              <div className="bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500 px-6 py-4 flex items-center justify-between">
                <span className="text-base font-black text-neutral-600 dark:text-white">Net Profit</span>
                <span className={`text-lg font-black ${pnl.netProfit >= 0 ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>{fmtINR(pnl.netProfit)}</span>
              </div>
            </div>
          )}

          {tab === "ledger" && (
            !ledger ? (
              <div className="text-center py-16 bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500">
                <p className="text-neutral-300 dark:text-neutral-200 font-medium">Select an account and click Run.</p>
              </div>
            ) : (
              <div className="mc-table-panel bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500 overflow-hidden">
                <div className="px-6 py-3.5 border-b border-neutral-100 dark:border-neutral-500 flex items-center justify-between">
                  <span className="text-sm font-black text-neutral-600 dark:text-white">{ledger.account.code} · {ledger.account.name}</span>
                  <span className="text-sm font-black text-neutral-600 dark:text-white">Balance: {fmtINR(ledger.balance)}</span>
                </div>
                <div className="hidden md:grid grid-cols-[90px_1fr_100px_100px_110px] gap-4 px-6 py-2.5 bg-neutral-50 dark:bg-neutral-600 border-b border-neutral-100 dark:border-neutral-500">
                  {["Date", "Description", "Debit", "Credit", "Balance"].map((h, i) => (
                    <span key={h} className={`text-xs font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200 ${i >= 2 ? "text-right" : ""}`}>{h}</span>
                  ))}
                </div>
                {ledger.rows.length === 0 ? (
                  <p className="text-center py-12 text-neutral-300 dark:text-neutral-200 font-medium">No entries in this period.</p>
                ) : ledger.rows.map((r, i) => (
                  <div key={i} className="grid grid-cols-1 md:grid-cols-[90px_1fr_100px_100px_110px] gap-1 md:gap-4 px-6 py-3 border-b border-neutral-50 dark:border-neutral-600 last:border-b-0">
                    <span className="text-xs text-neutral-300 dark:text-neutral-200">{new Date(r.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "2-digit" })}</span>
                    <span className="text-sm font-medium text-neutral-600 dark:text-white truncate">{r.description}{r.party ? ` · ${r.party}` : ""}</span>
                    <span className="text-sm text-neutral-600 dark:text-white md:text-right">{r.debit ? fmtINR(r.debit) : "—"}</span>
                    <span className="text-sm text-neutral-600 dark:text-white md:text-right">{r.credit ? fmtINR(r.credit) : "—"}</span>
                    <span className="text-sm font-bold text-neutral-600 dark:text-white md:text-right">{fmtINR(r.balance)}</span>
                  </div>
                ))}
              </div>
            )
          )}
        </>
      )}
    </MissionControlShell>
  );
}

const inputCls = "px-3 py-2.5 rounded-xl border border-neutral-100 dark:border-neutral-500 bg-neutral-50 dark:bg-neutral-600 text-neutral-600 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-200";

function PnlSection({ title, rows, total }: { title: string; rows: { account: { code: string; name: string }; amount: number }[]; total: number }) {
  return (
    <div className="mc-table-panel bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500 overflow-hidden">
      <div className="px-6 py-3 bg-neutral-50 dark:bg-neutral-600 border-b border-neutral-100 dark:border-neutral-500">
        <span className="text-xs font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200">{title}</span>
      </div>
      {rows.length === 0 ? (
        <p className="text-center py-8 text-sm text-neutral-300 dark:text-neutral-200">None in this period.</p>
      ) : rows.map((r) => (
        <div key={r.account.code} className="flex items-center justify-between px-6 py-3 border-b border-neutral-50 dark:border-neutral-600 last:border-b-0">
          <span className="text-sm font-medium text-neutral-600 dark:text-white"><span className="font-mono text-xs text-neutral-300 dark:text-neutral-200 mr-2">{r.account.code}</span>{r.account.name}</span>
          <span className="text-sm font-bold text-neutral-600 dark:text-white">{fmtINR(r.amount)}</span>
        </div>
      ))}
      <div className="flex items-center justify-between px-6 py-3.5 bg-neutral-50 dark:bg-neutral-600 border-t border-neutral-100 dark:border-neutral-500">
        <span className="text-sm font-black text-neutral-600 dark:text-white">Total {title}</span>
        <span className="text-sm font-black text-neutral-600 dark:text-white">{fmtINR(total)}</span>
      </div>
    </div>
  );
}
