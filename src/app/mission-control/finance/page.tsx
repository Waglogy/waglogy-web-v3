"use client";

import { useState, useEffect, useCallback } from "react";
import { useAuth } from "@/context/AuthProvider";
import { useRouter } from "next/navigation";
import { apiClient } from "@/lib/api/client";
import MissionControlShell from "../_components/MissionControlShell";
import { fmtINR, Account, JournalEntry } from "./_lib";

interface Dashboard {
  cashOnHand: number;
  totalReceived: number;
  totalPaid: number;
  receivables: number;
  payables: number;
  counts: { received: number; paid: number };
  recent: JournalEntry[];
}

const METHODS = ["cash", "bank_transfer", "upi", "credit_card", "debit_card", "paypal", "stripe", "other"];

export default function FinanceDashboard() {
  const { user, token, isLoading } = useAuth();
  const router = useRouter();

  const [dashboard, setDashboard] = useState<Dashboard | null>(null);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);

  // Payment form state
  const [direction, setDirection] = useState<"in" | "out">("in");
  const [amount, setAmount] = useState("");
  const [paymentAccount, setPaymentAccount] = useState("");
  const [categoryAccount, setCategoryAccount] = useState("");
  const [party, setParty] = useState("");
  const [partyType, setPartyType] = useState("client");
  const [method, setMethod] = useState("bank_transfer");
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [description, setDescription] = useState("");

  const authHeader = useCallback(() => ({ Authorization: `Bearer ${token}` }), [token]);

  const fetchAll = useCallback(async () => {
    if (!token) return;
    try {
      const [dash, accs] = await Promise.all([
        apiClient<{ data: Dashboard }>("/api/v1/finance/dashboard", { headers: authHeader() }),
        apiClient<{ data: Account[] }>("/api/v1/finance/accounts?isActive=true", { headers: authHeader() }),
      ]);
      setDashboard(dash.data);
      setAccounts(accs.data);
    } catch {
      setMessage({ type: "error", text: "Failed to load finance data" });
    } finally {
      setLoading(false);
    }
  }, [token, authHeader]);

  useEffect(() => {
    if (!isLoading && !user) router.replace("/mission-control");
  }, [user, isLoading, router]);

  useEffect(() => {
    if (token) fetchAll();
  }, [token, fetchAll]);

  useEffect(() => {
    if (message) {
      const t = setTimeout(() => setMessage(null), 3000);
      return () => clearTimeout(t);
    }
  }, [message]);

  const paymentAccounts = accounts.filter((a) => a.isPaymentAccount);
  const categoryOptions = accounts.filter((a) =>
    direction === "in"
      ? a.type === "income" || a.category === "receivable"
      : a.type === "expense" || a.category === "payable"
  );

  async function seedAccounts() {
    if (!token) return;
    try {
      await apiClient("/api/v1/finance/accounts/seed", { method: "POST", headers: authHeader() });
      setMessage({ type: "success", text: "Default accounts created" });
      fetchAll();
    } catch {
      setMessage({ type: "error", text: "Failed to seed accounts" });
    }
  }

  function openForm(dir: "in" | "out") {
    setDirection(dir);
    setPartyType(dir === "in" ? "client" : "vendor");
    setAmount("");
    setParty("");
    setDescription("");
    setPaymentAccount(paymentAccounts[0]?._id ?? "");
    setCategoryAccount("");
    setDate(new Date().toISOString().slice(0, 10));
    setShowForm(true);
  }

  async function submitPayment(e: React.FormEvent) {
    e.preventDefault();
    if (!token) return;
    setSaving(true);
    try {
      await apiClient("/api/v1/finance/payments", {
        method: "POST",
        headers: authHeader(),
        body: JSON.stringify({
          direction,
          amount: parseFloat(amount),
          paymentAccount,
          categoryAccount,
          party,
          partyType,
          method,
          date,
          description,
        }),
      });
      setMessage({ type: "success", text: direction === "in" ? "Payment recorded as received" : "Payment recorded as paid" });
      setShowForm(false);
      fetchAll();
    } catch {
      setMessage({ type: "error", text: "Failed to record payment. Check the amount and accounts." });
    } finally {
      setSaving(false);
    }
  }

  if (isLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-neutral-600">
        <div className="w-6 h-6 border-2 border-primary-200 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const noAccounts = !loading && accounts.length === 0;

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
          <h2 className="text-2xl font-black text-neutral-600 dark:text-white">Finance</h2>
          <p className="text-sm text-neutral-300 dark:text-neutral-200 mt-1">
            Double-entry bookkeeping — record money received and paid.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button onClick={() => router.push("/mission-control/finance/accounts")} className="px-4 py-2.5 rounded-xl bg-white dark:bg-neutral-500 border border-neutral-100 dark:border-neutral-500 text-neutral-500 dark:text-neutral-200 text-sm font-bold hover:border-primary-200 transition-colors">
            Accounts
          </button>
          <button onClick={() => router.push("/mission-control/finance/reports")} className="px-4 py-2.5 rounded-xl bg-white dark:bg-neutral-500 border border-neutral-100 dark:border-neutral-500 text-neutral-500 dark:text-neutral-200 text-sm font-bold hover:border-primary-200 transition-colors">
            Reports
          </button>
          <button onClick={() => openForm("out")} disabled={noAccounts} className="px-4 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white text-sm font-bold transition-colors disabled:opacity-50">
            − Record Paid
          </button>
          <button onClick={() => openForm("in")} disabled={noAccounts} className="px-4 py-2.5 rounded-xl bg-green-500 hover:bg-green-600 text-white text-sm font-bold transition-colors disabled:opacity-50">
            + Record Received
          </button>
        </div>
      </div>

      {/* Seed prompt */}
      {noAccounts && (
        <div className="mb-8 p-6 rounded-2xl bg-primary-50 dark:bg-primary-600/30 border border-primary-100 dark:border-primary-500 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-sm font-black text-primary-500 dark:text-primary-100">Set up your chart of accounts</p>
            <p className="text-sm text-primary-500/80 dark:text-primary-100/80 mt-1">
              Seed a default set of accounts (Cash, Bank, Revenue, Expenses…) to start recording payments.
            </p>
          </div>
          <button onClick={seedAccounts} className="shrink-0 px-5 py-2.5 rounded-xl bg-primary-200 hover:bg-primary-300 text-white text-sm font-bold transition-colors">
            Seed default accounts
          </button>
        </div>
      )}

      {/* Summary cards */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-6 h-6 border-2 border-primary-200 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
            <SummaryCard label="Cash on Hand" value={fmtINR(dashboard?.cashOnHand ?? 0)} accent="primary" />
            <SummaryCard label="Total Received" value={fmtINR(dashboard?.totalReceived ?? 0)} accent="green" sub={`${dashboard?.counts.received ?? 0} payments`} />
            <SummaryCard label="Total Paid" value={fmtINR(dashboard?.totalPaid ?? 0)} accent="red" sub={`${dashboard?.counts.paid ?? 0} payments`} />
            <SummaryCard label="Receivables" value={fmtINR(dashboard?.receivables ?? 0)} accent="neutral" />
            <SummaryCard label="Payables" value={fmtINR(dashboard?.payables ?? 0)} accent="neutral" />
          </div>

          {/* Recent transactions */}
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-black text-neutral-600 dark:text-white">Recent Transactions</h3>
            <button onClick={() => router.push("/mission-control/finance/transactions")} className="text-sm font-bold text-primary-200 hover:text-primary-300 transition-colors">
              View all →
            </button>
          </div>

          {!dashboard || dashboard.recent.length === 0 ? (
            <div className="text-center py-16 bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500">
              <p className="text-neutral-300 dark:text-neutral-200 font-medium">No transactions yet.</p>
            </div>
          ) : (
            <div className="bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500 overflow-hidden">
              {dashboard.recent.map((e) => (
                <TransactionRow key={e._id} entry={e} />
              ))}
            </div>
          )}
        </>
      )}

      {/* Record payment modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowForm(false)} />
          <form onSubmit={submitPayment} className="relative w-full max-w-lg bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500 shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-neutral-100 dark:border-neutral-500 flex items-center justify-between sticky top-0 bg-white dark:bg-neutral-500">
              <h3 className="text-lg font-black text-neutral-600 dark:text-white">
                {direction === "in" ? "Record Payment Received" : "Record Payment Paid"}
              </h3>
              <button type="button" onClick={() => setShowForm(false)} className="w-8 h-8 rounded-lg flex items-center justify-center text-neutral-400 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-600">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>

            <div className="p-6 space-y-4">
              {/* Direction toggle */}
              <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-neutral-50 dark:bg-neutral-600">
                <button type="button" onClick={() => { setDirection("in"); setPartyType("client"); setCategoryAccount(""); }} className={`py-2 rounded-lg text-sm font-bold transition-colors ${direction === "in" ? "bg-green-500 text-white" : "text-neutral-400 dark:text-neutral-200"}`}>
                  Received
                </button>
                <button type="button" onClick={() => { setDirection("out"); setPartyType("vendor"); setCategoryAccount(""); }} className={`py-2 rounded-lg text-sm font-bold transition-colors ${direction === "out" ? "bg-red-500 text-white" : "text-neutral-400 dark:text-neutral-200"}`}>
                  Paid
                </button>
              </div>

              <Field label="Amount (₹)">
                <input type="number" step="0.01" min="0" required value={amount} onChange={(e) => setAmount(e.target.value)} className={inputCls} placeholder="0.00" />
              </Field>

              <Field label={direction === "in" ? "Deposited into" : "Paid from"}>
                <select required value={paymentAccount} onChange={(e) => setPaymentAccount(e.target.value)} className={inputCls}>
                  <option value="">Select account…</option>
                  {paymentAccounts.map((a) => (
                    <option key={a._id} value={a._id}>{a.code} · {a.name}</option>
                  ))}
                </select>
              </Field>

              <Field label={direction === "in" ? "Received for (income / receivable)" : "Category (expense / payable)"}>
                <select required value={categoryAccount} onChange={(e) => setCategoryAccount(e.target.value)} className={inputCls}>
                  <option value="">Select category…</option>
                  {categoryOptions.map((a) => (
                    <option key={a._id} value={a._id}>{a.code} · {a.name}</option>
                  ))}
                </select>
              </Field>

              <div className="grid grid-cols-2 gap-4">
                <Field label={direction === "in" ? "Received from" : "Paid to"}>
                  <input type="text" value={party} onChange={(e) => setParty(e.target.value)} className={inputCls} placeholder="Name" />
                </Field>
                <Field label="Type">
                  <select value={partyType} onChange={(e) => setPartyType(e.target.value)} className={inputCls}>
                    <option value="client">Client</option>
                    <option value="vendor">Vendor</option>
                    <option value="employee">Employee</option>
                    <option value="other">Other</option>
                  </select>
                </Field>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Field label="Method">
                  <select value={method} onChange={(e) => setMethod(e.target.value)} className={inputCls}>
                    {METHODS.map((m) => (
                      <option key={m} value={m}>{m.replace("_", " ")}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Date">
                  <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={inputCls} />
                </Field>
              </div>

              <Field label="Description">
                <input type="text" required value={description} onChange={(e) => setDescription(e.target.value)} className={inputCls} placeholder="What was this payment for?" />
              </Field>
            </div>

            <div className="px-6 py-4 border-t border-neutral-100 dark:border-neutral-500 flex items-center justify-end gap-3 sticky bottom-0 bg-white dark:bg-neutral-500">
              <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2.5 rounded-xl text-sm font-bold text-neutral-400 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-600 transition-colors">
                Cancel
              </button>
              <button type="submit" disabled={saving} className={`px-5 py-2.5 rounded-xl text-white text-sm font-bold transition-colors disabled:opacity-50 ${direction === "in" ? "bg-green-500 hover:bg-green-600" : "bg-red-500 hover:bg-red-600"}`}>
                {saving ? "Saving…" : direction === "in" ? "Record Received" : "Record Paid"}
              </button>
            </div>
          </form>
        </div>
      )}
    </MissionControlShell>
  );
}

