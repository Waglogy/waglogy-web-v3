"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthProvider";
import { apiClient } from "@/lib/api/client";
import {
  Lead,
  LEAD_STATUSES,
  LEAD_SOURCES,
  LEAD_PRIORITIES,
  SERVICE_PRESETS,
  toDateInput,
} from "./_lib";

interface Props {
  lead: Lead | null;
  onClose: () => void;
  onSaved: (message: string) => void;
  onError: (message: string) => void;
}

export default function LeadForm({ lead, onClose, onSaved, onError }: Props) {
  const { token } = useAuth();
  const isEdit = !!lead;

  const [form, setForm] = useState({
    name: lead?.name ?? "",
    company: lead?.company ?? "",
    email: lead?.email ?? "",
    phone: lead?.phone ?? "",
    source: lead?.source ?? "website",
    service: lead?.service ?? "",
    value: lead?.value != null ? String(lead.value) : "",
    priority: lead?.priority ?? "warm",
    status: lead?.status ?? "new",
    assignedTo: lead?.assignedTo ?? "",
    nextFollowUpDate: toDateInput(lead?.nextFollowUpDate),
    notes: lead?.notes ?? "",
  });
  const [saving, setSaving] = useState(false);

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!token) return;
    if (!form.name.trim()) {
      onError("Lead name is required");
      return;
    }

    const payload = {
      name: form.name.trim(),
      company: form.company.trim() || undefined,
      email: form.email.trim() || undefined,
      phone: form.phone.trim() || undefined,
      source: form.source,
      service: form.service.trim() || undefined,
      value: form.value ? Number(form.value) : 0,
      priority: form.priority,
      status: form.status,
      assignedTo: form.assignedTo.trim() || undefined,
      nextFollowUpDate: form.nextFollowUpDate || undefined,
      notes: form.notes.trim() || undefined,
    };

    setSaving(true);
    try {
      if (isEdit) {
        await apiClient(`/api/v1/leads/${lead!._id}`, {
          method: "PUT",
          headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        onSaved("Lead updated");
      } else {
        await apiClient(`/api/v1/leads`, {
          method: "POST",
          headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        onSaved("Lead created");
      }
    } catch {
      onError(isEdit ? "Failed to update lead" : "Failed to create lead");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="mc-form-dialog relative w-full sm:max-w-2xl max-h-[92vh] overflow-y-auto bg-white dark:bg-neutral-500 rounded-t-2xl sm:rounded-2xl border border-neutral-100 dark:border-neutral-500 shadow-xl">
        <div className="sticky top-0 flex items-center justify-between px-6 py-4 bg-white dark:bg-neutral-500 border-b border-neutral-100 dark:border-neutral-500">
          <h3 className="text-lg font-black text-neutral-600 dark:text-white">{isEdit ? "Edit Lead" : "New Lead"}</h3>
          <button onClick={onClose} className="w-8 h-8 rounded-lg flex items-center justify-center text-neutral-400 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-600 transition-colors" aria-label="Close">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <form onSubmit={submit} className="px-6 py-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Contact Name *">
              <input value={form.name} onChange={(e) => set("name", e.target.value)} required maxLength={100} className={inputCls} placeholder="Jane Doe" />
            </Field>
            <Field label="Company">
              <input value={form.company} onChange={(e) => set("company", e.target.value)} maxLength={200} className={inputCls} placeholder="Acme Inc." />
            </Field>
            <Field label="Email">
              <input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} className={inputCls} placeholder="jane@acme.com" />
            </Field>
            <Field label="Phone">
              <input value={form.phone} onChange={(e) => set("phone", e.target.value)} maxLength={20} className={inputCls} placeholder="+91 98765 43210" />
            </Field>
            <Field label="Service Interested In">
              <input value={form.service} onChange={(e) => set("service", e.target.value)} list="lead-services" maxLength={200} className={inputCls} placeholder="Web Development" />
              <datalist id="lead-services">
                {SERVICE_PRESETS.map((s) => <option key={s} value={s} />)}
              </datalist>
            </Field>
            <Field label="Estimated Value (₹)">
              <input type="number" min={0} value={form.value} onChange={(e) => set("value", e.target.value)} className={inputCls} placeholder="0" />
            </Field>
            <Field label="Source">
              <select value={form.source} onChange={(e) => set("source", e.target.value as typeof form.source)} className={inputCls}>
                {LEAD_SOURCES.map((s) => <option key={s} value={s}>{s.replace("-", " ")}</option>)}
              </select>
            </Field>
            <Field label="Priority">
              <select value={form.priority} onChange={(e) => set("priority", e.target.value as typeof form.priority)} className={inputCls}>
                {LEAD_PRIORITIES.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </Field>
            <Field label="Status">
              <select value={form.status} onChange={(e) => set("status", e.target.value as typeof form.status)} className={inputCls}>
                {LEAD_STATUSES.map((s) => <option key={s} value={s}>{s.replace("-", " ")}</option>)}
              </select>
            </Field>
            <Field label="Assigned To">
              <input value={form.assignedTo} onChange={(e) => set("assignedTo", e.target.value)} maxLength={100} className={inputCls} placeholder="Team member" />
            </Field>
            <Field label="Next Follow-up">
              <input type="date" value={form.nextFollowUpDate} onChange={(e) => set("nextFollowUpDate", e.target.value)} className={inputCls} />
            </Field>
          </div>

          <Field label="Notes">
            <textarea value={form.notes} onChange={(e) => set("notes", e.target.value)} maxLength={2000} rows={3} className={`${inputCls} resize-y`} placeholder="Context, requirements, conversation history…" />
          </Field>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="px-5 py-2.5 rounded-xl border border-neutral-100 dark:border-neutral-500 text-neutral-500 dark:text-neutral-200 text-sm font-bold hover:bg-neutral-50 dark:hover:bg-neutral-600 transition-colors">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="px-5 py-2.5 rounded-xl bg-primary-200 hover:bg-primary-300 text-white text-sm font-bold transition-colors disabled:opacity-60">
              {saving ? "Saving…" : isEdit ? "Save Changes" : "Create Lead"}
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
