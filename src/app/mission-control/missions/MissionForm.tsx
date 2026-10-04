"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthProvider";
import { apiClient } from "@/lib/api/client";
import {
  Mission,
  MISSION_STATUSES,
  MISSION_COLORS,
  PRIORITIES,
  PRIORITY_LABELS,
  labelize,
  toDateInput,
} from "./_lib";

interface Props {
  mission: Mission | null;
  onClose: () => void;
  onSaved: (message: string) => void;
  onError: (message: string) => void;
}

export default function MissionForm({ mission, onClose, onSaved, onError }: Props) {
  const { token } = useAuth();
  const isEdit = !!mission;

  const [form, setForm] = useState({
    name: mission?.name ?? "",
    client: mission?.client ?? "",
    description: mission?.description ?? "",
    status: mission?.status ?? "active",
    priority: mission?.priority ?? "P2",
    color: mission?.color ?? "primary",
    startDate: toDateInput(mission?.startDate),
    deadline: toDateInput(mission?.deadline),
  });
  const [saving, setSaving] = useState(false);

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!token) return;
    if (!form.name.trim()) {
      onError("Mission name is required");
      return;
    }

    const payload = {
      name: form.name.trim(),
      client: form.client.trim() || undefined,
      description: form.description.trim() || undefined,
      status: form.status,
      priority: form.priority,
      color: form.color,
      startDate: form.startDate || undefined,
      deadline: form.deadline || undefined,
    };

    setSaving(true);
    try {
      if (isEdit) {
        await apiClient(`/api/v1/missions/${mission!._id}`, {
          method: "PUT",
          headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        onSaved("Mission updated");
      } else {
        await apiClient(`/api/v1/missions`, {
          method: "POST",
          headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        onSaved("Mission created");
      }
    } catch {
      onError(isEdit ? "Failed to update mission" : "Failed to create mission");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="mc-form-dialog relative w-full sm:max-w-2xl max-h-[92vh] overflow-y-auto bg-white dark:bg-neutral-500 rounded-t-2xl sm:rounded-2xl border border-neutral-100 dark:border-neutral-500 shadow-xl">
        <div className="sticky top-0 flex items-center justify-between px-6 py-4 bg-white dark:bg-neutral-500 border-b border-neutral-100 dark:border-neutral-500">
          <h3 className="text-lg font-black text-neutral-600 dark:text-white">{isEdit ? "Edit Mission" : "New Mission"}</h3>
          <button onClick={onClose} className="w-8 h-8 rounded-lg flex items-center justify-center text-neutral-400 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-600 transition-colors" aria-label="Close">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <form onSubmit={submit} className="px-6 py-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <Field label="Mission Name *">
                <input value={form.name} onChange={(e) => set("name", e.target.value)} required maxLength={200} className={inputCls} placeholder="Acme website revamp" />
              </Field>
            </div>
            <Field label="Client">
              <input value={form.client} onChange={(e) => set("client", e.target.value)} maxLength={100} className={inputCls} placeholder="Acme Inc." />
            </Field>
            <Field label="Priority">
              <select value={form.priority} onChange={(e) => set("priority", e.target.value as typeof form.priority)} className={inputCls}>
                {PRIORITIES.map((p) => <option key={p} value={p}>{PRIORITY_LABELS[p]}</option>)}
              </select>
            </Field>
            <Field label="Status">
              <select value={form.status} onChange={(e) => set("status", e.target.value as typeof form.status)} className={inputCls}>
                {MISSION_STATUSES.map((s) => <option key={s} value={s}>{labelize(s)}</option>)}
              </select>
            </Field>
            <Field label="Colour">
              <select value={form.color} onChange={(e) => set("color", e.target.value as typeof form.color)} className={inputCls}>
                {MISSION_COLORS.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </Field>
            <Field label="Start Date">
              <input type="date" value={form.startDate} onChange={(e) => set("startDate", e.target.value)} className={inputCls} />
            </Field>
            <Field label="Deadline">
              <input type="date" value={form.deadline} onChange={(e) => set("deadline", e.target.value)} className={inputCls} />
            </Field>
          </div>

          <Field label="Description">
            <textarea value={form.description} onChange={(e) => set("description", e.target.value)} maxLength={2000} rows={3} className={`${inputCls} resize-y`} placeholder="What is this project about? Scope, goals, context…" />
          </Field>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="px-5 py-2.5 rounded-xl border border-neutral-100 dark:border-neutral-500 text-neutral-500 dark:text-neutral-200 text-sm font-bold hover:bg-neutral-50 dark:hover:bg-neutral-600 transition-colors">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="px-5 py-2.5 rounded-xl bg-primary-200 hover:bg-primary-300 text-white text-sm font-bold transition-colors disabled:opacity-60">
              {saving ? "Saving…" : isEdit ? "Save Changes" : "Create Mission"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const inputCls =
  "w-full px-3 py-2 rounded-xl border border-neutral-100 dark:border-neutral-500 bg-white dark:bg-neutral-600 text-neutral-600 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-200";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs font-bold uppercase tracking-wider text-neutral-300 dark:text-neutral-200">{label}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}