const inputCls = "w-full px-3 py-2.5 rounded-xl border border-neutral-100 dark:border-neutral-500 bg-neutral-50 dark:bg-neutral-600 text-neutral-600 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-200";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-xs font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200 mb-1.5">{label}</span>
      {children}
    </label>
  );
}

function SummaryCard({ label, value, accent, sub }: { label: string; value: string; accent: "primary" | "green" | "red" | "neutral"; sub?: string }) {
  const accentCls = {
    primary: "text-primary-200",
    green: "text-green-600 dark:text-green-400",
    red: "text-red-600 dark:text-red-400",
    neutral: "text-neutral-600 dark:text-white",
  }[accent];
  return (
    <div className="bg-white dark:bg-neutral-500 rounded-2xl border border-neutral-100 dark:border-neutral-500 p-5">
      <p className="text-xs font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200">{label}</p>
      <p className={`text-xl font-black mt-2 ${accentCls}`}>{value}</p>
      {sub && <p className="text-xs text-neutral-300 dark:text-neutral-200 mt-1">{sub}</p>}
    </div>
  );
}

function TransactionRow({ entry }: { entry: JournalEntry }) {
  const isIn = entry.direction === "in";
  const signed = entry.source === "payment"
    ? `${isIn ? "+" : "−"} ${fmtINR(entry.totalDebit)}`
    : fmtINR(entry.totalDebit);
  return (
    <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-neutral-50 dark:border-neutral-600 last:border-b-0">
      <div className="min-w-0">
        <p className="text-sm font-bold text-neutral-600 dark:text-white truncate">{entry.description}</p>
        <p className="text-xs text-neutral-300 dark:text-neutral-200 mt-0.5">
          {entry.entryNo}
          {entry.party?.name ? ` · ${entry.party.name}` : ""} · {new Date(entry.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
        </p>
      </div>
      <span className={`shrink-0 text-sm font-black ${entry.source !== "payment" ? "text-neutral-500 dark:text-white" : isIn ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>
        {signed}
      </span>
    </div>
  );
}
